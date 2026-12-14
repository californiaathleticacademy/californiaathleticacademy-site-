// POST /api/stripe-webhook
// Stripe sends a signed event here when a checkout.session completes.
// We parse the client_reference_id to find which session slot was purchased
// and decrement that KV counter automatically.
//
// client_reference_id format: "{slug}|{sessionId}|{firstName lastName}"
// e.g. "coed-nov-16|s1|Jane Smith"
//
// Required env vars (Vercel dashboard → Settings → Environment Variables):
//   STRIPE_WEBHOOK_SECRET  — from Stripe dashboard → Webhooks → signing secret
//   KV_REST_API_URL        — already set (used by /api/spots)
//   KV_REST_API_TOKEN      — already set (used by /api/spots)

import Stripe from 'stripe';
import { kv } from '@vercel/kv';
import { Resend } from 'resend';

// Vercel parses the body by default; we need the raw bytes to verify the signature.
export const config = { api: { bodyParser: false } };

const VALID_SESSIONS = new Set(['s1', 's2']);

// Decode base64url-encoded registration payload from client_reference_id
function parseRefId(refId) {
  try {
    // Try new base64 JSON format first
    const padded = refId.replace(/-/g, '+').replace(/_/g, '/');
    const pad = padded.length % 4 ? '='.repeat(4 - padded.length % 4) : '';
    const json = Buffer.from(padded + pad, 'base64').toString('utf8');
    const data = JSON.parse(json);
    if (data.slug && data.sessionId) return data;
  } catch {}
  // Pipe-delimited format: monthly-program|sessionId|name|email|grade|school|phone|typeOrBalanceDue
  const parts = refId.split('|');
  if (parts.length >= 2) {
    const sessionId = parts[1];
    const sessionLabel = sessionId === 's2'
      ? 'Session 2: High School Division (12:00 PM – 2:00 PM)'
      : 'Session 1: Grades 4th–8th (10:00 AM – 12:00 PM)';
    // parts[7] is 'full' for full checkout, or '$X.XX' balance for rsvp
    const last = parts[7] || '';
    const isFullPayment = last === 'full';
    return {
      slug:         parts[0],
      sessionId,
      sessionLabel,
      name:         parts[2] || '',
      email:        parts[3] || '',
      grade:        parts[4] || '',
      school:       parts[5] || '',
      phone:        parts[6] || '',
      balanceDue:   isFullPayment ? '' : last,
      type:         isFullPayment ? 'full' : 'rsvp_deposit',
      eventName:    'Monthly Program',
      displayDate:  'Every Sunday · Starting November 15th',
      legacy: true,
    };
  }
  return null;
}

async function sendRegistrationEmail(reg) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const isRsvp = reg.type === 'rsvp_deposit';
  const paymentLabel = isRsvp
    ? `RSVP Deposit Paid ✓ — Balance of ${reg.balanceDue || '$159.20'} due at first session`
    : 'Payment Confirmed ✓';
  const subject = isRsvp
    ? `New Monthly Program RSVP — ${reg.name}`
    : `New ${reg.eventName || reg.slug} Registration — ${reg.name}`;
  const html = `
    <h2 style="color:#0C2340;font-family:Arial,sans-serif">New Registration (${paymentLabel})</h2>
    <p style="font-family:Arial,sans-serif"><strong>Event:</strong> ${reg.eventName || reg.slug}${reg.displayDate ? ' — ' + reg.displayDate : ''}</p>
    <p style="font-family:Arial,sans-serif"><strong>Athlete:</strong> ${reg.name}</p>
    <p style="font-family:Arial,sans-serif"><strong>Session:</strong> ${reg.sessionLabel || reg.sessionId}</p>
    ${reg.grade ? `<p style="font-family:Arial,sans-serif"><strong>Grade:</strong> ${reg.grade}</p>` : ''}
    ${reg.school ? `<p style="font-family:Arial,sans-serif"><strong>School:</strong> ${reg.school}</p>` : ''}
    ${reg.email ? `<p style="font-family:Arial,sans-serif"><strong>Parent Email:</strong> ${reg.email}</p>` : ''}
    ${reg.phone ? `<p style="font-family:Arial,sans-serif"><strong>Parent Phone:</strong> ${reg.phone}</p>` : ''}
  `;
  await resend.emails.send({
    from: 'California Athletic Academy <noreply@californiaathleticacademy.com>',
    to: 'qcarr@rowlandschools.org',
    subject,
    html,
  });
}

async function sendPaymentLinkEmail(session) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const d = session.customer_details || {};
  const amount = typeof session.amount_total === 'number'
    ? `$${(session.amount_total / 100).toFixed(2)}`
    : 'unknown';
  const label = session.metadata?.caa_type || 'Payment Link';
  const row = (k, v) => v ? `<p style="font-family:Arial,sans-serif"><strong>${k}:</strong> ${esc(v)}</p>` : '';
  await resend.emails.send({
    from: 'California Athletic Academy <noreply@californiaathleticacademy.com>',
    to: 'qcarr@rowlandschools.org',
    subject: `New Payment — ${d.name || d.email || 'Unknown'} (${amount})`,
    html: `
      <h2 style="color:#0C2340;font-family:Arial,sans-serif">New Payment Received ✓</h2>
      ${row('Name', d.name)}
      ${row('Email', d.email)}
      ${row('Phone', d.phone)}
      ${row('Amount paid', amount)}
      ${row('Type', label)}
    `,
  });
}

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', chunk => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const rawBody = await getRawBody(req);

  let event;
  if (webhookSecret) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' });
      const sig = req.headers['stripe-signature'];
      event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message);
      // Return 400 only on signature mismatch (legitimate security rejection)
      return res.status(400).json({ error: `Webhook Error: ${err.message}` });
    }
  } else {
    // Secret not yet configured — parse the body unverified so Stripe gets a 200
    // and stops retrying. Add STRIPE_WEBHOOK_SECRET to Vercel env vars ASAP.
    console.error('STRIPE_WEBHOOK_SECRET not set — processing webhook without signature verification');
    try {
      event = JSON.parse(rawBody.toString('utf8'));
    } catch {
      return res.status(200).json({ received: true, action: 'parse_error' });
    }
  }

  // Only act on completed checkouts
  if (event.type !== 'checkout.session.completed') {
    return res.status(200).json({ received: true, action: 'ignored' });
  }

  const stripeSession = event.data.object;
  const refId = stripeSession.client_reference_id || '';

  const reg = parseRefId(refId);
  const sessionId = reg?.sessionId;

  // --- Send confirmation email ---
  if (reg) {
    try {
      await sendRegistrationEmail(reg);
      console.log(`Confirmation email sent for ${reg.name} (${sessionId})`);
    } catch (emailErr) {
      // Don't fail the webhook if email fails — log and continue
      console.error('Email send failed:', emailErr.message);
    }
  } else {
    // Payment Link checkouts carry no client_reference_id — email from Stripe's customer details
    console.log(`Webhook: no client_reference_id ("${refId}") — sending payment-link notification`);
    try {
      await sendPaymentLinkEmail(stripeSession);
    } catch (emailErr) {
      console.error('Payment-link email send failed:', emailErr.message);
    }
  }

  // --- Decrement spot counter ---
  if (!sessionId || !VALID_SESSIONS.has(sessionId)) {
    console.log(`No valid session ID in ref: "${refId}" — skipping KV decrement`);
    return res.status(200).json({ received: true, action: 'email_only', refId });
  }

  const kvKey = `spots:${sessionId}`;

  try {
    const current = await kv.hgetall(kvKey);
    const available = parseInt(current?.available ?? 64);

    if (available <= 0) {
      console.warn(`Session ${sessionId} already at 0 spots — no decrement`);
      return res.status(200).json({ received: true, action: 'already_full', sessionId });
    }

    const newAvailable = available - 1;
    await kv.hset(kvKey, { available: newAvailable, open: newAvailable > 0 });

    console.log(`Spot decremented: ${sessionId} → ${newAvailable} remaining`);
    return res.status(200).json({ received: true, action: 'decremented', sessionId, newAvailable });

  } catch (err) {
    console.error(`KV decrement failed for ${sessionId}:`, err.message);
    return res.status(200).json({ received: true, action: 'kv_error', error: err.message });
  }
}
