import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook that tracks scroll progress within a referenced element.
 * Returns a value between 0 and 1 representing how far into the element
 * the viewport has scrolled.
 */
export function useScrollProgress(ref) {
    const [progress, setProgress] = useState(0);
    const [isInView, setIsInView] = useState(false);

    const handleScroll = useCallback(() => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        // Element is in view when its top is below the bottom of the viewport
        // and its bottom is above the top of the viewport
        const elementTop = rect.top;
        const elementHeight = rect.height;

        // Calculate scroll progress through this element
        // 0 = element just entered viewport from bottom
        // 1 = element has fully scrolled past
        const scrollProgress = Math.max(
            0,
            Math.min(1, (windowHeight - elementTop) / (windowHeight + elementHeight))
        );

        setProgress(scrollProgress);
        setIsInView(elementTop < windowHeight && elementTop + elementHeight > 0);
    }, [ref]);

    useEffect(() => {
        handleScroll(); // Initial check
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
        };
    }, [handleScroll]);

    return { progress, isInView };
}

export default useScrollProgress;
