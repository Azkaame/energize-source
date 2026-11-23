import type { Json } from "@/integrations/supabase/types";

export type MaterialBlock =
  | { id: string; type: "text"; heading: string; body: string }
  | { id: string; type: "youtube"; title: string; url: string; note: string }
  | { id: string; type: "article"; title: string; url: string; source: string; excerpt: string }
  | { id: string; type: "question"; prompt: string; hint: string }
  | {
      id: string;
      type: "quiz";
      prompt: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    };

export type MaterialBlockType = MaterialBlock["type"];

export type Material = {
  id: string;
  author_id: string;
  title: string;
  summary: string;
  unit_slug: string | null;
  published: boolean;
  sort_order: number;
  blocks: MaterialBlock[];
  created_at: string;
  updated_at: string;
};

export const BLOCK_LABEL: Record<MaterialBlockType, string> = {
  text: "Teks materi",
  youtube: "Video YouTube",
  article: "Artikel / tautan",
  question: "Pertanyaan siswa",
  quiz: "Pilihan ganda",
};

export function newBlockId() {
  return `b_${Math.random().toString(36).slice(2, 10)}`;
}

export function createBlock(type: MaterialBlockType): MaterialBlock {
  const id = newBlockId();
  switch (type) {
    case "text":
      return { id, type, heading: "", body: "" };
    case "youtube":
      return { id, type, title: "", url: "", note: "" };
    case "article":
      return { id, type, title: "", url: "", source: "", excerpt: "" };
    case "question":
      return { id, type, prompt: "", hint: "" };
    case "quiz":
      return { id, type, prompt: "", options: ["", "", "", ""], answerIndex: 0, explanation: "" };
  }
}


/** Ambil ID video dari berbagai bentuk tautan YouTube. */
export function youtubeId(url: string): string | null {
  const value = url.trim();
  if (!value) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?(?:.*&)?v=)([A-Za-z0-9_-]{6,})/,
    /(?:youtu\.be\/)([A-Za-z0-9_-]{6,})/,
    /(?:youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/,
    /(?:youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/,
  ];
  for (const pattern of patterns) {
    const match = value.match(pattern);
    if (match?.[1]) return match[1];
  }
  return /^[A-Za-z0-9_-]{11}$/.test(value) ? value : null;
}

export function parseBlocks(value: Json | null | undefined): MaterialBlock[] {
  if (!Array.isArray(value)) return [];
  return (value as unknown[]).filter(
    (item): item is MaterialBlock =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as MaterialBlock).id === "string" &&
      ["text", "youtube", "article", "question", "quiz"].includes((item as MaterialBlock).type),
  );
}

type RawMaterial = {
  id: string;
  author_id: string;
  title: string;
  summary: string;
  unit_slug: string | null;
  published: boolean;
  sort_order: number;
  blocks: Json;
  created_at: string;
  updated_at: string;
};

export function toMaterial(row: RawMaterial): Material {
  return { ...row, blocks: parseBlocks(row.blocks) };
}

export const MATERIAL_ANSWER_PREFIX = "energize:material-answer:";
