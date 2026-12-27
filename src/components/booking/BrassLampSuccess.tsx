"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { LottieProps } from "lottie-react";

const Lottie = dynamic<LottieProps>(
  () => import("lottie-react").then((m) => m.LottieLight),
  { ssr: false }
);

// Minimal calm vector Lottie JSON: Keraliya brass lamp flame lighting up gently
const LAMP_ANIMATION = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 120,
  h: 120,
  nm: "BrassLamp",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "FlameGlow",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0] },
            { t: 25, s: [55] },
            { t: 45, s: [38] },
            { t: 60, s: [50] },
          ],
        },
        p: { a: 0, k: [60, 42, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [50, 50, 100] },
            { t: 30, s: [115, 115, 100] },
            { t: 60, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          s: { a: 0, k: [48, 48] },
          p: { a: 0, k: [0, 0] },
          nm: "Glow",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.784, 0.573, 0.118, 1] },
          o: { a: 0, k: 60 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Flame",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [0] },
            { t: 18, s: [100] },
          ],
        },
        p: { a: 0, k: [60, 42, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [20, 20, 100] },
            { t: 22, s: [108, 112, 100] },
            { t: 45, s: [96, 100, 100] },
            { t: 60, s: [102, 104, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "sh",
          ks: {
            a: 0,
            k: {
              i: [
                [0, -10],
                [8, 6],
                [-8, 6],
              ],
              o: [
                [0, 0],
                [-2, -10],
                [2, -10],
              ],
              v: [
                [0, -18],
                [10, 8],
                [-10, 8],
              ],
              c: true,
            },
          },
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.89, 0.68, 0.18, 1] },
          o: { a: 0, k: 100 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "LampBase",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        p: { a: 0, k: [60, 74, 0] },
      },
      shapes: [
        {
          ty: "rc",
          s: { a: 0, k: [52, 12] },
          p: { a: 0, k: [0, -12] },
          r: { a: 0, k: 6 },
        },
        {
          ty: "rc",
          s: { a: 0, k: [10, 28] },
          p: { a: 0, k: [0, 8] },
          r: { a: 0, k: 3 },
        },
        {
          ty: "rc",
          s: { a: 0, k: [40, 8] },
          p: { a: 0, k: [0, 24] },
          r: { a: 0, k: 4 },
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.549, 0.416, 0.184, 1] },
          o: { a: 0, k: 100 },
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};

function StaticLampSvg() {
  return (
    <svg width="76" height="76" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <circle cx="40" cy="26" r="14" fill="#C8921E" fillOpacity="0.22" />
      <path d="M40 12C46 21 48 26 40 34C32 26 34 21 40 12Z" fill="#C8921E" />
      <rect x="18" y="38" width="44" height="9" rx="4.5" fill="#8C6A2F" />
      <rect x="36" y="47" width="8" height="17" rx="3" fill="#8C6A2F" />
      <rect x="24" y="64" width="32" height="6" rx="3" fill="#8C6A2F" />
    </svg>
  );
}

export default function BrassLampSuccess() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (reduced) {
    return (
      <div className="flex justify-center">
        <StaticLampSvg />
      </div>
    );
  }

  return (
    <div className="w-20 h-20 mx-auto" aria-hidden="true">
      <Lottie src={LAMP_ANIMATION} autoplay loop={false} className="w-20 h-20" />
    </div>
  );
}
