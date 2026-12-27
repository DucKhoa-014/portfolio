"use client";
import React from "react";

interface SlideProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const Slide = ({ children, className, delay = 0 }: SlideProps) => {
  return (
    <div
      className="slide-reveal"
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      <div className={className}>{children}</div>
    </div>
  );
};
