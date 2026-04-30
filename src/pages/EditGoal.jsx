import React, { useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GoalsContext } from "../context/GoalsContext.jsx";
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

const EditGoal = () => {
  const { id } = useParams();
  const { state, dispatch } = useContext(GoalsContext);
  const { t } = useSettings();
  const navigate = useNavigate();

  const goal = state.goals.find((g) => g.id === id);
  const categories = ["Health", "Study", "Work", "Personal", "Finance"];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(registerSchema) });

  useEffect(() => {
    if (goal) {
      reset({
        goalTitle: goal.goalTitle,
        category: goal.category,
        type: goal.type,
        target: goal.target,
      });
    }
  }, [goal, reset]);

  if (!goal) {
    return (
      <div className="max-w-md mx-auto">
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

  function onSubmit(data) {
    dispatch({
      type: "UPDATE_GOAL",
      payload: { id, ...data, target: Number(data.target) },
    });
    navigate("/goals");
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-gray-50">
        {t.goalDetails.edit}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>{t.goalDetails.edit}</CardTitle>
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
                {t.goalCard.edit}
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

export default EditGoal;
