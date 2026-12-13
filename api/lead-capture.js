// Serverless Lead-Capture & Clinical Triage Pipeline (/api/lead-capture)
// Merrion Medical & Aesthetic Clinic Ltd [DEMO] (Republic of Ireland)
// 1. Listener (Origin, IP Rate Limit, Honeypot, Idempotency-Key)
// 2. Translator (Sanitization, Validation, Clinical Desk Routing)
// 3. Brain (Supabase Postgres RLS / Upstash Redis Durable Queue + Optional Resend Alert + Demo Fallback)
// 4. Global Error Handler (Structured Log + Optional Alert Webhook)

const ipRateStore = new Map();
const idempotencyStore = new Map();

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;

function sanitizeText(value, maxLength = 250) {
  return String(value || '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function getHeader(headers, name) {
  if (!headers) {
    return '';
  }
  const lower = name.toLowerCase();
  const value = headers[lower] || headers[name] || '';
  return Array.isArray(value) ? value[0] : String(value);
}

function getClientIp(headers) {
  const forwarded = getHeader(headers, 'x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return getHeader(headers, 'x-real-ip') || 'unknown';
}

function checkSameOrigin(headers) {
  const origin = getHeader(headers, 'origin');
  const host = getHeader(headers, 'host');
  if (!origin || !host) {
    return true;
  }
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host;
  } catch {
    return false;
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = ipRateStore.get(ip);
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipRateStore.set(ip, { count: 1, windowStart: now });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function determineRouting(consultationType) {
  switch (consultationType) {
    case 'medical-dermatology':
      return {
        routingQueue: 'MEDICAL_DERMATOLOGY_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'aesthetic-consultation':
      return {
        routingQueue: 'AESTHETIC_PHYSICIAN_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'private-physician':
      return {
        routingQueue: 'PRIVATE_MEDICINE_DESK',
        priority: 'high',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    case 'laser-skin-health':
      return {
        routingQueue: 'LASER_DIAGNOSTICS_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
    default:
      return {
        routingQueue: 'CONTINUITY_RECEPTION_DESK',
        priority: 'standard',
        responseSla: 'Within 2 working hours [DEMO SLA]',
      };
  }
}

async function triggerErrorAlert(context, error) {
  const webhookUrl = process.env.ALERT_WEBHOOK_URL;
  console.error('[clinic-lead-capture-error]', {
    context,
    message: error?.message || 'Unknown error',
    timestamp: new Date().toISOString(),
  });
  if (!webhookUrl) {
    return;
  }
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service: 'merrion-clinic-lead-capture',
        context,
        error: error?.message || 'Unknown error',
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (webhookErr) {
    console.error('[alert-webhook-failed]', webhookErr?.message);
  }
}

async function persistAndDispatchLead(record) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  const resendKey = process.env.RESEND_API_KEY;

  let mode = 'demo-fallback';

  if (supabaseUrl && supabaseKey) {
    const dbRes = await fetch(`${supabaseUrl}/rest/v1/clinic_consultation_requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        reference_id: record.referenceId,
        idempotency_key: record.idempotencyKey,
        routing_queue: record.routingQueue,
        priority: record.priority,
        full_name: record.fullName,
        email: record.email,
        phone: record.phone,
        consultation_type: record.consultationType,
        preferred_window: record.preferredWindow,
        patient_status: record.patientStatus,
        general_notes: record.generalNotes,
        gdpr_consent: record.gdprConsent,
        reminder_opt_in: record.reminderOptIn,
        marketing_opt_in: record.marketingOptIn,
      }),
    });
    if (!dbRes.ok) {
      throw new Error(`Supabase persistence returned HTTP ${dbRes.status}`);
    }
    mode = 'supabase-postgres';
  } else if (upstashUrl && upstashToken) {
    const queueRes = await fetch(`${upstashUrl}/rpush/clinic_consultation_queue`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${upstashToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([JSON.stringify(record)]),
    });
    if (!queueRes.ok) {
      throw new Error(`Upstash Redis queue returned HTTP ${queueRes.status}`);
    }
    mode = 'upstash-durable-queue';
  }

  if (resendKey && process.env.LEAD_FROM_EMAIL && process.env.LEAD_TO_EMAIL) {
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL,
        to: [process.env.LEAD_TO_EMAIL],
        subject: `[${record.routingQueue}] ${record.referenceId} (${record.consultationType})`,
        text: `Clinic Consultation Request ${record.referenceId}\nPatient: ${record.fullName}\nPhone: ${record.phone}\nEmail: ${record.email}\nType: ${record.consultationType}\nWindow: ${record.preferredWindow}\nStatus: ${record.patientStatus}`,
      }),
    });
    if (!mailRes.ok) {
      await triggerErrorAlert('transactional-email-dispatch', new Error(`HTTP ${mailRes.status}`));
    }
  }

  return mode;
}

export async function handleLeadCapture({ headers, body }) {
  try {
    // 1. Listener: Same-Origin verification
    if (!checkSameOrigin(headers)) {
      return {
        status: 403,
        payload: { error: 'Cross-origin request rejected.' },
      };
    }

    // 2. Listener: IP Rate Limiting
    const clientIp = getClientIp(headers);
    if (!checkRateLimit(clientIp)) {
      return {
        status: 429,
        payload: {
          error:
            'Too many requests received from this connection. Please wait a few minutes or phone +353 1 555 0162 directly.',
        },
      };
    }

    // 3. Listener: Honeypot trap (silent 200 OK on bot fill)
    if (body && typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
      return {
        status: 200,
        payload: {
          ok: true,
          referenceId: 'MM-ACCEPTED',
          routingQueue: 'CONTINUITY_RECEPTION_DESK',
          responseSla: 'Within 2 working hours [DEMO SLA]',
          fullName: 'Patient',
          mode: 'demo-fallback',
        },
      };
    }

    // 4. Listener: Idempotency-Key deduplication
    const idempotencyKey = sanitizeText(getHeader(headers, 'idempotency-key'), 100);
    if (idempotencyKey && idempotencyStore.has(idempotencyKey)) {
      return {
        status: 200,
        payload: idempotencyStore.get(idempotencyKey),
      };
    }

    // 5. Translator: Server-side sanitization & validation
    const fullName = sanitizeText(body?.fullName, 120);
    const email = sanitizeText(body?.email, 160).toLowerCase();
    const phone = sanitizeText(body?.phone, 40);
    const consultationType = sanitizeText(body?.consultationType || 'medical-dermatology', 60);
    const patientStatus = sanitizeText(body?.patientStatus || 'new-patient', 40);
    const preferredWindow = sanitizeText(body?.preferredWindow || 'morning', 40);
    const generalNotes = sanitizeText(body?.generalNotes || '', 600);
    const gdprConsent = Boolean(body?.gdprConsent);
    const reminderOptIn = Boolean(body?.reminderOptIn);
    const marketingOptIn = Boolean(body?.marketingOptIn);

    const fieldErrors = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Please provide a valid email address.';
    }
    if (phone.replace(/[^0-9+]/g, '').length < 7) {
      fieldErrors.phone = 'Please provide a valid Irish telephone number.';
    }
    if (!gdprConsent) {
      fieldErrors.gdprConsent = 'Privacy Policy acknowledgement is required under EU GDPR.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      return {
        status: 400,
        payload: {
          error: 'Please review the highlighted required fields below.',
          fieldErrors,
        },
      };
    }

    const routing = determineRouting(consultationType);
    const referenceId = `MM-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const record = {
      referenceId,
      idempotencyKey: idempotencyKey || null,
      fullName,
      email,
      phone,
      consultationType,
      patientStatus,
      preferredWindow,
      generalNotes,
      gdprConsent,
      reminderOptIn,
      marketingOptIn,
      ...routing,
      receivedAt: new Date().toISOString(),
    };

    // 6. Brain: Durable queue persistence & optional transactional alert
    const mode = await persistAndDispatchLead(record);

    const responsePayload = {
      ok: true,
      referenceId: record.referenceId,
      routingQueue: record.routingQueue,
      priority: record.priority,
      responseSla: record.responseSla,
      fullName: record.fullName,
      mode,
    };

    if (idempotencyKey) {
      idempotencyStore.set(idempotencyKey, responsePayload);
    }

    return {
      status: 201,
      payload: responsePayload,
    };
  } catch (error) {
    await triggerErrorAlert('clinic-lead-capture-handler', error);
    return {
      status: 500,
      payload: {
        error:
          'We could not complete your booking request automatically. Please phone Merrion Square reception on +353 1 555 0162.',
      },
    };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const result = await handleLeadCapture({ headers: req.headers, body });
  res.status(result.status).json(result.payload);
}
