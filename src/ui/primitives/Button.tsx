import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<Omit<ButtonHTMLAttributes<HTMLButtonElement>, "style">> & {
  variant?: "default" | "ghost";
  size?: "sm" | "md";
};

export default function Button({
  variant = "default",
  size = "md",
  className = "",
  children,
  ...rest
}: Props) {
  const classes = ["btn", `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(" ");

  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
