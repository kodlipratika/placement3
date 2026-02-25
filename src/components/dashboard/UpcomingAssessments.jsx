import { Calendar, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

const assessments = [
  { title: 'DSA Mock Test', day: 'Tomorrow', time: '10:00 AM' },
  { title: 'System Design Review', day: 'Wed', time: '2:00 PM' },
  { title: 'HR Interview Prep', day: 'Friday', time: '11:00 AM' },
];

export default function UpcomingAssessments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {assessments.map((item) => (
            <li
              key={item.title}
              className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
            >
              <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Calendar className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm">{item.title}</p>
                <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{item.day}, {item.time}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
