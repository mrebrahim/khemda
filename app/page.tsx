import Link from "next/link";
import NavBar from "@/components/NavBar";
import { createClient } from "@/lib/supabase/server";
import { todayISO, formatArabicDate } from "@/lib/types";
import { servantsGateState } from "@/lib/servants-gate";
import SeasonAlert from "@/components/SeasonAlert";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();
  const today = todayISO();
  const servantsLocked = (await servantsGateState()) !== "open";

  const [{ count: studentsCount }, { count: servantsCount }, { data: season }] =
    await Promise.all([
      supabase.from("students").select("*", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("servants").select("*", { count: "exact", head: true }).eq("is_active", true),
      supabase.from("seasons").select("name, ends_on").eq("is_active", true).maybeSingle(),
    ]);

  const tiles = [
    {
      href: `/attendance/students?date=${today}`,
      emoji: "🧒",
      title: "حضور المخدومين",
      desc: "القداس • التناول • الخدمة • التسبحة",
      count: studentsCount ?? 0,
      unit: "مخدوم",
    },
    {
      href: `/attendance/servants?date=${today}`,
      emoji: "🙏",
      title: servantsLocked ? "حضور الخدام 🔒" : "حضور الخدام",
      desc: "التحضير • الافتقاد • القداس • التناول • الاجتماعات • الخدمة",
      count: servantsCount ?? 0,
      unit: "خادم",
    },
    {
      href: "/events",
      emoji: "⏱️",
      title: "مواعيد الخدمة والبونص",
      desc: "تسبحة الأحد • مسابقة الخميس • قداس الجمعة • مدارس الأحد — سجّل والنقط تنزل",
    },
    {
      href: "/students",
      emoji: "📋",
      title: "بيانات المخدومين",
      desc: "الأسماء والتليفونات والمنطقة والمرحلة",
      count: studentsCount ?? 0,
      unit: "مخدوم",
    },
    {
      href: `/absent?date=${today}`,
      emoji: "📝",
      title: "غياب النهارده",
      desc: "كشف نصّي جاهز للنسخ لكل خادم",
    },
    {
      href: "/visits",
      emoji: "🚪",
      title: "الافتقاد بالفصول",
      desc: "مين ما اتفتقدش — بالعنوان والموقع والاتصال والواتساب",
    },
    {
      href: "/visits/streets",
      emoji: "🏘️",
      title: "الافتقاد المجمع بالشوارع",
      desc: "كل المراحل مع بعض — شارع شارع وبترتيب البيوت",
    },
    {
      href: "/daily-post",
      emoji: "🎨",
      title: "بوست النهارده للجروب",
      desc: "تصميم وكلام جاهزين بأرقام اليوم — نزّلهم وانزلهم",
    },
    {
      href: "/reports/day",
      emoji: "📊",
      title: "تقرير الجمعة بالفصول",
      desc: "كل فصل لوحده: حضر كام • قداس • تناول • خدمة • تسبحة",
    },
    {
      href: "/reports/missions",
      emoji: "🗒️",
      title: "تقرير المهمات اليومية",
      desc: "كل ولد: دخل ولا لأ، وعمل مهمة الصلاة والإصحاح ولا لأ",
    },
    {
      href: "/nudge",
      emoji: "🔔",
      title: "تذكير الأبطال",
      desc: "مين سلسلته هتقطع أو غايب — ورسالة واتساب جاهزة",
    },
    {
      href: "/check-in",
      emoji: "📷",
      title: "تسجيل الحضور بالكود",
      desc: "امسح كود الولد والنقط تدخل فورًا",
    },
    {
      href: "/lucky",
      emoji: "🎁",
      title: "صندوق الحظ",
      desc: "حدث الجمعة: الولد يمسح الكود ويفتح صندوق وياخد مكافأة",
    },
    {
      href: "/draw",
      emoji: "🎲",
      title: "سحب آخر الموسم",
      desc: "كل ولد كمّل بيدخل السحب — مش الأوائل بس",
    },
    {
      href: "/admin/claims",
      emoji: "🎁",
      title: "طلبات الجوايز",
      desc: "الأولاد اللي وصلوا لمستوى وطلبوا هديتهم",
    },
    {
      href: "/admin/referrals",
      emoji: "🤝",
      title: "دعوات الأصحاب",
      desc: "مين علّم مين اللعبة — والنقط بتنزل لما الجديد يبدأ",
    },
    {
      href: "/admin/cards",
      emoji: "🎫",
      title: "كروت الأبطال",
      desc: "أكواد دخول المخدومين للعبة",
    },
    {
      href: "/board",
      emoji: "🏆",
      title: "لوحة الأبطال العامة",
      desc: "لينك مفتوح يتبعت للأولاد وأهاليهم",
    },
    {
      href: "/heroes",
      emoji: "🏆",
      title: "لوحة الأبطال",
      desc: "ترتيب المخدومين بالنقاط والرتب",
    },
    {
      href: "/alerts",
      emoji: "⚠️",
      title: "تحذيرات الغياب",
      desc: "مين غاب أو جه مرة واحدة بس الشهر ده",
    },
    {
      href: "/summary",
      emoji: "📊",
      title: "ملخص الشهر — المخدومين",
      desc: "مين جه ومين ما جاش وتحليل بياني",
    },
    {
      href: "/birthdays",
      emoji: "🎂",
      title: "أعياد الميلاد",
      desc: "أعياد ميلاد كل شهر من أكتوبر لسبتمبر",
    },
    {
      href: "/servants-summary",
      emoji: servantsLocked ? "🔒" : "🙌",
      title: "ملخص الشهر — الخدام",
      desc: "مين بيحضر ومين بيفتقد ومين بيجي القداس",
    },
    {
      href: "/visitation",
      emoji: servantsLocked ? "🔒" : "🏠",
      title: "الافتقاد",
      desc: "كل خادم بيفتقد ولا لأ، أسبوع بأسبوع",
    },
    {
      href: "/reports",
      emoji: "📋",
      title: "تقرير الأيام",
      desc: "أرقام الحضور في آخر ١٥ يوم",
    },
  ];

  return (
    <>
      <NavBar title="حضور مدارس الأحد" />
      <main className="max-w-4xl mx-auto px-3 py-5 space-y-4">
        {season && (
          <SeasonAlert name={season.name} endsOn={season.ends_on} today={today} />
        )}
        <p className="text-center text-slate-500 text-sm">
          النهاردة {formatArabicDate(today)}
        </p>

        <div className="grid gap-3 sm:grid-cols-2">
          {tiles.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-brand-400 hover:shadow-md transition group"
            >
              <div className="text-3xl mb-2">{t.emoji}</div>
              <h2 className="font-bold text-lg text-brand-900 group-hover:text-brand-700">
                {t.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">{t.desc}</p>
              {t.count !== undefined && (
                <p className="text-xs text-slate-400 mt-2 font-bold">
                  {t.count} {t.unit}
                </p>
              )}
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
