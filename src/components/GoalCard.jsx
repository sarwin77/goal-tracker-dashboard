import { Badge } from "./ui/Badge.jsx";
import { Button } from "./ui/Button.jsx";
import { Card, CardContent } from "./ui/Card.jsx";
import { getCategoryColor, getStatusColor } from "../app/theme.js";
import { useSettings } from "../context/SettingsContext.jsx";

export default function GoalCard({ goal, onAddProgress, onEdit, onDelete }) {
  const { t } = useSettings();
  const progressPercent = (goal.progress / goal.target) * 100;
  const statusColor = getStatusColor(goal.status);
  const categoryColor = getCategoryColor(goal.category);

  return (
    <Card className="flex flex-col h-full hover:shadow-lg transition-shadow">
      <CardContent className="flex flex-col h-full">
        {/* Title */}
        <h3 className="mt-2 text-3xl font-semibold text-gray-900 dark:text-gray-50 mb-4">
          {goal.goalTitle}
        </h3>

        {/* Category Badge */}
        <div className="mb-4">
          <Badge className={categoryColor}>
            {t.categories[goal.category] || goal.category}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(progressPercent, 100)}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-50 mt-2 font-medium">
            {goal.progress} / {goal.target}
          </p>
        </div>

        {/* Status Badge */}
        <div className="mb-6">
          <Badge className={`${statusColor.bg} ${statusColor.text} capitalize`}>
            {t.status[goal.status] || goal.status}
          </Badge>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2 mt-auto">
          <Button size="sm" onClick={() => onAddProgress(goal.id)}>
            {t.goalCard.markProgress}
          </Button>
          <Button size="sm" variant="outline" onClick={onEdit}>
            {t.goalCard.edit}
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              if (window.confirm(t.goalCard.confirmDelete)) onDelete(goal.id);
            }}
          >
            {t.goalCard.delete}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
