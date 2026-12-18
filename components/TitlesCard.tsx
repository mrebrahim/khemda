import type { SeasonTitle } from "@/lib/titles";

/**
 * ألقاب الولد — الجايزة الحقيقية في المواسم الجديدة.
 *
 * النقط بتصفّر كل موسم، واللقب بيفضل. عشان كده بيتعرض هنا
 * بحجم كبير وجنب اسمه على اللوحة.
 */
export default function TitlesCard({ titles }: { titles: SeasonTitle[] }) {
  if (titles.length === 0) return null;

  return (
    <section className="b-frame p-4" style={{ borderColor: "rgba(242,169,0,.6)" }}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="sec-title font-bold text-white text-sm">🏛️ ألقابك</h2>
        <span className="text-[11px] text-slate-400 tabular-nums">
          {titles.length} {titles.length === 1 ? "لقب" : "ألقاب"}
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {titles.map((t) => (
          <li
            key={t.seasonId}
            className="flex items-center gap-3 border border-amber-500/30 bg-amber-500/5 p-3"
          >
            <span className="text-3xl shrink-0 leading-none" aria-hidden="true">
              {t.emoji}
            </span>
            <span className="grow min-w-0">
              <span className="block font-bold text-amber-300">{t.title}</span>
              <span className="block text-[11px] text-slate-400 tabular-nums">
                المركز {t.rank} • {t.seasonXp} نقطة
              </span>
            </span>
          </li>
        ))}
      </ul>

      <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
        النقط بتبدأ من أول كل موسم، واللقب بيفضل معاك طول السنة.
      </p>
    </section>
  );
}
