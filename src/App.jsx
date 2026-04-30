import "./App.css";
import "./index.css";
import AppRouter from "./routes/AppRouter.jsx";
import { GoalsProvider } from "./context/GoalsContext";
import { SettingsProvider } from "./context/SettingsContext.jsx";

function App() {
  return (
    <SettingsProvider>
      <GoalsProvider>
        <AppRouter />
      </GoalsProvider>
    </SettingsProvider>
  );
}

export default App;
