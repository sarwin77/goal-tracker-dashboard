export const initialState = {
  goals: [],
  userStats: {
    xp: 0,
    streak: 0,
    completedGoals: 0,
  },
};

export function goalsReducer(state, action) {
  switch (action.type) {
    case "ADD_GOAL":
      return {
        ...state,
        goals: [...state.goals, action.payload],
      };
    case "REMOVE_GOAL":
      return {
        ...state,
        goals: state.goals.filter((goal) => goal.id !== action.payload),
      };
    case "UPDATE_GOAL":
      return {
        ...state,
        goals: state.goals.map((g) =>
          g.id === action.payload.id ? { ...g, ...action.payload } : g,
        ),
      };
    case "TOGGLE_STATUS":
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.payload
            ? {
                ...goal,
                status: goal.status === "paused" ? "active" : "paused",
              }
            : goal,
        ),
      };
    case "ADD_PROGRESS": {
      const { goalId, amount } = action.payload;

      // Step 1: Update the specific goal
      const updatedGoals = state.goals.map((goal) => {
        if (goal.id !== goalId) return goal; // not this goal, skip

        const newProgress = Math.min(goal.progress + amount, goal.target); // cap at target
        const isCompleted = newProgress >= goal.target;

        return {
          ...goal,
          progress: newProgress,
          status: isCompleted ? "completed" : goal.status,
          logs: [...goal.logs, { date: new Date().toISOString(), amount }],
          //                                              ^^
          //                    IMPORTANT: call the function with ()
        };
      });

      // Step 2: Streak logic
      const diff = calcStreakDiff(state.userStats.lastLogDate);
      let newStreak =
        diff === 0
          ? state.userStats.streak // same day: no change
          : diff === 1
            ? state.userStats.streak + 1 // yesterday: increment
            : 1; // missed days: reset
      const todayStr = new Date().toISOString().split("T")[0];

      // Step 3: Bonus XP if goal just completed
      const completedNow = updatedGoals.find(
        (g) => g.id === goalId && g.status === "completed",
      );
      const wasAlready = state.goals.find(
        (g) => g.id === goalId && g.status === "completed",
      );
      const bonusXP = completedNow && !wasAlready ? 100 : 0;

      return {
        ...state,
        goals: updatedGoals,
        userStats: {
          ...state.userStats,
          xp: state.userStats.xp + 20 + bonusXP,
          streak: newStreak,
          lastLogDate: diff === 0 ? state.userStats.lastLogDate : todayStr,
          completedGoals:
            completedNow && !wasAlready
              ? state.userStats.completedGoals + 1
              : state.userStats.completedGoals,
        },
      };
    }
    default:
      return state;
  }
  function calcStreakDiff(lastLogDate) {
    if (!lastLogDate) return 999; // first ever log

    const last = new Date(lastLogDate);
    const today = new Date();
    last.setHours(0, 0, 0, 0); // zero out time, compare dates only
    today.setHours(0, 0, 0, 0);

    return Math.floor((today - last) / (1000 * 60 * 60 * 24)); // milliseconds → days
  }
}
