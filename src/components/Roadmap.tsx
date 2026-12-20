import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import type { TimelineEntry } from '../lib/content/types';
import Odometer from './Odometer';
import '../styles/roadmap.css';

interface RoadmapProps {
  entries: TimelineEntry[];
}

function RoadmapStop({
  entry,
  index,
  total,
}: {
  entry: TimelineEntry;
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3, margin: '0px 0px -8% 0px' });
  const step = String(index + 1).padStart(2, '0');
  const totalLabel = String(total).padStart(2, '0');

  return (
    <li
      ref={ref}
      className={`roadmap-stop${inView ? ' is-in' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <span className="roadmap-year">
        <Odometer value={entry.year} mode="reel" delay={index * 70} />
      </span>
      <span className="roadmap-node" aria-hidden="true" />
      <div className="roadmap-card">
        <span className="roadmap-step">
          Stop {step} / {totalLabel}
        </span>
        <h3 className="roadmap-role">{entry.title}</h3>
        <p className="roadmap-org">{entry.org}</p>
        {entry.note && <p className="roadmap-note">{entry.note}</p>}
      </div>
    </li>
  );
}

export default function Roadmap({ entries }: RoadmapProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 72%', 'end 78%'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const scaleY = useTransform(smooth, [0, 1], [0, 1]);

  useEffect(() => {
    // Kept in an effect so the server and first client render agree on markup.
    setReduced(prefersReduced === true);
  }, [prefersReduced]);

  return (
    <div className="roadmap-wrap">
      <div className="roadmap-rail" aria-hidden="true">
        <motion.span className="roadmap-rail-fill" style={reduced ? { scaleY: 1 } : { scaleY }} />
      </div>
      <ol ref={listRef} className="roadmap-list">
        {entries.map((entry, index) => (
          <RoadmapStop
            key={`${entry.year}-${entry.title}`}
            entry={entry}
            index={index}
            total={entries.length}
          />
        ))}
      </ol>
    </div>
  );
}
