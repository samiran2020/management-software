import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ChevronRight,
  CircleDashed,
  Plus,
} from "lucide-react";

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

import type { LucideIcon } from "lucide-react";
import AddTask from "../AddTask/AddTaskForm";

type Props = {
  title: string;
  count: number;
  isOpen: boolean;
  onToggle: () => void;
  icon: LucideIcon;
};



export function ListviewHeader({
  title,
  count,
  isOpen,
  onToggle,
  icon: Icon,
}: Props) {
  return (
    <div className="_list-header flex items-center justify-between bg-white px-5 py-2 w-full border-b border-b-gray-200 border-b-solid">

      <div
        className="flex items-center gap-3 cursor-pointer w-full"
        onClick={onToggle}
      >
        {isOpen ? (
          <ChevronDown size={16} />
        ) : (
          <ChevronRight size={16} />
        )}

        <Checkbox />

        <h2 className="flex items-center gap-2 text-sm">
          <Icon size={13} />
          {title}

          <small className="flex w-5 h-5 rounded-full bg-black text-white justify-center items-center text-[10px]">
            {count}
          </small>
        </h2>
      </div>

      {/* <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="ghost" className=" cursor-pointer">
            <Plus />
          </Button>
        </AlertDialogTrigger>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Create Task
            </AlertDialogTitle>

            <AlertDialogDescription>
              Add your task form here.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Create</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog> */}
      <AlertDialog>
          <AlertDialogTrigger asChild>
              <Button variant="ghost" className="cursor-pointer">
                  <Plus />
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
                  <AddTask/>
              </div>
              <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>
                  <Plus />
                  Add Task
              </AlertDialogAction>
              </AlertDialogFooter>
          </AlertDialogContent>
      </AlertDialog>
    </div>

    
  );
}