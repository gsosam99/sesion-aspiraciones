"use client";

import { useState } from "react";
import { DIMENSIONS } from "@/data/dimensions";
import type { VoteValues } from "@/types";

const INITIAL_VALUES: VoteValues = {
  d1: 5,
  d2: 5,
  d3: 5,
  d4: 5,
  d5: 5,
  d6: 5,
  d7: 5,
  d8: 5,
};

const DIM_KEYS = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"] as const;

export default function VotingForm() {
  const [values, setValues] = useState<VoteValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(key: keyof VoteValues, value: number) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!res.ok) {
        const body = (await res.json()) as { error?: string };
        throw new Error(body.error ?? "Error al enviar");
      }

      setStatus("success");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Error desconocido");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg
              className="w-8 h-8 text-orange-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-900 mb-2">
            ¡Gracias por tu participación!
          </h2>
          <p className="text-sm text-slate-500">
            Tus respuestas han sido registradas. El facilitador las integrará en
            el dashboard de la sesión.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto px-4 py-10 space-y-8">
      <div className="text-center space-y-2 pb-4 border-b border-slate-100">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-500">
          Sesión Estratégica
        </p>
        <h1 className="text-2xl font-bold text-slate-900">
          ¿A dónde queremos llegar?
        </h1>
        <p className="text-sm text-slate-500 max-w-sm mx-auto">
          Para cada dimensión, mueve el control hacia donde sientes que debemos
          estar como organización en el futuro.
        </p>
      </div>

      {DIMENSIONS.map((dim, idx) => {
        const key = DIM_KEYS[idx];
        const val = values[key];
        const pct = ((val - 1) / 8) * 100;

        return (
          <div
            key={dim.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Dimensión {dim.id}
              </span>
              <span
                className="text-2xl font-bold tabular-nums"
                style={{ color: val <= 4 ? "#f97316" : val <= 6 ? "#f59e0b" : "#ef4444" }}
              >
                {val}
              </span>
            </div>

            <h2 className="text-base font-semibold text-slate-800">{dim.title}</h2>

            {/* Slider */}
            <div className="relative pt-2 pb-1">
              <input
                type="range"
                min={1}
                max={9}
                step={1}
                value={val}
                onChange={(e) => handleChange(key, Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200"
                style={{
                  backgroundImage: `linear-gradient(to right, #f97316 0%, #ef4444 ${pct}%, #e2e8f0 ${pct}%, #e2e8f0 100%)`,
                }}
                aria-label={`Dimensión ${dim.id}: ${dim.title}`}
              />
              {/* Tick marks */}
              <div className="flex justify-between mt-1.5 px-0.5">
                {Array.from({ length: 9 }, (_, i) => (
                  <span key={i} className="text-xs text-slate-400 tabular-nums">
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>

            {/* Pole labels */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <div className="text-xs text-slate-500 leading-snug border-l-2 border-orange-200 pl-2">
                <span className="block font-semibold text-orange-400 mb-0.5">1 →</span>
                {dim.labelLeft}
              </div>
              <div className="text-xs text-slate-500 leading-snug border-r-2 border-red-200 pr-2 text-right">
                <span className="block font-semibold text-red-400 mb-0.5">→ 9</span>
                {dim.labelRight}
              </div>
            </div>
          </div>
        );
      })}

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-slate-900 text-white font-semibold rounded-xl py-4 text-sm tracking-wide hover:bg-slate-800 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "Enviando..." : "Enviar mis respuestas"}
      </button>

      <p className="text-center text-xs text-slate-400 pb-4">
        Tu voto es anónimo y se integra al promedio colectivo.
      </p>
    </form>
  );
}
