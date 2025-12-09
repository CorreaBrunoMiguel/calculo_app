import type { PropsWithChildren } from "react";

type Props = PropsWithChildren<{ title: string; subtitle?: string }>;

export default function Section({ title, subtitle, children }: Props) {
  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontWeight: 700 }}>{title}</div>
        {subtitle && <div style={{ opacity: 0.6, fontSize: 12 }}>{subtitle}</div>}
      </div>
      {children}
    </div>
  );
}
