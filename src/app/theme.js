// Shadcn/ui Theme Configuration
export const theme = {
  colors: {
    background: "#ffffff",
    foreground: "#0f172a",
    primary: {
      DEFAULT: "#2563eb",
      foreground: "#ffffff",
    },
    secondary: {
      DEFAULT: "#64748b",
      foreground: "#ffffff",
    },
    destructive: {
      DEFAULT: "#dc2626",
      foreground: "#ffffff",
    },
    success: {
      DEFAULT: "#10b981",
      foreground: "#ffffff",
    },
    warning: {
      DEFAULT: "#f59e0b",
      foreground: "#000000",
    },
    muted: {
      DEFAULT: "#f1f5f9",
      foreground: "#64748b",
    },
    accent: {
      DEFAULT: "#3b82f6",
      foreground: "#ffffff",
    },
    border: "#e2e8f0",
    input: "#f1f5f9",
    ring: "#2563eb",
  },
  borderRadius: {
    sm: "0.125rem",
    DEFAULT: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1rem",
  },
};

// Export status badge color variants
export const getStatusColor = (status) => {
  const statusColors = {
    active: {
      bg: "bg-green-100 dark:bg-green-900",
      text: "text-green-800 dark:text-green-200",
      dot: "bg-green-500",
    },
    paused: {
      bg: "bg-yellow-100 dark:bg-yellow-900",
      text: "text-yellow-800 dark:text-yellow-200",
      dot: "bg-yellow-500",
    },
    complete: {
      bg: "bg-blue-100 dark:bg-blue-900",
      text: "text-blue-800 dark:text-blue-200",
      dot: "bg-blue-500",
    },
  };
  return statusColors[status] || {
    bg: "bg-gray-100 dark:bg-gray-700",
    text: "text-gray-800 dark:text-gray-200",
    dot: "bg-gray-500",
  };
};

// Export category colors
export const getCategoryColor = (category) => {
  const categoryColors = {
    Health: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    Study: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    Work: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    Personal: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    Finance: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    Other: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
  };
  return categoryColors[category] || categoryColors.Other;
};
