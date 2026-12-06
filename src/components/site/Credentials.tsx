"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { certifications, education } from "@/content/credentials";
import { ease, springPop } from "@/lib/motion";
import { SectionHead } from "@/components/ui/SectionHead";

const note = "relative flex w-full flex-col border-2 border-ink p-6 shadow-[3px_4px_0_#141210] md:p-7 rounded-[14px_22px_16px_24px/22px_14px_24px_16px]";

export function Credentials() {
  return (
    <section id="credentials" className="scroll-mt-16 py-12 sm:py-16 md:py-24 lg:py-[120px]">
      <div className="container-page">
        <SectionHead eyebrow="Education & certifications" title="Where I learned it." paper="/assets/paper/torn-purple-sm.webp" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
          {/* Education */}
          <div>
            <p className="eyebrow mb-4">Education</p>
            {education.map((e) => (
              <motion.article
                key={e.degree}
                className={note}
                style={{ background: "var(--color-note-yellow)", transformOrigin: "top" }}
                initial={{ rotateX: -18, opacity: 0, y: -16 }}
                whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease }}
              >
                <span className="tape tape-2 -top-4 left-6 -rotate-3" aria-hidden />
                <motion.div
                  aria-hidden
                  className="absolute -right-3 -top-5 w-12"
                  initial={{ scale: 0, rotate: -30 }}
                  whileInView={{ scale: 1, rotate: 10 }}
                  viewport={{ once: true }}
                  transition={{ ...springPop, delay: 0.4 }}
                >
                  <Image src="/assets/doodles/pencil-sm.webp" alt="" width={400} height={262} className="h-auto w-full drop-shadow-md" />
                </motion.div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">{e.when}</p>
                <h3 className="mt-2 pr-8 font-display text-[clamp(22px,2.4vw,28px)] font-extrabold leading-tight tracking-tight">{e.degree}</h3>
                <p className="mt-1 text-[16px] font-semibold">{e.school}</p>
                <p className="text-[15px] text-ink-2">{e.where}</p>
                <p className="mt-4 w-fit rounded-full border-2 border-ink bg-white px-3 py-1 font-display text-[16px] font-bold">{e.grade}</p>
                <p className="mt-4 text-[15px] leading-relaxed text-ink">{e.line}</p>
              </motion.article>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <p className="eyebrow mb-4">Certifications</p>
            <ul className="grid gap-5 sm:grid-cols-2">
              {certifications.map((c, i) => (
                <motion.li
                  key={c.name}
                  className="flex"
                  style={{ transformOrigin: "top" }}
                  initial={{ rotateX: -18, opacity: 0, y: -16 }}
                  whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                >
                  <article className={note} style={{ background: ["var(--color-note-sky)", "var(--color-note-peach)", "var(--color-note-mint)"][i % 3] }}>
                    <span className={`tape tape-${(i % 3) + 2} -top-4 left-6 -rotate-3`} aria-hidden />
                    <p className="flex items-center gap-2 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-2">
                      <span className="text-success">✓</span> {c.issuer} · {c.year}
                    </p>
                    <h3 className="mt-2 font-display text-[20px] font-bold leading-tight tracking-tight">{c.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink">{c.line}</p>
                  </article>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
