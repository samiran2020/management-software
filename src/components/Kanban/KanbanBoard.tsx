"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ListTodo,
  ClipboardList,
  LoaderCircle,
  CircleCheckBig,
} from "lucide-react";
import {
  CircleDashed,
  Target,
  CircleCheck,
  Archive,
  Circle,
} from "lucide-react";

import KanbanColumn from "./KanbanColumn";
import type { Task } from "./types";

import "./kanban.css";

interface ColumnData {
  id: string;
  title: string;
  icon: LucideIcon;
  tasks: Task[];
}

const initialColumns: ColumnData[] = [
  {
    id: "alltasks",
    title: "All Tasks",
    icon: CircleDashed,
    tasks: [
      { id: 5, title: "Design Dashboard", priority: "High" },
      { id: 6, title: "Create Login Page", priority: "Medium" },
    ],
  },
  {
    id: "todo",
    title: "To Do",
    icon: Circle,
    tasks: [
      { id: 1, title: "Design Dashboard", priority: "High" },
      { id: 2, title: "Create Login Page", priority: "Medium" },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    icon: Target,
    tasks: [
      { id: 3, title: "API Integration", priority: "High" },
    ],
  },
  {
    id: "done",
    title: "Done",
    icon: CircleCheck,
    tasks: [
      { id: 4, title: "Deploy Website", priority: "Low" },
    ],
  },
];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<ColumnData[]>(initialColumns);

  const onDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    task: Task,
    sourceColumn: string
  ) => {
    e.dataTransfer.setData(
      "task",
      JSON.stringify({
        task,
        sourceColumn,
      })
    );
  };

  const onDrop = (
    e: React.DragEvent<HTMLDivElement>,
    destinationColumn: string
  ) => {
    e.preventDefault();

    const data = JSON.parse(
      e.dataTransfer.getData("task")
    ) as {
      task: Task;
      sourceColumn: string;
    };

    if (data.sourceColumn === destinationColumn) return;

    setColumns((prev) => {
      const updated = prev.map((column) => ({
        ...column,
        tasks: [...column.tasks],
      }));

      const source = updated.find(
        (column) => column.id === data.sourceColumn
      );

      const destination = updated.find(
        (column) => column.id === destinationColumn
      );

      if (!source || !destination) return prev;

      source.tasks = source.tasks.filter(
        (task) => task.id !== data.task.id
      );

      destination.tasks.push(data.task);

      return updated;
    });
  };

  return (
    <div className="kanban-board">
      {columns.map((column) => (
        <KanbanColumn
          key={column.id}
          id={column.id}
          title={column.title}
          icon={column.icon}
          tasks={column.tasks}
          onDragStart={onDragStart}
          onDrop={onDrop}
        />
      ))}
    </div>
  );
}