import { Link } from "react-router-dom";
import { Crown } from "lucide-react";
import { SITE } from "../data/projects";

const links = [
  { to: "/", label: "Giới thiệu" },
  { to: "/du-an", label: "Dự án" },
  { to: "/tong-ket", label: "Tổng kết" },
];

export default function Footer() {
  return (
    <footer className="noir-section relative mt-24">
      <div className="gold-line opacity-40" />
      <div className="container-x py-14 text-center">
        <Crown className="mx-auto h-6 w-6 text-brand-500" />
        <h3 className="mt-5 font-display text-2xl font-semibold text-ivory">
          Portfolio AI và Công nghệ số
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/45">
          Hành trình chinh phục 6 dự án số của{" "}
          <span className="text-brand-400">{SITE.fullName}</span> — sinh viên{" "}
          {SITE.major}.
        </p>

        <ul className="mt-7 flex flex-wrap justify-center gap-2">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-block border border-noir-border px-5 py-2 text-[10px] font-semibold uppercase tracking-luxe text-white/40 transition-all hover:border-brand-500/60 hover:text-brand-400"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-9 w-16 rule opacity-40" />
        <p className="mt-5 text-[10px] uppercase tracking-luxe text-white/25">
          © {SITE.year} · {SITE.fullName}
        </p>
      </div>
    </footer>
  );
}
