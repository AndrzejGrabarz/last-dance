"use client";

import { useEffect, useState } from "react";
import groups from "./tasks.json";

const storageKey = "last-dance.implementation-tasks.v1";
const statuses = ["Do zrobienia", "W trakcie", "Zrobione"] as const;
const priorities = ["Bez priorytetu", "Niski", "Średni", "Wysoki"] as const;

type TaskState = {
  status: (typeof statuses)[number];
  priority: (typeof priorities)[number];
};

const initialTask: TaskState = { status: statuses[0], priority: priorities[0] };
const allTasks = groups.flatMap(group => group.tasks);

export function Checklist() {
  const [values, setValues] = useState<Record<string, TaskState>>({});
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      const restored: Record<string, TaskState> = {};
      for (const { id } of allTasks) {
        const task = saved?.[id];
        if (task) {
          restored[id] = {
            status: statuses.includes(task.status) ? task.status : initialTask.status,
            priority: priorities.includes(task.priority) ? task.priority : initialTask.priority,
          };
        }
      }
      setValues(restored);
    } catch {
      setStorageError(true);
    }
    setReady(true);
  }, []);

  function update(id: string, patch: Partial<TaskState>) {
    const next = { ...values, [id]: { ...(values[id] ?? initialTask), ...patch } };
    setValues(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  const done = allTasks.filter(task => values[task.id]?.status === "Zrobione").length;

  return (
    <>
      <div className="checklist-progress">
        <p aria-live="polite"><strong>{done} z {allTasks.length}</strong> zadań ukończonych</p>
        <progress value={done} max={allTasks.length} aria-label="Ukończone zadania" />
      </div>
      {storageError && <p role="status">Nie udało się odczytać lub zapisać postępu w tej przeglądarce.</p>}
      {groups.map(({ title, tasks }) => (
        <section key={title}>
          <h2>{title}</h2>
          <ul className="checklist">
            {tasks.map(task => {
              const { status, priority } = values[task.id] ?? initialTask;
              return (
                <li key={task.id} data-done={status === "Zrobione"}>
                  <input
                    type="checkbox"
                    checked={status === "Zrobione"}
                    disabled={!ready}
                    aria-label={`Ukończono: ${task.title}`}
                    onChange={event => update(task.id, { status: event.target.checked ? "Zrobione" : "Do zrobienia" })}
                  />
                  <div className="task-copy">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                  </div>
                  <div className="task-controls">
                    <label>
                      Status
                      <select aria-label={`Status: ${task.title}`} disabled={!ready} value={status}
                        onChange={event => update(task.id, { status: event.target.value as TaskState["status"] })}>
                        {statuses.map(option => <option key={option}>{option}</option>)}
                      </select>
                    </label>
                    <label>
                      Priorytet
                      <select aria-label={`Priorytet: ${task.title}`} disabled={!ready} value={priority}
                        onChange={event => update(task.id, { priority: event.target.value as TaskState["priority"] })}>
                        {priorities.map(option => <option key={option}>{option}</option>)}
                      </select>
                    </label>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
