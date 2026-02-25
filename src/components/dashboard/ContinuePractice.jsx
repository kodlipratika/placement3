import { BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

const COMPLETED = 3;
const TOTAL = 10;
const PERCENT = (COMPLETED / TOTAL) * 100;

export default function ContinuePractice() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center text-primary shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-gray-900">Dynamic Programming</p>
            <p className="text-sm text-gray-500 mt-0.5">
              {COMPLETED} of {TOTAL} problems completed
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${PERCENT}%` }}
          />
        </div>

        <button className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark transition-colors cursor-pointer">
          Continue
        </button>
      </CardContent>
    </Card>
  );
}
