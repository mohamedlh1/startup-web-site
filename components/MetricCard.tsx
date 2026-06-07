"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface MetricCardProps {
  label: string;
  value: string;
  targetNumber: number;
  suffix: string;
  decimals?: number;
  description: string;
  theme?: "light" | "green";
}

export default function MetricCard({
  label,
  value,
  targetNumber,
  suffix,
  decimals = 0,
  description,
  theme = "light",
}: MetricCardProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 40,
    damping: 15,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(targetNumber);
    }
  }, [inView, targetNumber, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = latest.toFixed(decimals);
      }
    });
  }, [springValue, decimals]);

  const cardClasses = {
    light: "bg-surface-container-lowest hairline-border text-on-surface border-l-4 border-l-primary",
    green: "bg-primary-hover border border-primary text-background border-l-4 border-l-secondary",
  };

  const labelClasses = {
    light: "text-primary",
    green: "text-secondary",
  };

  const textSecondaryClasses = {
    light: "text-text-secondary",
    green: "text-background/80",
  };

  return (
    <div className={`p-8 rounded-lg flex flex-col justify-between shadow-[0_4px_20px_-4px_rgba(0,0,0,0.01)] ${cardClasses[theme]}`}>
      <div>
        <div className="text-5xl font-bold tracking-tight mb-3 flex items-baseline justify-center md:justify-start">
          <span ref={ref}>0</span>
          <span>{suffix}</span>
        </div>
        <h4 className={`text-xs font-bold tracking-widest uppercase mb-2 ${labelClasses[theme]}`}>
          {label}
        </h4>
      </div>
      <p className={`text-sm leading-relaxed ${textSecondaryClasses[theme]}`}>
        {description}
      </p>
    </div>
  );
}
