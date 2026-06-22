'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useEditorStore, type LayerState } from '@/store/editorStore';
import { tattooVertexShader, tattooFragmentShader } from './TattooShaderMaterial';

const PLANE_SEGMENTS = 128;

function getCoverUvRect(
  imageWidth: number,
  imageHeight: number,
  canvasWidth: number,
  canvasHeight: number,
): THREE.Vector4 {
  if (imageWidth <= 0 || imageHeight <= 0 || canvasWidth <= 0 || canvasHeight <= 0) {
    return new THREE.Vector4(0, 0, 1, 1);
  }
  const imageAspect = imageWidth / imageHeight;
  const canvasAspect = canvasWidth / canvasHeight;
  if (imageAspect > canvasAspect) {
    const visibleWidth = canvasAspect / imageAspect;
    const offsetX = (1 - visibleWidth) / 2;
    return new THREE.Vector4(offsetX, 0, visibleWidth, 1);
  }
  const visibleHeight = imageAspect / canvasAspect;
  const offsetY = (1 - visibleHeight) / 2;
  return new THREE.Vector4(0, offsetY, 1, visibleHeight);
}

function createPlaceholder(): THREE.DataTexture {
  const tex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1, THREE.RGBAFormat);
  tex.needsUpdate = true;
  return tex;
}

function useOptionalTexture(url: string | null): THREE.Texture | null {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const currentRef = useRef<THREE.Texture | null>(null);

  useEffect(() => {
    currentRef.current?.dispose();
    currentRef.current = null;
    if (!url) { setTexture(null); return; }

    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(
      url,
      (tex) => {
        if (cancelled) { tex.dispose(); return; }
        currentRef.current = tex;
        setTexture(tex);
      },
      undefined,
      (err) => console.error('[TattooScene] texture load failed:', url, err),
    );
    return () => {
      cancelled = true;
      currentRef.current?.dispose();
      currentRef.current = null;
    };
  }, [url]);

  return texture;
}

function TattooLayerMesh({
  layer,
  tattooTexture,
  depthTexture,
  skinMaskTexture,
  bodyTexture,
  placeholder,
  canvasWidth,
  canvasHeight,
  zIndex,
  depthStrength,
  perspectiveK,
  contrastBoost,
}: {
  layer: LayerState;
  tattooTexture: THREE.Texture;
  depthTexture: THREE.Texture | null;
  skinMaskTexture: THREE.Texture | null;
  bodyTexture: THREE.Texture | null;
  placeholder: THREE.DataTexture;
  canvasWidth: number;
  canvasHeight: number;
  zIndex: number;
  depthStrength: number;
  perspectiveK: number;
  contrastBoost: number;
}) {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: tattooVertexShader,
      fragmentShader: tattooFragmentShader,
      uniforms: {
        uHeightfield: { value: placeholder },
        uDisplaceAmount: { value: 0 },
        uHeightfieldSize: { value: new THREE.Vector2(512, 512) },
        uDecalTexture: { value: placeholder },
        uSkinMask: { value: placeholder },
        uBodyTexture: { value: placeholder },
        uDecalScale: { value: new THREE.Vector2(0.15, 0.15) },
        uDecalAngle: { value: 0 },
        uDecalPosition: { value: new THREE.Vector2(0, 0) },
        uForeshortenK: { value: 0 },
        uDecalAlpha: { value: 1 },
        uDecalAspect: { value: 1 },
        uContrastGain: { value: 1.3 },
        uCanvasAspect: { value: 1 },
        uUseBlendIf: { value: 0 },
        uBlendIfParams: { value: new THREE.Vector4(0, 0, 200, 255) },
        uCoverUvRect: { value: new THREE.Vector4(0, 0, 1, 1) },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame(() => {
    const u = material.uniforms;
    u.uHeightfield.value = depthTexture ?? placeholder;
    u.uDecalTexture.value = tattooTexture;
    u.uSkinMask.value = skinMaskTexture ?? placeholder;
    u.uBodyTexture.value = bodyTexture ?? placeholder;
    u.uDisplaceAmount.value = depthTexture ? depthStrength : 0;
    u.uForeshortenK.value = depthTexture ? perspectiveK : 0;
    u.uContrastGain.value = contrastBoost;

    u.uUseBlendIf.value = layer.isRealismMode && bodyTexture ? 1 : 0;
    u.uBlendIfParams.value.set(
      layer.shadowFadeStart,
      layer.shadowFadeEnd,
      layer.highlightFadeStart,
      layer.highlightFadeEnd,
    );

    const depthImg = depthTexture?.image as HTMLImageElement | undefined;
    u.uHeightfieldSize.value.set(depthImg?.width ?? 512, depthImg?.height ?? 512);

    u.uDecalPosition.value.set(
      layer.x / canvasWidth - 0.5,
      0.5 - layer.y / canvasHeight,
    );
    u.uDecalScale.value.set(layer.scaleX * 0.3, layer.scaleY * 0.3);
    u.uDecalAngle.value = (layer.rotation * Math.PI) / 180;
    u.uDecalAlpha.value = layer.opacity;

    const tattooImg = tattooTexture.image as HTMLImageElement | undefined;
    u.uDecalAspect.value = tattooImg ? tattooImg.width / tattooImg.height : 1;
    u.uCanvasAspect.value = canvasWidth / canvasHeight;

    const bodyImg = depthTexture?.image as HTMLImageElement | undefined;
    u.uCoverUvRect.value.copy(
      getCoverUvRect(bodyImg?.width ?? canvasWidth, bodyImg?.height ?? canvasHeight, canvasWidth, canvasHeight),
    );
  });

  useEffect(() => () => { material.dispose(); }, [material]);

  return (
    <mesh position={[0, 0, zIndex]}>
      <planeGeometry args={[canvasWidth, canvasHeight, PLANE_SEGMENTS, PLANE_SEGMENTS]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function TattooLayer({
  layer, depthTexture, skinMaskTexture, bodyTexture, placeholder, canvasWidth, canvasHeight, zIndex, depthStrength, perspectiveK, contrastBoost,
}: {
  layer: LayerState;
  depthTexture: THREE.Texture | null;
  skinMaskTexture: THREE.Texture | null;
  bodyTexture: THREE.Texture | null;
  placeholder: THREE.DataTexture;
  canvasWidth: number;
  canvasHeight: number;
  zIndex: number;
  depthStrength: number;
  perspectiveK: number;
  contrastBoost: number;
}) {
  const tattooTexture = useOptionalTexture(layer.imageUrl);
  if (!tattooTexture) return null;
  return (
    <TattooLayerMesh
      layer={layer}
      tattooTexture={tattooTexture}
      depthTexture={depthTexture}
      skinMaskTexture={skinMaskTexture}
      bodyTexture={bodyTexture}
      placeholder={placeholder}
      canvasWidth={canvasWidth}
      canvasHeight={canvasHeight}
      zIndex={zIndex}
      depthStrength={depthStrength}
      perspectiveK={perspectiveK}
      contrastBoost={contrastBoost}
    />
  );
}

export function TattooScene() {
  const canvasWidth = useEditorStore((s) => s.canvasWidth);
  const canvasHeight = useEditorStore((s) => s.canvasHeight);
  const bodyImageUrl = useEditorStore((s) => s.bodyImageUrl);
  const depthMapUrl = useEditorStore((s) => s.depthMapUrl);
  const skinMaskUrl = useEditorStore((s) => s.skinMaskUrl);
  const layers = useEditorStore((s) => s.layers);
  const depthStrength = useEditorStore((s) => s.depthStrength);
  const perspectiveK = useEditorStore((s) => s.perspectiveK);
  const contrastBoost = useEditorStore((s) => s.contrastBoost);

  const depthTexture = useOptionalTexture(depthMapUrl);
  const skinMaskTexture = useOptionalTexture(skinMaskUrl);
  const bodyTexture = useOptionalTexture(bodyImageUrl);

  const placeholder = useMemo(() => createPlaceholder(), []);
  useEffect(() => () => { placeholder.dispose(); }, [placeholder]);

  const sorted = useMemo(() => [...layers].sort((a, b) => a.orderIndex - b.orderIndex), [layers]);

  return (
    <>
      {sorted.map((layer, i) => (
        <TattooLayer
          key={layer.id}
          layer={layer}
          depthTexture={depthTexture}
          skinMaskTexture={skinMaskTexture}
          bodyTexture={bodyTexture}
          placeholder={placeholder}
          canvasWidth={canvasWidth}
          canvasHeight={canvasHeight}
          zIndex={0.01 + i * 0.001}
          depthStrength={depthStrength}
          perspectiveK={perspectiveK}
          contrastBoost={contrastBoost}
        />
      ))}
    </>
  );
}
