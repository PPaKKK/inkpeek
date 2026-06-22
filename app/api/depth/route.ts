import Replicate from 'replicate';

// Serverless depth-estimation proxy. The browser POSTs a body image here; this
// function (holding the secret REPLICATE_API_TOKEN) runs Depth Anything V2 on
// Replicate and returns the depth map as base64. Keeps the key off the client.

export const runtime = 'nodejs';
export const maxDuration = 60; // allow for Replicate cold start (~30s)

const MODEL =
  'chenxwh/depth-anything-v2:b239ea33cff32bb7abb5db39ffe9a09c14cbc2894331d1ef66fe096eed88ebd4' as const;

/* eslint-disable @typescript-eslint/no-explicit-any */
async function resolveOutputUrl(output: any): Promise<string | null> {
  if (!output) return null;
  if (typeof output === 'string') return output;
  if (Array.isArray(output)) return resolveOutputUrl(output[0]);
  // This model returns { grey_depth, color_depth }; we want the grayscale map
  // (bright = near), which matches the heightfield the shader expects.
  if (output.grey_depth) return resolveOutputUrl(output.grey_depth);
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
    return Response.json({ error: `Depth estimation failed: ${msg}` }, { status: 502 });
  }

  const url = await resolveOutputUrl(output);
  if (!url) {
    return Response.json({ error: 'Depth model returned no output' }, { status: 502 });
  }

  let depthB64: string;
  try {
    const depthRes = await fetch(url);
    if (!depthRes.ok) throw new Error(`fetch depth image ${depthRes.status}`);
    depthB64 = Buffer.from(await depthRes.arrayBuffer()).toString('base64');
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return Response.json({ error: `Could not retrieve depth map: ${msg}` }, { status: 502 });
  }

  return Response.json({ depth_b64: depthB64 });
}
