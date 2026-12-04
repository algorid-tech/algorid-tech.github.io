import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Animated hero illustration, drawn in SVG and animated with CSS (keyframes in
 * index.css, prefixed `hi-`) plus a pointer parallax in JS.
 * The story: Odoo code types itself in the editor, the Odoo apps light up,
 * an AI model passes signals, a sales chart grows, and the build deploys.
 * With reduced motion every part shows its finished state and nothing moves.
 */

const c = (token: string, alpha = 1) => `hsl(var(--${token}) / ${alpha})`;
const PURPLE = "hsl(258 80% 66%)";
const EDITOR_BG = "#0B1220";

const usePrefersReducedMotion = () => {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

const gearPath = (cx: number, cy: number, outer: number, inner: number, teeth: number) => {
  const points: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const corners = [
      [inner, a],
      [outer, a + step * 0.12],
      [outer, a + step * 0.45],
      [inner, a + step * 0.57],
    ];
    for (const [r, angle] of corners) {
      points.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }
  }
  return `M${points.join("L")}Z`;
};

type Token = [string, string];
const K = "#C084FC"; // keyword
const S = "#86EFAC"; // string
const F = "#60A5FA"; // function / class
const D = "#FBBF24"; // decorator
const T = "#E2E8F0"; // text
const code: Token[][] = [
  [["from ", K], ["odoo ", T], ["import ", K], ["models, fields, api", T]],
  [],
  [["class ", K], ["SaleOrder", F], ["(models.Model):", T]],
  [["    _inherit = ", T], ['"sale.order"', S]],
  [],
  [["    margin_ai = fields.", T], ["Float", F], ["(compute=", T], ['"_predict"', S], [")", T]],
  [],
  [["    @api.depends", D], ["(", T], ['"order_line"', S], [")", T]],
  [["    def ", K], ["_predict", F], ["(self):", T]],
  [["        for ", K], ["order ", T], ["in ", K], ["self:", T]],
  [["            order.margin_ai = model.", T], ["score", F], ["(order)", T]],
];

const apps = [
  { label: "Sales", color: c("primary") },
  { label: "CRM", color: c("accent") },
  { label: "Inventory", color: PURPLE },
  { label: "Website", color: "#F59E0B" },
  { label: "Invoicing", color: "#10B981" },
  { label: "HR", color: "#EC4899" },
];

const layers = [
  { x: 742, ys: [96, 130, 164] },
  { x: 812, ys: [86, 116, 146, 176] },
  { x: 882, ys: [112, 150] },
];
const edges: [number, number, number, number][] = [];
for (let l = 0; l < layers.length - 1; l++) {
  for (const y1 of layers[l].ys) {
    for (const y2 of layers[l + 1].ys) edges.push([layers[l].x, y1, layers[l + 1].x, y2]);
  }
}

const bars = [38, 56, 46, 70, 62, 84, 98];
const flows = [
  "M250 150 C 278 150, 266 220, 290 220",
  "M268 468 C 312 468, 330 440, 330 402",
  "M700 128 C 680 128, 692 190, 670 190",
  "M690 410 C 672 410, 688 336, 670 336",
];

const Card = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: React.ReactNode }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={14} style={{ fill: c("card"), stroke: c("border") }} filter="url(#hi-shadow)" />
    {children}
  </g>
);

const HeroIllustration = () => {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18 });
  const sy = useSpring(py, { stiffness: 60, damping: 18 });
  const nearX = useTransform(sx, (v) => v * 14);
  const nearY = useTransform(sy, (v) => v * 10);
  const midX = useTransform(sx, (v) => v * 7);
  const midY = useTransform(sy, (v) => v * 5);

  const onPointerMove = (event: React.PointerEvent) => {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    px.set(((event.clientX - box.left) / box.width - 0.5) * 2);
    py.set(((event.clientY - box.top) / box.height - 0.5) * 2);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`hero-illustration ${reduced ? "" : "hi-animate"}`}
    >
      <svg
        viewBox="0 0 960 560"
        className="w-full h-auto block"
        role="img"
        aria-label="Illustration: Odoo code being written, Odoo apps, an AI model and a sales chart working together"
      >
        <defs>
          <linearGradient id="hi-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" style={{ stopColor: c("primary", 0.16) }} />
            <stop offset="55%" style={{ stopColor: c("accent", 0.08) }} />
            <stop offset="100%" style={{ stopColor: "hsl(258 80% 66% / 0.24)" }} />
          </linearGradient>
          <pattern id="hi-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" style={{ fill: c("foreground", 0.08) }} />
          </pattern>
          <linearGradient id="hi-bar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: c("primary") }} />
            <stop offset="100%" style={{ stopColor: c("accent", 0.55) }} />
          </linearGradient>
          <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="12" stdDeviation="12" floodColor="#0F172A" floodOpacity="0.14" />
          </filter>
          {flows.map((d, i) => (
            <path key={i} id={`hi-flow-${i}`} d={d} />
          ))}
        </defs>

        {/* Backdrop */}
        <rect width="960" height="560" rx="24" fill="url(#hi-bg)" />
        <rect width="960" height="560" rx="24" fill="url(#hi-dots)" />

        {/* Data lines between the parts */}
        <g>
          {flows.map((d, i) => (
            <path
              key={i}
              d={d}
              className="hi-flow"
              style={{ fill: "none", stroke: c("primary", 0.45), strokeWidth: 2, strokeDasharray: "4 7", animationDelay: `${i * -0.6}s` }}
            />
          ))}
          {!reduced &&
            flows.map((_, i) => (
              <circle key={i} r="4" style={{ fill: c("accent") }}>
                <animateMotion dur={`${2.6 + i * 0.4}s`} repeatCount="indefinite" begin={`${i * 0.7}s`}>
                  <mpath href={`#hi-flow-${i}`} />
                </animateMotion>
              </circle>
            ))}
        </g>

        {/* Gears and deploy status */}
        <motion.g style={{ x: midX, y: midY }}>
          <g className="hi-gear hi-gear-cw" style={{ fill: PURPLE }}>
            <path d={gearPath(128, 318, 50, 40, 12)} />
            <circle cx="128" cy="318" r="16" style={{ fill: c("background") }} />
          </g>
          <g className="hi-gear hi-gear-ccw" style={{ fill: c("primary") }}>
            <path d={gearPath(200, 268, 30, 23, 9)} />
            <circle cx="200" cy="268" r="9" style={{ fill: c("background") }} />
          </g>
          <g className="hi-gear hi-gear-ccw-slow" style={{ fill: c("accent") }}>
            <path d={gearPath(206, 368, 24, 18, 8)} />
            <circle cx="206" cy="368" r="7" style={{ fill: c("background") }} />
          </g>
        </motion.g>

        <motion.g style={{ x: nearX, y: nearY }}>
          <g className="hi-float" style={{ animationDuration: "7s" }}>
            <Card x={40} y={432} w={228} h={72}>
              <circle cx="72" cy="468" r="14" style={{ fill: "#10B981", opacity: 0.15 }} />
              <path d="M65 468 l5 5 l9 -10" style={{ fill: "none", stroke: "#10B981", strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" }} />
              <g style={{ fontSize: 13, fontWeight: 600, fill: c("foreground") }}>
                <text x="96" y="463" className="hi-step" style={{ animationDelay: "0s" }}>Building</text>
                <text x="96" y="463" className="hi-step" style={{ animationDelay: "2s" }}>Running tests</text>
                <text x="96" y="463" className="hi-step hi-step-last" style={{ animationDelay: "4s" }}>Deployed to production</text>
              </g>
              <rect x="96" y="474" width="152" height="6" rx="3" style={{ fill: c("muted") }} />
              <rect x="96" y="474" width="152" height="6" rx="3" className="hi-progress" style={{ fill: "#10B981" }} />
            </Card>
          </g>
        </motion.g>

        {/* Odoo apps */}
        <motion.g style={{ x: nearX, y: nearY }}>
          <g className="hi-float" style={{ animationDuration: "6s" }}>
            <Card x={40} y={50} w={210} h={150}>
              <text x="56" y="76" style={{ fontSize: 14, fontWeight: 700, fill: c("foreground") }}>Odoo apps</text>
              {apps.map((app, i) => {
                const x = 56 + (i % 3) * 62;
                const y = 88 + Math.floor(i / 3) * 52;
                return (
                  <g key={app.label} className="hi-tile" style={{ animationDelay: `${i * 0.5}s` }}>
                    <rect x={x} y={y} width="54" height="44" rx="9" style={{ fill: app.color, opacity: 0.16 }} />
                    <rect x={x + 19} y={y + 8} width="16" height="16" rx="5" style={{ fill: app.color }} />
                    <text x={x + 27} y={y + 37} textAnchor="middle" style={{ fontSize: 9.5, fontWeight: 600, fill: c("foreground", 0.8) }}>
                      {app.label}
                    </text>
                  </g>
                );
              })}
            </Card>
          </g>
        </motion.g>

        {/* AI model */}
        <motion.g style={{ x: nearX, y: nearY }}>
          <g className="hi-float" style={{ animationDuration: "8s", animationDelay: "-2s" }}>
            <Card x={700} y={40} w={220} h={170}>
              <text x="716" y="66" style={{ fontSize: 14, fontWeight: 700, fill: c("foreground") }}>AI model</text>
              <rect x="842" y="54" width="62" height="18" rx="9" style={{ fill: c("primary", 0.12) }} />
              <text x="873" y="67" textAnchor="middle" style={{ fontSize: 9, fontWeight: 600, fill: c("primary") }}>training</text>
              {edges.map(([x1, y1, x2, y2], i) => (
                <line key={`e${i}`} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: c("foreground", 0.12), strokeWidth: 1.2 }} />
              ))}
              {edges.map(([x1, y1, x2, y2], i) => (
                <line
                  key={`s${i}`}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  pathLength={1}
                  className="hi-signal"
                  style={{ stroke: c("accent"), strokeWidth: 2, strokeLinecap: "round", animationDelay: `${(i % 7) * 0.35}s` }}
                />
              ))}
              {layers.flatMap((layer, l) =>
                layer.ys.map((y, i) => (
                  <g key={`n${l}${i}`}>
                    <circle cx={layer.x} cy={y} r="8" style={{ fill: c("card"), stroke: l === 1 ? PURPLE : c("primary"), strokeWidth: 2.2 }} />
                    <circle
                      cx={layer.x}
                      cy={y}
                      r="3.5"
                      className="hi-node"
                      style={{ fill: l === 1 ? PURPLE : c("primary"), animationDelay: `${l * 0.4 + i * 0.2}s` }}
                    />
                  </g>
                )),
              )}
            </Card>
          </g>
        </motion.g>

        {/* Sales chart */}
        <motion.g style={{ x: nearX, y: nearY }}>
          <g className="hi-float" style={{ animationDuration: "7.5s", animationDelay: "-4s" }}>
            <Card x={690} y={330} w={230} h={184}>
              <text x="706" y="356" style={{ fontSize: 14, fontWeight: 700, fill: c("foreground") }}>Sales forecast</text>
              <line x1="706" y1="490" x2="904" y2="490" style={{ stroke: c("border"), strokeWidth: 1.5 }} />
              {bars.map((h, i) => (
                <rect
                  key={i}
                  x={712 + i * 28}
                  y={490 - h}
                  width="16"
                  height={h}
                  rx="4"
                  fill="url(#hi-bar)"
                  className="hi-bar"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
              <path
                d={`M720 ${490 - bars[0] - 14} ${bars.map((h, i) => `L${720 + i * 28} ${490 - h - 14}`).join(" ")}`}
                className="hi-line"
                pathLength={1}
                style={{ fill: "none", stroke: PURPLE, strokeWidth: 2.5, strokeLinecap: "round", strokeLinejoin: "round" }}
              />
            </Card>
          </g>
        </motion.g>

        {/* Code editor: the centre piece */}
        <motion.g style={{ x: midX, y: midY }}>
          <g filter="url(#hi-shadow)">
            <rect x="290" y="128" width="380" height="276" rx="14" style={{ fill: EDITOR_BG }} />
          </g>
          <path d="M290 158 V142 a14 14 0 0 1 14 -14 H656 a14 14 0 0 1 14 14 V158 Z" style={{ fill: "#131C31" }} />
          <circle cx="308" cy="143" r="4" fill="#F87171" />
          <circle cx="322" cy="143" r="4" fill="#FBBF24" />
          <circle cx="336" cy="143" r="4" fill="#34D399" />
          <text x="356" y="147" style={{ fontSize: 12, fill: "#94A3B8" }}>sale_order.py</text>
          <g style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", fontSize: 11.5 }}>
            {code.map((line, i) => {
              const y = 182 + i * 19;
              return (
                <g key={i}>
                  <text x="306" y={y} style={{ fill: "#475569" }}>{i + 1}</text>
                  <text x="330" y={y} xmlSpace="preserve">
                    {line.map(([text, color], j) => (
                      <tspan key={j} style={{ fill: color }}>{text}</tspan>
                    ))}
                  </text>
                  {line.length > 0 && (
                    <rect
                      x="328"
                      y={y - 13}
                      width="336"
                      height="18"
                      className="hi-type"
                      style={{ fill: EDITOR_BG, animationDelay: `${i * 0.42}s` }}
                    />
                  )}
                </g>
              );
            })}
          </g>
          <path d="M290 382 H670 V390 a14 14 0 0 1 -14 14 H304 a14 14 0 0 1 -14 -14 Z" style={{ fill: "#131C31" }} />
          <circle cx="306" cy="393" r="3.5" className="hi-node" style={{ fill: "#34D399" }} />
          <text x="316" y="397" style={{ fontSize: 10.5, fill: "#94A3B8" }}>Odoo 20 · Python 3.12</text>
          <text x="654" y="397" textAnchor="end" style={{ fontSize: 10.5, fill: "#94A3B8" }}>tests passing</text>
        </motion.g>
      </svg>
    </div>
  );
};

export default HeroIllustration;
