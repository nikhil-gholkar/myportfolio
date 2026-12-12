import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

type AnimatedStatProps = {
  value: string;
  className?: string;
};

const VALUE_PATTERN = /^(\d+)(.*)$/;

export default function AnimatedStat({ value, className = "" }: AnimatedStatProps) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const match = value.match(VALUE_PATTERN);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const isNumeric = match !== null;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || !isNumeric) return;

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isNumeric, target]);

  return (
    <span ref={ref} className={className}>
      {isNumeric ? `${count}${suffix}` : value}
    </span>
  );
}
