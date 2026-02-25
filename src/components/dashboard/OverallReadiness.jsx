import { Card, CardContent } from '../ui/Card';

const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const SCORE = 72;
const MAX = 100;
const OFFSET = CIRCUMFERENCE - (SCORE / MAX) * CIRCUMFERENCE;

export default function OverallReadiness() {
  return (
    <Card>
      <CardContent className="p-6 flex flex-col items-center justify-center">
        <svg width="180" height="180" viewBox="0 0 180 180" className="mb-4">
          {/* Track */}
          <circle
            cx="90"
            cy="90"
            r={RADIUS}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="12"
          />
          {/* Progress */}
          <circle
            cx="90"
            cy="90"
            r={RADIUS}
            fill="none"
            stroke="hsl(245, 58%, 51%)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={OFFSET}
            transform="rotate(-90 90 90)"
            className="transition-[stroke-dashoffset] duration-700 ease-out"
          />
          {/* Score */}
          <text
            x="90"
            y="85"
            textAnchor="middle"
            className="fill-gray-900"
            style={{ fontSize: '36px', fontWeight: 700 }}
          >
            {SCORE}
          </text>
          <text
            x="90"
            y="108"
            textAnchor="middle"
            className="fill-gray-400"
            style={{ fontSize: '12px', fontWeight: 500 }}
          >
            / {MAX}
          </text>
        </svg>
        <p className="text-sm font-medium text-gray-500">Readiness Score</p>
        <h3 className="text-lg font-semibold text-gray-900 mt-1">Overall Readiness</h3>
      </CardContent>
    </Card>
  );
}
