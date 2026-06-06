import { Link } from "react-router-dom";
import { TrendingUp, Brain, Star, BarChart3, ArrowLeft, Crown } from "lucide-react";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import { getIcon } from "../lib/icons";

const skills = [
  { name: "Quản lý tệp & thư mục", level: "Tốt" },
  { name: "Tìm kiếm & đánh giá thông tin", level: "Khá" },
  { name: "Viết prompt & ứng dụng AI", level: "Tốt" },
  { name: "Hợp tác trực tuyến", level: "Tốt" },
  { name: "Sáng tạo nội dung số", level: "Khá" },
  { name: "An toàn & liêm chính học thuật", level: "Tốt" },
];

export default function Summary() {
  return (
    <>
      {/* Header noir */}
      <section className="noir-section relative pt-36 pb-16 sm:pt-44">
        <div className="gold-line absolute inset-x-0 top-0 opacity-50" />
        <div className="container-x">
          <Reveal>
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-brand-500" />
              <span className="text-[10px] font-semibold uppercase tracking-luxe text-brand-500">
                Trang Tổng kết
              </span>
            </div>
            <h1 className="mt-5 font-display text-5xl font-bold leading-tight text-ivory sm:text-7xl">
              Tổng kết <span className="gradient-text">hành trình</span>
            </h1>
            <p className="mt-4 max-w-2xl text-white/55">
              Những gì mình học được, trải nghiệm và tâm đắc sau khi hoàn thành 6 dự án.
            </p>
          </Reveal>
        </div>
        <div className="gold-line absolute inset-x-0 bottom-0 opacity-25" />
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="mx-auto max-w-3xl space-y-0 divide-y divide-brand-100">

            {/* Trải nghiệm */}
            <Reveal>
              <Card icon={TrendingUp} title="Trải nghiệm & cảm nhận">
                <p className="text-sm leading-relaxed text-ink-soft">
                  Bắt đầu từ những thao tác cơ bản trên máy tính, mình dần nhận ra rằng{" "}
                  <b className="text-ink">năng lực số không chỉ là kỹ thuật — mà là tư duy</b>.
                  Mỗi bài là một bài học khác nhau: cách tra cứu đáng tin cậy, cách "nói chuyện"
                  hiệu quả với AI, cách cộng tác và sáng tạo có trách nhiệm.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Điều mình thích nhất là được tự mình làm từ đầu đến cuối — không phải vì bắt
                  buộc, mà vì thấy rõ sự tiến bộ của bản thân qua từng tuần.
                </p>
              </Card>
            </Reveal>

            {/* Kiến thức */}
            <Reveal>
              <Card icon={Brain} title="Kiến thức & kỹ năng quan trọng nhất">
                <div className="grid gap-3 sm:grid-cols-2">
                  {projects.map((p) => {
                    const Icon = getIcon(p.icon);
                    return (
                      <div key={p.id} className="flex items-start gap-3 border border-brand-100 bg-ivory p-4">
                        <span className="grid h-8 w-8 flex-none place-items-center border border-brand-200 text-brand-500">
                          <Icon className="h-4 w-4" />
                        </span>
                        <p className="text-sm leading-snug text-ink-soft">
                          <b className="text-ink">{p.title}</b>
                          <span className="mt-0.5 block text-xs text-ink-muted">{p.short}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </Reveal>

            {/* Tâm đắc & thách thức */}
            <Reveal>
              <Card icon={Star} title="Điểm tâm đắc & thách thức">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border-l-2 border-brand-500 bg-ivory p-5">
                    <p className="kicker mb-3">Tâm đắc</p>
                    <ul className="space-y-2 text-sm text-ink-soft">
                      <li className="flex gap-2"><span className="text-brand-500 font-bold">—</span> Tự xây được <b className="text-ink">sản phẩm số hoàn chỉnh</b> — website này.</li>
                      <li className="flex gap-2"><span className="text-brand-500 font-bold">—</span> Biết viết prompt để AI thực sự hỗ trợ học tập.</li>
                      <li className="flex gap-2"><span className="text-brand-500 font-bold">—</span> Hiểu rõ hơn về liêm chính học thuật trong thời đại AI.</li>
                    </ul>
                  </div>
                  <div className="border-l-2 border-noir-border bg-ivory p-5">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-luxe text-ink-muted">Thách thức</p>
                    <ul className="space-y-2 text-sm text-ink-soft">
                      <li className="flex gap-2"><span className="text-ink-muted font-bold">—</span> Phân biệt nguồn tin đáng tin cậy giữa vô vàn thông tin.</li>
                      <li className="flex gap-2"><span className="text-ink-muted font-bold">—</span> Cân bằng giữa tận dụng AI và giữ tính trung thực.</li>
                      <li className="flex gap-2"><span className="text-ink-muted font-bold">—</span> Sắp xếp thời gian để hoàn thiện cả sáu nhiệm vụ đúng hạn.</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </Reveal>

            {/* Tự đánh giá */}
            <Reveal>
              <Card icon={BarChart3} title="Tự đánh giá bản thân">
                <div className="grid gap-2 sm:grid-cols-2">
                  {skills.map((s) => (
                    <div key={s.name} className="flex items-center justify-between gap-2 border border-brand-100 px-4 py-3">
                      <span className="text-sm text-ink-soft">{s.name}</span>
                      <span className={`px-3 py-0.5 text-[10px] font-semibold uppercase tracking-airy ${
                        s.level === "Tốt"
                          ? "bg-noir text-brand-300"
                          : "border border-brand-300 text-brand-600"
                      }`}>
                        {s.level}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-l-2 border-brand-400 bg-ivory p-4 text-sm leading-relaxed text-ink-soft">
                  <b className="text-ink">Định hướng tiếp theo:</b> tiếp tục rèn kỹ năng đánh giá
                  nguồn và sáng tạo nội dung số, ứng dụng năng lực số vào học tập và công việc
                  tương lai một cách hiệu quả và có trách nhiệm.
                </div>
              </Card>
            </Reveal>

          </div>

          <div className="mt-12 text-center">
            <Link to="/du-an" className="btn-primary">
              <ArrowLeft className="h-4 w-4" /> Xem lại 6 dự án
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Card({ icon: Icon, title, children }: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-10">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid h-11 w-11 place-items-center border border-brand-300 text-brand-500">
          <Icon className="h-5 w-5" />
        </span>
        <h2 className="font-display text-2xl font-bold text-ink">{title}</h2>
      </div>
      {children}
    </div>
  );
}
