"use client";

import { useTranslation } from "react-i18next";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { scoreLiftBreakdown } from "./data";

type ScorePoint = {
  label: string;
  score: number;
  note: string;
  matchLabel: string;
};

type BreakdownPoint = {
  key: string;
  label: string;
  value: number;
  tone: string;
  description: string;
};

type ChartTooltipProps<TPayload> = {
  active?: boolean;
  payload?: Array<{
    payload?: TPayload;
    value?: number | string;
  }>;
};

const chartColors = {
  rose: "var(--ats-accent)",
  roseStrong: "var(--ats-accent-strong)",
  emerald: "#059669",
  amber: "#f59e0b",
  slate: "#64748b",
  grid: "var(--ats-border)",
  text: "var(--ats-title)",
  muted: "var(--ats-muted)",
  tooltipBg: "var(--background)",
  tooltipBorder: "var(--ats-border)",
};

export function ScoreLiftTrendChart({
  currentScore,
  improvedScore,
}: {
  currentScore: number;
  improvedScore: number;
}) {
  const { t } = useTranslation("app");

  const data: ScorePoint[] = [
    {
      label: t("improveCv.charts.scoreLift.current", {
        defaultValue: "Current",
      }),
      score: currentScore,
      note: t("improveCv.charts.scoreLift.currentNote", {
        defaultValue: "Uploaded CV",
      }),
      matchLabel: t("improveCv.charts.scoreLift.matchLabel", {
        defaultValue: "match",
      }),
    },
    {
      label: t("improveCv.charts.scoreLift.improved", {
        defaultValue: "Improved",
      }),
      score: improvedScore,
      note: t("improveCv.charts.scoreLift.improvedNote", {
        defaultValue: "After safe edits",
      }),
      matchLabel: t("improveCv.charts.scoreLift.matchLabel", {
        defaultValue: "match",
      }),
    },
  ];

  return (
    <div className="h-[230px] w-full overflow-visible">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 28, right: 44, left: 44, bottom: 24 }}
        >
          <defs>
            <linearGradient id="scoreLiftFill" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={chartColors.rose}
                stopOpacity={0.26}
              />
              <stop
                offset="100%"
                stopColor={chartColors.rose}
                stopOpacity={0.03}
              />
            </linearGradient>
          </defs>

          <CartesianGrid
            vertical={false}
            stroke={chartColors.grid}
            strokeDasharray="4 6"
          />

          <XAxis
            dataKey="label"
            axisLine={false}
            tickLine={false}
            interval={0}
            padding={{ left: 26, right: 26 }}
            tick={{
              fill: chartColors.muted,
              fontSize: 11,
              fontWeight: 600,
            }}
            dy={10}
          />

          <YAxis domain={[0, 100]} hide />

          <Tooltip content={<ScoreLiftTooltip />} cursor={false} />

          <Area
            type="monotone"
            dataKey="score"
            stroke={chartColors.rose}
            strokeWidth={3}
            fill="url(#scoreLiftFill)"
            activeDot={{
              r: 6,
              strokeWidth: 4,
              stroke: "var(--background)",
              fill: chartColors.rose,
            }}
            dot={{
              r: 5,
              strokeWidth: 3,
              stroke: "var(--background)",
              fill: chartColors.rose,
            }}
          >
            <LabelList
              dataKey="score"
              position="top"
              offset={8}
              formatter={(value: unknown) => `${value}%`}
              fill={chartColors.text}
              fontSize={12}
              fontWeight={600}
            />
          </Area>
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ImpactBreakdownBarChart() {
  const { t } = useTranslation("app");

  const data = (scoreLiftBreakdown as BreakdownPoint[]).map((item) => ({
    ...item,
    label: t(`improveCv.charts.breakdown.${item.key}.label`, {
      defaultValue: item.label,
    }),
    description: t(`improveCv.charts.breakdown.${item.key}.description`, {
      defaultValue: item.description,
    }),
  }));

  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <div className="h-[245px] w-full overflow-visible">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 8, right: 52, left: 8, bottom: 8 }}
        >
          <CartesianGrid
            horizontal={false}
            stroke={chartColors.grid}
            strokeDasharray="4 6"
          />

          <XAxis type="number" domain={[0, maxValue + 1]} hide />

          <YAxis
            type="category"
            dataKey="label"
            width={138}
            axisLine={false}
            tickLine={false}
            tick={{
              fill: chartColors.text,
              fontSize: 11,
              fontWeight: 600,
            }}
          />

          <Tooltip
            content={<ImpactTooltip />}
            cursor={{ fill: "rgba(255,95,114,0.045)" }}
          />

          <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={14}>
            {data.map((item) => (
              <Cell key={item.key} fill={getBarColor(item.tone)} />
            ))}

            <LabelList
              dataKey="value"
              position="right"
              offset={8}
              formatter={(value: unknown) => `+${value}%`}
              fill={chartColors.roseStrong}
              fontSize={11}
              fontWeight={600}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function ScoreLiftTooltip({ active, payload }: ChartTooltipProps<ScorePoint>) {
  if (!active || !payload?.length) return null;

  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="rounded-[12px] border border-[color:var(--ats-border)] bg-[var(--background)] px-3 py-2 shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
      <p className="ats-soft-label text-[color:var(--ats-muted)]">
        {item.note}
      </p>

      <p className="ats-card-title mt-1">
        {item.score}% {item.matchLabel}
      </p>
    </div>
  );
}

function ImpactTooltip({ active, payload }: ChartTooltipProps<BreakdownPoint>) {
  if (!active || !payload?.length) return null;

  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="max-w-[230px] rounded-[12px] border border-[color:var(--ats-border)] bg-[var(--background)] px-3 py-2 shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
      <p className="text-[13px] font-semibold text-[color:var(--ats-title)]">
        {item.label}{" "}
        <span className="text-[color:var(--ats-accent-strong)]">
          +{item.value}%
        </span>
      </p>

      <p className="mt-1 text-[11.5px] font-medium leading-5 text-[color:var(--ats-muted)]">
        {item.description}
      </p>
    </div>
  );
}

function getBarColor(tone: string) {
  if (tone === "emerald") return chartColors.emerald;
  if (tone === "amber") return chartColors.amber;
  if (tone === "slate") return chartColors.slate;

  return chartColors.rose;
}
