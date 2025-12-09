import type { HTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<Omit<HTMLAttributes<HTMLDivElement>, "style">> & {
  variant?: "default" | "tight";
};

export default function Card({ variant = "default", className = "", children, ...rest }: Props) {
  const classes = ["card", variant === "tight" ? "card--tight" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div {...rest} className={classes}>
      {children}
    </div>
  );
}
