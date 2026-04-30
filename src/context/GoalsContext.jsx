import {createContext, useEffect, useReducer} from "react";
import {goalsReducer, initialState} from "../features/goals/goalsReducer.js";
export const GoalsContext = createContext();

function loadFromLocalStorage() {
    try {
        const data = localStorage.getItem("goalTracker")

        if (!data) return initialState;
        return JSON.parse(data);
    }
    catch (error) {
        console.error("Failed to load data "+ error);
        return initialState;
    }
}

export const GoalsProvider = ({children}) => {
    const [state, dispatch] = useReducer(goalsReducer, initialState, loadFromLocalStorage);
    useEffect(() => {
        try {
            localStorage.setItem("goalTracker", JSON.stringify(state));
        }
        catch (error) {
            console.error("Failed to load data "+ error);
        }
    }, [state]);
    return (
        <GoalsContext.Provider value={{state, dispatch}}>
            {children}
        </GoalsContext.Provider>
    );
};

