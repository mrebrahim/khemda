import Link from "next/link";
import { daysLeft } from "@/lib/board";

/**
 * تحذير نهاية الموسم للخدام.
 *
 * النقط بترفض لو تاريخها بره الموسم الشغّال — وده بيحصل في
 * صمت: الولد يعمل مهمته ومتاخدش نقطة وهو مش فاهم ليه. حصل
 * فعلاً ١٢ يوم بعد نهاية الموسم الأول. الشريط ده بيخلّي
 * الخادم يشوفها قبل ما تحصل.
 */
export default function SeasonAlert({
  name,
  endsOn,
  today,
}: {
  name: string;
  endsOn: string;
  today: string;
}) {
  const left = daysLeft(endsOn, today);
  const over = today > endsOn;

  // كل حاجة تمام — مفيش داعي نشغل بال الخادم
  if (!over && left > 14) return null;

  if (over) {
    return (
      <section className="bg-red-50 border-2 border-red-300 rounded-2xl p-4">
        <h2 className="font-bold text-red-900">🚨 الموسم خلص — النقط مش بتنزل</h2>
        <p className="text-sm text-red-800 mt-1.5 leading-relaxed">
          «{name}» كان بيخلص يوم {endsOn}. أي مهمة أو حضور بعد التاريخ ده
          <b> بيترفض في صمت</b> — الولد بيعمل اللي عليه ومتاخدش نقطة.
          <br />
          طوّل الموسم أو ابدأ موسم جديد عشان النقط ترجع تنزل.
        </p>
      </section>
    );
  }

  return (
    <section className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4">
      <h2 className="font-bold text-amber-900">
        ⏳ «{name}» بيخلص بعد {left === 1 ? "يوم واحد" : left === 2 ? "يومين" : `${left} أيام`}
      </h2>
      <p className="text-sm text-amber-800 mt-1.5 leading-relaxed">
        بعد يوم {endsOn} أي نقطة هتترفض لحد ما تطوّل الموسم أو تبدأ واحد
        جديد. جهّز جوايز الموسم و
        <Link href="/draw" className="font-bold underline">
          سحب آخر الموسم
        </Link>{" "}
        من دلوقتي.
      </p>
    </section>
  );
}
