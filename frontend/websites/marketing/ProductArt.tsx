const star = "M0-15Q2-2 15 0Q2 2 0 15Q-2 2-15 0Q-2-2 0-15";
function Retrieval() {
  return (
    <>
      <g className="sheet">
        <rect
          x="28"
          y="46"
          width="62"
          height="82"
          rx="6"
          transform="rotate(-12 59 87)"
        />
        <rect x="37" y="40" width="62" height="82" rx="6" />
      </g>
      <path d="M50 56h18m-18 15h36M50 82h36M50 93h27M50 104h15" />
      <path d="M50 82h36" strokeWidth="7" opacity=".35" />
      {Array.from({ length: 45 }, (_, i) => (
        <circle
          className="solid drift"
          key={i}
          cx={115 + Math.floor(i / 5) * 11}
          cy={80 + ((i % 5) - 2) * (6 + 6 * Math.sin((i / 45) * Math.PI))}
          r={1 + (i % 3) * 0.65}
          style={{ animationDelay: -i * 0.12 + "s" }}
        />
      ))}
      <path
        className="sheet"
        d="M226 48h73q10 0 10 10v43q0 10-10 10h-56l-19 14v-14q-8 0-8-10V58q0-10 10-10Z"
      />
      <path
        className="solid"
        transform="translate(237 79) scale(.8)"
        d={star}
      />
      <path d="M258 72h36m-36 13h25" />
    </>
  );
}
function Assistant() {
  return (
    <>
      <path
        className="sheet"
        d="M23 51q0-12 12-12h76q12 0 12 12v35q0 12-12 12H61l-23 17V98h-3q-12 0-12-12Z"
      />
      {[53, 73, 93].map((x, i) => (
        <circle
          key={x}
          className="solid blink"
          cx={x}
          cy="68"
          r="5"
          style={{ animationDelay: i * 0.2 + "s" }}
        />
      ))}
      <path d="M134 80h28l-6-6m6 6-6 6M182 124h126" />
      {[30, 50, 37, 69, 87].map((h, i) => (
        <rect
          key={i}
          className="solid grow"
          x={187 + i * 25}
          y={120 - h}
          width="16"
          height={h}
          rx="3"
          opacity={0.45 + i * 0.13}
          style={{ animationDelay: i * 0.16 + "s" }}
        />
      ))}
    </>
  );
}
function Workflow() {
  return (
    <>
      {[41, 119].map((y) => (
        <g key={y}>
          <path
            d={"M42 80H99Q112 80 112 " + y + "H219Q232 " + y + " 232 80H298"}
          />
          <path
            className="pulse"
            d={"M42 80H99Q112 80 112 " + y + "H219Q232 " + y + " 232 80H298"}
          />
        </g>
      ))}
      {[
        [43, 80, "M-12-8H12V8H-12Z M-12-8L0 1 12-8"],
        [168, 41, star],
        [168, 119, "M-10-6H10M-10 0H6M-10 6H2"],
        [295, 80, "M-10 0l7 7 14-15"],
      ].map(([x, y, d]) => (
        <g key={d} transform={"translate(" + x + " " + y + ")"}>
          <rect
            className="sheet"
            x="-22"
            y="-22"
            width="44"
            height="44"
            rx="12"
          />
          <path d={String(d)} />
        </g>
      ))}
    </>
  );
}
function Hub() {
  return (
    <>
      <ellipse cx="168" cy="80" rx="117" ry="52" strokeDasharray="3 6" />
      <path d="M51 80H285M115 34L221 126M115 126L221 34" opacity=".35" />
      <g className="orbit">
        {[
          [51, 80, "M-10-7h20V6h-20ZM-4 10h8"],
          [285, 80, "M-9-6h18v13H-9zM-9-6l9 7 9-7"],
          [115, 34, "M-4-7l-6 7 6 7M4-7l6 7-6 7"],
          [221, 126, "M-9-8h18V8H-9ZM-9-2H9M-2-2V8"],
        ].map(([x, y, d]) => (
          <g key={d} transform={"translate(" + x + " " + y + ")"}>
            <circle r="18" className="sheet" />
            <path d={String(d)} />
          </g>
        ))}
      </g>
      <circle cx="168" cy="80" r="35" className="solid" opacity=".16" />
      <circle cx="168" cy="80" r="27" className="solid" />
      <path
        transform="translate(168 80)"
        fill="var(--paper)"
        stroke="none"
        d={star}
      />
    </>
  );
}
function Scores() {
  return (
    <>
      {[84, 96].map((score, i) => (
        <g key={score} transform={"translate(" + (95 + i * 146) + " 70)"}>
          <circle r="45" strokeWidth="8" opacity=".14" />
          <circle
            className="meter"
            r="45"
            transform="rotate(-90)"
            pathLength="100"
            strokeDasharray={score + " 100"}
            strokeWidth="8"
          />
          <text
            className="solid"
            textAnchor="middle"
            y="7"
            fontSize="23"
            fontWeight="600"
          >
            {score}%
          </text>
          <text className="solid" textAnchor="middle" y="72" fontSize="13">
            Model {i ? "B" : "A"}
          </text>
        </g>
      ))}
    </>
  );
}
const scenes: Record<string, () => React.JSX.Element> = {
  "rag-studio": Retrieval,
  "business-assistant": Assistant,
  "workflow-automation": Workflow,
  "mcp-hub": Hub,
  "quality-testing": Scores,
};
export default function ProductArt({ id }: { id: string }) {
  const Scene = scenes[id];
  return (
    <div className="productArt" data-product={id} aria-hidden="true">
      <svg
        viewBox="0 0 336 160"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {Scene && <Scene />}
      </svg>
    </div>
  );
}
