import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";
import type { Stat } from "../types";

interface Props {
  stats: Stat[];
}

export function StatsBar({ stats }: Props) {
  return (
    <section className="pb-8">
      <div className="section-wrap">
        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              custom={i}
              className="glass glass-hover group rounded-2xl p-5 md:p-6"
            >
              <div className="flex items-baseline gap-1">
                <span className="gradient-num text-3xl font-bold md:text-4xl">{stat.value}</span>
                <span className="text-sm text-faint">{stat.unit}</span>
              </div>
              <p className="mt-2 text-sm text-body">{stat.label}</p>
              {stat.hint && (
                <p className="mt-0.5 text-xs text-faint opacity-0 transition group-hover:opacity-100">
                  {stat.hint}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
