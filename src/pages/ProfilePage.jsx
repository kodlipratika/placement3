import { User } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <User className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <p className="text-gray-500 text-sm">Manage your profile, preferences, and account settings.</p>
      </div>
    </div>
  );
}
