import * as XLSX from "xlsx";
import { DIMENSIONS, BASELINE_VALUES } from "@/data/dimensions";
import type { Vote } from "@/types";

const DIM_KEYS = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"] as const;

export function exportVotesToExcel(votes: Vote[]): void {
  const wb = XLSX.utils.book_new();

  // ── Hoja 1: Respuestas individuales ───────────────────────
  const respuestasHeader = [
    "# Participante",
    "Fecha y hora",
    ...DIMENSIONS.map((d) => `D${d.id} — ${d.title}`),
  ];

  const respuestasRows = votes.map((v, i) => [
    i + 1,
    new Date(v.created_at).toLocaleString("es-VE", { timeZone: "America/Caracas" }),
    v.d1,
    v.d2,
    v.d3,
    v.d4,
    v.d5,
    v.d6,
    v.d7,
    v.d8,
  ]);

  const wsRespuestas = XLSX.utils.aoa_to_sheet([respuestasHeader, ...respuestasRows]);

  // Ancho de columnas
  wsRespuestas["!cols"] = [
    { wch: 16 },
    { wch: 22 },
    ...DIMENSIONS.map(() => ({ wch: 42 })),
  ];

  XLSX.utils.book_append_sheet(wb, wsRespuestas, "Respuestas");

  // ── Hoja 2: Promedios vs Hoy ──────────────────────────────
  const n = votes.length;

  const resumenHeader = [
    "Dimensión",
    "Pregunta",
    "Promedio aspiración",
    "Hoy (línea base)",
    "Diferencia",
  ];

  const resumenRows = DIMENSIONS.map((dim, idx) => {
    const key = DIM_KEYS[idx];
    const avg =
      n > 0
        ? votes.reduce((sum, v) => sum + v[key], 0) / n
        : null;
    const baseline = BASELINE_VALUES[idx];
    const diff = avg !== null ? avg - baseline : null;

    return [
      `D${dim.id}`,
      dim.title,
      avg !== null ? parseFloat(avg.toFixed(2)) : "Sin datos",
      baseline,
      diff !== null ? parseFloat(diff.toFixed(2)) : "Sin datos",
    ];
  });

  const wsResumen = XLSX.utils.aoa_to_sheet([resumenHeader, ...resumenRows]);

  wsResumen["!cols"] = [
    { wch: 6 },
    { wch: 52 },
    { wch: 22 },
    { wch: 20 },
    { wch: 14 },
  ];

  XLSX.utils.book_append_sheet(wb, wsResumen, "Resumen");

  // ── Hoja 3: Distribución por dimensión ────────────────────
  const distHeader = [
    "Dimensión",
    "Pregunta",
    "Valor 1",
    "Valor 2",
    "Valor 3",
    "Valor 4",
    "Valor 5",
    "Valor 6",
    "Valor 7",
    "Valor 8",
    "Valor 9",
  ];

  const distRows = DIMENSIONS.map((dim, idx) => {
    const key = DIM_KEYS[idx];
    const counts = Array.from({ length: 9 }, (_, i) =>
      votes.filter((v) => v[key] === i + 1).length
    );
    return [`D${dim.id}`, dim.title, ...counts];
  });

  const wsDist = XLSX.utils.aoa_to_sheet([distHeader, ...distRows]);

  wsDist["!cols"] = [
    { wch: 6 },
    { wch: 52 },
    ...Array.from({ length: 9 }, () => ({ wch: 9 })),
  ];

  XLSX.utils.book_append_sheet(wb, wsDist, "Distribución");

  // ── Generar y descargar ───────────────────────────────────
  const fecha = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `sesion-aspiraciones-${fecha}.xlsx`);
}
