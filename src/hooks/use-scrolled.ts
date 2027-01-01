"use client";

import { useEffect, useState } from "react";

function useScrolled(threshold: 24): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => {
      setIsScrolled(window.screenY > threshold);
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
