import { useInView } from "../hooks/useInView";
import { cn } from "../utils/cn";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn(
        "reveal",
        delay ? `reveal-delay-${delay}` : "",
        inView && "revealed",
        className
      )}
    >
      {children}
    </div>
  );
}