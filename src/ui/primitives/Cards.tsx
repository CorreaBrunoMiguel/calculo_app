import type { HTMLAttributes, PropsWithChildren } from "react";

type Props = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export default function Card({ style, children, ...rest }: Props) {
  return (
    <div
      {...rest}
      style={{
        border: "1px solid #e5e5e5",
        borderRadius: 12,
        padding: 14,
        ...style
      }}
    >
      {children}
    </div>
  );
}
