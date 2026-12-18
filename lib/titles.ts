import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * ألقاب المواسم.
 *
 * بدل الهدايا: اللي بيخلّص موسم في أوائل العشرة بياخد لقب
 * دايم جنب اسمه طول السنة. مش بيتشال ولا بيتصرف — ده الفرق
 * بينه وبين النقط.
 */
export type SeasonTitle = {
  seasonId: number;
  seasonName: string;
  rank: number;
  title: string;
  emoji: string;
  seasonXp: number;
};

/** ألقاب ولد واحد، الأحدث الأول */
export async function titlesOf(studentId: number): Promise<SeasonTitle[]> {
  const supabase = await createAdminClient();
  const { data } = await supabase
    .from("season_titles")
    .select("season_id, rank, title, emoji, season_xp, seasons(name)")
    .eq("student_id", studentId)
    .order("season_id", { ascending: false });

  return (data ?? []).map((t) => {
    const s = t.seasons as { name: string } | { name: string }[] | null;
    return {
      seasonId: t.season_id,
      seasonName: Array.isArray(s) ? (s[0]?.name ?? "") : (s?.name ?? ""),
      rank: t.rank,
      title: t.title,
      emoji: t.emoji,
      seasonXp: t.season_xp,
    };
  });
}

/** أعلى لقب لكل ولد — عشان اللوحة تعرضه جنب الاسم */
export async function topTitles(): Promise<Map<number, { emoji: string; title: string }>> {
  const supabase = await createAdminClient();
  const { data } = await supabase
    .from("season_titles")
    .select("student_id, rank, title, emoji")
    .order("rank", { ascending: true });

  const out = new Map<number, { emoji: string; title: string }>();
  for (const t of data ?? []) {
    // أول مرة نشوف الولد = أعلى لقب عنده، لأن الترتيب بالمركز
    if (!out.has(t.student_id)) out.set(t.student_id, { emoji: t.emoji, title: t.title });
  }
  return out;
}
