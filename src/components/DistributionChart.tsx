"use client";

import type { Dimension } from "@/types";

interface Props {
  dimension: Dimension;
  distribution: number[]; // length 9 — index i = count for value i+1
}

const VIEWBOX_W = 600;
const VIEWBOX_H = 130;
const PAD_X = 20;
const BAR_AREA_TOP = 16;
const BAR_AREA_H = 80;
const BAR_AREA_BOTTOM = BAR_AREA_TOP + BAR_AREA_H;
const BAR_SLOT = (VIEWBOX_W - PAD_X * 2) / 9;

export default function DistributionChart({ dimension, distribution }: Props) {
  const maxCount = Math.max(...distribution, 1);
  const total = distribution.reduce((sum, c) => sum + c, 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col gap-3">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wide text-orange-500 mb-0.5">
            Resultados
          </p>
          <h3 className="text-sm font-semibold text-slate-800 leading-snug">
            {dimension.id}. {dimension.title}
          </h3>
        </div>
        <span className="text-xs text-slate-400 tabular-nums shrink-0 mt-1">
          {total > 0 ? `${total} voto${total !== 1 ? "s" : ""}` : "Sin votos aún"}
        </span>
      </div>

      {/* Bar chart */}
      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-label={`Distribución dimensión ${dimension.id}`}
      >
        {/* Baseline grid line */}
        <line
          x1={PAD_X}
          y1={BAR_AREA_BOTTOM}
          x2={VIEWBOX_W - PAD_X}
          y2={BAR_AREA_BOTTOM}
          stroke="#e2e8f0"
          strokeWidth={1.5}
        />

        {distribution.map((count, i) => {
          const value = i + 1;
          const barW = BAR_SLOT * 0.6;
          const barX = PAD_X + i * BAR_SLOT + (BAR_SLOT - barW) / 2;
          const barH = count > 0 ? (count / maxCount) * BAR_AREA_H : 0;
          const barY = BAR_AREA_BOTTOM - barH;
          const labelX = PAD_X + i * BAR_SLOT + BAR_SLOT / 2;

          return (
            <g key={value}>
              {/* Bar */}
              {count > 0 ? (
                <rect
                  x={barX}
                  y={barY}
                  width={barW}
                  height={barH}
                  fill="#f97316"
                  rx={3}
                  opacity={0.85}
                />
              ) : (
                <rect
                  x={barX}
                  y={BAR_AREA_BOTTOM - 2}
                  width={barW}
                  height={2}
                  fill="#e2e8f0"
                  rx={1}
                />
              )}

              {/* Count above bar */}
              {count > 0 && (
                <text
                  x={labelX}
                  y={barY - 5}
                  textAnchor="middle"
                  fontSize={11}
                  fontWeight="600"
                  fill="#64748b"
                  fontFamily="system-ui, sans-serif"
                >
                  {count}
                </text>
              )}

              {/* Value label below baseline */}
              <text
                x={labelX}
                y={BAR_AREA_BOTTOM + 18}
                textAnchor="middle"
                fontSize={11}
                fill="#94a3b8"
                fontFamily="system-ui, sans-serif"
              >
                {value}
              </text>
            </g>
          );
        })}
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
      <div className="flex items-center gap-2 mt-1 pt-3 border-t border-slate-50">
        <span className="inline-block w-3 h-3 rounded-sm bg-orange-400 opacity-85" />
        <span className="text-xs text-slate-500">Respuestas por valor</span>
      </div>
    </div>
  );
}
