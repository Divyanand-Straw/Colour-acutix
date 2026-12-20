import { NextResponse } from 'next/server';

const ALLOWED_INQUIRY_CATEGORIES = new Set([
  'Enterprise & SaaS',
  'Academic & Talent',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const APPS_SCRIPT_TIMEOUT_MS = 15000;

interface LeadPayload {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  inquiryCategory: string;
  subject: string;
  message: string;
  website: string;
}

function readTrimmedString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function validateLeadPayload(raw: Record<string, unknown>): {
  payload?: LeadPayload;
  error?: string;
} {
  const fullName = readTrimmedString(raw.fullName);
  const email = readTrimmedString(raw.email);
  const phone = readTrimmedString(raw.phone);
  const companyName = readTrimmedString(raw.companyName);
  const inquiryCategory = readTrimmedString(raw.inquiryCategory);
  const subject = readTrimmedString(raw.subject);
  const message = readTrimmedString(raw.message);
  const website = readTrimmedString(raw.website);

  if (!fullName || fullName.length < 2 || fullName.length > 150) {
    return { error: 'Please enter a valid full name (2–150 characters).' };
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone || digitsOnly.length < 7 || digitsOnly.length > 15) {
    return { error: 'Please enter a valid phone number.' };
  }

  if (companyName.length > 200) {
    return { error: 'Company name must be 200 characters or fewer.' };
  }

  if (!ALLOWED_INQUIRY_CATEGORIES.has(inquiryCategory)) {
    return { error: 'Please select a valid inquiry category.' };
  }

  if (!subject || subject.length < 2 || subject.length > 250) {
    return { error: 'Please enter a valid subject (2–250 characters).' };
  }

  if (!message || message.length < 10 || message.length > 5000) {
    return { error: 'Please enter a message (at least 10 characters).' };
  }

  return {
    payload: {
      fullName,
      email,
      phone,
      companyName,
      inquiryCategory,
      subject,
      message,
      website,
    },
  };
}

function sanitizeDiagnosticText(
  text: string,
  secret: string,
  scriptUrl: string,
  payload?: LeadPayload
): string {
  let sanitized = text;
  const sensitive = [
    secret,
    scriptUrl,
    payload?.fullName ?? '',
    payload?.email ?? '',
    payload?.phone ?? '',
    payload?.companyName ?? '',
    payload?.subject ?? '',
    payload?.message ?? '',
  ].filter((v) => v.length > 0);

  for (const value of sensitive) {
    sanitized = sanitized.split(value).join('[REDACTED]');
  }

  return sanitized.replace(/https?:\/\/[^\s"'<>]+/gi, '[URL_REDACTED]').slice(0, 500);
}

function isAppsScriptSuccess(data: unknown): boolean {
  if (!data || typeof data !== 'object') {
    return false;
  }
  const record = data as Record<string, unknown>;

  // Treat explicit sheet storage confirmation as success even if email notification failed separately.
  if (record.stored === true || record.sheetSaved === true) {
    return true;
  }

  return (
    record.success === true ||
    record.ok === true ||
    record.status === 'success' ||
    record.result === 'success'
  );
}

/** Secure server-side proxy forwarding verified Contact Us leads to Google Apps Script. */
export async function POST(request: Request) {
  const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const formSecret = process.env.ACUTIX_FORM_SECRET?.trim();

  if (!scriptUrl || !formSecret) {
    return NextResponse.json(
      {
        success: false,
        error: 'Lead collection service is temporarily unavailable. Please contact us directly by email or phone.',
      },
      { status: 503 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json(
      { success: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }

  const rawRecord = rawBody as Record<string, unknown>;

  // Honeypot check: silently accept without forwarding bot submissions.
  if (readTrimmedString(rawRecord.website) !== '') {
    return NextResponse.json({ success: true });
  }

  const { payload, error: validationError } = validateLeadPayload(rawRecord);
  if (!payload) {
    return NextResponse.json(
      { success: false, error: validationError || 'Invalid form fields.' },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), APPS_SCRIPT_TIMEOUT_MS);

  try {
    const upstreamResponse = await fetch(scriptUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        companyName: payload.companyName,
        inquiryCategory: payload.inquiryCategory,
        subject: payload.subject,
        message: payload.message,
        website: payload.website,
        secret: formSecret,
      }),
      redirect: 'follow',
      cache: 'no-store',
      signal: controller.signal,
    });

    const contentType = upstreamResponse.headers.get('content-type') || 'unknown';
    const responseText = await upstreamResponse.text();
    let parsedData: unknown = null;
    try {
      parsedData = responseText ? JSON.parse(responseText) : null;
    } catch {
      parsedData = null;
    }

    if (!upstreamResponse.ok || !isAppsScriptSuccess(parsedData)) {
      console.error('[api/leads] Apps Script failure', {
        upstreamStatus: upstreamResponse.status,
        contentType,
        isJson: parsedData !== null,
        responseSnippet: sanitizeDiagnosticText(responseText, formSecret, scriptUrl, payload),
      });
      return NextResponse.json(
        {
          success: false,
          error: 'Unable to submit your inquiry right now. Please try again shortly.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Inquiry submitted successfully.',
    });
  } catch (err) {
    const isTimeout = err instanceof Error && err.name === 'AbortError';
    const rawMsg = err instanceof Error ? err.message : String(err);
    console.error('[api/leads] Fetch error', {
      type: isTimeout ? 'timeout' : 'network_or_fetch_error',
      name: err instanceof Error ? err.name : 'UnknownError',
      message: sanitizeDiagnosticText(rawMsg, formSecret, scriptUrl, payload),
    });
    return NextResponse.json(
      {
        success: false,
        error: isTimeout
          ? 'The request timed out while submitting your inquiry. Please try again.'
          : 'Unable to submit your inquiry right now. Please try again shortly.',
      },
      { status: isTimeout ? 504 : 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
