import React, { useContext } from "react";
import { GoalsContext } from "../context/GoalsContext.jsx";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";
import { Button } from "../components/ui/Button.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card.jsx";
import { CheckCircle, AlertCircle, TrendingUp, Target } from "lucide-react";

const Dashboard = () => {
  const { state } = useContext(GoalsContext);
  const { t } = useSettings();
  const navigate = useNavigate();

  const totalGoals = state.goals.length;
  const activeGoals = state.goals.filter((g) => g.status === "active").length;
  const completedGoals = state.goals.filter(
    (g) => g.status === "completed",
  ).length;
  const totalProgress = state.goals.reduce((sum, g) => sum + g.progress, 0);
  const totalTarget = state.goals.reduce((sum, g) => sum + g.target, 0);

  const recentGoals = state.goals.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50">
          {t.dashboard.title}
        </h1>
        <Button onClick={() => navigate("/goals/new")} size="lg">
          {t.dashboard.newGoal}
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Goals */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {t.goals.title}
                </p>
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-50 mt-2">
                  {totalGoals}
                </p>
              </div>
              <Target size={32} className="text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        {/* Active Goals */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {t.dashboard.activeGoals}
                </p>
                <p className="text-3xl font-bold text-green-600 mt-2">
                  {activeGoals}
                </p>
              </div>
              <AlertCircle size={32} className="text-green-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        {/* Completed Goals */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {t.dashboard.completedGoals}
                </p>
                <p className="text-3xl font-bold text-blue-600 mt-2">
                  {completedGoals}
                </p>
              </div>
              <CheckCircle size={32} className="text-blue-500 opacity-80" />
            </div>
          </CardContent>
        </Card>

        {/* Overall Progress */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {t.dashboard.overallProgress}
                </p>
                <p className="text-3xl font-bold text-purple-600 mt-2">
                  {totalTarget > 0
                    ? Math.round((totalProgress / totalTarget) * 100)
                    : 0}
                  %
                </p>
              </div>
              <TrendingUp size={32} className="text-purple-500 opacity-80" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Goals */}
      <Card>
        <CardHeader>
          <CardTitle>{t.dashboard.activeGoals}</CardTitle>
        </CardHeader>
        <CardContent>
          {recentGoals.length > 0 ? (
            <div className="space-y-4">
              {recentGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition"
                >
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                      {goal.goalTitle}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {t.categories[goal.category] || goal.category} • {goal.progress}/{goal.target}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full capitalize ${
                      goal.status === "active"
                        ? "bg-green-100 text-green-800"
                        : goal.status === "complete"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {t.status[goal.status] || goal.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {t.dashboard.noActiveGoals}
              </p>
              <Button onClick={() => navigate("/goals/new")}>
                {t.dashboard.newGoal}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
