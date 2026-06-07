"use client";

import React, { ReactNode } from "react";
import { motion } from "framer-motion";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  bgType?: "default" | "sub" | "green";
  title?: string;
  tagline?: string;
  centeredTitle?: boolean;
}

export default function Section({
  children,
  id,
  className = "",
  bgType = "default",
  title,
  tagline,
  centeredTitle = false,
}: SectionProps) {
  const bgClasses = {
    default: "bg-background text-on-surface",
    sub: "bg-sub-surface text-on-surface",
    green: "bg-primary text-background",
  };

  return (
    <section
      id={id}
      className={`py-24 sm:py-32 w-full transition-colors duration-300 relative overflow-hidden ${bgClasses[bgType]} ${className}`}
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-16 w-full relative z-10">
        {(title || tagline) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`mb-16 md:mb-20 max-w-3xl ${
              centeredTitle ? "mx-auto text-center" : ""
            }`}
          >
            {tagline && (
              <span className={`text-xs font-semibold uppercase tracking-widest block mb-4 ${
                bgType === "green" ? "text-secondary" : "text-primary"
              }`}>
                {tagline}
              </span>
            )}
            {title && (
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6 leading-tight">
                {title}
              </h2>
            )}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="w-full"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
