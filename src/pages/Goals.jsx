import React from "react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoalsContext } from "../context/GoalsContext";
import { useSettings } from "../context/SettingsContext.jsx";
import GoalCard from "../components/GoalCard";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import { Card } from "../components/ui/Card.jsx";

const Goals = () => {
  const { state, dispatch } = useContext(GoalsContext);
  const { t } = useSettings();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filteredGoals = state.goals
    .filter((goal) => filter === "all" || goal.status === filter)
    .filter(
      (goal) =>
        goal.goalTitle &&
        goal.goalTitle.toLowerCase().includes(search.toLowerCase()),
    );

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-50">
        {t.goals.title}
      </h1>

      {/* Filters and Search */}
      <Card className="mb-8">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="h-10 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">{t.goals.all}</option>
              <option value="active">{t.goals.active}</option>
              <option value="paused">{t.goals.paused}</option>
              <option value="completed">{t.goals.completed}</option>
            </select>
            <Input
              placeholder={t.goals.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Goals Grid or Empty State */}
      {filteredGoals.length === 0 ? (
        <Card>
          <div className="flex flex-col items-center justify-center py-16 px-6">
            <h2 className="text-xl text-gray-600 dark:text-gray-400 mb-6">
              {t.goals.noGoals}
            </h2>
            <Button onClick={() => navigate("/goals/new")} size="lg">
              {t.newGoal.title}
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.map((g) => (
            <GoalCard
              key={g.id}
              goal={g}
              onAddProgress={(id) =>
                dispatch({
                  type: "ADD_PROGRESS",
                  payload: { goalId: id, amount: 1 },
                })
              }
              onEdit={() => navigate(`/goals/${g.id}/edit`)}
              onDelete={(id) => dispatch({ type: "REMOVE_GOAL", payload: id })}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Goals;
