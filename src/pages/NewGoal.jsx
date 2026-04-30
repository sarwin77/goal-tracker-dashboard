import React, { useContext } from "react";
import { GoalsContext } from "../context/GoalsContext.jsx";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerSchema } from "../validation/registerSchema.js";
import { Button } from "../components/ui/Button.jsx";
import { Input } from "../components/ui/Input.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card.jsx";

const NewGoals = () => {
  const categories = ["Health", "Study", "Work", "Personal", "Finance"];
  const { dispatch } = useContext(GoalsContext);
  const { t } = useSettings();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: { type: "count", target: 1 },
  });

  function onSubmit(data) {
    dispatch({
      type: "ADD_GOAL",
      payload: {
        id: Date.now().toString(),
        ...data,
        target: Number(data.target),
        progress: 0,
        status: "active",
        logs: [],
        createdAt: new Date().toISOString(),
      },
    });
    navigate("/goals");
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-50">
        {t.newGoal.title}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>{t.newGoal.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Goal Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {t.newGoal.goalTitle}
              </label>
              <Input
                placeholder={t.newGoal.goalTitlePlaceholder}
                {...register("goalTitle")}
              />
              {errors.goalTitle && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.goalTitle.message}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {t.newGoal.category}
              </label>
              <select
                {...register("category")}
                className="w-full h-10 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {t.categories[category] || category}
                  </option>
                ))}
                <option value="Other">{t.categories.Other}</option>
              </select>
            </div>

            {/* Goal Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {t.newGoal.type}
              </label>
              <select
                {...register("type")}
                className="w-full h-10 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 dark:text-gray-50 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                <option value="daily">{t.newGoal.daily}</option>
                <option value="count">{t.newGoal.count}</option>
                <option value="time">{t.newGoal.time}</option>
              </select>
            </div>

            {/* Target */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">
                {t.newGoal.target}
              </label>
              <Input
                type="number"
                min="1"
                placeholder={t.newGoal.target}
                {...register("target")}
              />
              {errors.target && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.target.message}
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button type="submit" className="flex-1">
                {t.newGoal.submit}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => navigate("/goals")}
              >
                {t.newGoal.cancel}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewGoals;
