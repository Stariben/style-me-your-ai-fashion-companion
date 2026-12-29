import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';
import Stripe from 'npm:stripe@14.21.0';
import { grantSessionCredits } from '../../shared/grantCredits.ts';

const PACKS = {
  pack10: { priceId: 'price_1UOHOpE9v6SxdgVst7bz6PTu', credits: 10 },
  pack50: { priceId: 'price_1UOHUFE9v6SxdgVsOUw8RAuD', credits: 50 },
};

Deno.serve(async (req) => {
  try {
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY"));
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const { packId, successUrl, cancelUrl, action, sessionId, waiverAccepted, waiverLang } = await req.json();

    // Post-payment confirmation: verify the session with Stripe and grant credits once (idempotent with the webhook)
    if (action === 'confirm') {
      if (typeof sessionId !== 'string' || !sessionId.startsWith('cs_')) {
        return Response.json({ error: 'Session invalide' }, { status: 400 });
      }
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.metadata?.user_email !== user.email) {
        return Response.json({ error: 'Forbidden' }, { status: 403 });
      }
      const result = await grantSessionCredits(base44, session);
      return Response.json({ result, paid: session.payment_status === 'paid' });
    }

    const pack = PACKS[packId];
    if (!pack) return Response.json({ error: 'Pack invalide' }, { status: 400 });

    // Anti Open-Redirect: only allow same-origin HTTPS URLs
    // Server-side allowlist, independent of the client-controlled Origin header
    const ALLOWED_HOSTS = [
      'style-me-your-ai-fashion-companio-2945c724.base44.app',
      'styleia.app',
      'www.styleia.app',
    ];
    const isAllowed = (u) => {
      try {
        const parsed = new URL(u);
        if (parsed.protocol !== 'https:') return false;
        return ALLOWED_HOSTS.includes(parsed.hostname) ||
          parsed.hostname === `preview-sandbox--${Deno.env.get("BASE44_APP_ID")}.base44.app`;
      } catch {
        return false;
      }
    };
    if (!isAllowed(successUrl) || !isAllowed(cancelUrl)) {
      return Response.json({ error: 'URLs de redirection invalides' }, { status: 400 });
    }

    if (waiverAccepted !== true) {
      return Response.json({ error: 'Renonciation au droit de rétractation requise' }, { status: 400 });
    }
    const acceptedAt = new Date().toISOString();

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: pack.priceId, quantity: 1 }],
      mode: 'payment',
      success_url: `${successUrl}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl,
      customer_email: user.email,
      metadata: {
        base44_app_id: Deno.env.get("BASE44_APP_ID"),
        user_email: user.email,
        pack_id: packId,
        credits: String(pack.credits),
        withdrawal_waiver_at: acceptedAt,
      },
    });

    await base44.asServiceRole.entities.WithdrawalWaiver.create({
      user_id: user.id,
      user_email: user.email,
      pack_id: packId,
      session_id: session.id,
      accepted_at: acceptedAt,
      text_lang: ['fr', 'en', 'es', 'ru', 'zh', 'pt'].includes(waiverLang) ? waiverLang : 'fr',
      ip: (req.headers.get('x-forwarded-for') || '').split(',')[0].trim().slice(0, 45),
    });

    return Response.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    return Response.json({ error: 'Erreur lors de la création du paiement' }, { status: 500 });
  }
});