import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown } from '@phosphor-icons/react';

import useMotionPref from '../hooks/useMotionPref';
import Magnetic from './Magnetic';
import RollText from './RollText';

/* ---------- Contenuti ---------- */

const TITLE = 'Editorial precision, digital performance';
const ROLE = 'Visual Designer';

const INTRO =
  "I'm Alberto, a visual designer with a background in high-end editorial design. I build identities, magazines, packaging and interfaces that stay consistent from print to screen.";

const PORTRAIT = `${import.meta.env.BASE_URL}assets/images/profile.webp`;

const TITLE_LAG = 40;
const EASE = [0.16, 1, 0.3, 1];

/* ---------- Livello parallax ---------- */

function Layer({
  as = 'div',
  progress,
  y = [0, 0],
  scale = [1, 1],
  className,
  style,
  children,
  ...rest
}) {
  const Tag = motion[as];
  const translateY = useTransform(progress, [0, 1], y);
  const scaleValue = useTransform(progress, [0, 1], scale);

  return (
    <Tag
      {...rest}
      className={className}
      style={{
        y: y[0] === y[1] ? y[0] : translateY,
        scale: scale[0] === scale[1] ? scale[0] : scaleValue,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

/* ---------- Hero ---------- */

export default function HeroParallax() {
  const reduce = useMotionPref();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const px = (value) => (reduce ? 0 : value);

  /* ---------- Scroll parallax ---------- */

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    [1, 0]
  );

  /* ---------- Mouse parallax ---------- */

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const smx = useSpring(mx, {
    stiffness: 60,
    damping: 18,
  });

  const smy = useSpring(my, {
    stiffness: 60,
    damping: 18,
  });

  const portraitX = useTransform(smx, [-0.5, 0.5], [16, -16]);
  const portraitY = useTransform(smy, [-0.5, 0.5], [16, -16]);

  const ringX = useTransform(smx, [-0.5, 0.5], [-28, 28]);
  const ringY = useTransform(smy, [-0.5, 0.5], [-28, 28]);

  const titleX = useTransform(smx, [-0.5, 0.5], [10, -10]);

  useEffect(() => {
    if (reduce) {
      mx.set(0);
      my.set(0);
    }
  }, [reduce, mx, my]);

  const onPointerMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return;

    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();

    if (!width || !height) return;

    mx.set((event.clientX - left) / width - 0.5);
    my.set((event.clientY - top) / height - 0.5);
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  /* ---------- Animazioni di ingresso ---------- */

  const rise = (index = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 48 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reduce ? 0 : 0.9,
      delay: reduce ? 0 : 0.3 + index * 0.12,
      ease: EASE,
    },
  });

  const reveal = {
    initial: reduce ? false : { y: '105%' },
    animate: { y: 0 },
    transition: {
      duration: reduce ? 0 : 1,
      delay: reduce ? 0 : 0.15,
      ease: EASE,
    },
  };

  /* ---------- CTA ---------- */

  const arrow = (
    <span
      className="
        flex h-12 w-12 items-center justify-center
        rounded-full border border-black
        motion-safe:transition-colors motion-safe:duration-300
        group-hover:border-accent
        group-hover:bg-accent
        group-hover:text-white
      "
    >
      <ArrowDown
        size={18}
        weight="bold"
        aria-hidden="true"
        className="
          motion-safe:transition-transform
          motion-safe:duration-300
          motion-safe:group-hover:translate-y-0.5
        "
      />
    </span>
  );

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onPointerCancel={onPointerLeave}
      className="
        grid min-h-[100svh] grid-cols-1 overflow-hidden
        md:grid-cols-[58fr_42fr]
      "
    >
      {/* ---------- Colonna sinistra ---------- */}

      <div
        className="
          relative isolate flex items-end overflow-hidden
          bg-white px-6 pb-14 pt-36
          md:items-center md:pb-20 md:pt-28
          lg:px-12
        "
      >
        {/* Cerchio decorativo */}

        <Layer
          progress={scrollYProgress}
          y={[0, px(-100)]}
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-[18%] -right-[24%]
            aspect-square w-[78%]
          "
        >
          <motion.div
            style={{
              x: reduce ? 0 : ringX,
              y: reduce ? 0 : ringY,
            }}
            className="
              h-full w-full rounded-full
              border border-accent/25
            "
          />
        </Layer>

        {/* Titolo */}

        <motion.h1
          style={{
            opacity: reduce ? 1 : titleOpacity,
            x: reduce ? 0 : titleX,
          }}
          className="
            relative
            text-[clamp(2.75rem,15vw,6rem)]
            font-semibold
            leading-[0.95]
            tracking-[-0.045em]
            md:text-[min(8.4vw,10rem)]
          "
        >
          <span className="sr-only">
            Alberto Scalia — Visual Designer.{' '}
          </span>

          <Layer
            as="span"
            progress={scrollYProgress}
            y={[0, px(TITLE_LAG)]}
            className="block"
          >
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span
                {...reveal}
                className="block"
              >
                {TITLE}
              </motion.span>
            </span>
          </Layer>
        </motion.h1>

        {/* Indicatore di scroll */}

        <div
          aria-hidden="true"
          className="
            absolute bottom-8 left-6 hidden
            h-14 w-px overflow-hidden bg-black/20
            md:block lg:left-12
          "
        >
          <motion.span
            className="block h-5 w-px bg-black"
            initial={reduce ? false : { y: -20 }}
            animate={
              reduce
                ? { y: 0 }
                : { y: [-20, 56] }
            }
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration: 1.6,
                    repeat: 2,
                    ease: 'easeInOut',
                  }
            }
          />
        </div>
      </div>

      {/* ---------- Colonna destra ---------- */}

      <div
        className="
          flex flex-col justify-between
          gap-14 px-6 pb-14 pt-14
          md:px-10 md:pb-20 md:pt-32
          lg:px-16
        "
      >
        {/* Ritratto */}

        <motion.div
          {...rise(0)}
          className="w-fit"
        >
          <Layer
            progress={scrollYProgress}
            y={[0, px(-120)]}
            scale={[1, reduce ? 1 : 0.9]}
          >
            <motion.div
              style={{
                x: reduce ? 0 : portraitX,
                y: reduce ? 0 : portraitY,
              }}
            >
              <div
                className="
                  relative isolate aspect-square
                  w-[clamp(12rem,62vw,18rem)]
                  overflow-hidden rounded-full
                  border-[10px] border-accent
                  bg-white
                  md:w-[clamp(12rem,27vw,28rem)]
                "
              >
                <img
                  src={PORTRAIT}
                  alt="Portrait of Alberto Scalia"
                  loading="eager"
                  decoding="async"
                  className="
                    h-full w-full
                    object-cover object-center
                  "
                />
              </div>
            </motion.div>
          </Layer>
        </motion.div>

        {/* Presentazione */}

        <motion.div
          {...rise(1)}
          className="max-w-md"
        >
          <Layer
            progress={scrollYProgress}
            y={[0, px(60)]}
          >
            <p className="mb-5 text-sm font-medium text-black/80">
              {ROLE}
            </p>

            <div className="border-t border-black/20 pt-6">
              <p className="text-lg leading-snug text-black md:text-xl">
                {INTRO}
              </p>

              <Link
                to="/#work"
                className="
                  group mt-8 inline-flex items-center gap-4
                  text-black
                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-8
                  focus-visible:outline-accent
                "
              >
                <span
                  className="
                    font-medium
                    motion-safe:transition-colors
                    motion-safe:duration-300
                    group-hover:text-accent
                  "
                >
                  <RollText>See selected work</RollText>
                </span>

                <Magnetic>{arrow}</Magnetic>
              </Link>
            </div>
          </Layer>
        </motion.div>
      </div>
    </section>
  );
}
