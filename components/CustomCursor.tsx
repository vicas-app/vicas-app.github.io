import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;
    let posX = 0;
    let posY = 0;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animate = () => {
        posX += (mouseX - posX) * 0.1;
        posY += (mouseY - posY) * 0.1;

        if (dotRef.current) {
            dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
        }
        if (outlineRef.current) {
            outlineRef.current.style.transform = `translate3d(${posX - 20}px, ${posY - 20}px, 0)`;
        }
        animationFrameId = requestAnimationFrame(animate);
    }
    
    const onMouseEnter = () => outlineRef.current?.classList.add('hover');
    const onMouseLeave = () => outlineRef.current?.classList.remove('hover');

    window.addEventListener('mousemove', onMouseMove);
    animationFrameId = requestAnimationFrame(animate);

    const interactiveElements = document.querySelectorAll('a, button, input[type="submit"], [role="button"]');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
       interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <>
      <div ref={outlineRef} className="cursor-outline"></div>
      <div ref={dotRef} className="cursor-dot"></div>
    </>
  );
};

export default CustomCursor;