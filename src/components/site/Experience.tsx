"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { experience } from "@/content/experience";
import { ease, inView, list, springPop } from "@/lib/motion";
import { Rich } from "@/lib/rich";
import { SectionHead } from "@/components/ui/SectionHead";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 py-12 sm:py-16 md:py-24 lg:py-[120px]">
      <div className="container-page">
        <SectionHead eyebrow="Experience" title="Where I've worked." paper="/assets/paper/torn-orange-sm.webp" />
        <ol className="space-y-10">
          {experience.map((job) => (
            <motion.li
              key={job.company}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease }}
            >
              <article className="card relative p-6 pt-9 md:p-10 md:pt-12">
                <span className="tape -top-4 left-8 -rotate-3" aria-hidden />
                <motion.div
                  aria-hidden
                  className="absolute -right-3 -top-6 w-14 md:w-20"
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 10 }}
                  viewport={{ once: true }}
                  transition={{ ...springPop, delay: 0.4 }}
                >
                  <Image src="/assets/stickers/dotnet-sm.webp" alt="" width={200} height={200} className="h-auto w-full drop-shadow-md" />
                </motion.div>

                <div className="flex flex-col gap-1 pr-12 md:flex-row md:items-baseline md:justify-between md:gap-6">
                  <h3 className="font-display text-[clamp(24px,2.8vw,32px)] font-extrabold leading-tight tracking-tight">{job.role}</h3>
                  <p className="shrink-0 font-mono text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-2">{job.when}</p>
                </div>
                <p className="mt-1 text-[17px] font-semibold">
                  {job.company} <span className="font-normal text-ink-2">· {job.where}</span>
                </p>
                <p className="mt-4 font-hand text-[21px] leading-snug text-accent">{job.scope}</p>

                <motion.ul className="mt-6 space-y-3" {...inView} variants={list(0.1, 0.2)}>
                  {job.points.map((pt) => (
                    <motion.li
                      key={pt}
                      className="flex gap-3 text-[16px] leading-relaxed text-ink-2 md:text-[17px]"
                      variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease } } }}
                    >
                      <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        <Rich text={pt} />
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>

                <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
                  {job.tags.map((t) => (
                    <li key={t} className="chip text-[12px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
