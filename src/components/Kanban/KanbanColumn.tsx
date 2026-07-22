import type { LucideIcon } from "lucide-react";
import { Plus } from "lucide-react";

import KanbanCard from "./KanbanCard";
import type { Task } from "./types";

import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import AddTask from "../AddTask/AddTaskForm";

interface Props {
  id: string;
  title: string;
  icon: LucideIcon;
  tasks: Task[];
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    task: Task,
    columnId: string
  ) => void;
  onDrop: (
    e: React.DragEvent<HTMLDivElement>,
    columnId: string
  ) => void;
}

export default function KanbanColumn({
  id,
  title,
  icon: Icon,
  tasks,
  onDragStart,
  onDrop,
}: Props) {
  return (
    <div
      className="column"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, id)}
    >
      {/* Header */}
      <div className="column-header flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">{title}</h2>
        </div>

        <span>{tasks.length}</span>
      </div>

      {/* Tasks */}
      <div className="task-list">
        {tasks.map((task) => (
          <KanbanCard
            key={task.id}
            task={task}
            columnId={id}
            onDragStart={onDragStart}
          />
        ))}

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              className="w-auto max-w-40 justify-start cursor-pointer text-sm text-gray-500 hover:bg-gray-100"
            >
              <Plus className="mr-1 h-4 w-4" />
              Add New Task
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Add New Task</AlertDialogTitle>
              <AlertDialogDescription>
                Create a task, assign it, and manage deadlines effortlessly.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <div className="flex">
              <AddTask />
            </div>

            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>

              <AlertDialogAction>
                <Plus className="mr-1 h-4 w-4" />
                Add Task
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}