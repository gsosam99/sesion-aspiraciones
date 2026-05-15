import { createSupabaseServerClient } from "@/lib/supabase/server";
import { randomUUID } from "crypto";
import type { VoteValues } from "@/types";

function isValidScore(v: unknown): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= 9;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<VoteValues>;

    const keys = ["d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"] as const;
    for (const k of keys) {
      if (!isValidScore(body[k])) {
        return Response.json(
          { error: `Valor inválido en ${k}. Debe ser un entero del 1 al 9.` },
          { status: 400 }
        );
      }
    }

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.from("votes").insert({
      voter_id: randomUUID(),
      d1: body.d1,
      d2: body.d2,
      d3: body.d3,
      d4: body.d4,
      d5: body.d5,
      d6: body.d6,
      d7: body.d7,
      d8: body.d8,
    });

    if (error) {
      console.error("[POST /api/votes]", error);
      return Response.json({ error: "Error al guardar el voto." }, { status: 500 });
    }

    return Response.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[POST /api/votes]", err);
    return Response.json({ error: "Error interno del servidor." }, { status: 500 });
  }
}
