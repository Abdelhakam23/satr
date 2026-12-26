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
