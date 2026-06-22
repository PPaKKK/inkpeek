import Replicate from 'replicate';

// Serverless tattoo background removal. The browser POSTs an image; this
// function (holding the secret REPLICATE_API_TOKEN) runs background removal on
// Replicate and returns the cutout as base64. Moved off-device because the
// on-device model OOM-crashed iOS Safari.

export const runtime = 'nodejs';
export const maxDuration = 60; // allow for occasional Replicate cold start

const MODEL =
  '851-labs/background-remover:a029dff38972b5fda4ec5d75d7d1cd25aeff621d2cf4946a41055d7db66b80bc' as const;

/* eslint-disable @typescript-eslint/no-explicit-any */
async function resolveOutputUrl(output: any): Promise<string | null> {
  if (!output) return null;
  if (typeof output === 'string') return output;
  if (Array.isArray(output)) return resolveOutputUrl(output[0]);
  if (typeof output.url === 'function') {
    const u = output.url();
    return typeof u === 'string' ? u : u?.href ?? null;
  }
  if (typeof output.url === 'string') return output.url;
  return null;
}

export async function POST(req: Request) {
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token) {
    return Response.json({ error: 'REPLICATE_API_TOKEN is not configured' }, { status: 500 });
  }

  let image: unknown;
  try {
    const form = await req.formData();
    image = form.get('image');
  } catch {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }
  if (!(image instanceof Blob)) {
    return Response.json({ error: 'No image provided' }, { status: 400 });
  }

  const buf = Buffer.from(await image.arrayBuffer());
  const dataUri = `data:${image.type || 'image/png'};base64,${buf.toString('base64')}`;

  const replicate = new Replicate({ auth: token });

  let output: unknown;
  try {
    output = await replicate.run(MODEL, { input: { image: dataUri } });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return Response.json({ error: `Background removal failed: ${msg}` }, { status: 502 });
  }

  const url = await resolveOutputUrl(output);
  if (!url) {
    return Response.json({ error: 'Background remover returned no output' }, { status: 502 });
  }

  let cutoutB64: string;
  try {
    const cutoutRes = await fetch(url);
    if (!cutoutRes.ok) throw new Error(`fetch cutout ${cutoutRes.status}`);
    cutoutB64 = Buffer.from(await cutoutRes.arrayBuffer()).toString('base64');
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return Response.json({ error: `Could not retrieve cutout: ${msg}` }, { status: 502 });
  }

  return Response.json({ cutout_b64: cutoutB64 });
}
