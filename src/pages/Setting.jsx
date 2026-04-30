import React from "react";
import { useSettings } from "../context/SettingsContext.jsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Badge } from "../components/ui/Badge.jsx";

const Setting = () => {
  const { theme, setTheme, lang, setLang, t } = useSettings();

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const languages = [
    { code: "en", name: "English" },
    { code: "fa", name: "فارسی" },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-50 mb-8">
        {t.settings.title}
      </h1>

      {/* General Settings */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{t.settings.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Theme Setting */}
          <div className="flex items-center justify-between pb-4 border-b border-gray-200 dark:border-gray-700">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                {t.settings.theme}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {t.settings.light} / {t.settings.dark}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant={theme === "dark" ? "default" : "outline"}>
                {theme === "dark" ? t.settings.dark : t.settings.light}
              </Badge>
              <Button variant="outline" size="sm" onClick={handleThemeToggle}>
                {theme === "dark" ? t.settings.light : t.settings.dark}
              </Button>
            </div>
          </div>

          {/* Language Setting */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-50">
                {t.settings.language}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                {t.settings.english} / {t.settings.persian}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {languages.map((language) => (
                  <option key={language.code} value={language.code}>
                    {language.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-50">
              Application
            </label>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Goal Tracker Dashboard
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-50">
              Version
            </label>
            <p className="text-gray-600 dark:text-gray-400 mt-1">1.0.0</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-gray-50">
              Built With
            </label>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              React, Tailwind CSS, and shadcn/ui
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Setting;
