const ART = {
  resume: (
    <>
      <rect className="paper" x="34" y="8" width="52" height="80" rx="6" />
      <circle className="violet" cx="47" cy="23" r="7" />
      <path className="ink-line" d="M60 20h18M60 27h12" />
      <path className="grey-line" d="M42 42h36M42 51h30M42 60h34M42 69h20" />
      <rect
        className="yellow scan"
        x="28"
        y="10"
        width="64"
        height="5"
        rx="2.5"
      />
      <g className="stamp">
        <circle className="green" cx="84" cy="76" r="14" />
        <path
          className="ink-line thick"
          d="m77.500 76.500 4.500 4.500 8.500-9.500"
        />
      </g>
    </>
  ),

  code: (
    <>
      <rect className="ink" x="14" y="12" width="92" height="72" rx="8" />
      <circle className="pink" cx="25" cy="22" r="3" />
      <circle className="yellow" cx="35" cy="22" r="3" />
      <circle className="green" cx="45" cy="22" r="3" />
      <g className="typing">
        <path className="pink-line" d="M25 37h16" />
        <path className="white-line" d="M48 37h34" />
        <path className="cyan-line" d="M35 48h26" />
        <path className="green-line" d="M35 59h40" />
        <path className="white-line" d="M25 70h20" />
      </g>
      <rect
        className="yellow blink"
        x="53"
        y="64.500"
        width="4"
        height="11"
        rx="1"
      />
    </>
  ),

  mcq: (
    <>
      <rect className="paper" x="22" y="8" width="76" height="80" rx="7" />
      <path className="ink-line" d="M32 22h42" />
      <rect
        className="yellow pick"
        x="28"
        y="66"
        width="64"
        height="15"
        rx="5"
      />
      <circle className="ring" cx="38" cy="39.500" r="4.500" />
      <circle className="ring" cx="38" cy="56.500" r="4.500" />
      <circle className="ring" cx="38" cy="73.500" r="4.500" />
      <circle className="ink pick" cx="38" cy="73.500" r="3" />
      <path className="grey-line" d="M50 39.500h28M50 56.500h34M50 73.500h24" />
    </>
  ),

  tests: (
    <>
      <rect className="ink" x="16" y="8" width="88" height="80" rx="8" />
      {[24, 40, 56, 72].map((y) => (
        <g key={y} className="case">
          <path className="white-line" d={`M46 ${y}h${y % 32 ? 44 : 34}`} />
          <g className="case-tick">
            <circle className="green" cx="32" cy={y} r="6.500" />
            <path
              className="ink-line thin"
              d={`m29 ${y} 2.300 2.400 4-4.600`}
            />
          </g>
        </g>
      ))}
    </>
  ),

  nocall: (
    <>
      <rect className="ink" x="34" y="8" width="42" height="80" rx="8" />
      <rect className="paper" x="39" y="17" width="32" height="58" rx="3" />
      <circle className="white" cx="55" cy="81.500" r="2.500" />
      <path
        className="ink-line"
        d="M46.500 43q3 3 6 0M57.500 43q3 3 6 0M52 55h6"
      />
      <g className="zzz">
        <path className="yellow-line" d="M80 46h8l-8 9h8" />
        <path className="yellow-line" d="M88 28h9l-9 10h9" />
        <path className="yellow-line" d="M97 9h10L97 20h10" />
      </g>
    </>
  ),

  clock: (
    <>
      <rect className="ink" x="54" y="6" width="12" height="9" rx="2" />
      <path className="ink-line thick" d="m84 23 5-5" />
      <circle className="paper" cx="60" cy="53" r="33" />
      <path className="yellow" d="M60 53V26a27 27 0 0 1 27 27z" />
      <path className="grey-line" d="M60 27v4M60 75v4M34 53h4M82 53h4" />
      <path className="ink-line thick hand" d="M60 53V34" />
      <circle className="ink" cx="60" cy="53" r="4" />
    </>
  ),

  speak: (
    <>
      <rect className="ink" x="26" y="16" width="22" height="38" rx="11" />
      <path
        className="ink-line thick"
        d="M18 44a19 19 0 0 0 38 0M37 64v14M27 80h20"
      />
      <g className="wave">
        <path className="white-line thick" d="M70 40v16" />
        <path className="yellow-line thick" d="M81 30v36" />
        <path className="white-line thick" d="M92 36v24" />
        <path className="yellow-line thick" d="M103 42v12" />
      </g>
    </>
  ),

  interview: (
    <>
      <g className="ask">
        <path
          className="paper"
          d="M20 10h40a7 7 0 0 1 7 7v18a7 7 0 0 1-7 7H34l-10 9v-9h-4a7 7 0 0 1-7-7V17a7 7 0 0 1 7-7z"
        />
        <path
          className="ink-line thick"
          d="M35 21a5 5 0 1 1 7 4.500c-1.600.8-2 1.700-2 3.500"
        />
        <circle className="ink" cx="40" cy="35" r="2.300" />
      </g>
      <g className="answer">
        <path
          className="ink"
          d="M58 46h42a7 7 0 0 1 7 7v18a7 7 0 0 1-7 7h-2v10l-11-10H58a7 7 0 0 1-7-7V53a7 7 0 0 1 7-7z"
        />
        <path className="pink-line" d="m68 55-7 7 7 7" />
        <path className="yellow-line" d="m82 53-6 18" />
        <path className="green-line" d="m90 55 7 7-7 7" />
      </g>
    </>
  ),

  hr: (
    <>
      <circle className="ink" cx="32" cy="50" r="10" />
      <path className="ink" d="M12 88c0-14 8-23 20-23s20 9 20 23z" />
      <circle className="paper" cx="88" cy="50" r="10" />
      <path className="paper" d="M68 88c0-14 8-23 20-23s20 9 20 23z" />
      <g className="ask">
        <rect className="paper" x="20" y="10" width="34" height="20" rx="7" />
        <path className="grey-line" d="M28 20h18" />
      </g>
      <g className="answer">
        <rect className="ink" x="66" y="10" width="34" height="20" rx="7" />
        <path className="green-line" d="m76 20 5 5 9-10" />
      </g>
    </>
  ),
};

export default function StepArt({ name }) {
  if (!ART[name]) return null;
  return (
    <span className="block overflow-hidden rounded-2xl bg-(--tile)">
      <svg
        className="art block h-auto w-full"
        viewBox="0 0 120 96"
        aria-hidden="true"
      >
        {ART[name]}
      </svg>
    </span>
  );
}
