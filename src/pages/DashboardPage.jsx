import { LayoutDashboard } from 'lucide-react';
import OverallReadiness from '../components/dashboard/OverallReadiness';
import SkillBreakdown from '../components/dashboard/SkillBreakdown';
import ContinuePractice from '../components/dashboard/ContinuePractice';
import WeeklyGoals from '../components/dashboard/WeeklyGoals';
import UpcomingAssessments from '../components/dashboard/UpcomingAssessments';

export default function DashboardPage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <LayoutDashboard className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <OverallReadiness />
        <SkillBreakdown />
        <ContinuePractice />
        <WeeklyGoals />
        <UpcomingAssessments />
      </div>
    </div>
  );
}
