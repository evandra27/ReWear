import { SHAPES, fillFor } from '../../data/garmentShapes';

export default function GarmentSilhouette({ type, color, className = '', style }) {
  return (
    <svg
      viewBox="0 0 200 260"
      preserveAspectRatio="none"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {(SHAPES[type] || []).map((s, i) =>
        s.circle ? (
          <circle key={i} cx={s.circle[0]} cy={s.circle[1]} r={s.circle[2]} fill={fillFor(s.fill, color)} />
        ) : (
          <path key={i} d={s.d} fill={fillFor(s.fill, color)} />
        )
      )}
    </svg>
  );
}
