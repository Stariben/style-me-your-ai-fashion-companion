import { createClientFromRequest } from 'npm:@base44/sdk@0.8.54';
import { sha256 } from '../../shared/brand.ts';
import { productOut, runTryOn } from '../../shared/tryon.ts';

// Public endpoint of the website widget: no account. Cost is capped by the brand's monthly quota
// and an hourly limit per visitor.
export default async function (req: Request) {
  try {
    const base44 = createClientFromRequest(req);
    const db = base44.asServiceRole.entities;
    const body = await req.json().catch(() => ({}));

    const key = String(body.key || '');
    const brand = /^wg_[a-f0-9]{32}$/.test(key) ? (await db.Brand.filter({ widget_key: key }, { limit: 1 })).items[0] : null;
    if (!brand || brand.approval_status !== 'approved') return Response.json({ error: 'unavailable' }, { status: 404 });

    if (body.action === 'products') {
      const r = await db.BrandProduct.filter(
        { brand_id: brand.id, available: true },
        { sort: 'title', limit: 24, ...(body.cursor ? { cursor: String(body.cursor) } : {}) },
      );
      return Response.json({ brand: brand.name, products: r.items.map(productOut), next_cursor: r.next_cursor || null });
    }

    if (body.action === 'tryon') {
      const photo = String(body.photo || '');
      if (body.consent !== true || !photo.startsWith('data:')) return Response.json({ error: 'bad_image' }, { status: 400 });
      // Only the edge-set header is trusted: X-Forwarded-For can be forged by the caller
      const ip = req.headers.get('cf-connecting-ip');
      if (!ip) {
        console.error('widget tryon refused: cf-connecting-ip header missing');
        return Response.json({ error: 'too_many' }, { status: 429 });
      }
      const r = await runTryOn(base44, brand, String(body.productId || ''), photo, await sha256(`${brand.id}:${ip}`));
      if (r.code === 'done') return Response.json({ resultUrl: r.resultUrl });
      return Response.json({ error: r.code }, { status: r.httpStatus });
    }

    return Response.json({ error: 'unknown_action' }, { status: 400 });
  } catch (error) {
    console.error('widget error:', error);
    return Response.json({ error: 'failed' }, { status: 500 });
  }
}