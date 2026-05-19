"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import DimensionChart from "@/components/DimensionChart";
import DistributionChart from "@/components/DistributionChart";
import { DIMENSIONS } from "@/data/dimensions";
import { exportVotesToExcel } from "@/lib/export";
import type { Vote, DimensionAverages, VoteValues } from "@/types";

type DimKey = keyof VoteValues;

const DIM_KEYS: DimKey[] = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"];

function computeAverages(votes: Vote[]): DimensionAverages {
  if (votes.length === 0) {
    return { d1: 0, d2: 0, d3: 0, d4: 0, d5: 0, d6: 0, d7: 0, d8: 0, count: 0 };
  }
  const sum = votes.reduce(
    (acc, v) => ({
      d1: acc.d1 + v.d1,
      d2: acc.d2 + v.d2,
      d3: acc.d3 + v.d3,
      d4: acc.d4 + v.d4,
      d5: acc.d5 + v.d5,
      d6: acc.d6 + v.d6,
      d7: acc.d7 + v.d7,
      d8: acc.d8 + v.d8,
    }),
    { d1: 0, d2: 0, d3: 0, d4: 0, d5: 0, d6: 0, d7: 0, d8: 0 }
  );
  const n = votes.length;
  return {
    d1: sum.d1 / n,
    d2: sum.d2 / n,
    d3: sum.d3 / n,
    d4: sum.d4 / n,
    d5: sum.d5 / n,
    d6: sum.d6 / n,
    d7: sum.d7 / n,
    d8: sum.d8 / n,
    count: n,
  };
}

function computeDistribution(votes: Vote[], key: DimKey): number[] {
  const dist = Array.from({ length: 9 }, () => 0);
  for (const vote of votes) {
    const val = vote[key];
    if (val >= 1 && val <= 9) dist[val - 1]++;
  }
  return dist;
}

export default function AdminDashboard() {
  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(true);
  const supabaseRef = useRef(createSupabaseBrowserClient());

  useEffect(() => {
    const supabase = supabaseRef.current;

    async function loadVotes() {
      const { data, error } = await supabase
        .from("votes")
        .select("id, voter_id, d1, d2, d3, d4, d5, d6, d7, d8, created_at")
        .order("created_at", { ascending: true });

      if (!error && data) setVotes(data as Vote[]);
      setLoading(false);
    }

    void loadVotes();

    const channel = supabase
      .channel("votes-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "votes" },
        (payload) => {
          setVotes((prev) => [...prev, payload.new as Vote]);
        }
      )
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, []);

  const averages = useMemo(() => computeAverages(votes), [votes]);

  const distributions = useMemo(
    () => DIM_KEYS.map((key) => computeDistribution(votes, key)),
    [votes]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Cargando votos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats bar */}
      <div className="flex items-center gap-6 bg-white rounded-xl border border-slate-100 shadow-sm px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-slate-600">Actualizando en tiempo real</span>
        </div>
        <div className="h-4 w-px bg-slate-200" />
        <p className="text-sm text-slate-700">
          <span className="font-semibold text-slate-900 text-base tabular-nums">
            {averages.count}
          </span>{" "}
          participante{averages.count !== 1 ? "s" : ""} han votado
        </p>
        <div className="ml-auto flex items-center gap-4">
          <button
            onClick={() => exportVotesToExcel(votes)}
            disabled={votes.length === 0}
            className="flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg px-3 py-1.5 transition-colors"
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="shrink-0">
              <path d="M6.5 1v7M3.5 5.5l3 3 3-3M1.5 9.5v1a1 1 0 001 1h8a1 1 0 001-1v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Exportar Excel
          </button>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-4 text-xs text-slate-400">
          <span className="flex items-center gap-1.5">
            <svg width="10" height="9" viewBox="0 0 10 9">
              <polygon points="5,8.5 0,0 10,0" fill="#f97316" />
            </svg>
            Hoy
          </span>
          <span className="flex items-center gap-1.5">
            <svg width="10" height="10" viewBox="0 0 10 10">
              <polygon points="5,0 10,5 5,10 0,5" fill="#ef4444" />
            </svg>
            Aspiración colectiva
          </span>
          </div>
        </div>
      </div>

      {/* One row per dimension: comparison chart + distribution chart */}
      <div className="space-y-4">
        {DIMENSIONS.map((dim, idx) => {
          const key = DIM_KEYS[idx];
          const avg = averages.count > 0 ? averages[key] : null;
          return (
            <div key={dim.id} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <DimensionChart
                dimension={dim}
                average={avg}
                count={averages.count}
              />
              <DistributionChart
                dimension={dim}
                distribution={distributions[idx]}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
