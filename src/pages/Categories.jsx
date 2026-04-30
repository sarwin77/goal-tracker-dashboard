import React, { useContext } from "react";
import { GoalsContext } from "../context/GoalsContext.jsx";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { Button } from "../components/ui/Button.jsx";
import {
  Heart,
  BookOpen,
  Briefcase,
  User,
  DollarSign,
  MoreHorizontal,
} from "lucide-react";

const Categories = () => {
  const { state } = useContext(GoalsContext);
  const { t } = useSettings();
  const navigate = useNavigate();

  const categoryIcons = {
    Health: Heart,
    Study: BookOpen,
    Work: Briefcase,
    Personal: User,
    Finance: DollarSign,
    Other: MoreHorizontal,
  };

  const categoryColors = {
    Health: "bg-red-100 text-red-800",
    Study: "bg-purple-100 text-purple-800",
    Work: "bg-blue-100 text-blue-800",
    Personal: "bg-green-100 text-green-800",
    Finance: "bg-yellow-100 text-yellow-800",
    Other: "bg-gray-100 text-gray-800",
  };

  const categories = ["Health", "Study", "Work", "Personal", "Finance", "Other"];

  const getCategoryStats = (category) => {
    const categoryGoals = state.goals.filter((g) => g.category === category);
    const completed = categoryGoals.filter(
      (g) => g.status === "complete",
    ).length;
    const active = categoryGoals.filter((g) => g.status === "active").length;

    return {
      total: categoryGoals.length,
      completed,
      active,
      progress: categoryGoals.reduce((sum, g) => sum + g.progress, 0),
      target: categoryGoals.reduce((sum, g) => sum + g.target, 0),
    };
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-8">
        {t.categories.title}
      </h1>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => {
          const Icon = categoryIcons[category];
          const stats = getCategoryStats(category);
          const progressPercent =
            stats.target > 0
              ? Math.round((stats.progress / stats.target) * 100)
              : 0;

          return (
            <Card key={category} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${categoryColors[category]}`}>
                      <Icon size={24} />
                    </div>
                    <CardTitle>{t.categories[category] || category}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {t.categories.total}
                      </p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-gray-50">
                        {stats.total}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {t.categories.active}
                      </p>
                      <p className="text-2xl font-bold text-green-600">
                        {stats.active}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {t.categories.completed}
                      </p>
                      <p className="text-2xl font-bold text-blue-600">
                        {stats.completed}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  {stats.total > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                          {t.goalCard.progress}
                        </span>
                        <span className="text-xs font-bold text-gray-900 dark:text-gray-50">
                          {progressPercent}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  {/* Button */}
                  <Button
                    onClick={() => navigate("/goals")}
                    variant="outline"
                    className="w-full"
                    size="sm"
                  >
                    {t.dashboard.viewAll}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
