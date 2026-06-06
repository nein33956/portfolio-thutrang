import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Crown, Target, Compass } from "lucide-react";
import Reveal from "../components/Reveal";
import { projects, SITE } from "../data/projects";
import { getIcon } from "../lib/icons";

const goals = [
  {
    icon: Target,
    title: "Mục tiêu học tập",
    body: "Nắm vững năng lực số nền tảng: quản lý tài liệu học thuật, tra cứu thông tin y khoa đáng tin cậy, khai thác AI hiệu quả và có đạo đức.",
  },
  {
    icon: Compass,
    title: "Định hướng phát triển",
    body: "Trở thành người làm chuyên môn am hiểu công nghệ: dùng AI thông minh, bảo vệ dữ liệu cá nhân và xây dựng phong cách làm việc số liêm chính.",
  },
];

const portfolioGoals = [
  "Trình bày 6 dự án thực hành với minh chứng rõ ràng, có hệ thống.",
  "Lưu trữ hành trình học tập số theo chuẩn học thuật.",
  "Ghi lại sự phát triển năng lực từng bài qua từng tuần.",
  "Thể hiện tư duy minh bạch: trích nguồn, khai báo AI trung thực.",
];

export default function Home() {
  return (
    <>
      {/* ===== HERO — NOIR FULL-BLEED ===== */}
      <section className="noir-section relative min-h-screen overflow-hidden">
        <div className="gold-line absolute inset-x-0 top-0 opacity-60" />
        <div className="gold-line absolute inset-x-0 bottom-0 opacity-30" />

        {/* Chữ trang trí mờ nền */}
        <div
          className="pointer-events-none absolute right-[-4vw] top-1/2 -translate-y-1/2 select-none font-display text-[28vw] font-bold leading-none text-white/[0.025]"
          aria-hidden
        >
          HTT
        </div>

        <div className="container-x flex min-h-screen flex-col justify-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="max-w-4xl"
          >
            <div className="mb-8 flex items-center gap-3">
              <div className="h-px w-10 bg-brand-500" />
              <span className="text-[10px] font-semibold uppercase tracking-luxe text-brand-500">
                Portfolio · AI và Công nghệ số · 2026
              </span>
            </div>

            <h1 className="font-display text-6xl font-bold leading-[1.05] tracking-tight text-ivory sm:text-8xl lg:text-[96px]">
              Hà Thu<br />
              <span className="gradient-text">Trang</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-white/60">
              Sinh viên <span className="text-brand-400">{SITE.major}</span> — đây là hành trình
              mình chinh phục AI & công nghệ số: chỉn chu, quyết đoán và luôn
              trung thực với chính mình.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/du-an" className="btn-gold">
                Xem 6 dự án <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tong-ket"
                className="btn border border-white/20 bg-transparent text-white/60 hover:border-brand-400 hover:text-brand-400"
              >
                Tổng kết hành trình
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <span className="text-[10px] uppercase tracking-luxe text-white/25">Sở thích</span>
              {SITE.hobbies.split(",").map((h) => (
                <span key={h} className="text-[11px] text-white/45">{h.trim()}</span>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-luxe text-white/25">Cuộn xuống</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="h-8 w-px bg-gradient-to-b from-brand-500 to-transparent"
          />
        </motion.div>
      </section>

      {/* ===== GIỚI THIỆU ===== */}
      <section className="py-24">
        <div className="container-x">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <div className="mb-6 inline-flex h-24 w-24 items-center justify-center border-2 border-brand-400 font-display text-4xl font-bold text-brand-600">
                  {initials(SITE.fullName)}
                </div>
                <h2 className="font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
                  {SITE.fullName}
                </h2>
                <p className="mt-2 text-sm text-ink-muted">{SITE.major} · {SITE.school}</p>
                <div className="my-6 rule w-16" />
                <p className="leading-relaxed text-ink-soft">
                  Mình là {SITE.fullName.split(" ").pop()} — người thích rõ ràng, cụ thể và không
                  ngại thử thách mới. Môn AI và Công nghệ số là dịp để mình rèn tư duy làm việc
                  trong kỷ nguyên số: có chủ đích, có trách nhiệm và luôn sẵn sàng học hỏi.
                </p>
              </div>
            </Reveal>

            <div className="space-y-4">
              {goals.map((g, i) => (
                <Reveal key={g.title} delay={i * 0.12}>
                  <div className="flex gap-5 border-l-2 border-brand-400 bg-paper p-6 shadow-soft">
                    <span className="mt-0.5 grid h-10 w-10 flex-none place-items-center border border-brand-200 text-brand-500">
                      <g.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{g.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{g.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== MỤC TIÊU PORTFOLIO ===== */}
      <section className="py-16">
        <div className="container-x">
          <Reveal>
            <div className="mb-12">
              <span className="kicker">Mục tiêu portfolio</span>
              <h2 className="mt-3 font-display text-4xl font-bold text-ink sm:text-5xl">
                Vì sao mình xây<br />
                <span className="gradient-text">Portfolio này?</span>
              </h2>
            </div>
          </Reveal>
          <div className="grid gap-px border border-brand-100 bg-brand-100 sm:grid-cols-2">
            {portfolioGoals.map((g, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="flex gap-5 bg-paper p-7">
                  <span className="font-display text-3xl font-bold text-brand-200">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-ink-soft">{g}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PREVIEW DỰ ÁN — editorial rows ===== */}
      <section className="py-20">
        <div className="container-x">
          <Reveal>
            <div className="flex items-end justify-between border-b border-brand-200 pb-6">
              <div>
                <span className="kicker">6 năng lực · 6 dự án</span>
                <h2 className="mt-2 font-display text-4xl font-bold text-ink sm:text-5xl">Dự án nổi bật</h2>
              </div>
              <Link
                to="/du-an"
                className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-luxe text-brand-600 hover:text-brand-700 sm:flex"
              >
                Xem tất cả <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-brand-100">
            {projects.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.06}>
                  <Link
                    to={`/du-an/${p.slug}`}
                    className="group flex items-center gap-6 py-7 transition-colors hover:bg-paper/80 sm:gap-10"
                  >
                    <span className="w-12 flex-none font-display text-4xl font-bold text-brand-200 transition-colors group-hover:text-brand-400">
                      {String(p.id).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-[10px] uppercase tracking-luxe text-brand-500">
                        <Icon className="h-3.5 w-3.5" />
                        {p.task}
                      </div>
                      <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">{p.title}</h3>
                      <p className="mt-1 text-sm text-ink-muted">{p.short}</p>
                    </div>
                    <div className="hidden flex-wrap gap-1.5 lg:flex">
                      {p.tools.slice(0, 2).map((t) => (
                        <span key={t} className="border border-brand-200 px-2.5 py-0.5 text-[10px] uppercase tracking-airy text-ink-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRight className="h-5 w-5 flex-none text-brand-200 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-500" />
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-8 sm:hidden">
            <Link to="/du-an" className="btn-primary w-full justify-center">
              Xem tất cả dự án <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CAM KẾT — noir strip ===== */}
      <section className="noir-section relative">
        <div className="gold-line opacity-60" />
        <div className="container-x py-20 text-center">
          <Reveal>
            <Crown className="mx-auto h-6 w-6 text-brand-500" />
            <p className="mx-auto mt-6 max-w-2xl font-display text-2xl font-semibold italic leading-relaxed text-ivory sm:text-3xl">
              "Tất cả 6 dự án đều do mình tự thực hiện — mọi nguồn tham khảo
              và phần hỗ trợ của AI đều được ghi rõ, trung thực."
            </p>
            <p className="mt-6 text-[10px] uppercase tracking-luxe text-brand-500">
              Liêm chính học thuật · {SITE.fullName}
            </p>
          </Reveal>
        </div>
        <div className="gold-line opacity-30" />
      </section>
    </>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return (parts[0]?.slice(0, 2) || "HT").toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
