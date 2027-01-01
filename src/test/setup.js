import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

afterEach(() => cleanup());
vi.mock("motion/react", async () => {
  const React = await import("react");
  const cache = new Map();
  const motion = new Proxy(
    {},
    {
      get: (_, tag) => {
        if (!cache.has(tag))
          cache.set(
            tag,
            React.forwardRef(
              ({ initial, animate, exit, transition, ...props }, ref) =>
                React.createElement(tag, { ...props, ref }),
            ),
          );
        return cache.get(tag);
      },
    },
  );
  return {
    motion,
    AnimatePresence: ({ children }) => children,
    MotionConfig: ({ children }) => children,
    useReducedMotion: () => true,
  };
});
