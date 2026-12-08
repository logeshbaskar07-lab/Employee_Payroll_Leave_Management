
import { dashboardStats, recentActivities } from "../data/dummyData";
import { Users, Wallet, CalendarDays, Clock } from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";

const icons = [Users, Wallet, CalendarDays, Clock];

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Welcome back! Here's your employee overview."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {dashboardStats.map((stat, index) => (
          <StatCard
            key={index}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            icon={icons[index % icons.length]}
          />
        ))}
      </div>

      <div className="bg-white rounded-xl border p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>

        <div className="space-y-4">
          {recentActivities.map((activity, index) => (
            <div
              key={activity.id || index}
              className="flex justify-between items-center border-b pb-3 last:border-0"
            >
              <div>
                <p className="font-medium text-gray-800">
                  {activity.title}
                </p>
                <p className="text-sm text-gray-500">
                  {activity.description}
                </p>
              </div>

              <span className="text-sm text-gray-400">
                {activity.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
