interface DividerVerticalProps {
  className?: string;
}

export default function DividerVertical({
  className = '',
}: DividerVerticalProps) {
  return (
    <div
      aria-hidden="true"
      className={`relative hidden md:flex flex-col items-center w-[2px] self-stretch overflow-hidden bg-foreground/10 ${className}`}
    >
      <div className="h-1/3 w-full bg-gradient-to-b from-transparent via-accent-pink to-transparent motion-safe:animate-data-flow" />
    </div>
  );
}
