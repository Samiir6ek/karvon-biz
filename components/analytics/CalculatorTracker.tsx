"use client";

import { useRef, type ReactNode } from "react";
import { track } from "@/lib/analytics/track";

/**
 * Wraps a calculator widget and fires `calculator_use` the first time the
 * visitor interacts with any input/slider/button inside it. Never reads or
 * stores the actual values typed — only that this named calculator was used.
 */
export function CalculatorTracker({
  calculator,
  children,
}: {
  calculator: string;
  children: ReactNode;
}) {
  const firedRef = useRef(false);

  function handleInteraction() {
    if (firedRef.current) return;
    firedRef.current = true;
    track("calculator_use", { calculator });
  }

  return (
    <div onChangeCapture={handleInteraction} onClickCapture={handleInteraction}>
      {children}
    </div>
  );
}
