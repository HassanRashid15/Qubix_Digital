interface ShinyTextProps {
  text: string;
  className?: string;
  speed?: number;
  disabled?: boolean;
}

export function ShinyText({ text, className = "", speed = 3, disabled = false }: ShinyTextProps) {
  const animationDuration = `${speed}s`;

  return (
    <span
      className={`inline-block bg-clip-text ${disabled ? "" : "animate-shiny-text"} ${className}`}
      style={
        !disabled
          ? {
              backgroundImage:
                "linear-gradient(120deg, hsl(var(--muted-foreground)) 40%, hsl(var(--primary)) 50%, hsl(var(--muted-foreground)) 60%)",
              backgroundSize: "200% 100%",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              animation: `shiny-text ${animationDuration} linear infinite`,
            }
          : {}
      }
    >
      {text}
    </span>
  );
}
