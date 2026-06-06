import { Link } from "react-router-dom";
import { ArrowUpRight, Crown } from "lucide-react";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { getIcon } from "../lib/icons";

export default function Projects() {
  return (
    <>
      {/* Header — noir strip */}
      <section className="noir-section relative pt-36 pb-16 sm:pt-44">
        <div className="gold-line absolute inset-x-0 top-0 opacity-50" />
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-brand-500" />
              <span className="text-[10px] font-semibold uppercase tracking-luxe text-brand-500">
                Trang Dự án
              </span>
            </div>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight text-ivory sm:text-7xl">
              Hành trình <span className="gradient-text">6 dự án</span>
            </h1>
            <p className="mt-4 max-w-2xl text-white/55">
              Mỗi dự án là một bước chinh phục — từ kỹ năng căn bản đến tư duy số chín chắn.
              Đầy đủ mục tiêu, yêu cầu, minh chứng nộp bài và trích nguồn AI minh bạch.
            </p>
          </Reveal>
        </div>
        <div className="gold-line absolute inset-x-0 bottom-0 opacity-25" />
      </section>

      {/* Grid dự án — 2 cột editorial */}
      <section className="py-16">
        <div className="container-x">
          <div className="grid gap-px border border-brand-100 bg-brand-100 sm:grid-cols-2">
            {projects.map((p, i) => {
              const Icon = getIcon(p.icon);
              return (
                <Reveal key={p.id} delay={(i % 2) * 0.08}>
                  <Link
                    to={`/du-an/${p.slug}`}
                    className="group relative flex flex-col bg-paper p-8 transition-all hover:bg-ivory hover:shadow-card"
                  >
                    {/* Số lớn trang trí */}
                    <span className="absolute right-6 top-6 font-display text-7xl font-bold leading-none text-brand-100 transition-colors group-hover:text-brand-200">
                      {String(p.id).padStart(2, "0")}
                    </span>

                    {/* Gold top bar on hover */}
                    <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-600 to-brand-400 transition-transform duration-300 group-hover:scale-x-100" />

                    <span className="relative inline-flex h-11 w-11 items-center justify-center border border-brand-200 text-brand-500 transition-colors group-hover:border-brand-400 group-hover:bg-brand-50">
                      <Icon className="h-5 w-5" />
                    </span>

                    <div className="relative mt-6">
                      <span className="text-[10px] uppercase tracking-luxe text-brand-500">{p.task}</span>
                      <h2 className="mt-1 font-display text-2xl font-bold text-ink">{p.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.short}</p>
                    </div>

                    <div className="relative mt-5 flex flex-wrap gap-1.5">
                      {p.tools.slice(0, 3).map((t) => (
                        <span key={t} className="border border-brand-100 px-2.5 py-0.5 text-[10px] uppercase tracking-airy text-ink-muted">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="relative mt-6 flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-luxe text-brand-600 transition-all group-hover:tracking-widest">
                        Xem chi tiết
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-brand-300 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA nhỏ */}
      <section className="py-12 text-center">
        <Crown className="mx-auto h-5 w-5 text-brand-400" />
        <p className="mt-3 text-sm text-ink-muted">6 nhiệm vụ · 6 lần trưởng thành</p>
      </section>
    </>
  );
}
