"use client";

import { useEffect, useState } from "react";

function useScrolled(threshold: number = 24): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    updateScrollState();

    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollState);
    };
  }, [threshold]);

  return isScrolled;
}

export default useScrolled;
