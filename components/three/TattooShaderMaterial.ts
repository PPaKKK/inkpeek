export const tattooVertexShader = /* glsl */ `
varying vec2 vUv;
varying vec3 vSurfaceNormal;

uniform sampler2D uHeightfield;
uniform float uDisplaceAmount;
uniform vec2 uHeightfieldSize;
uniform vec4 uCoverUvRect;

void main() {
  vUv = uv;
  vec2 coverUv = uCoverUvRect.xy + uv * uCoverUvRect.zw;

  vec2 texel = 1.0 / uHeightfieldSize;

  float hCenter = texture2D(uHeightfield, coverUv).r;
  float hLeft   = texture2D(uHeightfield, coverUv - vec2(texel.x, 0.0)).r;
  float hRight  = texture2D(uHeightfield, coverUv + vec2(texel.x, 0.0)).r;
  float hDown   = texture2D(uHeightfield, coverUv - vec2(0.0, texel.y)).r;
  float hUp     = texture2D(uHeightfield, coverUv + vec2(0.0, texel.y)).r;

  float dhdx = (hRight - hLeft) * uDisplaceAmount;
  float dhdy = (hUp    - hDown) * uDisplaceAmount;
  vec3 tangentX = vec3(2.0 * texel.x, 0.0, dhdx);
  vec3 tangentY = vec3(0.0, 2.0 * texel.y, dhdy);
  vSurfaceNormal = normalize(cross(tangentX, tangentY));

  vec3 pos = position;
  pos.z += hCenter * uDisplaceAmount;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

export const tattooFragmentShader = /* glsl */ `
varying vec2 vUv;

uniform sampler2D uDecalTexture;
uniform sampler2D uSkinMask;
uniform sampler2D uHeightfield;
uniform sampler2D uBodyTexture;

uniform vec2 uDecalPosition;
uniform vec2 uDecalScale;
uniform float uDecalAngle;
uniform float uDecalAlpha;
uniform float uDecalAspect;

uniform float uCanvasAspect;
uniform float uForeshortenK;
uniform float uContrastGain;
uniform float uUseBlendIf;       // 0 or 1
uniform vec4 uBlendIfParams;     // A, B, C, D on 0..255 range
uniform vec4 uCoverUvRect;

void main() {
  vec2 coverUv = uCoverUvRect.xy + vUv * uCoverUvRect.zw;

  vec2 uvc = vUv - 0.5;

  vec2 uvAspect = vec2(uvc.x * uCanvasAspect, uvc.y);
  vec2 posAspect = vec2(uDecalPosition.x * uCanvasAspect, uDecalPosition.y);

  float height = texture2D(uHeightfield, coverUv).r;
  float foreshorten = 1.0 / (1.0 + uForeshortenK * height);
  vec2 uvWarped = uvAspect * foreshorten;

  vec2 uvLocal = uvWarped - posAspect;

  float ca = cos(uDecalAngle);
  float sa = sin(uDecalAngle);
  vec2 uvRotated = vec2(
    uvLocal.x * ca - uvLocal.y * sa,
    uvLocal.x * sa + uvLocal.y * ca
  );

  vec2 uvScaled = vec2(
    uvRotated.x * uDecalAspect / uCanvasAspect,
    uvRotated.y
  );
  vec2 uvDecal = vec2(
    uvScaled.x / uDecalScale.x,
    uvScaled.y / uDecalScale.y
  ) + 0.5;

  vec4 decal = vec4(0.0);
  if (all(greaterThanEqual(uvDecal, vec2(0.0))) && all(lessThanEqual(uvDecal, vec2(1.0)))) {
    decal = texture2D(uDecalTexture, uvDecal);
  }
  decal.a *= uDecalAlpha;

  decal.rgb = clamp((decal.rgb - 0.5) * uContrastGain + 0.5, 0.0, 1.0);

  float skinAlpha = texture2D(uSkinMask, coverUv).a;
  float maskWeight = smoothstep(0.0, 0.3, skinAlpha);

  // --- Blend If (Photoshop "Underlying Layer") ---
  // Fade the tattoo where the skin beneath is too dark (shadows) or too bright
  // (highlights), so ink reads as absorbed into the surface.
  float blendIfFactor = 1.0;
  if (uUseBlendIf > 0.5) {
    vec3 body = texture2D(uBodyTexture, coverUv).rgb;
    float luminance = dot(body, vec3(0.2126, 0.7152, 0.0722)) * 255.0;

    float shadowFadeStart = uBlendIfParams.x;     // A
    float shadowFadeEnd = uBlendIfParams.y;       // B
    float highlightFadeStart = uBlendIfParams.z;  // C
    float highlightFadeEnd = uBlendIfParams.w;    // D

    float shadowFactor = (shadowFadeEnd > shadowFadeStart)
      ? smoothstep(shadowFadeStart, shadowFadeEnd, luminance)
      : step(shadowFadeStart, luminance);

    float highlightFactor = (highlightFadeEnd > highlightFadeStart)
      ? (1.0 - smoothstep(highlightFadeStart, highlightFadeEnd, luminance))
      : (1.0 - step(highlightFadeStart, luminance));

    blendIfFactor = shadowFactor * highlightFactor;
  }

  float finalAlpha = decal.a * maskWeight * blendIfFactor;

  gl_FragColor = vec4(decal.rgb, finalAlpha);
}
`;
