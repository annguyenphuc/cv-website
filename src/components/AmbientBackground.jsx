import { useEffect, useState } from "react";

const qaSnippets = [
  "assert()",
  "200 OK",
  "404",
  "500",
  "POST /orders",
  "GET /cart",
  "SELECT * FROM",
  "TC_001",
  "PASS",
  "FAIL",
  "null",
  "edge case",
  "boundary",
  "regression",
  "expected",
  "actual",
  "bug #142",
  "JSON",
  "token",
  "401",
  "403",
  "verify()",
  "test()",
  "WHERE id=",
  "INSERT INTO",
  "UPDATE",
  "DELETE",
  "status: 200",
  "req.body",
  "res.json",
];

export default function AmbientBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    setReducedMotion(motionQuery.matches);
    setIsMobile(mobileQuery.matches);

    const onMotionChange = () => setReducedMotion(motionQuery.matches);
    const onMobileChange = () => setIsMobile(mobileQuery.matches);

    motionQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", onMobileChange);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", onMobileChange);
    };
  }, []);

  if (reducedMotion) return null;

  const count = isMobile ? 15 : 35;
  const snippetsToShow = qaSnippets.slice(0, count);

  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="grid-pattern" />
      {snippetsToShow.map((snippet, i) => (
        <div
          key={i}
          className="floating-snippet"
          style={{
            left: `${(i * 7.3) % 100}%`,
            top: `${(i * 11.7) % 100}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${25 + (i % 15)}s`,
            transform: `rotate(${(i * 13) % 30 - 15}deg)`,
            opacity: i % 3 === 0 ? 0.04 : i % 3 === 1 ? 0.06 : 0.08,
            filter: i % 4 === 0 ? "blur(1px)" : "none",
          }}
        >
          {snippet}
        </div>
      ))}
    </div>
  );
}
