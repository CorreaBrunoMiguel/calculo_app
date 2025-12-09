import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> & {
  variant?: "default" | "ghost";
  size?: "sm" | "md";
};

export default function Button({
  variant = "default",
  size = "md",
  style,
  children,
  ...rest
}: Props) {
  const padding = size === "sm" ? "6px 10px" : "8px 12px";

  const base: React.CSSProperties = {
    padding,
    borderRadius: 8,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
    fontWeight: 600
  };

  const variants: Record<string, React.CSSProperties> = {
    default: {},
    ghost: { opacity: 0.8 }
  };

  return (
    <button {...rest} style={{ ...base, ...variants[variant], ...style }}>
      {children}
    </button>
  );
}
