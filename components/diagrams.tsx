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

const diagrams: Record<string, { render: () => React.ReactElement; caption: string }> = {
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
