import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
  className?: string;
}>;

export default function Section({ title, subtitle, children, className = "" }: Props) {
  const classes = ["section", className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <div className="section__header">
        <div className="section__title">{title}</div>
        {subtitle && <div className="section__subtitle">{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}
