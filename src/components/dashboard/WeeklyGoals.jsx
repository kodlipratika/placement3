import { Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

const SOLVED = 12;
const GOAL = 20;
const PERCENT = (SOLVED / GOAL) * 100;

const days = [
  { label: 'M', active: true },
  { label: 'T', active: true },
  { label: 'W', active: true },
  { label: 'T', active: false },
  { label: 'F', active: true },
  { label: 'S', active: false },
  { label: 'S', active: false },
];

export default function WeeklyGoals() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Goals</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Stat */}
        <div className="flex items-center gap-2 mb-2">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-gray-900">
            Problems Solved: {SOLVED}/{GOAL} this week
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-5">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${PERCENT}%` }}
          />
        </div>

        {/* Day circles */}
        <div className="flex items-center justify-between">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
                  d.active
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {d.label}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
