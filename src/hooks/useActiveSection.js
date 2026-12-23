import { useEffect, useState } from "react";

/* A section becomes current once its top edge passes the sticky header. */
const MARKER = 96;

export function useActiveSection(items) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!nodes.length) return undefined;

    let frame = 0;

    const update = () => {
      const root = document.documentElement;
      const canScroll = root.scrollHeight > window.innerHeight + 8;
      const atBottom =
        canScroll && window.innerHeight + window.scrollY >= root.scrollHeight - 2;

      let current = "";
      if (atBottom) {
        current = nodes[nodes.length - 1].id;
      } else {
        for (const node of nodes) {
          if (node.getBoundingClientRect().top <= MARKER) current = node.id;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [items]);

  return activeId;
}
