import "./styles/WorkPlaceholder.css";

type Props = {
  index: number;
};

const WorkPlaceholder = ({ index }: Props) => {
  if (index === 0) return <SplitwisePlaceholder />;
  if (index === 1) return <ExpensePlaceholder />;
  return <FlappyPlaceholder />;
};

/* ── 1. Creator Reel Pack ── */
const SplitwisePlaceholder = () => {
  const items = [
    { label: "Hook in first 2 sec", amount: "+18%", pos: true },
    { label: "Cut dead air", amount: "12 clips", pos: true },
    { label: "Auto captions added", amount: "100%", pos: true },
    { label: "Retention drop fixed", amount: "-34%", pos: true },
  ];
  return (
    <div className="wp-card wp-splitwise">
      <div className="wp-header">
        <span>💸</span>
        <span>Reel Performance</span>
      </div>
      <div className="wp-balance">42s Avg Watch</div>
      <div className="wp-users">
        <div className="wp-avatar">Raw</div>
        <div className="wp-arrow">→</div>
        <div className="wp-avatar">Final</div>
      </div>
      <div className="wp-list">
        {items.map((item, i) => (
          <div
            key={i}
            className="wp-item"
            style={{ animationDelay: `${i * 0.28}s` }}
          >
            <span className="wp-check">✓</span>
            <span className="wp-item-label">{item.label}</span>
            <span className={`wp-item-amount ${item.pos ? "wp-pos" : "wp-neg"}`}>
              {item.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── 2. YouTube Documentary ── */
const ExpensePlaceholder = () => {
  const bars: { h: string; delay: string }[] = [
    { h: "55%",  delay: "0s"     },
    { h: "78%",  delay: "0.12s"  },
    { h: "42%",  delay: "0.24s"  },
    { h: "90%",  delay: "0.36s"  },
    { h: "61%",  delay: "0.48s"  },
    { h: "74%",  delay: "0.60s"  },
  ];
  const months = ["Cut1", "Cut2", "Cut3", "Cut4", "Cut5", "Cut6"];
  const cats = ["Story Arc", "B-roll", "VO", "Color", "Mix"];

  return (
    <div className="wp-card wp-expense">
      <div className="wp-header">
        <span>📊</span>
        <span>Edit Timeline Intensity</span>
      </div>
      <div className="wp-chart">
        {bars.map((b, i) => (
          <div className="wp-bar-wrap" key={i}>
            <div
              className="wp-bar"
              style={
                {
                  "--bar-h": b.h,
                  animationDelay: b.delay,
                } as React.CSSProperties
              }
            />
            <span className="wp-month">{months[i]}</span>
          </div>
        ))}
      </div>
      <div className="wp-total">Final runtime: 12:34 &nbsp;<span className="wp-pos">Grade locked</span></div>
      <div className="wp-categories">
        {cats.map((c, i) => (
          <div
            key={i}
            className="wp-cat"
            style={{ animationDelay: `${0.6 + i * 0.1}s` }}
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── 3. Product Ad Sequence ── */
const FlappyPlaceholder = () => (
  <div className="wp-card wp-flappy">
    {/* Sky background layer */}
    <div className="wp-sky">
      {/* Clouds */}
      <div className="wp-cloud" style={{ top: "10%", animationDelay: "0s",  animationDuration: "9s"  }} />
      <div className="wp-cloud" style={{ top: "28%", animationDelay: "-4s", animationDuration: "13s" }} />

      {/* Pipe 1 — top half */}
      <div className="wp-p1-top">
        <div className="wp-p-cap" />
        <div className="wp-p-shaft wp-p-shaft-top" />
      </div>
      {/* Pipe 1 — bottom half */}
      <div className="wp-p1-bot">
        <div className="wp-p-shaft wp-p-shaft-bot" />
        <div className="wp-p-cap" />
      </div>

      {/* Pipe 2 — top half */}
      <div className="wp-p2-top">
        <div className="wp-p-cap" />
        <div className="wp-p-shaft wp-p-shaft-top" style={{ height: 60 }} />
      </div>
      {/* Pipe 2 — bottom half */}
      <div className="wp-p2-bot">
        <div className="wp-p-shaft wp-p-shaft-bot" style={{ height: 80 }} />
        <div className="wp-p-cap" />
      </div>

      {/* Bird */}
      <div className="wp-bird-wrap">
        <div className="wp-bird-body">
          <div className="wp-bird-eye" />
          <div className="wp-bird-beak" />
          <div className="wp-bird-wing" />
        </div>
      </div>

      <div className="wp-score">CUT &nbsp;<span className="wp-score-val">v12</span></div>
      <div className="wp-ground" />
    </div>
  </div>
);

export default WorkPlaceholder;