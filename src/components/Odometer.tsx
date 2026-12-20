import { useEffect, useMemo, useRef } from 'react';
import { animate } from 'animejs';
import { useInView, useReducedMotion } from 'motion/react';
import '../styles/odometer.css';

type Mode = 'count' | 'reel';

interface OdometerProps {
  value: string;
  mode?: Mode;
  delay?: number;
  className?: string;
}

interface Column {
  kind: 'digit';
  key: string;
  column: number;
  place: number;
  targetOffset: number;
  strip: string;
}

interface StaticChar {
  kind: 'static';
  key: string;
  char: string;
}

type Part = Column | StaticChar;

function parseValue(value: string, mode: Mode): { parts: Part[]; target: number } {
  const digitsOnly = value.replace(/[^0-9]/g, '');
  const target = Number(digitsOnly || '0');
  const digitCount = digitsOnly.length;
  const parts: Part[] = [];
  let digitIndex = 0;

  for (const [index, char] of Array.from(value).entries()) {
    if (/\d/.test(char)) {
      const digit = Number(char);
      const place = digitCount - 1 - digitIndex;
      const column = digitIndex;
      digitIndex += 1;

      let targetOffset: number;
      if (mode === 'count') {
        targetOffset = Math.floor(target / 10 ** place);
      } else {
        // Off-screen wheels spin a cycle before landing on the year; units spin twice.
        const cycles = place === 0 ? 2 : 1;
        targetOffset = cycles * 10 + digit;
      }

      const repeats = Math.max(1, Math.ceil((targetOffset + 1) / 10));
      parts.push({
        kind: 'digit',
        key: `d-${index}`,
        column,
        place,
        targetOffset,
        strip: '0123456789'.repeat(repeats),
      });
    } else {
      parts.push({ kind: 'static', key: `s-${index}`, char });
    }
  }

  return { parts, target };
}

/** Mechanical odometer offset for a wheel at `place`, with carry near the rollover. */
function wheelOffset(value: number, place: number): number {
  if (place === 0) return value;
  const unit = 10 ** place;
  const whole = Math.floor(value / unit);
  const remainder = value % unit;
  const carry = Math.min(1, Math.max(0, remainder - (unit - 1)));
  return whole + carry;
}

export default function Odometer({ value, mode = 'count', delay = 0, className }: OdometerProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const stripRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const startedRef = useRef(false);
  const inView = useInView(rootRef, { once: true, amount: 0.35, margin: '0px 0px -6% 0px' });
  const reduce = useReducedMotion();
  const { parts, target } = useMemo(() => parseValue(value, mode), [value, mode]);
  const columns = useMemo(
    () => parts.filter((part): part is Column => part.kind === 'digit'),
    [parts],
  );

  useEffect(() => {
    const placeAll = (getOffset: (column: Column) => number) => {
      columns.forEach((column, index) => {
        const el = stripRefs.current[index];
        if (el) el.style.transform = `translate3d(0, -${getOffset(column)}em, 0)`;
      });
    };

    if (reduce) {
      placeAll((column) => column.targetOffset);
      return;
    }

    if (startedRef.current) return;

    if (!inView) {
      placeAll(() => 0);
      return;
    }

    startedRef.current = true;
    placeAll(() => 0);

    const animations: Array<{ pause: () => void }> = [];

    if (mode === 'count') {
      const state = { value: 0 };
      const controls = animate(state, {
        value: target,
        duration: 1550,
        delay,
        ease: 'outExpo',
        onUpdate: () => {
          placeAll((column) => wheelOffset(state.value, column.place));
        },
        onComplete: () => {
          placeAll((column) => column.targetOffset);
        },
      });
      animations.push(controls);
    } else {
      columns.forEach((column, index) => {
        const el = stripRefs.current[index];
        if (!el) return;
        const state = { value: 0 };
        const controls = animate(state, {
          value: column.targetOffset,
          duration: 1450,
          delay: delay + index * 55,
          ease: 'outExpo',
          onUpdate: () => {
            el.style.transform = `translate3d(0, -${state.value}em, 0)`;
          },
          onComplete: () => {
            el.style.transform = `translate3d(0, -${column.targetOffset}em, 0)`;
          },
        });
        animations.push(controls);
      });
    }

    return () => {
      animations.forEach((animation) => animation.pause());
    };
  }, [columns, delay, inView, mode, reduce, target]);

  return (
    <span ref={rootRef} className={`odo${className ? ` ${className}` : ''}`}>
      <span className="sr-only">{value}</span>
      <span className="odo-digits" aria-hidden="true">
        {parts.map((part) =>
          part.kind === 'static' ? (
            <span key={part.key} className="odo-static">
              {part.char}
            </span>
          ) : (
            <span key={part.key} className="odo-digit">
              <span
                ref={(el) => {
                  stripRefs.current[part.column] = el;
                }}
                className="odo-strip"
                style={{ transform: `translate3d(0, -${part.targetOffset}em, 0)` }}
              >
                {Array.from(part.strip).map((char, index) => (
                  <span key={index} className="odo-cell">
                    {char}
                  </span>
                ))}
              </span>
            </span>
          ),
        )}
      </span>
    </span>
  );
}
