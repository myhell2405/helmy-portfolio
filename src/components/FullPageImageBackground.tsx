"use client";

import type { MotionValue } from "motion/react";
import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

const IMPACT = { x: 720, y: 520 };

const PRIMARY_CRACKS = [
  { d: "M720 520 L698 443 L710 374 L678 309 L693 230 L661 157 L672 82 L651 0", w: 2.8 },
  { d: "M720 520 L760 438 L754 370 L796 305 L822 236 L867 181 L889 102 L935 0", w: 2.35 },
  { d: "M720 520 L789 480 L861 478 L936 445 L1018 452 L1092 412 L1176 408 L1265 365 L1360 374 L1440 338", w: 2.7 },
  { d: "M720 520 L790 564 L843 625 L918 655 L977 721 L1052 751 L1115 815 L1193 846 L1260 900", w: 2.45 },
  { d: "M720 520 L690 600 L704 680 L670 749 L684 825 L649 900", w: 2.55 },
  { d: "M720 520 L654 566 L586 578 L525 624 L448 641 L380 692 L301 711 L238 762 L151 786 L78 839 L0 854", w: 2.4 },
  { d: "M720 520 L661 452 L590 411 L544 345 L467 309 L424 240 L349 205 L299 137 L230 96 L185 0", w: 2.15 },
  { d: "M720 520 L774 583 L787 650 L840 714 L851 783 L904 844 L920 900", w: 2.05 },
  { d: "M720 520 L629 506 L554 476 L475 483 L397 448 L315 458 L236 425 L154 435 L76 401 L0 410", w: 2.25 },
  { d: "M720 520 L779 503 L836 526 L900 507 L966 534 L1030 510 L1096 535 L1162 513 L1233 537 L1300 515 L1376 533 L1440 514", w: 1.85 },
  { d: "M720 520 L678 658 L622 720 L595 793 L537 846 L508 900", w: 1.9 },
  { d: "M720 520 L643 474 L580 427 L510 408 L448 358 L371 340 L309 292 L231 274 L171 221 L89 204 L0 156", w: 1.9 },
  { d: "M720 520 L808 540 L872 579 L950 592 L1014 633 L1091 651 L1150 700 L1231 719 L1295 772 L1372 795 L1440 846", w: 1.95 },
  { d: "M720 520 L704 393 L728 319 L716 247 L742 178 L729 103 L748 0", w: 1.65 },
  { d: "M720 520 L587 532 L511 557 L438 550 L356 581 L279 573 L197 611 L123 607 L48 646 L0 642", w: 1.75 },
  { d: "M720 520 L837 451 L904 393 L980 363 L1041 303 L1124 277 L1190 216 L1270 192 L1344 127 L1440 90", w: 1.75 },
  { d: "M720 520 L755 628 L750 713 L781 794 L770 900", w: 1.65 },
  { d: "M720 520 L635 620 L565 666 L511 737 L430 780 L378 850 L296 900", w: 1.8 },
];

const BRANCH_CRACKS = [
  "M699 443 L650 419 L624 386 L578 369 L550 335 L506 322",
  "M710 374 L754 350 L779 317 L824 299 L846 265 L889 249",
  "M678 309 L638 282 L618 246 L574 226 L547 188 L500 174",
  "M693 230 L733 206 L752 169 L796 149 L820 109 L862 87",
  "M760 438 L819 418 L847 385 L897 372 L927 337 L974 323",
  "M822 236 L793 205 L781 166 L746 141 L733 103",
  "M861 478 L884 523 L920 549 L934 591 L975 617",
  "M936 445 L950 401 L984 378 L1000 337 L1040 317",
  "M1018 452 L1041 482 L1081 494 L1105 531 L1152 546",
  "M1092 412 L1110 372 L1148 353 L1165 313 L1202 295",
  "M1176 408 L1201 440 L1240 454 L1265 489 L1310 502",
  "M790 564 L774 610 L791 644 L779 679",
  "M843 625 L884 609 L918 627 L954 612 L988 630",
  "M918 655 L910 694 L941 719 L951 755",
  "M977 721 L1019 695 L1056 706 L1088 683 L1125 689",
  "M1052 751 L1044 790 L1074 820 L1080 858",
  "M690 600 L642 635 L615 672 L568 694",
  "M704 680 L737 706 L748 743 L785 768",
  "M670 749 L630 769 L608 807 L563 830",
  "M684 825 L715 850 L729 883",
  "M586 578 L557 610 L516 615 L490 652",
  "M525 624 L537 665 L515 699 L524 733",
  "M448 641 L430 607 L393 591 L372 558",
  "M380 692 L337 676 L310 642 L268 627",
  "M301 711 L284 746 L242 760 L223 795",
  "M238 762 L194 739 L159 746 L127 719",
  "M154 435 L132 472 L95 484 L74 521",
  "M315 458 L304 414 L272 390 L259 351",
  "M397 448 L404 408 L379 375 L384 338",
  "M467 309 L484 273 L465 242 L476 205",
  "M349 205 L328 173 L337 137 L315 105",
  "M154 435 L165 394 L145 360 L158 321",
  "M554 476 L530 443 L494 433 L472 401",
  "M629 506 L599 485 L577 456 L542 445",
  "M836 526 L862 558 L902 566 L927 602",
  "M1030 510 L1054 474 L1094 463 L1122 429",
  "M1162 513 L1183 555 L1221 571 L1240 610",
  "M1233 537 L1260 506 L1299 497 L1326 461",
  "M1344 127 L1329 84 L1350 48 L1339 0",
  "M230 96 L248 58 L236 25 L252 0",
  "M78 839 L91 878 L75 900",
  "M1372 795 L1398 759 L1432 747 L1440 717",
];

const IMPACT_RINGS = [
  "M720 418 L744 426 L758 445 L782 451 L792 477 L781 499 L800 520 L783 542 L788 568 L764 580 L756 608 L729 611 L710 633 L686 619 L659 628 L645 604 L619 594 L626 568 L605 548 L620 525 L612 500 L635 485 L639 458 L666 454 L681 431 L704 438 Z",
  "M720 367 L753 375 L778 395 L810 401 L824 432 L847 451 L839 485 L856 512 L840 542 L848 575 L821 595 L813 627 L780 637 L758 662 L725 651 L693 669 L668 645 L635 641 L625 608 L598 588 L607 555 L587 527 L602 496 L595 463 L625 444 L632 411 L665 403 L686 378 Z",
  "M720 313 L761 324 L789 349 L831 355 L852 389 L883 411 L877 451 L899 483 L887 522 L900 560 L868 589 L861 628 L824 646 L796 678 L756 670 L720 696 L684 673 L644 680 L622 647 L584 633 L581 592 L550 566 L565 527 L550 490 L579 459 L578 419 L614 399 L628 360 L671 357 Z",
];

const CORE_SHARDS = [
  { d: "M720 520 L676 445 L628 438 L655 495 Z", dx: -8, dy: -8 },
  { d: "M720 520 L676 445 L710 398 L742 428 L748 484 Z", dx: -2, dy: -10 },
  { d: "M720 520 L748 484 L821 446 L845 488 L780 533 Z", dx: 9, dy: -5 },
  { d: "M720 520 L780 533 L835 579 L805 624 L748 586 Z", dx: 10, dy: 5 },
  { d: "M720 520 L748 586 L704 646 L670 615 L681 557 Z", dx: 3, dy: 10 },
  { d: "M720 520 L681 557 L615 584 L589 542 L635 502 Z", dx: -10, dy: 6 },
  { d: "M676 445 L642 369 L682 332 L710 398 Z", dx: -6, dy: -9 },
  { d: "M710 398 L742 326 L790 350 L821 446 L748 484 Z", dx: 6, dy: -8 },
  { d: "M845 488 L916 432 L957 470 L927 529 L835 579 L780 533 Z", dx: 11, dy: -2 },
  { d: "M835 579 L916 602 L902 657 L846 676 L805 624 Z", dx: 10, dy: 8 },
  { d: "M748 586 L805 624 L775 694 L724 716 L704 646 Z", dx: 5, dy: 11 },
  { d: "M670 615 L704 646 L672 704 L619 687 L589 632 Z", dx: -5, dy: 12 },
  { d: "M615 584 L589 632 L530 616 L507 565 L589 542 Z", dx: -11, dy: 5 },
  { d: "M589 542 L507 565 L480 509 L525 466 L635 502 Z", dx: -12, dy: -2 },
  { d: "M635 502 L525 466 L550 411 L605 397 L676 445 Z", dx: -9, dy: -6 },
  { d: "M676 445 L605 397 L642 369 L682 332 L710 398 Z", dx: -4, dy: -11 },
];

const PANE_RAYS = [
  { x: 185, y: 0 },
  { x: 651, y: 0 },
  { x: 748, y: 0 },
  { x: 935, y: 0 },
  { x: 1200, y: 0 },
  { x: 1440, y: 0 },
  { x: 1440, y: 90 },
  { x: 1440, y: 338 },
  { x: 1440, y: 514 },
  { x: 1440, y: 846 },
  { x: 1440, y: 900 },
  { x: 1260, y: 900 },
  { x: 920, y: 900 },
  { x: 649, y: 900 },
  { x: 296, y: 900 },
  { x: 0, y: 900 },
  { x: 0, y: 854 },
  { x: 0, y: 642 },
  { x: 0, y: 410 },
  { x: 0, y: 156 },
  { x: 0, y: 0 },
];

const PANE_SHARDS = PANE_RAYS.map((point, index) => {
  const next = PANE_RAYS[(index + 1) % PANE_RAYS.length];
  const midX = (point.x + next.x) / 2;
  const midY = (point.y + next.y) / 2;
  const length = Math.hypot(midX - IMPACT.x, midY - IMPACT.y) || 1;
  const separation = 4.5;
  return {
    d: `M${IMPACT.x} ${IMPACT.y} L${point.x} ${point.y} L${next.x} ${next.y} Z`,
    dx: Math.round(((midX - IMPACT.x) / length) * separation),
    dy: Math.round(((midY - IMPACT.y) / length) * separation),
  };
});

const SHARDS = [...PANE_SHARDS, ...CORE_SHARDS];

function GlassShard({
  shard,
  index,
  fracture,
  burst,
}: {
  shard: (typeof SHARDS)[number];
  index: number;
  fracture: MotionValue<number>;
  burst: MotionValue<number>;
}) {
  const x = useTransform(
    [fracture, burst],
    ([damage, impact]: [number, number]) => shard.dx * damage * (1 + impact * 0.65),
  );
  const y = useTransform(
    [fracture, burst],
    ([damage, impact]: [number, number]) => shard.dy * damage * (1 + impact * 0.65),
  );

  return (
    <motion.g
      clipPath={`url(#mirror-shard-${index})`}
      style={{ x, y, opacity: fracture }}
    >
      <image
        href="/bg.webp"
        x="0"
        y="0"
        width="1440"
        height="900"
        preserveAspectRatio="xMidYMid slice"
        filter={index >= PANE_RAYS.length ? "url(#mirror-prism)" : undefined}
        opacity="1"
      />
      <path
        d={shard.d}
        fill={index % 3 === 0 ? "url(#glass-shard-cool)" : "url(#glass-shard-clear)"}
        stroke="rgba(203,213,225,0.2)"
        strokeWidth={index < 6 ? 0.7 : 0.45}
        strokeLinejoin="round"
      />
    </motion.g>
  );
}

export default function FullPageImageBackground() {
  const shouldReduceMotion = useReducedMotion();
  const repairProgress = useMotionValue(0);
  const staticProgress = useMotionValue(0);
  const progress = shouldReduceMotion ? staticProgress : repairProgress;
  const burstTarget = useMotionValue(0);
  const burst = useSpring(burstTarget, { stiffness: 170, damping: 22, mass: 0.45 });
  const burstStart = useMotionValue(0);
  const fracture = useTransform(
    [progress, burst, burstStart],
    ([scroll, impact, start]: [number, number, number]) => {
      const clickFracture =
        start >= 0.999
          ? 0
          : impact *
            (scroll <= start
              ? 1
              : Math.max(1 - (scroll - start) / (1 - start), 0));
      return Math.max(1 - scroll, clickFracture);
    },
  );
  const intactImageOpacity = useTransform(fracture, [0, 1], [1, 0.28]);
  const frostOpacity = useTransform(fracture, [0, 1], [0, 0.2]);
  const primaryPathLength = fracture;
  const primaryOpacity = fracture;
  const branchPathLength = fracture;
  const branchOpacity = fracture;
  const ringPathLength = fracture;
  const ringOpacity = fracture;
  const shardOpacity = fracture;
  const impactOpacity = fracture;

  useEffect(() => {
    if (shouldReduceMotion) return;
    let burstFrame = 0;

    const updateProgress = () => {
      const contact = document.getElementById("contact");
      const contactTop = contact
        ? contact.getBoundingClientRect().top + window.scrollY
        : document.documentElement.scrollHeight;
      const repairEnd = Math.max(contactTop - window.innerHeight * 0.35, 1);
      repairProgress.set(Math.max(0, Math.min(window.scrollY / repairEnd, 1)));
    };

    const onPress = (event: PointerEvent) => {
      const target = event.target;
      if (
        !(target instanceof Element) ||
        target.closest("a, button, input, textarea, select, [role='button'], [contenteditable='true']")
      ) {
        return;
      }

      const currentProgress = progress.get();
      if (currentProgress >= 0.999) return;

      burstStart.set(currentProgress);
      window.cancelAnimationFrame(burstFrame);
      burstTarget.set(0);
      burstFrame = window.requestAnimationFrame(() => burstTarget.set(1));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    window.addEventListener("pointerdown", onPress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointerdown", onPress);
      window.cancelAnimationFrame(burstFrame);
    };
  }, [burstStart, burstTarget, progress, repairProgress, shouldReduceMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden bg-[#05060b]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
            <defs>
              <filter id="mirror-prism" x="-6%" y="-6%" width="112%" height="112%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.014 0.022"
                  numOctaves="1"
                  seed="13"
                  result="mirror-ripple"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="mirror-ripple"
                  scale="7"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
              {SHARDS.map((shard, index) => (
                <clipPath key={`clip-${index}`} id={`mirror-shard-${index}`} clipPathUnits="userSpaceOnUse">
                  <path d={shard.d} />
                </clipPath>
              ))}
              <radialGradient id="mirror-frost" cx="48%" cy="54%" r="75%">
                <stop offset="0%" stopColor="#dbeafe" stopOpacity="0.14" />
                <stop offset="42%" stopColor="#94a3b8" stopOpacity="0.065" />
                <stop offset="100%" stopColor="#020617" stopOpacity="0.28" />
              </radialGradient>
              <linearGradient id="fracture-glint" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#111827" stopOpacity="0.52" />
                <stop offset="18%" stopColor="#334155" stopOpacity="0.42" />
                <stop offset="42%" stopColor="#94a3b8" stopOpacity="0.48" />
                <stop offset="50%" stopColor="#cbd5e1" stopOpacity="0.56" />
                <stop offset="64%" stopColor="#94a3b8" stopOpacity="0.42" />
                <stop offset="82%" stopColor="#64748b" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0.58" />
              </linearGradient>
              <linearGradient id="glass-shard-cool" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.25" />
                <stop offset="35%" stopColor="#cbd5e1" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.13" />
              </linearGradient>
              <linearGradient id="glass-shard-clear" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
                <stop offset="48%" stopColor="#cbd5e1" stopOpacity="0.025" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.16" />
              </linearGradient>
              <radialGradient id="impact-flash" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.18" />
                <stop offset="8%" stopColor="#94a3b8" stopOpacity="0.12" />
                <stop offset="24%" stopColor="#64748b" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0" />
              </radialGradient>
              <filter id="fracture-shadow" x="-15%" y="-15%" width="130%" height="130%">
                <feGaussianBlur stdDeviation="1.3" />
              </filter>
              <filter id="fracture-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="1.45" />
              </filter>
              <filter
                id="mirror-restored"
                x="-4%"
                y="-4%"
                width="108%"
                height="108%"
                colorInterpolationFilters="sRGB"
              >
                <feConvolveMatrix
                  order="3"
                  kernelMatrix="0 -0.12 0 -0.12 1.48 -0.12 0 -0.12 0"
                  preserveAlpha="true"
                />
              </filter>
              <filter id="impact-bloom" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>

            {/* The portrait is the mirrored surface itself, not a layer behind a pane. */}
            <motion.g style={{ opacity: intactImageOpacity }}>
              <image
                href="/bg.webp"
                x="0"
                y="0"
                width="1440"
                height="900"
                preserveAspectRatio="xMidYMid slice"
                filter="url(#mirror-restored)"
              />
            </motion.g>
            {/* Each displaced shard contains its own refracted piece of the portrait. */}
            <motion.g style={{ opacity: shardOpacity }}>
              {SHARDS.map((shard, index) => (
                <GlassShard
                  key={`shard-${index}`}
                  shard={shard}
                  index={index}
                  fracture={fracture}
                  burst={burst}
                />
              ))}
            </motion.g>

            {/* A single reflection tint sits on the mirror surface, over every image fragment. */}
            <rect x="0" y="0" width="1440" height="900" fill="#05060b" opacity="0.34" />
            <motion.rect
              x="0"
              y="0"
              width="1440"
              height="900"
              fill="url(#mirror-frost)"
              style={{ opacity: frostOpacity }}
            />

            {/* Broken concentric stress rings around the impact point. */}
            <motion.g style={{ opacity: ringOpacity }}>
              {IMPACT_RINGS.map((d, index) => (
                <g key={`ring-${index}`}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={index === 0 ? 2.8 : 1.9}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    opacity="0.16"
                    style={{ pathLength: ringPathLength }}
                    filter="url(#fracture-glow)"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#02040a"
                    strokeWidth={index === 0 ? 4 : 2.8}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: ringPathLength }}
                    transform="translate(1.4 1.6)"
                    filter="url(#fracture-shadow)"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={index === 0 ? 1.15 : 0.8}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: ringPathLength }}
                  />
                </g>
              ))}
            </motion.g>

            {/* Fine branches create the dense spiderweb around the impact. */}
            <motion.g style={{ opacity: branchOpacity }}>
              {BRANCH_CRACKS.map((d, index) => (
                <g key={`branch-${index}`}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={index < 14 ? 1.8 : 1.25}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    opacity="0.16"
                    style={{ pathLength: branchPathLength }}
                    filter="url(#fracture-glow)"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="rgba(0,0,0,0.86)"
                    strokeWidth={index < 14 ? 1.8 : 1.25}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: branchPathLength }}
                    transform="translate(1.1 1.3)"
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={index < 14 ? 0.85 : 0.58}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: branchPathLength }}
                  />
                </g>
              ))}
            </motion.g>

            {/* Long, angular fractures radiate from the impact to the pane edges. */}
            <motion.g style={{ opacity: primaryOpacity }}>
              {PRIMARY_CRACKS.map((crack, index) => (
                <g key={`primary-${index}`}>
                  <motion.path
                    d={crack.d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={crack.w * 1.6}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    opacity="0.16"
                    style={{ pathLength: primaryPathLength }}
                    filter="url(#fracture-glow)"
                  />
                  <motion.path
                    d={crack.d}
                    fill="none"
                    stroke="rgba(0,0,0,0.92)"
                    strokeWidth={crack.w * 2.2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: primaryPathLength }}
                    transform="translate(1.7 1.9)"
                    filter="url(#fracture-shadow)"
                  />
                  <motion.path
                    d={crack.d}
                    fill="none"
                    stroke="url(#fracture-glint)"
                    strokeWidth={crack.w * 0.72}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    style={{ pathLength: primaryPathLength }}
                  />
                </g>
              ))}
            </motion.g>

            {/* Tiny star-shaped impact splinters and specular flash. */}
            <motion.g style={{ opacity: impactOpacity }}>
              <circle cx={IMPACT.x} cy={IMPACT.y} r="48" fill="url(#impact-flash)" filter="url(#impact-bloom)" />
            </motion.g>
      </svg>
    </div>
  );
}
