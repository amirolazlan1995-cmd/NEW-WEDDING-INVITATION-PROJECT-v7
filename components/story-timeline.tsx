"use client";

import { motion } from "framer-motion";
import type { wedding } from "@/lib/wedding-data";

export function StoryTimeline({ items }: { items: typeof wedding.story }) {
  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-champagne to-transparent sm:left-1/2" />
      {items.map((item, index) => (
        <motion.article
          key={item.title}
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.8, delay: index * 0.12 }}
          className={`relative mb-12 pl-12 sm:w-1/2 sm:pl-0 ${index % 2 ? "sm:ml-auto sm:pl-12" : "sm:pr-12"}`}
        >
          <span className="absolute left-[11px] top-2 h-3 w-3 rounded-full border border-champagne bg-porcelain shadow-[0_0_0_8px_rgba(216,189,127,.14)] sm:left-auto sm:right-[-6px]" />
          <p className="font-luxury text-xs uppercase tracking-[0.3em] text-soft-gold">{item.kicker}</p>
          <h3 className="mt-2 font-luxury text-4xl text-ink dark:text-porcelain">{item.title}</h3>
          <p className="mt-4 leading-7 text-ink-soft dark:text-white/68">{item.body}</p>
        </motion.article>
      ))}
    </div>
  );
}
