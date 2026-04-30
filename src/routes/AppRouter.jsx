import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "../pages/Dashboard.jsx";
import Goals from "../pages/Goals.jsx";
import NewGoal from "../pages/NewGoal.jsx";
import EditGoal from "../pages/EditGoal.jsx";
import GoalDetails from "../pages/GoalDetails.jsx";
import Categories from "../pages/Categories.jsx";
import Setting from "../pages/Setting.jsx";
import NotFound from "../pages/NotFound.jsx";
import Layout from "../components/Layout.jsx";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path={`/goals`} element={<Goals />} />
          <Route path="/goals/new" element={<NewGoal />} />
          <Route path="/goals/:id/edit" element={<EditGoal />} />
          <Route path="/goals/:id" element={<GoalDetails />} />
          <Route path={`/categories`} element={<Categories />} />
          <Route path="/setting" element={<Setting />} />
        </Route>
        <Route path={`*`} element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
