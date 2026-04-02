import { useState } from "react";
import { useHabit } from "../context/HabitContext";

const HabitItem = ({ habit }) => {
  const { toggleHabit, deleteHabit, updateHabit, getStreak } = useHabit();

  const [editing, setEditing] = useState(false);
  const [editData, setEditData] = useState({ ...habit });

  const today = new Date().toISOString().split("T")[0];
  const completedDates = habit.completedDates || [];
  const isDoneToday = completedDates.includes(today);
  const streak = getStreak(completedDates);

  const handleSave = () => {
    updateHabit(habit.id, editData);
    setEditing(false);
  };

  const handleCancel = () => {
    setEditData({ ...habit });
    setEditing(false);
  };

  return (
    <div className="p-4 bg-white rounded-lg border border-slate-200 transition-all shadow-sm">
      {editing ? (
        <div className="space-y-4">
          <div>
            <p className="text-[11px] text-slate-400 font-bold uppercase mb-2">
              Edit Habit
            </p>
            <input
              value={editData.name || ""}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-md border border-slate-300 outline-none focus:border-indigo-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <select
              value={editData.priority || "Low"}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, priority: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white outline-none focus:border-indigo-500 text-sm"
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>

            <select
              value={editData.category || "General"}
              onChange={(e) =>
                setEditData((prev) => ({ ...prev, category: e.target.value }))
              }
              className="w-full px-3 py-2 rounded-md border border-slate-300 bg-white outline-none focus:border-indigo-500 text-sm"
            >
              <option value="Health">Health</option>
              <option value="Focus">Focus</option>
              <option value="Growth">Growth</option>
              <option value="Mindset">Mindset</option>
              <option value="General">General</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 px-4 py-2 rounded text-sm font-semibold transition-colors bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 rounded text-sm font-semibold border border-slate-200 text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex gap-2 items-center mb-1">
                <span className="text-[10px] font-bold uppercase text-indigo-600">
                  {habit.category || "General"}
                </span>
                <span
                  className={`
    text-[10px] font-bold uppercase px-1.5 py-0.5 rounded 
    ${habit.priority === "High"
                      ? "text-red-600 bg-red-50"
                      : habit.priority === "Medium"
                        ? "text-amber-600 bg-amber-50"
                        : "text-emerald-600 bg-emerald-50"
                    }
  `}
                >
                  {habit.priority || "Low"}
                </span>
              </div>
              <h3
                className={`text-lg font-bold ${isDoneToday ? "text-slate-400 line-through" : "text-slate-800"
                  }`}
              >
                {habit.name || "Untitled Habit"}
              </h3>
            </div>

            <div className="text-right ml-4">
              <div className="flex items-center justify-end text-slate-700">
                <span className="text-sm font-bold">{streak}</span>
                <span className="ml-1 text-orange-500 font-black text-xs">^^</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-tight">
                Streak
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-500 border-l-2 border-slate-100 pl-3 py-0.5">
            {habit.motivation}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="text-xs">
              <span className="text-slate-400 block font-medium uppercase">
                Goal
              </span>
              <span className="font-semibold text-slate-700">
                {habit.goalValue || 0} {habit.unit || ""}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                <button
                  onClick={() => setEditing(true)}
                  className="p-1.5 text-slate-600 hover:text-blue-900 transition-colors"
                  title="Edit"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="p-1.5 text-slate-700 hover:text-red-500 transition-colors"
                  title="Delete"
                >
                  Delete
                </button>
              </div>

              <button
                onClick={() => toggleHabit(habit.id)}
                className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${isDoneToday
                  ? "transition-colors bg-slate-100 text-slate-500"
                  : "bg-indigo-600 text-white"
                  }`}
              >
                {isDoneToday ? "Completed" : "Complete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HabitItem;