import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { fadeUp } from "../lib/motion";
import type { Extension } from "../types";

const ICONS: Record<string, ReactNode> = {
  webvideospeed: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M8 5.14v13.72L19.5 12 8 5.14z" />
    </svg>
  ),
  "webstorage-pro": (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="4" y="6" width="16" height="4" rx="1.2" />
      <rect x="4" y="14" width="16" height="4" rx="1.2" />
    </svg>
  ),
  webedit: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 20h4l11-11-4-4L4 16v4z" />
      <path d="M13 7l4 4" />
    </svg>
  ),
};

interface Props {
  items: Extension[];
}

export function Extensions({ items }: Props) {
  return (
    <section id="extensions" className="scroll-mt-24 py-16 md:py-20 print-break">
      <div className="section-wrap">
        <SectionHeader
          index="02"
          title="Chrome 独立扩展"
          subtitle="谷歌独立开发者 · 3 款 Manifest V3 扩展 · 累计安装 5000+"
        />

        <motion.div
          className="grid gap-4 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              custom={i}
              className="glass glass-hover grid min-h-[280px] grid-rows-[auto_auto_auto_1fr_auto] gap-3 rounded-2xl p-5 md:p-6"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-400/10 text-accent-fg">
                  {ICONS[item.id]}
                </span>
                <h3 className="text-base font-semibold text-heading md:text-lg">{item.name}</h3>
              </div>

              <p className="font-mono text-xs text-faint">版本 {item.version} · Manifest V3</p>

              <p className="text-sm leading-relaxed text-secondary">{item.pitch}</p>

              <ul className="space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-body">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose-400/80" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="no-print flex flex-wrap gap-2 pt-1">
                <a
                  href={item.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost rounded-lg px-3 py-1.5 text-xs"
                >
                  GitHub
                </a>
                {item.store && (
                  <a
                    href={item.store}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost rounded-lg px-3 py-1.5 text-xs"
                  >
                    Chrome 商店
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
