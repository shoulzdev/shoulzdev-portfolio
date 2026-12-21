"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useContext, type ReactNode } from "react";

const ReadyContext = createContext(true);
/** Kept for components that gate entrance animation; always ready now (no intro loader). */
export const useReady = () => useContext(ReadyContext);

export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
