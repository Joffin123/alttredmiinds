/*
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { industries } from '@/data/site';
import { Reveal, WordReveal, ease } from './motion';

export default function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="container-site pt-28 lg:pt-[91px]"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <WordReveal
          lines={['Where We Play (And Win)']}
          className="heading-xl text-[36px] sm:text-[48px] lg:text-[56px]"
        />

        <Reveal
          as="p"
          delay={0.2}
          className="max-w-[600px] text-[17px] leading-[1.55] text-muted lg:mt-3 lg:text-[19px]"
        >
          We don&apos;t spread thin across every industry. We go deep in three,
          because mastery beats mediocrity.
        </Reveal>
      </div>

      <span id="industries-title" className="sr-only">
        Industries we specialise in
      </span>

      <motion.div
        className="mt-10 h-px origin-left bg-line lg:mt-12"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      />

      <div
        className="mt-9 flex flex-col gap-3 lg:h-[496px] lg:flex-row"
        onMouseLeave={() => setActive(0)}
      >
        {industries.map((ind, i) => {
          const isActive = active === i;

          return (
            <motion.article
              key={ind.id}
              id={ind.id}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease,
              }}
              style={{
                flexGrow: isActive ? 1.75 : 1,
              }}
              className="group relative h-[420px] scroll-mt-28 overflow-hidden border border-line bg-ink outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-brand lg:h-full lg:basis-0"
            >
              {ind.href && (
                <a
                  href={ind.href}
                  aria-label={`View ${ind.title}`}
                  className="absolute inset-0 z-30"
                />
              )}

              <div className="absolute inset-0">
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={`object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                    isActive
                      ? 'scale-105 brightness-100 grayscale-0'
                      : 'scale-100 brightness-[0.7] grayscale'
                  }`}
                />
              </div>

              <p className="absolute left-[21px] top-[19px] font-mono text-[10px] tracking-[0.04em] text-sand">
                0{i + 1} / 0{industries.length}
              </p>

              <div className="absolute inset-x-[21px] bottom-[22px]">
                <h3 className="whitespace-nowrap font-serif text-[30px] font-light leading-[1.35] text-cream lg:text-[33px]">
                  {ind.title}
                </h3>

                <p className="mt-2 max-w-[560px] text-[13.6px] leading-[1.4] text-sand">
                  {ind.body}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
  */

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { industries } from '@/data/site';
import { Reveal, WordReveal, ease } from './motion';

const countWords = ['zero', 'one', 'two', 'three', 'four', 'five'];

export default function Industries() {
  // null = nothing hovered, both cards sit balanced
  const [active, setActive] = useState(null);
  const count = countWords[industries.length] ?? industries.length;

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="container-site pt-28 lg:pt-[91px]"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <WordReveal
          lines={['Where We Play (And Win)']}
          className="heading-xl text-[36px] sm:text-[48px] lg:text-[56px]"
        />

        <Reveal
          as="p"
          delay={0.2}
          className="max-w-[600px] text-[17px] leading-[1.55] text-muted lg:mt-3 lg:text-[19px]"
        >
          We don&apos;t spread thin across every industry. We go deep in {count},
          because mastery beats mediocrity.
        </Reveal>
      </div>

      <span id="industries-title" className="sr-only">
        Industries we specialise in
      </span>

      <motion.div
        className="mt-10 h-px origin-left bg-line lg:mt-12"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      />

      <div
        className="mt-9 flex flex-col gap-4 lg:h-[580px] lg:flex-row lg:gap-5"
        onMouseLeave={() => setActive(null)}
      >
        {industries.map((ind, i) => {
          const isActive = active === i;
          const isDimmed = active !== null && !isActive;

          return (
            <motion.article
              key={ind.id}
              id={ind.id}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, delay: i * 0.12, ease }}
              style={{ flexGrow: isActive ? 1.25 : 1 }}
              className="group relative h-[440px] scroll-mt-28 overflow-hidden border border-line bg-ink outline-none transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-brand lg:h-full lg:basis-0"
            >
              {ind.href && (
                <a
                  href={ind.href}
                  aria-label={`View ${ind.title}`}
                  className="absolute inset-0 z-30"
                />
              )}

              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                    isActive ? 'scale-105' : 'scale-100'
                  } ${
                    isDimmed
                      ? 'brightness-[0.6] grayscale'
                      : 'brightness-90 grayscale-0'
                  }`}
                />
              </div>

              {/* Gradient for text legibility */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
              />

              {/* Top row: index + arrow */}
              <div className="absolute inset-x-6 top-6 flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.06em] text-sand">
                  0{i + 1} / 0{industries.length}
                </p>

                {ind.href && (
                  <span
                    aria-hidden
                    className={`flex h-10 w-10 items-center justify-center rounded-full border border-cream/40 text-cream transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                      isActive
                        ? 'translate-x-0 bg-cream/15 opacity-100'
                        : '-translate-x-1 opacity-60'
                    }`}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M2 12 12 2M5 2h7v7" />
                    </svg>
                  </span>
                )}
              </div>

              {/* Bottom content */}
              <div className="absolute inset-x-6 bottom-7 lg:bottom-8">
                <h3 className="font-serif text-[30px] font-light leading-[1.2] text-cream lg:text-[38px]">
                  {ind.title}
                </h3>

                <p className="mt-3 max-w-[460px] text-[14.5px] leading-[1.5] text-sand">
                  {ind.body}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}