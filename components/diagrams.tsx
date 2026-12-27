"use client";

import { useEffect, useRef } from "react";

const green = "var(--color-green)";
const gold = "var(--color-gold)";
const ink = "var(--color-ink)";
const soft = "var(--color-ink-soft)";
const neutral = "var(--dg-neutral)";

function Levels() {
  return (
    <svg viewBox="0 0 640 320" role="img" aria-label="مستويات الذكاء الاصطناعي من الأوسع للأضيق">
      <rect className="dg-el" x="20" y="16" width="600" height="288" rx="26" fill="none" stroke={neutral} />
      <text className="dg-el dg-label" x="596" y="50" textAnchor="end" fill={green} fontSize="15">
        الذكاء الاصطناعي
      </text>

      <rect className="dg-el" x="72" y="70" width="496" height="212" rx="22" fill="none" stroke={green} strokeWidth="1.6" />
      <text className="dg-el dg-label" x="544" y="104" textAnchor="end" fill={green} fontSize="15">
        التعلم الآلي
      </text>

      <rect className="dg-el" x="124" y="124" width="392" height="136" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
      <text className="dg-el dg-label" x="492" y="158" textAnchor="end" fill={green} fontSize="15">
        التعلم العميق
      </text>

      <rect className="dg-el dg-gold" x="176" y="182" width="288" height="58" rx="14" fill="none" stroke={gold} strokeWidth="1.8" />
      <text className="dg-el dg-label" x="440" y="217" textAnchor="end" fill={gold} fontSize="15">
        الذكاء الاصطناعي التوليدي
      </text>
    </svg>
  );
}

function Learning() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="الفرق بين القواعد الثابتة والتعلم من الأمثلة">
      <rect className="dg-el" x="24" y="26" width="276" height="248" rx="20" fill="none" stroke={neutral} />
      <text className="dg-el dg-label" x="276" y="56" textAnchor="end" fill={soft} fontSize="14">
        قواعد مكتوبة
      </text>
      <g stroke={soft} strokeWidth="1.4" strokeLinecap="round">
        <line className="dg-el dg-draw" x1="60" y1="96" x2="264" y2="96" />
        <line className="dg-el dg-draw" x1="60" y1="128" x2="264" y2="128" />
        <line className="dg-el dg-draw" x1="60" y1="160" x2="264" y2="160" />
        <line className="dg-el dg-draw" x1="60" y1="192" x2="220" y2="192" />
      </g>
      <g className="dg-el">
        <circle cx="248" cy="236" r="18" fill="none" stroke={gold} strokeWidth="1.6" />
        <line x1="235" y1="223" x2="261" y2="249" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
        <line x1="261" y1="223" x2="235" y2="249" stroke={gold} strokeWidth="1.6" strokeLinecap="round" />
      </g>

      <rect className="dg-el" x="340" y="26" width="276" height="248" rx="20" fill="none" stroke={green} />
      <text className="dg-el dg-label" x="592" y="56" textAnchor="end" fill={green} fontSize="14">
        أمثلة والنموذج يستنتج
      </text>
      <g fill={green}>
        {[
          [388, 108],
          [424, 92],
          [460, 112],
          [496, 96],
          [532, 116],
          [568, 100],
        ].map(([cx, cy], index) => (
          <circle key={index} className="dg-el dg-dot" cx={cx} cy={cy} r="6" />
        ))}
      </g>
      <path
        className="dg-el dg-draw"
        d="M372 176 Q 470 128 588 172"
        fill="none"
        stroke={gold}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text className="dg-el dg-label" x="592" y="238" textAnchor="end" fill={gold} fontSize="14">
        نمط يتعلّمه من الأمثلة
      </text>
    </svg>
  );
}

function Deep() {
  const layers = [
    { x: 120, count: 4 },
    { x: 320, count: 5 },
    { x: 520, count: 4 },
  ];
  const yFor = (count: number, index: number) => 90 + index * (120 / Math.max(count - 1, 1));
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="شبكة عصبية متعددة الطبقات">
      <g stroke={neutral} strokeWidth="1">
        {layers.slice(0, -1).map((layer, layerIndex) =>
          Array.from({ length: layer.count }).map((_, a) =>
            Array.from({ length: layers[layerIndex + 1].count }).map((__, b) => (
              <line
                key={`${layerIndex}-${a}-${b}`}
                className="dg-el dg-line"
                x1={layer.x}
                y1={yFor(layer.count, a)}
                x2={layers[layerIndex + 1].x}
                y2={yFor(layers[layerIndex + 1].count, b)}
              />
            )),
          ),
        )}
      </g>
      {layers.map((layer, layerIndex) =>
        Array.from({ length: layer.count }).map((_, index) => (
          <circle
            key={`${layerIndex}-${index}`}
            className="dg-el dg-node"
            cx={layer.x}
            cy={yFor(layer.count, index)}
            r="13"
            fill="var(--color-card)"
            stroke={layerIndex === 1 ? gold : green}
            strokeWidth="1.6"
          />
        )),
      )}
    </svg>
  );
}

function Genai() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="من الطلب إلى المخرج المولّد">
      <rect className="dg-el" x="24" y="96" width="150" height="104" rx="16" fill="none" stroke={neutral} />
      <text className="dg-el dg-label" x="158" y="132" textAnchor="end" fill={soft} fontSize="14">
        طلبك
      </text>
      <g stroke={soft} strokeWidth="1.3" strokeLinecap="round">
        <line className="dg-el dg-draw" x1="48" y1="152" x2="150" y2="152" />
        <line className="dg-el dg-draw" x1="48" y1="172" x2="120" y2="172" />
      </g>

      <path className="dg-el dg-draw" d="M186 148 H 226" stroke={green} strokeWidth="1.8" strokeLinecap="round" />
      <path className="dg-el" d="M220 142 L 232 148 L 220 154 Z" fill={green} />

      <rect className="dg-el" x="240" y="66" width="170" height="164" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
      <g stroke={green} strokeWidth="1.4">
        <line className="dg-el dg-draw" x1="262" y1="104" x2="388" y2="104" />
        <line className="dg-el dg-draw" x1="262" y1="132" x2="388" y2="132" />
        <line className="dg-el dg-draw" x1="262" y1="160" x2="388" y2="160" />
        <line className="dg-el dg-draw" x1="262" y1="188" x2="350" y2="188" />
      </g>
      <text className="dg-el dg-label" x="388" y="222" textAnchor="end" fill={green} fontSize="14">
        نموذج مدرَّب
      </text>

      <path className="dg-el dg-draw" d="M422 148 H 462" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
      <path className="dg-el" d="M456 142 L 468 148 L 456 154 Z" fill={gold} />

      <g className="dg-el">
        <rect x="478" y="72" width="138" height="60" rx="12" fill="none" stroke={gold} strokeWidth="1.6" />
        <text x="592" y="108" textAnchor="end" fill={gold} fontSize="14">
          نص جديد
        </text>
      </g>
      <g className="dg-el">
        <rect x="478" y="150" width="138" height="60" rx="12" fill="none" stroke={gold} strokeWidth="1.6" />
        <text x="592" y="186" textAnchor="end" fill={gold} fontSize="14">
          صورة جديدة
        </text>
      </g>
      <text className="dg-el dg-label" x="616" y="250" textAnchor="end" fill={soft} fontSize="14">
        مخرَج «شبه» اللي اتعلمه
      </text>
    </svg>
  );
}

function Hallucination() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="مخرَج مرتب ومقنع لكنه غير صحيح">
      <rect className="dg-el" x="30" y="40" width="330" height="220" rx="18" fill="none" stroke={green} strokeWidth="1.5" />
      <g stroke={soft} strokeWidth="1.3" strokeLinecap="round">
        <line className="dg-el dg-draw" x1="60" y1="90" x2="330" y2="90" />
        <line className="dg-el dg-draw" x1="60" y1="122" x2="330" y2="122" />
        <line className="dg-el dg-draw" x1="60" y1="154" x2="300" y2="154" />
        <line className="dg-el dg-draw" x1="60" y1="186" x2="330" y2="186" />
      </g>
      <g className="dg-el">
        <line x1="60" y1="218" x2="330" y2="218" stroke={gold} strokeWidth="1.6" strokeDasharray="5 6" />
        <circle cx="352" cy="218" r="16" fill="none" stroke={gold} strokeWidth="1.7" />
        <line x1="341" y1="207" x2="363" y2="229" stroke={gold} strokeWidth="1.7" strokeLinecap="round" />
        <line x1="363" y1="207" x2="341" y2="229" stroke={gold} strokeWidth="1.7" strokeLinecap="round" />
      </g>
      <text className="dg-el dg-label" x="352" y="70" textAnchor="end" fill={soft} fontSize="14">
        نص مرتب ومقنع
      </text>

      <rect className="dg-el" x="440" y="96" width="176" height="108" rx="16" fill="none" stroke={neutral} />
      <text className="dg-el dg-label" x="592" y="134" textAnchor="end" fill={soft} fontSize="14">
        المصدر الأصلي
      </text>
      <g stroke={soft} strokeWidth="1.3" strokeLinecap="round">
        <line className="dg-el dg-draw" x1="464" y1="158" x2="584" y2="158" />
        <line className="dg-el dg-draw" x1="464" y1="180" x2="548" y2="180" />
      </g>
      <path className="dg-el dg-draw" d="M366 218 C 400 218 412 172 430 160" fill="none" stroke={gold} strokeWidth="1.6" strokeDasharray="4 7" />
      <text className="dg-el dg-label" x="616" y="252" textAnchor="end" fill={gold} fontSize="14">
        راجع كل رقم واسم من مصدره
      </text>
    </svg>
  );
}

function Label({
  x,
  y,
  lines,
  fill,
  size = 14,
  anchor = "middle",
}: {
  x: number;
  y: number;
  lines: string[];
  fill: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text className="dg-el dg-label" x={x} y={y} textAnchor={anchor} fill={fill} fontSize={size}>
      {lines.map((line, index) => (
        <tspan key={index} x={x} dy={index === 0 ? 0 : size + 5}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function Timeline() {
  const eras = [
    { x: 560, n: "١", lines: ["حواسيب", "إلكترونية"] },
    { x: 440, n: "٢", lines: ["حواسيب", "شخصية"] },
    { x: 320, n: "٣", lines: ["إنترنت", "وويب"] },
    { x: 200, n: "٤", lines: ["هواتف", "ذكية"] },
    { x: 80, n: "٥", lines: ["حوسبة", "سحابية"] },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="خمس مراحل في تطور تكنولوجيا المعلومات">
      <line className="dg-el" x1="44" y1="170" x2="600" y2="170" stroke={neutral} strokeWidth="1.4" />
      <path className="dg-el" d="M52 164 L 38 170 L 52 176 Z" fill={gold} />
      {eras.map((era, i) => (
        <g key={era.x} className="dg-el">
          <circle cx={era.x} cy="170" r="9" fill="var(--color-card)" stroke={i === 4 ? gold : green} strokeWidth="1.8" />
          <text className="dg-label" x={era.x} y="146" textAnchor="middle" fill={gold} fontSize="13">{era.n}</text>
          <Label x={era.x} y={200} lines={era.lines} fill={soft} />
        </g>
      ))}
    </svg>
  );
}

function Moore() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="عدد الترانزستورات بيتضاعف مع الوقت">
      <line className="dg-el" x1="70" y1="40" x2="70" y2="252" stroke={neutral} strokeWidth="1.3" />
      <line className="dg-el" x1="70" y1="252" x2="600" y2="252" stroke={neutral} strokeWidth="1.3" />
            <path className="dg-el" d="M84 244 L 170 236 L 260 222 L 340 200 L 410 172 L 470 138 L 520 104 L 566 70" fill="none" stroke={gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="dg-el" cx="340" cy="200" r="4" fill={green} />
      <circle className="dg-el" cx="470" cy="138" r="4" fill={green} />
      <circle className="dg-el" cx="566" cy="70" r="4" fill={green} />
      <text className="dg-el dg-label" x="74" y="30" textAnchor="start" fill={soft} fontSize="14">عدد الترانزستورات</text>
      <text className="dg-el dg-label" x="590" y="278" textAnchor="end" fill={soft} fontSize="14">الوقت</text>
      <text className="dg-el dg-label" x="600" y="206" textAnchor="end" fill={gold} fontSize="14">كل سنتين: الضعف</text>
    </svg>
  );
}

function Transforms() {
  const cards = [
    { x: 40, y: 34, label: "شبكات التواصل" },
    { x: 250, y: 14, label: "التجارة الإلكترونية" },
    { x: 460, y: 34, label: "العمل عن بُعد" },
    { x: 90, y: 226, label: "التعلم عبر الإنترنت" },
    { x: 420, y: 226, label: "الدفع غير النقدي" },
  ];
  const spoke = (cx: number, cy: number, bx: number, by: number) => {
    const dx = cx - 320;
    const dy = cy - 150;
    const len = Math.hypot(dx, dy);
    return {
      x1: 320 + (dx / len) * 62,
      y1: 150 + (dy / len) * 62,
      x2: Math.min(Math.max(320, bx), bx + 150),
      y2: Math.min(Math.max(150, by), by + 52),
    };
  };
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="خمسة تحولات اجتماعية">
      <circle className="dg-el" cx="320" cy="150" r="60" fill="none" stroke={gold} strokeWidth="1.8" />
      <text className="dg-el dg-label" x="320" y="156" textAnchor="middle" fill={gold} fontSize="15">المجتمع</text>
      {cards.map((c) => {
        const sp = spoke(c.x + 75, c.y + 26, c.x, c.y);
        return (
          <g key={c.label} className="dg-el">
            <line x1={sp.x1} y1={sp.y1} x2={sp.x2} y2={sp.y2} stroke={neutral} strokeWidth="1" />
            <rect x={c.x} y={c.y} width="150" height="52" rx="14" fill="none" stroke={neutral} strokeWidth="1.3" />
            <text className="dg-label" x={c.x + 75} y={c.y + 33} textAnchor="middle" fill={soft} fontSize="14">{c.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Emerging() {
  const items = [
    { x: 110, lines: ["القيادة", "الذاتية"] },
    { x: 240, lines: ["الواقع", "المعزز"] },
    { x: 370, lines: ["الواقع", "الافتراضي"] },
    { x: 500, lines: ["الحوسبة", "الكمومية"] },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="أربع تقنيات ناشئة">
      <line className="dg-el" x1="50" y1="210" x2="600" y2="210" stroke={neutral} strokeWidth="1.3" strokeDasharray="6 8" />
      <text className="dg-el dg-label" x="600" y="244" textAnchor="end" fill={soft} fontSize="14">لسه بتكبر</text>
      {items.map((it, i) => (
        <g key={it.x} className="dg-el">
          <line x1={it.x} y1="210" x2={it.x} y2="160" stroke={i === 3 ? gold : green} strokeWidth="1.4" />
          <circle cx={it.x} cy="152" r="9" fill="var(--color-card)" stroke={i === 3 ? gold : green} strokeWidth="1.8" />
          <Label x={it.x} y={116} lines={it.lines} fill={soft} />
        </g>
      ))}
    </svg>
  );
}

function Daily() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="أربع خدمات يومية تستخدم الذكاء الاصطناعي">
      <g className="dg-el">
        <rect x="30" y="80" width="136" height="140" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <rect x="86" y="100" width="20" height="34" rx="10" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M76 128 a 20 20 0 0 0 40 0" fill="none" stroke={green} strokeWidth="1.6" />
        <line x1="96" y1="148" x2="96" y2="158" stroke={green} strokeWidth="1.6" />
        <text className="dg-label" x="98" y="196" textAnchor="middle" fill={soft} fontSize="14">المساعد الصوتي</text>
      </g>
      <g className="dg-el">
        <rect x="186" y="80" width="136" height="140" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <text x="222" y="140" textAnchor="middle" fill={green} fontSize="26">A</text>
        <text x="278" y="140" textAnchor="middle" fill={gold} fontSize="24">ع</text>
        <line x1="240" y1="132" x2="262" y2="132" stroke={soft} strokeWidth="1.3" />
        <text className="dg-label" x="254" y="196" textAnchor="middle" fill={soft} fontSize="14">الترجمة الآلية</text>
      </g>
      <g className="dg-el">
        <rect x="342" y="80" width="136" height="140" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M382 106 h -18 v 18" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M438 106 h 18 v 18" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M382 174 h -18 v -18" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M438 174 h 18 v -18" fill="none" stroke={green} strokeWidth="1.6" />
        <circle cx="410" cy="140" r="10" fill="none" stroke={gold} strokeWidth="1.6" />
        <text className="dg-label" x="410" y="196" textAnchor="middle" fill={soft} fontSize="14">التعرف على الوجه</text>
      </g>
      <g className="dg-el">
        <rect x="498" y="80" width="136" height="140" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <circle cx="526" cy="150" r="5" fill={green} />
        <circle cx="556" cy="132" r="5" fill={green} />
        <circle cx="586" cy="114" r="5" fill={gold} />
        <path d="M520 158 C 545 156 570 140 592 106" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 6" />
        <text className="dg-label" x="566" y="196" textAnchor="middle" fill={soft} fontSize="14">نظام التوصية</text>
      </g>
    </svg>
  );
}

function Industries() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="قطاعات بتستخدم الذكاء الاصطناعي">
      <g className="dg-el">
        <rect x="20" y="70" width="140" height="150" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
        <rect x="82" y="98" width="16" height="44" rx="4" fill="none" stroke={green} strokeWidth="1.6" />
        <rect x="68" y="112" width="44" height="16" rx="4" fill="none" stroke={green} strokeWidth="1.6" />
        <text className="dg-label" x="90" y="184" textAnchor="middle" fill={soft} fontSize="14">الرعاية الصحية</text>
      </g>
      <g className="dg-el">
        <rect x="172" y="70" width="140" height="150" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M242 162 C 224 150 224 126 242 112 C 260 126 260 150 242 162 Z" fill="none" stroke={green} strokeWidth="1.6" />
        <line x1="242" y1="156" x2="242" y2="120" stroke={green} strokeWidth="1.4" />
        <text className="dg-label" x="242" y="184" textAnchor="middle" fill={soft} fontSize="14">الزراعة</text>
      </g>
      <g className="dg-el">
        <rect x="324" y="70" width="140" height="150" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
        <circle cx="394" cy="120" r="18" fill="none" stroke={green} strokeWidth="1.6" />
        <circle cx="394" cy="120" r="6" fill="none" stroke={green} strokeWidth="1.6" />
        <line x1="394" y1="96" x2="394" y2="88" stroke={green} strokeWidth="1.6" />
        <line x1="394" y1="152" x2="394" y2="144" stroke={green} strokeWidth="1.6" />
        <line x1="370" y1="120" x2="362" y2="120" stroke={green} strokeWidth="1.6" />
        <line x1="418" y1="120" x2="426" y2="120" stroke={green} strokeWidth="1.6" />
        <text className="dg-label" x="394" y="184" textAnchor="middle" fill={soft} fontSize="14">التصنيع</text>
      </g>
      <g className="dg-el">
        <rect x="476" y="70" width="140" height="150" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
        <path d="M506 150 L 534 150 L 546 118 L 566 148 L 590 148" fill="none" stroke={gold} strokeWidth="1.6" strokeDasharray="5 6" />
        <circle cx="506" cy="150" r="5" fill={green} />
        <circle cx="590" cy="148" r="5" fill={gold} />
        <text className="dg-label" x="546" y="184" textAnchor="middle" fill={soft} fontSize="14">الخدمات اللوجستية</text>
      </g>
    </svg>
  );
}

function BlackBox() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="مدخلات ومخرجات بدون تفسير">
      <rect className="dg-el" x="30" y="110" width="120" height="80" rx="16" fill="none" stroke={neutral} strokeWidth="1.4" />
      <text className="dg-el dg-label" x="90" y="156" textAnchor="middle" fill={soft} fontSize="14">بيانات</text>
      <path className="dg-el" d="M158 150 H 196" stroke={green} strokeWidth="1.6" strokeLinecap="round" />
      <path className="dg-el" d="M190 144 L 202 150 L 190 156 Z" fill={green} />
      <rect className="dg-el" x="210" y="80" width="170" height="140" rx="20" fill="none" stroke={green} strokeWidth="1.7" />
      <text className="dg-el" x="295" y="150" textAnchor="middle" fill={gold} fontSize="34">؟</text>
      <text className="dg-el dg-label" x="295" y="196" textAnchor="middle" fill={soft} fontSize="14">النظام</text>
      <path className="dg-el" d="M388 150 H 426" stroke={green} strokeWidth="1.6" strokeLinecap="round" />
      <path className="dg-el" d="M420 144 L 432 150 L 420 156 Z" fill={green} />
      <rect className="dg-el" x="440" y="110" width="150" height="80" rx="16" fill="none" stroke={neutral} strokeWidth="1.4" />
      <text className="dg-el dg-label" x="515" y="156" textAnchor="middle" fill={soft} fontSize="14">قرار</text>
      <path className="dg-el" d="M295 78 C 295 50 360 44 420 44" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 7" />
      <text className="dg-el dg-label" x="432" y="48" textAnchor="start" fill={gold} fontSize="14">مفيش تفسير</text>
    </svg>
  );
}

function Bias() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="بيانات متحيزة بتنتج نتيجة غير عادلة">
      <g className="dg-el">
        <rect x="24" y="80" width="150" height="140" rx="16" fill="none" stroke={neutral} strokeWidth="1.4" />
        <text className="dg-label" x="99" y="106" textAnchor="middle" fill={soft} fontSize="13">بيانات التدريب</text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle key={`${r}-${c}`} cx={52 + c * 26} cy={132 + r * 26} r="5" fill={r === 2 && c === 3 ? gold : green} />
          )),
        )}
      </g>
      <path className="dg-el" d="M182 150 H 214" stroke={soft} strokeWidth="1.6" strokeLinecap="round" />
      <path className="dg-el" d="M208 144 L 220 150 L 208 156 Z" fill={soft} />
      <rect className="dg-el" x="228" y="106" width="120" height="88" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
      <text className="dg-el dg-label" x="288" y="156" textAnchor="middle" fill={soft} fontSize="14">النموذج</text>
      <path className="dg-el" d="M356 150 H 388" stroke={soft} strokeWidth="1.6" strokeLinecap="round" />
      <path className="dg-el" d="M382 144 L 394 150 L 382 156 Z" fill={soft} />
      <g className="dg-el">
        <rect x="402" y="88" width="196" height="58" rx="14" fill="none" stroke={green} strokeWidth="1.5" />
        <text className="dg-label" x="500" y="123" textAnchor="middle" fill={green} fontSize="14">مقبول</text>
      </g>
      <g className="dg-el">
        <rect x="402" y="160" width="196" height="58" rx="14" fill="none" stroke={gold} strokeWidth="1.5" />
        <text className="dg-label" x="480" y="195" textAnchor="middle" fill={gold} fontSize="14">مرفوض</text>
        <line x1="556" y1="176" x2="572" y2="202" stroke={gold} strokeWidth="1.6" />
        <line x1="572" y1="176" x2="556" y2="202" stroke={gold} strokeWidth="1.6" />
      </g>
    </svg>
  );
}

function Privacy() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="كاميرات بتجمع بيانات شخصية وحمايتها">
      <g className="dg-el">
        <rect x="44" y="106" width="130" height="84" rx="14" fill="none" stroke={neutral} strokeWidth="1.4" />
        <circle cx="109" cy="148" r="24" fill="none" stroke={green} strokeWidth="1.6" />
        <circle cx="109" cy="148" r="10" fill="none" stroke={green} strokeWidth="1.4" />
        <line x1="60" y1="106" x2="88" y2="92" stroke={neutral} strokeWidth="1.4" />
        <text className="dg-label" x="109" y="216" textAnchor="middle" fill={soft} fontSize="14">كاميرا في مكان عام</text>
      </g>
      <path className="dg-el" d="M182 148 H 286" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 7" />
      <g className="dg-el">
        {[[300, 120], [330, 148], [300, 176], [358, 122], [386, 148], [358, 176]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill={green} />
        ))}
        <text className="dg-label" x="344" y="216" textAnchor="middle" fill={soft} fontSize="14">بيانات شخصية</text>
      </g>
      <path className="dg-el" d="M406 148 H 434" stroke={soft} strokeWidth="1.6" strokeLinecap="round" />
      <path className="dg-el" d="M428 142 L 440 148 L 428 154 Z" fill={soft} />
      <g className="dg-el">
        <rect x="452" y="128" width="76" height="56" rx="10" fill="none" stroke={gold} strokeWidth="1.7" />
        <path d="M470 128 v -12 a 20 20 0 0 1 40 0 v 12" fill="none" stroke={gold} strokeWidth="1.7" />
        <text className="dg-label" x="490" y="212" textAnchor="middle" fill={gold} fontSize="14">حماية</text>
      </g>
    </svg>
  );
}

function Principles() {
  const items = [
    { x: 60, y: 44, n: "١", label: "العدالة" },
    { x: 340, y: 44, n: "٢", label: "الشفافية" },
    { x: 60, y: 160, n: "٣", label: "حماية الخصوصية" },
    { x: 340, y: 160, n: "٤", label: "المساءلة" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="أربعة مبادئ للاستخدام المسؤول">
      {items.map((it) => (
        <g key={it.n} className="dg-el">
          <rect x={it.x} y={it.y} width="240" height="88" rx="18" fill="none" stroke={neutral} strokeWidth="1.4" />
          <circle cx={it.x + 34} cy={it.y + 44} r="16" fill="none" stroke={gold} strokeWidth="1.5" />
          <text className="dg-label" x={it.x + 34} y={it.y + 50} textAnchor="middle" fill={gold} fontSize="14">{it.n}</text>
          <text className="dg-label" x={it.x + 222} y={it.y + 50} textAnchor="end" fill={soft} fontSize="15">{it.label}</text>
        </g>
      ))}
    </svg>
  );
}


function Handshake() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="تدفق اتصال HTTPS بين المتصفح والخادم">
      <rect className="dg-el" x="452" y="52" width="158" height="196" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
      <Label x={531} y={98} lines={["المتصفح"]} fill={green} size={15} />
      <Label x={531} y={124} lines={["العميل"]} fill={soft} size={13} />
      <g stroke={neutral} strokeWidth="1.2">
        <line x1="478" y1="146" x2="584" y2="146" />
        <line x1="478" y1="168" x2="560" y2="168" />
      </g>

      <rect className="dg-el" x="30" y="52" width="158" height="196" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
      <Label x={109} y={98} lines={["الخادم"]} fill={green} size={15} />
      <Label x={109} y={124} lines={["المفتاح الخاص"]} fill={soft} size={13} />
      <g stroke={neutral} strokeWidth="1.2">
        <line x1="56" y1="146" x2="162" y2="146" />
        <line x1="56" y1="168" x2="138" y2="168" />
      </g>

      <g className="dg-el">
        <path d="M206 86 H 438" fill="none" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M430 80 L 442 86 L 430 92 Z" fill={gold} />
        <Label x={322} y={74} lines={["١ الشهادة الرقمية"]} fill={gold} size={13} />
      </g>
      <g className="dg-el">
        <path d="M206 146 H 438" fill="none" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M430 140 L 442 146 L 430 152 Z" fill={gold} />
        <path d="M214 140 L 202 146 L 214 152 Z" fill={gold} />
        <Label x={322} y={134} lines={["٢ مفاتيح الجلسة"]} fill={gold} size={13} />
      </g>
      <g className="dg-el">
        <path d="M206 206 H 438" fill="none" stroke={green} strokeWidth="1.8" strokeLinecap="round" />
        <path d="M430 200 L 442 206 L 430 212 Z" fill={green} />
        <path d="M214 200 L 202 206 L 214 212 Z" fill={green} />
        <Label x={322} y={194} lines={["٣ بيانات مشفرة"]} fill={green} size={13} />
      </g>
    </svg>
  );
}

function Keys() {
  const key = (x: number, y: number, color: string) => (
    <g stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round">
      <circle cx={x} cy={y} r="9" />
      <line x1={x + 9} y1={y} x2={x + 46} y2={y} />
      <line x1={x + 36} y1={y} x2={x + 36} y2={y + 10} />
      <line x1={x + 44} y1={y} x2={x + 44} y2={y + 8} />
    </g>
  );
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="التشفير المتماثل مقابل التشفير بالمفتاح العام">
      <rect className="dg-el" x="330" y="40" width="286" height="220" rx="20" fill="none" stroke={green} strokeWidth="1.6" />
      <Label x={473} y={72} lines={["التشفير المتماثل"]} fill={green} size={15} />
      {key(420, 130, green)}
      <Label x={473} y={196} lines={["مفتاح واحد مشترك", "للطرفين"]} fill={soft} size={13} />
      <Label x={473} y={240} lines={["سريع، وبيحمي بيانات الجلسة"]} fill={soft} size={13} />

      <rect className="dg-el" x="24" y="40" width="286" height="220" rx="20" fill="none" stroke={gold} strokeWidth="1.6" />
      <Label x={167} y={72} lines={["التشفير بالمفتاح العام"]} fill={gold} size={15} />
      {key(78, 122, gold)}
      {key(78, 168, green)}
      <Label x={167} y={196} lines={["مفتاح عام بيتشارك", "ومفتاح خاص بيفضل معاك"]} fill={soft} size={13} />
      <Label x={167} y={240} lines={["للمصادقة والاتفاق على المفاتيح"]} fill={soft} size={13} />
    </svg>
  );
}

function Factors() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="فئات عوامل المصادقة الثلاث">
      <g className="dg-el">
        <rect x="440" y="30" width="176" height="120" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <g fill={green}>
          <circle cx="500" cy="78" r="5" />
          <circle cx="520" cy="78" r="5" />
          <circle cx="540" cy="78" r="5" />
          <circle cx="560" cy="78" r="5" />
        </g>
        <Label x={528} y={116} lines={["المعرفة"]} fill={green} size={15} />
        <Label x={528} y={138} lines={["كلمة مرور"]} fill={soft} size={13} />
      </g>
      <g className="dg-el">
        <rect x="232" y="30" width="176" height="120" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <rect x="300" y="58" width="40" height="44" rx="8" fill="none" stroke={green} strokeWidth="1.6" />
        <line x1="312" y1="92" x2="328" y2="92" stroke={green} strokeWidth="1.6" strokeLinecap="round" />
        <Label x={320} y={116} lines={["الحيازة"]} fill={green} size={15} />
        <Label x={320} y={138} lines={["هاتف أو بطاقة"]} fill={soft} size={13} />
      </g>
      <g className="dg-el">
        <rect x="24" y="30" width="176" height="120" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <g fill="none" stroke={green} strokeWidth="1.5" strokeLinecap="round">
          <path d="M96 96 a 20 20 0 0 1 40 0" />
          <path d="M104 96 a 12 12 0 0 1 24 0" />
          <path d="M112 96 a 4 4 0 0 1 8 0" />
        </g>
        <Label x={112} y={116} lines={["السمات الحيوية"]} fill={green} size={15} />
        <Label x={112} y={138} lines={["بصمة أو وجه"]} fill={soft} size={13} />
      </g>

      <path className="dg-el" d="M528 156 V 186 H 320 V 156" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 6" />
      <path className="dg-el" d="M112 156 V 186 H 320" fill="none" stroke={gold} strokeWidth="1.4" strokeDasharray="4 6" />
      <g className="dg-el">
        <rect x="196" y="200" width="248" height="58" rx="14" fill="none" stroke={gold} strokeWidth="1.7" />
        <Label x={320} y={224} lines={["عاملين من فئتين مختلفتين"]} fill={gold} size={14} />
        <Label x={320} y={246} lines={["= مصادقة ثنائية"]} fill={gold} size={14} />
      </g>
    </svg>
  );
}

function Stack() {
  const layers = [
    { y: 46, label: "التشفير" },
    { y: 96, label: "الشهادة الرقمية" },
    { y: 146, label: "التوقيع الرقمي" },
    { y: 196, label: "المصادقة الثنائية" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="طبقات الحماية حول الخدمة">
      <g className="dg-el">
        <rect x="24" y="106" width="120" height="82" rx="16" fill="none" stroke={neutral} strokeWidth="1.4" />
        <Label x={84} y={142} lines={["تهديدات"]} fill={soft} size={14} />
        <Label x={84} y={164} lines={["متنوعة"]} fill={soft} size={14} />
      </g>
      <g className="dg-el">
        <path d="M150 146 H 208" fill="none" stroke={soft} strokeWidth="1.5" strokeLinecap="round" />
        <line x1="200" y1="136" x2="212" y2="156" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
        <line x1="212" y1="136" x2="200" y2="156" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {layers.map((layer) => (
        <g key={layer.label} className="dg-el">
          <rect x="222" y={layer.y} width="196" height="38" rx="12" fill="none" stroke={green} strokeWidth="1.5" />
          <Label x={320} y={layer.y + 25} lines={[layer.label]} fill={green} size={14} />
        </g>
      ))}
      <g className="dg-el">
        <path d="M426 146 H 462" fill="none" stroke={green} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M454 140 L 466 146 L 454 152 Z" fill={green} />
      </g>
      <g className="dg-el">
        <rect x="474" y="96" width="142" height="100" rx="18" fill="none" stroke={gold} strokeWidth="1.7" />
        <Label x={545} y={136} lines={["الخدمة"]} fill={gold} size={15} />
        <Label x={545} y={160} lines={["والحساب"]} fill={gold} size={15} />
      </g>
      <Label x={320} y={266} lines={["كل طبقة بتقلل الخطر، ومفيش طبقة لوحدها بتمنعه تمامًا"]} fill={soft} size={13} />
    </svg>
  );
}

function Vpn() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="نفق مشفر بين جهاز الموظف وشبكة الشركة">
      <g className="dg-el">
        <rect x="470" y="104" width="154" height="92" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={547} y={140} lines={["جهاز الموظف"]} fill={green} size={14} />
        <Label x={547} y={166} lines={["من المنزل"]} fill={soft} size={13} />
      </g>
      <g className="dg-el">
        <ellipse cx="320" cy="150" rx="112" ry="58" fill="none" stroke={neutral} strokeDasharray="5 6" />
        <Label x={320} y={212} lines={["الإنترنت"]} fill={soft} size={13} />
      </g>
      <g className="dg-el">
        <path d="M462 134 H 178" fill="none" stroke={gold} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M462 166 H 178" fill="none" stroke={gold} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M186 126 L 172 134 L 186 142 Z" fill={gold} />
      </g>
      <Label x={320} y={112} lines={["نفق مشفر"]} fill={gold} size={13} />
      <g className="dg-el">
        <rect x="24" y="104" width="146" height="92" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={97} y={140} lines={["شبكة الشركة"]} fill={green} size={14} />
        <Label x={97} y={166} lines={["الموارد الداخلية"]} fill={soft} size={12} />
      </g>
    </svg>
  );
}

function Dmz() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="المنطقة المعزولة بين الإنترنت والشبكة الداخلية">
      <g className="dg-el">
        <rect x="500" y="112" width="120" height="104" rx="14" fill="none" stroke={neutral} strokeWidth="1.4" />
        <Label x={560} y={152} lines={["الإنترنت"]} fill={soft} size={13} />
        <Label x={560} y={178} lines={["مستخدمون ومهاجم"]} fill={soft} size={11} />
      </g>
      <g className="dg-el">
        <line x1="486" y1="112" x2="486" y2="216" stroke={green} strokeWidth="2" strokeDasharray="4 5" />
        <Label x={486} y={64} lines={["جدار حماية"]} fill={green} size={11} />
      </g>
      <g className="dg-el">
        <rect x="296" y="80" width="176" height="160" rx="18" fill="none" stroke={gold} strokeWidth="1.6" strokeDasharray="6 5" />
        <Label x={384} y={104} lines={["DMZ"]} fill={gold} size={14} />
        <rect x="314" y="116" width="140" height="44" rx="10" fill="none" stroke={green} strokeWidth="1.4" />
        <Label x={384} y={144} lines={["خادم الويب"]} fill={green} size={13} />
        <rect x="314" y="172" width="140" height="44" rx="10" fill="none" stroke={green} strokeWidth="1.4" />
        <Label x={384} y={200} lines={["خادم البريد"]} fill={green} size={13} />
      </g>
      <g className="dg-el">
        <line x1="280" y1="112" x2="280" y2="216" stroke={green} strokeWidth="2" strokeDasharray="4 5" />
        <Label x={280} y={64} lines={["جدار حماية"]} fill={green} size={11} />
      </g>
      <g className="dg-el">
        <rect x="24" y="80" width="240" height="160" rx="18" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={144} y={106} lines={["الشبكة الداخلية"]} fill={green} size={14} />
        <rect x="44" y="118" width="200" height="44" rx="10" fill="none" stroke={gold} strokeWidth="1.5" />
        <Label x={144} y={146} lines={["قاعدة بيانات العملاء"]} fill={gold} size={13} />
        <rect x="44" y="176" width="200" height="44" rx="10" fill="none" stroke={green} strokeWidth="1.3" />
        <Label x={144} y={204} lines={["أجهزة الموظفين"]} fill={green} size={13} />
      </g>
    </svg>
  );
}

function Layers() {
  const rows = [
    { title: "١ مدخل الشبكة", sub: "جدار حماية" },
    { title: "٢ مسار الاتصال", sub: "VPN مشفّر" },
    { title: "٣ وضع الخوادم", sub: "منطقة معزولة" },
    { title: "٤ الأجهزة الطرفية", sub: "مكافحة فيروسات وتحديثات" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="طبقات الدفاع في العمق الأربع">
      {rows.map((row, index) => (
        <g key={row.title} className="dg-el">
          <rect x="120" y={26 + index * 58} width="400" height="48" rx="14" fill="none" stroke={index === 0 ? gold : green} strokeWidth="1.5" />
          <Label x={508} y={46 + index * 58} lines={[row.title]} fill={index === 0 ? gold : green} size={14} anchor="end" />
          <Label x={508} y={64 + index * 58} lines={[row.sub]} fill={soft} size={12} anchor="end" />
        </g>
      ))}
      <g className="dg-el">
        <path d="M96 50 H 56" fill="none" stroke={soft} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M64 44 L 50 50 L 64 56 Z" fill={soft} />
        <Label x={76} y={34} lines={["مهاجم"]} fill={soft} size={12} />
      </g>
    </svg>
  );
}

function ZeroTrust() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="المحيط الأمني التقليدي مقابل نهج انعدام الثقة">
      <g className="dg-el">
        <rect x="340" y="34" width="276" height="216" rx="20" fill="none" stroke={neutral} />
        <Label x={478} y={62} lines={["المحيط الأمني التقليدي"]} fill={soft} size={13} />
        <rect x="372" y="82" width="212" height="112" rx="16" fill="none" stroke={soft} strokeWidth="1.4" strokeDasharray="6 5" />
        <Label x={478} y={104} lines={["جوّه الشبكة"]} fill={soft} size={12} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={412 + i * 62} cy={150} r="13" fill="none" stroke={soft} strokeWidth="1.4" />
        ))}
        <Label x={478} y={220} lines={["ثقة تلقائية"]} fill={soft} size={12} />
        <Label x={478} y={240} lines={["الفشل جوّه = خطر كبير"]} fill={soft} size={11} />
      </g>
      <g className="dg-el">
        <rect x="24" y="34" width="276" height="216" rx="20" fill="none" stroke={green} strokeWidth="1.6" />
        <Label x={162} y={62} lines={["نهج انعدام الثقة"]} fill={green} size={13} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={96 + i * 62} cy={124} r="13" fill="none" stroke={green} strokeWidth="1.4" />
            <path d={`M${90 + i * 62} 124 l4 5 l7 -9`} fill="none" stroke={gold} strokeWidth="1.8" strokeLinecap="round" />
          </g>
        ))}
        <Label x={162} y={166} lines={["تحقق من كل وصول"]} fill={green} size={12} />
        <Label x={162} y={190} lines={["الهوية والصلاحيات والسياق"]} fill={soft} size={11} />
        <Label x={162} y={226} lines={["مفيش ثقة تلقائية"]} fill={gold} size={12} />
      </g>
    </svg>
  );
}

function IncidentFlow() {
  const stages = [
    "١ التحضير",
    "٢ الاكتشاف",
    "٣ الاحتواء",
    "٤ إزالة التهديد",
    "٥ الاستعادة",
    "٦ الدروس المستفادة",
  ];
  return (
    <svg viewBox="0 0 640 320" role="img" aria-label="المراحل الست للاستجابة للحوادث بالترتيب">
      <line className="dg-draw" x1="596" y1="34" x2="596" y2="290" stroke={neutral} strokeWidth="1.4" strokeDasharray="5 6" />
      {stages.map((stage, index) => {
        const y = 18 + index * 48;
        return (
          <g key={stage} className="dg-el">
            <rect x="120" y={y} width="446" height="36" rx="12" fill="none" stroke={index === 2 ? gold : green} strokeWidth="1.5" />
            <Label x={556} y={y + 24} lines={[stage]} fill={index === 2 ? gold : green} size={14} anchor="end" />
            <circle cx="596" cy={y + 18} r="13" fill="none" stroke={index === 2 ? gold : neutral} strokeWidth="1.3" />
            <Label x={596} y={y + 23} lines={[`${index + 1}`]} fill={index === 2 ? gold : soft} size={12} />
          </g>
        );
      })}
    </svg>
  );
}

function RiskMatrix() {
  const cols = ["منخفضة", "متوسطة", "عالية"];
  const rows = ["عالية", "متوسطة", "منخفضة"];
  const cells = [
    ["متوسطة", "عالية", "عالية"],
    ["منخفضة", "متوسطة", "عالية"],
    ["منخفضة", "منخفضة", "متوسطة"],
  ];
  return (
    <svg viewBox="0 0 640 320" role="img" aria-label="مصفوفة تقييم المخاطر: التأثير والاحتمالية">
      {rows.map((row, r) =>
        cols.map((col, c) => {
          const label = cells[r][c];
          const stroke = label === "عالية" ? gold : label === "متوسطة" ? green : neutral;
          return (
            <g key={row + col} className="dg-el">
              <rect x={72 + c * 148} y={44 + r * 74} width="140" height="66" rx="12" fill="none" stroke={stroke} strokeWidth="1.5" />
              <Label x={142 + c * 148} y={83 + r * 74} lines={[label]} fill={label === "منخفضة" ? soft : stroke} size={13} />
            </g>
          );
        }),
      )}
      <Label x={320} y={288} lines={["الاحتمالية"]} fill={soft} size={13} />
      {cols.map((col, c) => (
        <Label key={col} x={142 + c * 148} y={34} lines={[col]} fill={soft} size={12} />
      ))}
      {rows.map((row, r) => (
        <Label key={row} x={56} y={83 + r * 74} lines={[row]} fill={soft} size={12} anchor="end" />
      ))}
      <Label x={56} y={18} lines={["التأثير"]} fill={soft} size={12} anchor="end" />
    </svg>
  );
}

function WebLayers() {
  const bands = [
    { y: 26, title: "الواجهة الأمامية", sub: "بتعرض وبتجمع — في المتصفح" },
    { y: 110, title: "الواجهة الخلفية", sub: "بتقرر وبتعالج — على الخادم" },
    { y: 194, title: "قاعدة البيانات", sub: "بتخزن وبتسترجع" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="طبقات تطبيق الويب الثلاث">
      <g className="dg-el">
        <rect x="14" y="42" width="82" height="52" rx="12" fill="none" stroke={neutral} strokeWidth="1.4" />
        <Label x={55} y={72} lines={["المستخدم"]} fill={soft} size={13} />
        <path d="M100 68 H 118" fill="none" stroke={soft} strokeWidth="1.4" />
        <path d="M112 62 L 122 68 L 112 74 Z" fill={soft} />
      </g>
      {bands.map((band) => (
        <g key={band.title} className="dg-el">
          <rect x="128" y={band.y} width="480" height="64" rx="16" fill="none" stroke={green} strokeWidth="1.6" />
          <Label x={588} y={band.y + 28} lines={[band.title]} fill={green} size={15} anchor="end" />
          <Label x={588} y={band.y + 50} lines={[band.sub]} fill={soft} size={12} anchor="end" />
        </g>
      ))}
      <g className="dg-el">
        <path d="M368 94 V 106" fill="none" stroke={gold} strokeWidth="1.5" />
        <path d="M362 100 L 368 110 L 374 100 Z" fill={gold} />
        <path d="M368 178 V 190" fill="none" stroke={gold} strokeWidth="1.5" />
        <path d="M362 184 L 368 194 L 374 184 Z" fill={gold} />
      </g>
      <Label x={320} y={286} lines={["كل طبقة ليها شغل واحد واضح"]} fill={soft} size={12} />
    </svg>
  );
}

function WebFlow() {
  const boxes = [
    { x: 500, lines: ["المستخدم"] },
    { x: 352, lines: ["الواجهة", "الأمامية"] },
    { x: 204, lines: ["الواجهة", "الخلفية"] },
    { x: 56, lines: ["قاعدة", "البيانات"] },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="مسار الطلب بين طبقات تطبيق الويب">
      {boxes.map((box) => (
        <g key={box.x} className="dg-el">
          <rect x={box.x} y={70} width={120} height={64} rx={14} fill="none" stroke={green} strokeWidth="1.5" />
          <Label x={box.x + 60} y={box.lines.length > 1 ? 98 : 108} lines={box.lines} fill={green} size={13} />
        </g>
      ))}
      {[486, 338, 190].map((x, index) => (
        <g key={x} className="dg-el">
          <path d={`M${x + 12} 96 H ${x - 8}`} fill="none" stroke={gold} strokeWidth="1.6" />
          <path d={`M${x - 2} 90 L ${x - 14} 96 L ${x - 2} 102 Z`} fill={gold} />
          <Label x={x + 2} y={82} lines={[`${index + 1}`]} fill={soft} size={11} />
        </g>
      ))}
      <g className="dg-el">
        <path d="M116 134 V 196 H 560 V 142" fill="none" stroke={soft} strokeWidth="1.5" strokeDasharray="6 5" />
        <path d="M554 150 L 560 138 L 566 150 Z" fill={soft} />
      </g>
    </svg>
  );
}

function ClientServer() {
  const clients = [
    { y: 44, lines: ["متصفح الويب"] },
    { y: 118, lines: ["تطبيق الهاتف"] },
    { y: 192, lines: ["جهاز تاني"] },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="عدة عملاء بيبعتوا طلبات لخادم واحد">
      <g className="dg-el">
        <rect x="90" y="44" width="190" height="212" rx="18" fill="none" stroke={green} strokeWidth="1.6" />
        <Label x={185} y={140} lines={["الخادم"]} fill={green} size={16} />
        <Label x={185} y={166} lines={["بيستقبل ويعالج ويرد"]} fill={soft} size={12} />
      </g>
      <Label x={545} y={28} lines={["عملاء"]} fill={soft} size={12} />
      {clients.map((client) => (
        <g key={client.y} className="dg-el">
          <rect x="470" y={client.y} width="150" height="56" rx="14" fill="none" stroke={neutral} strokeWidth="1.4" />
          <Label x={545} y={client.y + 34} lines={client.lines} fill={soft} size={13} />
        </g>
      ))}
      {[72, 146, 220].map((y) => (
        <g key={y} className="dg-el">
          <path d={`M466 ${y} H 288`} fill="none" stroke={gold} strokeWidth="1.6" />
          <path d={`M296 ${y - 6} L 284 ${y} L 296 ${y + 6} Z`} fill={gold} />
        </g>
      ))}
      <Label x={377} y={62} lines={["طلبات"]} fill={gold} size={12} />
      <g className="dg-el">
        <path d="M284 262 H 466" fill="none" stroke={soft} strokeWidth="1.5" strokeDasharray="6 5" />
        <path d="M458 256 L 470 262 L 458 268 Z" fill={soft} />
      </g>
      <Label x={377} y={292} lines={["استجابات"]} fill={soft} size={12} />
    </svg>
  );
}

function HttpCycle() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="دورة الطلب والاستجابة بين العميل والخادم">
      <g className="dg-el">
        <rect x="470" y="110" width="140" height="80" rx="16" fill="none" stroke={neutral} strokeWidth="1.5" />
        <Label x={540} y={156} lines={["العميل"]} fill={soft} size={15} />
      </g>
      <g className="dg-el">
        <rect x="30" y="110" width="140" height="80" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={100} y={156} lines={["الخادم"]} fill={green} size={15} />
      </g>
      <g className="dg-el">
        <path d="M466 132 H 176" fill="none" stroke={gold} strokeWidth="1.7" />
        <path d="M184 126 L 172 132 L 184 138 Z" fill={gold} />
      </g>
      <Label x={320} y={110} lines={["طلب"]} fill={gold} size={13} />
      <Label x={320} y={90} lines={["GET / POST"]} fill={soft} size={11} />
      <g className="dg-el">
        <path d="M176 168 H 466" fill="none" stroke={soft} strokeWidth="1.5" strokeDasharray="6 5" />
        <path d="M458 162 L 470 168 L 458 174 Z" fill={soft} />
      </g>
      <Label x={320} y={194} lines={["استجابة"]} fill={soft} size={13} />
      <Label x={320} y={214} lines={["رمز حالة + JSON"]} fill={soft} size={11} />
      <Label x={320} y={268} lines={["دورة واحدة: العميل بيطلب، والخادم بيرد"]} fill={soft} size={12} />
    </svg>
  );
}

function TechRoles() {
  const techs = [
    { x: 430, title: "HTML", role: "البنية", sub: "عناوين وفقرات وروابط", analogy: "هيكل المبنى" },
    { x: 235, title: "CSS", role: "المظهر", sub: "ألوان وتخطيط وخطوط", analogy: "الديكور الداخلي" },
    { x: 40, title: "JavaScript", role: "السلوك", sub: "تفاعل وتحديث", analogy: "الكهرباء والسباكة" },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="أدوار HTML و CSS و JavaScript في صفحة واحدة">
      <Label x={320} y={30} lines={["صفحة ويب واحدة"]} fill={soft} size={12} />
      {techs.map((tech) => (
        <g key={tech.title} className="dg-el">
          <rect x={tech.x} y="54" width="170" height="126" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
          <Label x={tech.x + 85} y={86} lines={[tech.title]} fill={green} size={15} />
          <Label x={tech.x + 85} y={116} lines={[tech.role]} fill={gold} size={13} />
          <Label x={tech.x + 85} y={144} lines={[tech.sub]} fill={soft} size={12} />
          <Label x={tech.x + 85} y={204} lines={[tech.analogy]} fill={soft} size={12} />
        </g>
      ))}
      <Label x={320} y={272} lines={["البنية، والمظهر، والسلوك في صفحة واحدة"]} fill={soft} size={12} />
    </svg>
  );
}

function Responsive() {
  const screens = [
    { x: 402, w: 220, label: "كمبيوتر", cards: [[16, 0, 92], [16, 1, 92], [116, 0, 92], [116, 1, 92]] },
    { x: 250, w: 130, label: "تابلت", cards: [[14, 0, 102], [14, 1, 102], [14, 2, 102]] },
    { x: 96, w: 84, label: "موبايل", cards: [[12, 0, 60], [12, 1, 60], [12, 2, 60], [12, 3, 60]] },
  ];
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="نفس المحتوى على ثلاث شاشات مختلفة">
      {screens.map((screen) => (
        <g key={screen.label} className="dg-el">
          <rect x={screen.x} y="46" width={screen.w} height="164" rx="14" fill="none" stroke={green} strokeWidth="1.5" />
          {screen.cards.map((card, index) => (
            <rect
              key={index}
              x={screen.x + (card[0] as number)}
              y={62 + (card[1] as number) * 34}
              width={card[2] as number}
              height="24"
              rx="7"
              fill="none"
              stroke={neutral}
              strokeWidth="1.2"
            />
          ))}
          <Label x={screen.x + screen.w / 2} y={238} lines={[screen.label]} fill={soft} size={13} />
        </g>
      ))}
      <Label x={320} y={278} lines={["نفس المحتوى، والتخطيط بيتظبط على كل شاشة"]} fill={soft} size={12} />
    </svg>
  );
}

function MediaTypes() {
  const items = [
    { title: ["التلفزيون"], lines: ["فيديو وصوت"], dir: "اتجاه واحد" },
    { title: ["الراديو"], lines: ["صوت"], dir: "اتجاه واحد" },
    { title: ["الصحيفة"], lines: ["نص وصور"], dir: "اتجاه واحد" },
    { title: ["الموقع"], lines: ["نص وصور", "فيديو وصوت"], dir: "اتجاهين" },
    { title: ["التواصل", "الاجتماعي"], lines: ["نص وصور", "فيديو"], dir: "اتجاهين" },
  ];
  return (
    <svg viewBox="0 0 640 260" role="img" aria-label="خصائص خمس وسائط مختلفة">
      {items.map((item, index) => {
        const x = 504 - index * 120;
        return (
          <g key={x} className="dg-el">
            <rect x={x} y="56" width="112" height="126" rx="14" fill="none" stroke={green} strokeWidth="1.4" />
            <Label x={x + 56} y={82} lines={item.title} fill={green} size={12} />
            <Label x={x + 56} y={118} lines={item.lines} fill={soft} size={11} />
            <Label x={x + 56} y={166} lines={[item.dir]} fill={gold} size={10} />
          </g>
        );
      })}
      <Label x={320} y={226} lines={["كل وسيلة بتجيد حاجة، ومفيش واحدة بتجيد كل حاجة"]} fill={soft} size={12} />
    </svg>
  );
}

function MediaChoice() {
  const rows = [
    { y: 64, purpose: "إعلام عدد كبير في وقت واحد", medium: "التلفزيون والسوشيال" },
    { y: 126, purpose: "معلومات تفصيلية", medium: "الموقع الإلكتروني" },
    { y: 188, purpose: "رسالة لناس محددين", medium: "البريد الإلكتروني" },
  ];
  return (
    <svg viewBox="0 0 640 280" role="img" aria-label="الغرض بيحدد الوسيلة">
      <Label x={488} y={30} lines={["الغرض"]} fill={soft} size={12} />
      <Label x={154} y={30} lines={["الوسيلة"]} fill={soft} size={12} />
      {rows.map((row) => (
        <g key={row.y} className="dg-el">
          <rect x="356" y={row.y} width="264" height="44" rx="12" fill="none" stroke={neutral} strokeWidth="1.3" />
          <Label x={488} y={row.y + 28} lines={[row.purpose]} fill={soft} size={12} />
          <rect x="24" y={row.y} width="264" height="44" rx="12" fill="none" stroke={green} strokeWidth="1.4" />
          <Label x={156} y={row.y + 28} lines={[row.medium]} fill={green} size={12} />
          <path d={`M350 ${row.y + 22} H 296`} fill="none" stroke={gold} strokeWidth="1.5" />
          <path d={`M304 ${row.y + 16} L 292 ${row.y + 22} L 304 ${row.y + 28} Z`} fill={gold} />
        </g>
      ))}
      <Label x={320} y={262} lines={["الغرض والجمهور بيحددوا الوسيلة، مش العكس"]} fill={soft} size={12} />
    </svg>
  );
}

function Wireframe() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="مخطط هيكلي لصفحة: مكان العناصر قبل الألوان">
      <g className="dg-el">
        <rect x="40" y="30" width="560" height="240" rx="16" fill="none" stroke={neutral} strokeWidth="1.3" strokeDasharray="7 6" />
      </g>
      <g className="dg-el">
        <rect x="60" y="48" width="520" height="40" rx="9" fill="none" stroke={green} strokeWidth="1.4" />
        <Label x={320} y={73} lines={["أعلى الصفحة: الاسم والشعار"]} fill={green} size={12} />
      </g>
      <g className="dg-el">
        <rect x="60" y="98" width="520" height="34" rx="9" fill="none" stroke={neutral} strokeWidth="1.3" />
        <Label x={320} y={120} lines={["شريط التنقل"]} fill={soft} size={12} />
      </g>
      <g className="dg-el">
        <rect x="336" y="142" width="244" height="112" rx="10" fill="none" stroke={green} strokeWidth="1.4" />
        <Label x={458} y={190} lines={["المحتوى الرئيس"]} fill={green} size={13} />
        <Label x={458} y={214} lines={["الأكبر والأول في الترتيب"]} fill={soft} size={11} />
      </g>
      <g className="dg-el">
        <rect x="60" y="142" width="260" height="112" rx="10" fill="none" stroke={soft} strokeWidth="1.3" />
        <Label x={190} y={190} lines={["محتوى مساعد"]} fill={soft} size={13} />
        <Label x={190} y={214} lines={["على الجنب"]} fill={soft} size={11} />
      </g>
      <Label x={320} y={288} lines={["مكان كل حاجة وأولويته، قبل أي لون"]} fill={soft} size={12} />
    </svg>
  );
}

function Crap() {
  const tiles = [
    { title: "التباين", line: "بيبرز المهم" },
    { title: "التكرار", line: "بيوحّد الشكل" },
    { title: "المحاذاة", line: "بينظّم العناصر" },
    { title: "التقارب", line: "بيجمّع المرتبط" },
  ];
  return (
    <svg viewBox="0 0 640 260" role="img" aria-label="مبادئ التصميم الأربعة: التباين والتكرار والمحاذاة والتقارب">
      {tiles.map((tile, index) => {
        const x = 424 - index * 152;
        return (
          <g key={tile.title} className="dg-el">
            <rect x={x} y="70" width="136" height="104" rx="14" fill="none" stroke={green} strokeWidth="1.4" />
            <Label x={x + 68} y={110} lines={[tile.title]} fill={green} size={14} />
            <Label x={x + 68} y={142} lines={[tile.line]} fill={soft} size={12} />
          </g>
        );
      })}
      <Label x={320} y={214} lines={["أربع قواعد بصرية، وكل واحدة بتحل مشكلة شكل مختلفة"]} fill={soft} size={12} />
    </svg>
  );
}

function QualQuant() {
  return (
    <svg viewBox="0 0 640 290" role="img" aria-label="التقييم الكمي والتقييم النوعي">
      <g className="dg-el">
        <rect x="332" y="46" width="284" height="180" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={474} y={78} lines={["التقييم الكمي"]} fill={green} size={15} />
        <Label x={474} y={104} lines={["كام؟"]} fill={gold} size={13} />
        <Label x={474} y={140} lines={["تحليلات الويب", "اختبار A/B"]} fill={soft} size={12} />
        <Label x={474} y={196} lines={["بيوصف اللي بيحصل"]} fill={soft} size={11} />
      </g>
      <g className="dg-el">
        <rect x="24" y="46" width="284" height="180" rx="16" fill="none" stroke={green} strokeWidth="1.5" />
        <Label x={166} y={78} lines={["التقييم النوعي"]} fill={green} size={15} />
        <Label x={166} y={104} lines={["ليه؟"]} fill={gold} size={13} />
        <Label x={166} y={140} lines={["اختبار قابلية الاستخدام", "المقابلات، التقييم الإرشادي"]} fill={soft} size={12} />
        <Label x={166} y={196} lines={["بيفهم التجربة والسبب"]} fill={soft} size={11} />
      </g>
      <Label x={320} y={266} lines={["الاتنين مع بعض بيدوا صورة أوضح من أي واحد لوحده"]} fill={soft} size={12} />
    </svg>
  );
}

function Metrics() {
  const tiles = [
    { title: "PV", line: ["مرات مشاهدة", "الصفحة"] },
    { title: "معدل الارتداد", line: ["نسبة اللي مشيوا", "من غير تفاعل"] },
    { title: "CVR", line: ["نسبة اللي", "حققوا الهدف"] },
  ];
  return (
    <svg viewBox="0 0 640 250" role="img" aria-label="مؤشرات تحليلات الويب: PV ومعدل الارتداد ومعدل التحويل">
      {tiles.map((tile, index) => {
        const x = 424 - index * 152;
        return (
          <g key={tile.title} className="dg-el">
            <rect x={x} y="60" width="136" height="104" rx="14" fill="none" stroke={green} strokeWidth="1.4" />
            <Label x={x + 68} y={100} lines={[tile.title]} fill={green} size={13} />
            <Label x={x + 68} y={132} lines={tile.line} fill={soft} size={11} />
          </g>
        );
      })}
      <Label x={320} y={204} lines={["الأرقام بتقول إيه اللي بيحصل، مش ليه"]} fill={soft} size={12} />
    </svg>
  );
}

function Pdca() {
  const steps = [
    { title: "خطط", sub: "هدف وخطة" },
    { title: "نفذ", sub: "تغيير واحد" },
    { title: "تحقق", sub: "قيس النتيجة" },
    { title: "تصرف", sub: "اعتمد أو عدّل" },
  ];
  return (
    <svg viewBox="0 0 640 260" role="img" aria-label="دورة PDCA: خطط ونفذ وتحقق وتصرف">
      {steps.map((step, index) => {
        const x = 480 - index * 150;
        return (
          <g key={step.title} className="dg-el">
            <rect x={x} y="60" width="130" height="96" rx="14" fill="none" stroke={green} strokeWidth="1.4" />
            <Label x={x + 65} y={96} lines={[step.title]} fill={green} size={14} />
            <Label x={x + 65} y={124} lines={[step.sub]} fill={soft} size={11} />
          </g>
        );
      })}
      {[1, 2, 3].map((index) => {
        const x = 480 - index * 150 + 134;
        return (
          <g key={index} className="dg-el">
            <path d={`M${x + 8} 108 H ${x + 2}`} fill="none" stroke={gold} strokeWidth="1.5" />
            <path d={`M${x + 8} 102 L ${x - 4} 108 L ${x + 8} 114 Z`} fill={gold} />
          </g>
        );
      })}
      <g className="dg-el">
        <path d="M480 172 V 200 H 30 V 172" fill="none" stroke={soft} strokeWidth="1.4" strokeDasharray="6 5" />
        <path d="M24 180 L 30 168 L 36 180 Z" fill={soft} />
      </g>
      <Label x={320} y={228} lines={["بعد التصرف بتبدأ حلقة جديدة"]} fill={soft} size={12} />
    </svg>
  );
}

function DesignThinking() {
  const steps = ["التعاطف", "التعريف", "الأفكار", "نموذج أولي", "الاختبار"];
  return (
    <svg viewBox="0 0 640 240" role="img" aria-label="خطوات التفكير التصميمي الخمس">
      {steps.map((step, index) => {
        const x = 500 - index * 118;
        return (
          <g key={step} className="dg-el">
            <rect x={x} y="64" width="104" height="76" rx="12" fill="none" stroke={green} strokeWidth="1.4" />
            <Label x={x + 52} y={100} lines={[step]} fill={green} size={12} />
            <Label x={x + 52} y={124} lines={[`${index + 1}`]} fill={gold} size={11} />
          </g>
        );
      })}
      <g className="dg-el">
        <path d="M552 156 V 186 H 24 V 156" fill="none" stroke={soft} strokeWidth="1.4" strokeDasharray="6 5" />
        <path d="M18 164 L 24 152 L 30 164 Z" fill={soft} />
      </g>
      <Label x={320} y={214} lines={["لو الاختبار كشف حاجة، ترجع للتعاطف تاني"]} fill={soft} size={12} />
    </svg>
  );
}

const diagrams: Record<string, { render: () => React.ReactElement; caption: string }> = {
  timeline: { render: () => <Timeline />, caption: "خمس مراحل، كل واحدة جابت جهاز جديد غيّر حياة الناس." },
  moore: { render: () => <Moore />, caption: "عدد الترانزستورات في الشريحة بيتضاعف تقريبًا كل سنتين." },
  transforms: { render: () => <Transforms />, caption: "خمسة تحولات في المجتمع، مصدرها كلها التقنية." },
  emerging: { render: () => <Emerging />, caption: "أربع تقنيات لسه بتكبر، ومتوقع إنها تغيّر حاجات كتير." },
  daily: { render: () => <Daily />, caption: "أربع خدمات بتستخدمها كل يوم، وكل واحدة بتعمل حاجة واحدة واضحة." },
  industries: { render: () => <Industries />, caption: "كل قطاع بيستخدم الذكاء الاصطناعي في حاجة مختلفة." },
  box: { render: () => <BlackBox />, caption: "المخرج موجود، والتفسير مش موجود." },
  bias: { render: () => <Bias />, caption: "بيانات مش ممثلة، فمخرج غير عادل." },
  privacy: { render: () => <Privacy />, caption: "بياناتك بتتجمع وتتحلل، والخصوصية هي التحكم فيها." },
  principles: { render: () => <Principles />, caption: "أربعة مبادئ للاستخدام المسؤول، وبيشتغلوا مع بعض." },
  levels: { render: () => <Levels />, caption: "أربع مستويات جوّه بعض، من الأوسع للأضيق." },
  learning: { render: () => <Learning />, caption: "قواعد ثابتة مش بتغطي الحالات الجديدة، ونمط متعلم من الأمثلة بيغطيها." },
  deep: { render: () => <Deep />, caption: "شبكة عصبية متعددة الطبقات: كل طبقة بتغذّي اللي بعدها." },
  genai: { render: () => <Genai />, caption: "الطلب بيدخل، والنموذج بيولّد مخرَج جديد شبه اللي اتعلمه." },
  hallucination: { render: () => <Hallucination />, caption: "الشكل مرتب، والجملة الغلط جوّاه. المصدر هو الحكم." },
  handshake: { render: () => <Handshake />, caption: "المفتاح العام في المصافحة، والتشفير المتماثل بعدها: أمان وكفاءة في نفس الاتصال." },
  keys: { render: () => <Keys />, caption: "مفتاح واحد مشترك للتشفير المتماثل، وزوج مفاتيح للمصادقة والاتفاق." },
  factors: { render: () => <Factors />, caption: "معرفة، وحيازة، وسمات حيوية. المصادقة الثنائية بتاخد عاملين من فئتين مختلفتين." },
  stack: { render: () => <Stack />, caption: "الأمان طبقات: كل تقنية بتسد باب، والجمع بينها هو اللي بيحمي الخدمة." },
  vpn: { render: () => <Vpn />, caption: "الاتصال البعيد بيمشي في نفق مشفر جوّه الإنترنت، فالتنصت بيشوف نفق مش محتوى." },
  dmz: { render: () => <Dmz />, caption: "الخوادم العامة في النص، بين جدارين: لو واحد اتخترق، قاعدة البيانات بعيدة." },
  layers: { render: () => <Layers />, caption: "أربع طبقات، كل واحدة بتشيل جزء من الخطر، وفشل واحدة مش معناه فشل الكل." },
  zerotrust: { render: () => <ZeroTrust />, caption: "المحيط بيثق في المكان، وانعدام الثقة بيتحقق من كل طلب." },
  incidentflow: { render: () => <IncidentFlow />, caption: "ست مراحل بالترتيب، والاحتواء قبل إزالة التهديد: وقف الانتشار الأول." },
  riskmatrix: { render: () => <RiskMatrix />, caption: "الاحتمالية على المحور الأفقي، والتأثير على الرأسي: أعلى خلية هي أعلى أولوية." },
  weblayers: { render: () => <WebLayers />, caption: "ثلاث طبقات فوق بعض: عرض في المتصفح، ومعالجة على الخادم، وتخزين في البيانات." },
  webflow: { render: () => <WebFlow />, caption: "الطلب بيمشي من المستخدم للبيانات، والنتيجة بترجع في نفس الطريق." },
  clientServer: { render: () => <ClientServer />, caption: "عملاء بيبعتوا طلبات، وخادم واحد بيستقبل ويعالج ويرد." },
  httpCycle: { render: () => <HttpCycle />, caption: "دورة واحدة: طلب من العميل، واستجابة من الخادم." },
  techRoles: { render: () => <TechRoles />, caption: "تلات تقنيات على صفحة واحدة: بنية، ومظهر، وسلوك." },
  responsive: { render: () => <Responsive />, caption: "نفس المحتوى بيتظبط على الكمبيوتر والتابلت والموبايل." },
  mediaTypes: { render: () => <MediaTypes />, caption: "خمس وسائط، وكل واحدة بتنقل نوع محتوى مختلف." },
  mediaChoice: { render: () => <MediaChoice />, caption: "الغرض بيحدد الوسيلة: انتشار، ولا تفاصيل، ولا رسالة لفرد." },
  wireframe: { render: () => <Wireframe />, caption: "المخطط الهيكلي: مكان كل عنصر وأولويته قبل أي لون أو خط." },
  crap: { render: () => <Crap />, caption: "مبادئ التصميم الأربعة: تباين، وتكرار، ومحاذاة، وتقارب." },
  qualquant: { render: () => <QualQuant />, caption: "الكمي بيقيس كام، والنوعي بيفهم ليه." },
  metrics: { render: () => <Metrics />, caption: "تلات مؤشرات في تحليلات الويب، وكل واحد بيقول حاجة مختلفة." },
  pdca: { render: () => <Pdca />, caption: "أربع خطوات بتتكرر: خطط، نفذ، تحقق، تصرف." },
  designthinking: { render: () => <DesignThinking />, caption: "خمس خطوات من المستخدم، وبترجع لورا لو الاختبار كشف حاجة." },
};

export function Diagram({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const diagram = diagrams[name];

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          node.classList.add("dg-go");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (!diagram) return null;

  return (
    <figure className="rounded-[24px] border border-line bg-card px-4 py-5 md:px-6 md:py-6">
      <div ref={ref} className="dg mx-auto max-w-[640px]">{diagram.render()}</div>
      <figcaption className="mt-3 text-center text-[13px] leading-[1.8] text-ink-soft">
        {diagram.caption}
      </figcaption>
    </figure>
  );
}
