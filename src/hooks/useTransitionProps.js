import { useReducedMotion } from "motion/react";
export const transition = { duration: 0.22, ease: [0.22, 1, 0.36, 1] };
export function useTransitionProps(distance = 12) {
  const reduced = useReducedMotion();
  return {
    initial: { opacity: 0, y: reduced ? 0 : distance },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduced ? 0 : -distance },
    transition: reduced ? { duration: 0.1 } : transition,
  };
}
