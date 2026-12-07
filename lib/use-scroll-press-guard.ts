import { useEffect } from 'react';
import { Platform } from 'react-native';

export const pressGuardRootId = 'meal-app-press-root';

export function installScrollPressGuard(root: HTMLElement) {
  const document = root.ownerDocument;
  let gesture: {
    pointerId: number;
    path: EventTarget[];
    held: boolean;
    cancelled: boolean;
  } | undefined;

  function onPointerDown(event: PointerEvent) {
    if (!event.isPrimary) {
      if (gesture?.held) {
        gesture.cancelled = true;
      }
      return;
    }

    const path = event.composedPath();
    gesture = event.button === 0 && path.includes(root)
      ? { pointerId: event.pointerId, path, held: true, cancelled: false }
      : undefined;
  }

  function onPointerUp(event: PointerEvent) {
    if (gesture?.pointerId === event.pointerId) {
      gesture.held = false;
    }
  }

  function onPointerCancel(event: PointerEvent) {
    if (gesture?.pointerId === event.pointerId) {
      gesture.held = false;
      gesture.cancelled = true;
    }
  }

  function onWheel(event: WheelEvent) {
    if (gesture?.held && event.composedPath().includes(root)) {
      gesture.cancelled = true;
    }
  }

  function onScroll(event: Event) {
    if (gesture?.held && event.target && gesture.path.includes(event.target)) {
      gesture.cancelled = true;
    }
  }

  function onClick(event: MouseEvent) {
    if (!event.composedPath().includes(root)) {
      return;
    }

    // Keyboard and assistive technology can activate controls without a pointer.
    const fromPointer = event.detail > 0 || ('pointerType' in event && !!event.pointerType);
    if (event.button !== 0 || (fromPointer && gesture?.cancelled)) {
      event.preventDefault();
      event.stopPropagation();
    }
    if (fromPointer) {
      gesture = undefined;
    }
  }

  // React Native Web dispatches onPress from the browser click even after
  // scroll has terminated its responder. Filter that click before it bubbles.
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('pointerup', onPointerUp, true);
  document.addEventListener('pointercancel', onPointerCancel, true);
  document.addEventListener('wheel', onWheel, { capture: true, passive: true });
  document.addEventListener('scroll', onScroll, { capture: true, passive: true });
  document.addEventListener('click', onClick, true);

  return () => {
    document.removeEventListener('pointerdown', onPointerDown, true);
    document.removeEventListener('pointerup', onPointerUp, true);
    document.removeEventListener('pointercancel', onPointerCancel, true);
    document.removeEventListener('wheel', onWheel, true);
    document.removeEventListener('scroll', onScroll, true);
    document.removeEventListener('click', onClick, true);
  };
}

export function useScrollPressGuard() {
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const root = document.getElementById(pressGuardRootId);
      if (root) {
        return installScrollPressGuard(root);
      }
    }
  }, []);
}
