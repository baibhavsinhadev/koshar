import type { CSSProperties, ReactNode } from "react";

import { CAMPAIGN_MOTION } from "@/config/motion";

interface EditorialRevealProps {
  children: ReactNode;
  delay?: number;
  distance?: number;
  className?: string;
}

export default function EditorialReveal({
  children,
  delay = 0,
  distance = CAMPAIGN_MOTION.distance,
  className,
}: EditorialRevealProps) {
  const style: CSSProperties = {
    animation: `editorial-reveal ${CAMPAIGN_MOTION.duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s both`,
    "--reveal-distance": `${distance}px`,
  } as CSSProperties;

  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
