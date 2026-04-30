import React from "react";
import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";
import { Button } from "../components/ui/Button.jsx";
import { AlertCircle } from "lucide-react";

const NotFound = () => {
  const navigate = useNavigate();
  const { t } = useSettings();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <AlertCircle size={120} className="text-blue-600 opacity-30" />
        </div>

        <h1 className="text-9xl font-bold text-gray-900 mb-4">
          {t.notFound.title}
        </h1>

        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          {t.notFound.message}
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button onClick={() => navigate("/")} size="lg">
            {t.nav.dashboard}
          </Button>
          <Button onClick={() => navigate("/goals")} variant="outline" size="lg">
            {t.nav.goals}
          </Button>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              {t.nav.dashboard}
            </button>
            <span className="text-gray-400">•</span>
            <button
              onClick={() => navigate("/goals")}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              {t.nav.goals}
            </button>
            <span className="text-gray-400">•</span>
            <button
              onClick={() => navigate("/categories")}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              {t.nav.categories}
            </button>
            <span className="text-gray-400">•</span>
            <button
              onClick={() => navigate("/setting")}
              className="text-blue-600 hover:text-blue-700 font-medium underline"
            >
              {t.nav.settings}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
