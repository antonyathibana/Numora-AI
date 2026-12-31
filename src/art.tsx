const many = (n: number, fn: (i: number) => React.ReactNode) =>
  Array.from({ length: n }, (_, i) => fn(i));
const sparkle = "M0 -10 Q1 -1 7 0 Q1 1 0 10 Q-1 1 -7 0 Q-1 -1 0 -10Z";
function point(i: number, r: number, n = 9) {
  const a = (i * Math.PI * 2) / n;
  return [Math.sin(a) * r, -Math.cos(a) * r];
}
export function Wheel({ num }: { num?: number }) {
  return (
    <svg className="wheel" viewBox="-260 -260 520 520" aria-hidden="true">
      <defs>
        <radialGradient id="sky">
          <stop stopColor="#663778" stopOpacity=".42" />
          <stop offset=".8" stopColor="#211432" stopOpacity=".33" />
          <stop offset="1" stopColor="#100c2b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sun">
          <stop stopColor="#fffde0" />
          <stop offset=".12" stopColor="#ffdb96" stopOpacity=".9" />
          <stop offset=".38" stopColor="#faad56" stopOpacity=".3" />
          <stop offset="1" stopColor="#ffaa5d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="line" x2="1" y2="1">
          <stop stopColor="#dca668" />
          <stop offset=".36" stopColor="#fff1bc" />
          <stop offset=".65" stopColor="#d79556" />
          <stop offset="1" stopColor="#ffe6b3" />
        </linearGradient>
      </defs>
      <circle r="248" fill="url(#sky)" />
      <g stroke="url(#line)" fill="none">
        {[243, 224, 218, 209, 158, 151, 139, 78, 70, 62].map((r, i) => (
          <circle
            key={r}
            r={r}
            opacity={i === 0 ? 0.6 : i === 2 || i === 5 ? 0.94 : 0.65}
            strokeWidth={i === 2 || i === 5 ? 1.5 : 0.9}
            strokeDasharray={i === 0 ? "2 5" : i === 6 ? "1 5" : ""}
          />
        ))}
        <g stroke="#f2c584">
          {many(180, (i) => (
            <path
              key={i}
              transform={"rotate(" + i * 2 + ")"}
              d={"M0 -211 V-" + (i % 5 === 0 ? 218 : 214)}
              opacity={i % 5 === 0 ? 0.95 : 0.7}
            />
          ))}
        </g>
        <g opacity=".75" strokeWidth="1">
          {many(9, (i) => (
            <g key={i} transform={"rotate(" + i * 40 + ")"}>
              <path
                d="M0 -150 L96.4 -114.9 L147.7 -26 L130 75 L51.3 141 Z"
                opacity=".55"
              />
              <path d="M0 -150 Q92 -75 0 0 Q-92 -75 0 -150" opacity=".74" />
              <path d="M0 -139 L51 -65 L0 -78 L-51 -65Z" opacity=".6" />
              <circle cy="-150" r="4" fill="#ffcc85" />
              <circle cy="-150" r="8" />
              <path d="M0 -209 V-158" transform="rotate(20)" opacity=".65" />
              <path
                d="M0 -198 l4 14 -4 14 -4 -14Z"
                transform="rotate(20)"
                fill="#f7c478"
              />
            </g>
          ))}
        </g>
        {many(12, (i) => (
          <g key={i} transform={"rotate(" + i * 30 + ")"}>
            <circle cy="-224" r={i % 3 === 0 ? 5 : 3} fill="#ffd992" />
            <path d="M0 -229v-14" opacity=".8" />
            <circle cy="-243" r="2" fill="#fbd28b" />
          </g>
        ))}
      </g>
      {many(9, (i) => {
        const [x, y] = point(i, 183);
        return (
          <text
            key={i}
            x={x}
            y={y + 12}
            fontFamily="Cormorant Garamond,serif"
            fontWeight="600"
            fontSize="41"
            textAnchor="middle"
            fill="#ffdf9c"
            className="num"
          >
            {i + 1}
          </text>
        );
      })}
      {many(4, (i) => (
        <g key={i} transform={"rotate(" + i * 90 + ") translate(0 -224)"}>
          <circle r="28" fill="url(#sun)" />
          <path fill="#fff3c0" transform="scale(1.65)" d={sparkle} />
        </g>
      ))}
      {num ? (
        <>
          <circle r="65" fill="#0e0b21" />
          <text
            y="25"
            fontSize="84"
            textAnchor="middle"
            fill="#ffe3a7"
            fontFamily="Cormorant Garamond,serif"
          >
            {num}
          </text>
        </>
      ) : (
        <g>
          <circle r="111" fill="url(#sun)" className="glimmer" />
          <g stroke="#ffe2a0">
            {many(72, (i) => (
              <path
                key={i}
                transform={"rotate(" + i * 5 + ")"}
                strokeWidth={i % 3 ? 0.8 : 1.5}
                d={"M0 -20 V-" + (i % 3 ? 38 + (i % 2) * 7 : 56)}
              />
            ))}
          </g>
          {many(8, (i) => (
            <path
              key={i}
              fill={i % 2 ? "#ffcd84" : "#fff2b0"}
              stroke="#fff3cb"
              transform={"rotate(" + i * 45 + ")"}
              d={"M-6 -10 L0 -" + (i % 2 ? 51 : 88) + " L6 -10 L0 0 Z"}
            />
          ))}
          <path d={sparkle} fill="#fffbd7" transform="scale(5.5)" />
          <circle r="19" fill="#fff6bf" />
          <circle r="13" fill="#fffde3" />
        </g>
      )}
    </svg>
  );
}
export function Art({ i }: { i: number }) {
  return (
    <svg
      className="art"
      viewBox="-54 -46 108 92"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle r="35" strokeDasharray="1 5" opacity=".47" strokeWidth=".9" />
      <path
        d="M-38 7a39 39 0 0 1 34-46 M38 -7a39 39 0 0 1-34 46"
        strokeWidth=".75"
        opacity=".5"
      />
      {[
        [38, 10, 0.65],
        [-38, -12, 0.54],
        [26, -29, 0.32],
        [-30, 26, 0.35],
      ].map(([x, y, z]) => (
        <path
          key={x}
          d={sparkle}
          transform={"translate(" + x + " " + y + ") scale(" + z + ")"}
          fill="currentColor"
        />
      ))}
      {
        [
          <g>
            <circle r="24" />
            <circle r="19" opacity=".6" />
            {many(12, (k) => (
              <path key={k} transform={"rotate(" + k * 30 + ")"} d="M0-24v-5" />
            ))}
            <path d="M0-18 4-5 15-13 6-3 18 0 6 3 14 13 4 5 0 18 -4 5 -14 13 -6 3 -18 0 -6-3 -14-13 -4-5Z" />
            <circle r="3" fill="currentColor" />
          </g>,
          <g>
            <path d="M-20 22 Q-8 -3 15 -15 M-12 8C-21-16 7-25 24-27 Q27-17 20-7 L12-5 18-4Q13 8-1 9L-6 9 -4 11Q-9 13-15 13M-9 3L-10-8M1-4L3-15M1-4L14-8M-8 5L6 1M-20 24 Q-4 15 8 22 T26 21" />
          </g>,
          <g>
            <path d="M-25 -9L-15 -22H15L25 -9 0 22Z M-25 -9H25M-15-22L-10-9 0-22 10-9 15-22M-10-9L0 22 10-9 M0 25 v4M-28 -17l-4-3 M28 -17l4-3" />
            <path
              d={sparkle}
              transform="translate(0 -29) scale(.55)"
              fill="currentColor"
            />
          </g>,
          <g>
            <path d="M13 -24 A25 25 0 1 0 24 12 A24 24 0 0 1 13 -24Z" />
            <path d={sparkle} transform="translate(11 -6) scale(1.15)" />
            <path
              d={sparkle}
              transform="translate(24 -17) scale(.48)"
              fill="currentColor"
            />
            <circle cx="22" cy="2" r="1.5" />
            <path d="M-20 -4Q-21 11 -6 16" />
          </g>,
          <g>
            <path d="M4-10C-1 -22 -11 -19 -13-13C-19-22-34-13-26 0Q-22 7 -10 16Q-1 10 5 1Q9-5 4-10ZM-4-2C1-14 11-10 13-5C19-16 34-6 26 8Q22 14 10 23Q1 16 -5 9Q-9 3 -4-2Z" />
            <path d={sparkle} transform="translate(7 -22) scale(.65)" />
          </g>,
          <g>
            <circle r="14" />
            <circle r="10" strokeWidth=".8" />
            {many(12, (k) => (
              <path
                key={k}
                transform={"rotate(" + k * 30 + ")"}
                d="M-3 -16 Q-4-19 0-29 Q4-19 3-16 M0-18v-5 M5-18 l1-3"
              />
            ))}
          </g>,
        ][i]
      }
    </svg>
  );
}
export function Star() {
  return (
    <svg
      width="23"
      height="23"
      viewBox="-12 -12 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={sparkle} />
      <path d={sparkle} transform="rotate(90) scale(.7)" />
    </svg>
  );
}
