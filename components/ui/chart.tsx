"use client";

import type { ReactNode } from "react";
import { Legend, ResponsiveContainer, Tooltip } from "recharts";

export function ChartContainer({
  ariaLabel,
  children,
  className,
  style,
}: {
  ariaLabel: string;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div role="img" aria-label={ariaLabel} className={className} style={style}>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export const ChartTooltip = Tooltip;
export const ChartLegend = Legend;
