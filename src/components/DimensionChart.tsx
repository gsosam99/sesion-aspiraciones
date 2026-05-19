"use client";

import type { Dimension } from "@/types";

interface Props {
  dimension: Dimension;
  average: number | null;
  count: number;
}

const VIEWBOX_W = 600;
const VIEWBOX_H = 120;
const TRACK_Y = 62;
const PAD_X = 44;
const TRACK_W = VIEWBOX_W - PAD_X * 2;

function toX(value: number): number {
  return PAD_X + ((value - 1) / 8) * TRACK_W;
}

function Triangle({ x, y }: { x: number; y: number }) {
  const size = 13;
  const tip = y - 4;
  const base = y - 4 - size * 1.8;
  return (
    <polygon
      points={`${x},${tip} ${x - size},${base} ${x + size},${base}`}
      fill="#f97316"
      stroke="white"
      strokeWidth={1.5}
    />
  );
}

function Diamond({ x, y }: { x: number; y: number }) {
  const s = 11;
  return (
    <polygon
      points={`${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}`}
      fill="#ef4444"
      stroke="white"
      strokeWidth={1.5}
    />
  );
}

export default function DimensionChart({ dimension, average, count }: Props) {
  const bx = toX(dimension.baseline);
  const ax = average !== null ? toX(average) : null;

  const gapLeft = ax !== null ? Math.min(bx, ax) : null;
  const gapRight = ax !== null ? Math.max(bx, ax) : null;
  const gapColor = ax !== null && ax > bx ? "#f9731640" : "#ef444440";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-500 mb-0.5">
            Comparativa
          </p>
          <h3 className="text-sm font-semibold text-slate-800 leading-snug">
            {dimension.id}. {dimension.title}
          </h3>
        </div>
        <span className="text-xs text-slate-400 tabular-nums shrink-0 mt-1">
          {count > 0 ? `${count} voto${count !== 1 ? "s" : ""}` : "Sin votos aún"}
        </span>
      </div>

      {/* SVG Axis */}
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-label={`Gráfico dimensión ${dimension.id}`}
      >
        {/* Gap fill */}
        {gapLeft !== null && gapRight !== null && gapRight - gapLeft > 1 && (
          <rect
            x={gapLeft}
            y={TRACK_Y - 4}
            width={gapRight - gapLeft}
            height={8}
            fill={gapColor}
            rx={3}
          />
        )}

        {/* Dashed connector line */}
        {ax !== null && (
          <line
            x1={bx}
            y1={TRACK_Y}
            x2={ax}
            y2={TRACK_Y}
            stroke="#94a3b8"
            strokeWidth={1.5}
            strokeDasharray="5,4"
          />
        )}

        {/* Track */}
        <line
          x1={PAD_X}
          y1={TRACK_Y}
          x2={VIEWBOX_W - PAD_X}
          y2={TRACK_Y}
          stroke="#e2e8f0"
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Ticks and numbers */}
        {Array.from({ length: 9 }, (_, i) => i + 1).map((val) => {
          const x = toX(val);
          return (
            <g key={val}>
              <line
                x1={x}
                y1={TRACK_Y - 6}
                x2={x}
                y2={TRACK_Y + 6}
                stroke="#cbd5e1"
                strokeWidth={val === 1 || val === 9 ? 2 : 1}
              />
              <text
                x={x}
                y={TRACK_Y + 22}
                textAnchor="middle"
                fontSize={11}
                fill="#94a3b8"
                fontFamily="system-ui, sans-serif"
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Hoy triangle (orange) — above the track */}
        <Triangle x={bx} y={TRACK_Y} />

        {/* Average diamond (red) — on the track */}
        {ax !== null && <Diamond x={ax} y={TRACK_Y} />}

        {/* Value labels */}
        <text
          x={bx}
          y={VIEWBOX_H - 4}
          textAnchor="middle"
          fontSize={10}
          fill="#f97316"
          fontWeight="600"
          fontFamily="system-ui, sans-serif"
        >
          {dimension.baseline}
        </text>
        {ax !== null && (
          <text
            x={ax}
            y={TRACK_Y - 32}
            textAnchor="middle"
            fontSize={10}
            fill="#ef4444"
            fontWeight="600"
            fontFamily="system-ui, sans-serif"
          >
            {average!.toFixed(1)}
          </text>
        )}
      </svg>

      {/* Pole labels */}
      <div className="grid grid-cols-2 gap-3 mt-1">
        <p className="text-xs text-slate-500 leading-snug text-left border-l-2 border-orange-200 pl-2">
          {dimension.labelLeft}
        </p>
        <p className="text-xs text-slate-500 leading-snug text-right border-r-2 border-orange-200 pr-2">
          {dimension.labelRight}
        </p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-5 mt-1 pt-3 border-t border-slate-50">
        <span className="flex items-center gap-1.5 text-xs text-slate-500">
          <svg width="14" height="12" viewBox="0 0 14 12">
            <polygon points="7,11 0,0 14,0" fill="#f97316" />
          </svg>
          Hoy ({dimension.baseline})
        </span>
        {ax !== null && (
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <svg width="14" height="14" viewBox="0 0 14 14">
              <polygon points="7,0 14,7 7,14 0,7" fill="#ef4444" />
            </svg>
            Aspiración ({average!.toFixed(1)})
          </span>
        )}
      </div>
    </div>
  );
}
