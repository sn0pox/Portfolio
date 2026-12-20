import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import type { Stat } from '../lib/content/types';
import Odometer from './Odometer';
import '../styles/stats.css';

interface StatsProps {
  stats: Stat[];
  variant?: 'about' | 'cap';
}

export default function Stats({ stats, variant = 'about' }: StatsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduce = useReducedMotion();

  return (
    <div ref={ref} className={`stats-odometer stats-odometer--${variant}`}>
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={`stat${inView ? ' is-in' : ''}`}
          style={{ transitionDelay: `${index * 80}ms` }}
        >
          <motion.div
            className="stat-inner"
            whileHover={reduce ? undefined : { y: -4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <span className="stat-value">
              <Odometer value={stat.value} delay={180 + index * 120} />
            </span>
            <span className="stat-label">{stat.label}</span>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
