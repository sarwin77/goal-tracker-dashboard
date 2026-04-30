import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GoalsContext } from "../context/GoalsContext.jsx";
import { useSettings } from "../context/SettingsContext.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";
import { getCategoryColor } from "../app/theme.js";
import { ArrowLeft } from "lucide-react";

const GoalDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useContext(GoalsContext);
  const { t, lang } = useSettings();

  const goal = state.goals.find((g) => g.id === id);

  if (!goal) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {t.notFound.title}
              </h2>
              <p className="text-gray-600 mb-6">{t.notFound.message}</p>
              <Button onClick={() => navigate("/goals")}>{t.notFound.back}</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progressPercent = (goal.progress / goal.target) * 100;
  const createdDate = new Date(goal.createdAt).toLocaleDateString(
    lang === "fa" ? "fa-IR" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );

  const getStatusColor = (status) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "paused": return "bg-yellow-100 text-yellow-800";
      case "complete": return "bg-blue-100 text-blue-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleStatusChange = (newStatus) => {
    dispatch({ type: "UPDATE_GOAL", payload: { id, status: newStatus } });
  };

  const handleProgress = (amount) => {
    dispatch({ type: "ADD_PROGRESS", payload: { goalId: id, amount } });
  };

  const statusLabels = {
    active: t.status.active,
    paused: t.status.paused,
    complete: t.status.completed,
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/goals")}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        {t.goals.title}
      </button>

      {/* Goal Header */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-3xl mb-2">{goal.goalTitle}</CardTitle>
              <p className="text-gray-600">
                {t.goalDetails.created}: {createdDate}
              </p>
            </div>
            <Badge className={getStatusColor(goal.status)}>
              {statusLabels[goal.status] || goal.status}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Goal Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Category Card */}
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 font-medium mb-2">
              {t.goals.category}
            </p>
            <Badge className={getCategoryColor(goal.category)}>
              {t.categories[goal.category] || goal.category}
            </Badge>
          </CardContent>
        </Card>

        {/* Goal Type Card */}
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600 font-medium mb-2">
              {t.goalDetails.type}
            </p>
            <p className="text-lg font-semibold text-gray-900 capitalize">
              {t.newGoal[goal.type] || goal.type}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Progress Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t.goalDetails.progressHistory}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Progress Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-gray-600 font-medium">
                {t.goalCard.progress}
              </p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {goal.progress}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">
                {t.goalCard.target}
              </p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {goal.target}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600 font-medium">%</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {Math.round(progressPercent)}%
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(progressPercent, 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Progress Actions */}
          <div className="flex gap-2">
            <Button onClick={() => handleProgress(1)} className="flex-1">+ 1</Button>
            <Button onClick={() => handleProgress(5)} variant="outline" className="flex-1">+ 5</Button>
            <Button onClick={() => handleProgress(10)} variant="outline" className="flex-1">+ 10</Button>
          </div>
        </CardContent>
      </Card>

      {/* Status Management */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t.goalDetails.addProgress}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {["active", "paused", "complete"].map((status) => (
              <Button
                key={status}
                onClick={() => handleStatusChange(status)}
                variant={goal.status === status ? "default" : "outline"}
                className="w-full capitalize"
              >
                {statusLabels[status]}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GoalDetails;
