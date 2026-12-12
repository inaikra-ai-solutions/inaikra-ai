import React, { useId } from "react";
import { letteringData } from "./letteringData";

export function Lettering() {
  const uid = useId().replace(/:/g, "");
  const p = (id) => `${uid}-${id}`;

  return (
    <svg
      className="lettering-svg"
      viewBox="0 0 644 216"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={p("dotPaint")} cx=".34" cy=".26" r=".82">
          <stop stopColor="#e3ecff" />
          <stop offset=".28" stopColor="#5d7df3" />
          <stop offset=".78" stopColor="#223fb2" />
          <stop offset="1" stopColor="#132982" />
        </radialGradient>

        <filter
          id={p("soft3")}
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="724"
          height="296"
        >
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <filter
          id={p("soft2")}
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="724"
          height="296"
        >
          <feGaussianBlur stdDeviation="2" />
        </filter>
        <filter
          id={p("soft1")}
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="724"
          height="296"
        >
          <feGaussianBlur stdDeviation="1.3" />
        </filter>

        {letteringData.strokes.map((s) => (
          <React.Fragment key={s.index}>
            <path
              id={p(`p${s.index}`)}
              d={s.d}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <mask
              id={p(`anim${s.index}`)}
              maskUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width="684"
              height="256"
            >
              <path
                d={s.d}
                fill="none"
                className="lettering-pen"
                pathLength="1"
                style={{
                  "--duration": `${s.duration}ms`,
                  "--delay": `${s.delay}ms`,
                }}
                stroke="white"
                strokeWidth="23"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
            <mask
              id={p(`clip${s.index}`)}
              maskUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width="684"
              height="256"
            >
              <use
                href={`#${p(`p${s.index}`)}`}
                stroke="white"
                strokeWidth="19"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </mask>
          </React.Fragment>
        ))}
      </defs>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {letteringData.strokes.map((s) => (
          <g key={s.index} mask={`url(#${p(`anim${s.index}`)})`}>
            <g mask={`url(#${p(`clip${s.index}`)})`}>
              <use
                href={`#${p(`p${s.index}`)}`}
                stroke="#122882"
                strokeWidth="20"
              />
              <use
                href={`#${p(`p${s.index}`)}`}
                stroke="#2043c6"
                strokeWidth="15.5"
                transform="translate(-1.5 -1.6)"
                filter={`url(#${p("soft3")})`}
              />
              <use
                href={`#${p(`p${s.index}`)}`}
                stroke="#4871f5"
                strokeWidth="10"
                transform="translate(-2.6 -2.9)"
                filter={`url(#${p("soft2")})`}
              />
              <use
                href={`#${p(`p${s.index}`)}`}
                className="lettering-sheen"
                stroke="#dce8ff"
                strokeWidth="4"
                opacity="0.86"
                filter={`url(#${p("soft1")})`}
              />
            </g>
          </g>
        ))}
      </g>

      {letteringData.dots.map((d, i) => (
        <circle
          key={i}
          className="lettering-dot"
          cx={d.cx}
          cy={d.cy}
          r={d.r}
          style={{ "--delay": `${d.delay}ms` }}
          fill={`url(#${p("dotPaint")})`}
        />
      ))}
    </svg>
  );
}
