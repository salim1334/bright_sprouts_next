'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type ParallaxKeyframe = {
  scroll: number;
  translateY: number;
  translateX: number;
  opacity: number;
};

function parseSkrollrAttributes(el: HTMLElement): ParallaxKeyframe[] {
  const raw: ParallaxKeyframe[] = [];

  for (const attr of Array.from(el.attributes)) {
    if (!attr.name.startsWith('data-')) continue;

    const key = attr.name.slice(5);
    let scroll = 0;
    if (key === '0') scroll = 0;
    else if (key === '100') scroll = 100;
    else if (key === 'center-bottom') scroll = 55;
    else continue;

    const value = attr.value;
    const tyMatch = value.match(/translatey\((-?\d+(?:\.\d+)?)%\)/i);
    const txMatch = value.match(/translatex\((-?\d+(?:\.\d+)?)px\)/i);
    const opMatch = value.match(/opacity:\s*([\d.]+)/i);

    raw.push({
      scroll,
      translateY: tyMatch ? parseFloat(tyMatch[1]) : NaN,
      translateX: txMatch ? parseFloat(txMatch[1]) : NaN,
      opacity: opMatch ? parseFloat(opMatch[1]) : NaN,
    });
  }

  if (raw.length === 0) {
    return [
      { scroll: 0, translateY: 0, translateX: 0, opacity: 1 },
      { scroll: 100, translateY: 20, translateX: 0, opacity: 1 },
    ];
  }

  const sorted = raw.sort((a, b) => a.scroll - b.scroll);
  let lastY = 0;
  let lastX = 0;
  let lastOp = 1;

  return sorted.map((frame) => {
    if (!Number.isNaN(frame.translateY)) lastY = frame.translateY;
    if (!Number.isNaN(frame.translateX)) lastX = frame.translateX;
    if (!Number.isNaN(frame.opacity)) lastOp = frame.opacity;
    return {
      scroll: frame.scroll,
      translateY: lastY,
      translateX: lastX,
      opacity: lastOp,
    };
  });
}

function getLayoutTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function interpolateKeyframes(
  frames: ParallaxKeyframe[],
  progress: number
): ParallaxKeyframe {
  const scrollPos = progress * 100;
  let lower = frames[0];
  let upper = frames[frames.length - 1];

  for (let i = 0; i < frames.length - 1; i++) {
    if (scrollPos >= frames[i].scroll && scrollPos <= frames[i + 1].scroll) {
      lower = frames[i];
      upper = frames[i + 1];
      break;
    }
  }

  if (scrollPos <= lower.scroll) return lower;
  if (scrollPos >= upper.scroll) return upper;

  const range = upper.scroll - lower.scroll || 1;
  const t = (scrollPos - lower.scroll) / range;

  return {
    scroll: scrollPos,
    translateY: lower.translateY + (upper.translateY - lower.translateY) * t,
    translateX: lower.translateX + (upper.translateX - lower.translateX) * t,
    opacity: lower.opacity + (upper.opacity - lower.opacity) * t,
  };
}

interface ScrollParallaxDecorProps {
  className?: string;
  children: ReactNode;
  /** Section used to drive scroll progress (avoids jitter from measuring the moving element). */
  scrollAnchor?: string;
  'data-0'?: string;
  'data-100'?: string;
  'data-center-bottom'?: string;
}

export default function ScrollParallaxDecor({
  className,
  children,
  scrollAnchor,
  ...dataAttrs
}: ScrollParallaxDecorProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const frames = parseSkrollrAttributes(el);

    const getAnchor = () => {
      if (scrollAnchor) {
        const node = document.querySelector(scrollAnchor);
        if (node instanceof HTMLElement) return node;
      }
      return el;
    };

    let anchorTop = 0;
    let anchorHeight = 0;

    const measure = () => {
      const anchor = getAnchor();
      anchorTop = getLayoutTop(anchor);
      anchorHeight = anchor.offsetHeight;
    };

    measure();

    const update = () => {
      const viewport = window.innerHeight;
      const scrollY = window.scrollY;
      const start = anchorTop - viewport;
      const end = anchorTop + anchorHeight;
      const span = Math.max(end - start, 1);
      const progress = Math.max(0, Math.min(1, (scrollY - start) / span));
      const state = interpolateKeyframes(frames, progress);

      el.style.opacity = String(state.opacity);
      el.style.transform = `translate3d(${state.translateX}px, ${state.translateY}%, 0)`;
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    const onResize = () => {
      measure();
      update();
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [scrollAnchor]);

  return (
    <div ref={ref} className={className} {...dataAttrs}>
      {children}
    </div>
  );
}
