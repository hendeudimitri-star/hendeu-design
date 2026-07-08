import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
    };

    const onHover = (el) => {
      el.addEventListener('mouseenter', () => {
        ring.style.width = '64px';
        ring.style.height = '64px';
        ring.style.marginLeft = '-32px';
        ring.style.marginTop = '-32px';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width = '48px';
        ring.style.height = '48px';
        ring.style.marginLeft = '-24px';
        ring.style.marginTop = '-24px';
      });
    };

    document.querySelectorAll('a, button, [role="button"]').forEach((el) => onHover(el));

    const domObserver = new MutationObserver(() => {
      document.querySelectorAll('a, button, [role="button"]').forEach((el) => onHover(el));
    });
    domObserver.observe(document.body, { childList: true, subtree: true });

    const lerp = () => {
      ringX += (mouseX - ringX) * 0.1;
      ringY += (mouseY - ringY) * 0.1;
      ring.style.transform = `translate(${ringX - 24}px, ${ringY - 24}px)`;
      requestAnimationFrame(lerp);
    };
    requestAnimationFrame(lerp);

    document.addEventListener('mousemove', onMouseMove);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      domObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="custom-cursor fixed pointer-events-none z-[999999] w-2 h-2 rounded-full"
        style={{ backgroundColor: 'var(--accent)' }}
      />
      <div
        ref={ringRef}
        className="custom-cursor fixed pointer-events-none z-[999999] w-12 h-12 rounded-full"
        style={{
          border: '1.5px solid var(--accent)',
          marginLeft: '-24px',
          marginTop: '-24px',
          transition: 'width 0.2s, height 0.2s, margin 0.2s',
        }}
      />
    </>
  );
}
