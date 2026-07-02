import { useState } from "react";

function App() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);

  function addHabit() {
    if (habit.trim() === "") return;

    const newHabit = {
      id: Date.now(),
      name: habit,
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setHabit("");
  }

  function completeHabit(id) {
    const updatedHabits = habits.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed,
        };
      }
      return item;
    });

    setHabits(updatedHabits);
  }

  function deleteHabit(id) {
    const updatedHabits = habits.filter((item) => item.id !== id);
    setHabits(updatedHabits);
  }

  const completed = habits.filter((item) => item.completed).length;

  return (
    <div>
      <h1>Habit Builder Game</h1>

      <input
        type="text"
        placeholder="Enter a habit"
        value={habit}
        onChange={(e) => setHabit(e.target.value)}
      />

      <button onClick={addHabit}>Add Habit</button>

      <hr />

      {habits.length === 0 ? (
        <p>No habits added.</p>
      ) : (
        habits.map((item) => (
          <div key={item.id}>
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => completeHabit(item.id)}
            />

            <span>
              {item.completed ? "✅ " : "⬜ "}
              {item.name}
            </span>

            <button onClick={() => deleteHabit(item.id)}>
              Delete
            </button>
          </div>
        ))
      )}

      <hr />

      <h3>
        Completed Habits: {completed} / {habits.length}
      </h3>
    </div>
  );
}

export default App;