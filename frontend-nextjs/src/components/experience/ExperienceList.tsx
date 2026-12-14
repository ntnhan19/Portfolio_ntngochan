'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, Clock } from 'lucide-react';
import type { Experience } from '@/data';
import { useLocale } from '@/src/context/LocaleContext';

interface ExperienceListProps {
  items: Experience[];
}

export function ExperienceList({ items }: ExperienceListProps) {
  const { t } = useLocale();

  const translateOrFallback = (key: string, fallback: string) => {
    const translated = t(key);
    return translated !== key ? translated : fallback;
  };

  return (
    <div className="flex flex-col gap-6">
      {items.map((exp, idx) => {
        const baseKey = `experience.items.${exp.id}`;
        const role = translateOrFallback(`${baseKey}.role`, exp.role);
        const company = translateOrFallback(`${baseKey}.company`, exp.company);
        const period = translateOrFallback(`${baseKey}.period`, exp.period);
        const duration = translateOrFallback(`${baseKey}.duration`, exp.duration);
        const summary = translateOrFallback(`${baseKey}.summary`, exp.summary);

        return (
          <motion.article
            key={exp.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="card p-6 md:p-8 flex flex-col gap-5"
          >
            {/* Header row: Role + Company + Period/Duration */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div
                  className="p-3 rounded-xl shrink-0"
                  style={{
                    background: 'var(--accent-light)',
                    border: '1px solid var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                >
                  <Briefcase size={20} />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: 'clamp(1.15rem, 2vw, 1.35rem)',
                      color: 'var(--text-primary)',
                      lineHeight: 1.25,
                    }}
                  >
                    {role}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.95rem',
                      fontWeight: 600,
                      color: 'var(--accent-mid)',
                      marginTop: '0.2rem',
                    }}
                  >
                    {company}
                  </p>
                </div>
              </div>

              <div
                className="flex flex-wrap items-center gap-2 shrink-0"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}
              >
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full"
                  style={{
                    background: 'var(--surface-raised)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Calendar size={12} />
                  {period}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold"
                  style={{
                    background: 'var(--accent-light)',
                    border: '1px solid var(--accent-border)',
                    color: 'var(--accent)',
                  }}
                >
                  <Clock size={12} />
                  {duration}
                </span>
              </div>
            </div>

            {/* Summary */}
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.95rem',
                lineHeight: 1.65,
              }}
            >
              {summary}
            </p>

            {/* Responsibilities */}
            <ul className="grid sm:grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 list-none m-0 p-0">
              {exp.responsibilities.map((resp, rIdx) => {
                const text = translateOrFallback(
                  `${baseKey}.responsibilities.${rIdx}`,
                  resp
                );
                return (
                  <li
                    key={rIdx}
                    className="flex items-start gap-2.5"
                    style={{
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem',
                      lineHeight: 1.55,
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      className="shrink-0 mt-1"
                      style={{ color: 'var(--success)' }}
                    />
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>

            {/* Tools */}
            {exp.tools.length > 0 && (
              <div
                className="flex flex-wrap gap-2 pt-4"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                {exp.tools.map((tool) => (
                  <span key={tool} className="badge">
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </motion.article>
        );
      })}
    </div>
  );
}
