'use client';

import { useRef, useEffect } from 'react';
import { useEditorStore } from '@/store/editorStore';

interface DragState {
  active: boolean;
  pointerId: number;
  startX: number;
  startY: number;
  layerStartX: number;
  layerStartY: number;
}

interface PinchState {
  active: boolean;
  initialDistance: number;
  initialAngle: number;
  layerStartScaleX: number;
  layerStartScaleY: number;
  layerStartRotation: number;
}

function touchDistance(a: Touch, b: Touch): number {
  const dx = b.clientX - a.clientX;
  const dy = b.clientY - a.clientY;
  return Math.sqrt(dx * dx + dy * dy);
}

function touchAngleDeg(a: Touch, b: Touch): number {
  return Math.atan2(b.clientY - a.clientY, b.clientX - a.clientX) * (180 / Math.PI);
}

export function useCanvasGestures(
  containerRef: React.RefObject<HTMLDivElement | null>,
  canvasScale = 1,
) {
  const store = useEditorStore;

  const dragRef = useRef<DragState>({
    active: false,
    pointerId: -1,
    startX: 0,
    startY: 0,
    layerStartX: 0,
    layerStartY: 0,
  });

  const pinchRef = useRef<PinchState>({
    active: false,
    initialDistance: 0,
    initialAngle: 0,
    layerStartScaleX: 1,
    layerStartScaleY: 1,
    layerStartRotation: 0,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const canvas = el.querySelector('canvas');
    if (!canvas) return;

    const getSelectedLayer = () => {
      const { selectedId, layers } = store.getState();
      if (!selectedId) return null;
      return layers.find((l) => l.id === selectedId) ?? null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const layer = getSelectedLayer();
      if (!layer) return;
      const d = dragRef.current;
      d.active = true;
      d.pointerId = e.pointerId;
      d.startX = e.clientX;
      d.startY = e.clientY;
      d.layerStartX = layer.x;
      d.layerStartY = layer.y;
    };

    const onPointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      const layer = getSelectedLayer();
      if (!layer) return;
      store.getState().updateLayer(layer.id, {
        x: d.layerStartX + (e.clientX - d.startX) / canvasScale,
        y: d.layerStartY + (e.clientY - d.startY) / canvasScale,
      });
    };

    const onPointerUp = (e: PointerEvent) => {
      const d = dragRef.current;
      if (d.pointerId === e.pointerId) {
        d.active = false;
        d.pointerId = -1;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      dragRef.current.active = false;
      dragRef.current.pointerId = -1;

      let layer = getSelectedLayer();
      if (!layer) {
        const { layers, selectLayer } = store.getState();
        if (layers.length === 0) return;
        const top = [...layers].sort((a, b) => b.orderIndex - a.orderIndex)[0];
        selectLayer(top.id);
        layer = top;
      }

      const p = pinchRef.current;
      p.active = true;
      p.initialDistance = touchDistance(e.touches[0], e.touches[1]);
      p.initialAngle = touchAngleDeg(e.touches[0], e.touches[1]);
      p.layerStartScaleX = layer.scaleX;
      p.layerStartScaleY = layer.scaleY;
      p.layerStartRotation = layer.rotation;
      e.preventDefault();
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 2) return;
      const p = pinchRef.current;
      if (!p.active || p.initialDistance === 0) return;
      const layer = getSelectedLayer();
      if (!layer) return;

      const dist = touchDistance(e.touches[0], e.touches[1]);
      const angle = touchAngleDeg(e.touches[0], e.touches[1]);
      const scaleFactor = dist / p.initialDistance;
      const angleDelta = angle - p.initialAngle;

      store.getState().updateLayer(layer.id, {
        scaleX: p.layerStartScaleX * scaleFactor,
        scaleY: p.layerStartScaleY * scaleFactor,
        rotation: p.layerStartRotation + angleDelta,
      });
      e.preventDefault();
    };

    const onTouchEnd = () => {
      pinchRef.current.active = false;
      pinchRef.current.initialDistance = 0;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('touchstart', onTouchStart, { passive: false });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd);

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
  }, [canvasScale, containerRef, store]);
}
