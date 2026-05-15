export interface Dimension {
  id: number;
  title: string;
  labelLeft: string;
  labelRight: string;
  baseline: number;
}

export interface Vote {
  id: string;
  voter_id: string;
  d1: number;
  d2: number;
  d3: number;
  d4: number;
  d5: number;
  d6: number;
  d7: number;
  d8: number;
  created_at: string;
}

export interface DimensionAverages {
  d1: number;
  d2: number;
  d3: number;
  d4: number;
  d5: number;
  d6: number;
  d7: number;
  d8: number;
  count: number;
}

export type VoteValues = Pick<Vote, "d1" | "d2" | "d3" | "d4" | "d5" | "d6" | "d7" | "d8">;
