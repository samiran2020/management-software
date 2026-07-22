import type { Task } from "./types";


import {
  Sheet,
  // SheetClose,
  SheetContent,
  SheetDescription,
  // SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  // SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/ui/field"

import { ActionCard } from "../ActionCard"


interface Props {
  task: Task;
  columnId: string;
  onDragStart: (
    e: React.DragEvent<HTMLDivElement>,
    task: Task,
    columnId: string
  ) => void;
}

export default function KanbanCard({
  task,
  columnId,
  onDragStart,
}: Props) {
  return (
    <Sheet>
        <SheetTrigger className="w-full  hover:bg-white cursor-pointer">
          <div
            className="task-card  rounded-md p-4 mb-2 bg-gray-100 cursor-grab flex-col items-start justify-start"
            draggable
            onDragStart={(e) => onDragStart(e, task, columnId)}
          >
            <div className="flex flex-row justify-between items-center">
              <small className="text-gray-600">Project Name-1</small>
              <div className="flex flex-row items-center gap-2">
                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
                <ActionCard/>
              </div>
            </div>
            <h4 className="text-sm mt-2 text-left">{task.title}</h4>
            <div className="status mt-2">
              <Select>
                  <SelectTrigger className=" custome-buton-filter w-full max-w-25 bg-white  shadow-none border-px border-gray-300  rounded-1 text-gray-500 cursor-pointer p-0  px-1 text-xs">
                      <div className=" flex flex-row items-center ">
                          <SelectValue placeholder="Backlog" className="p-0 h-4 " />
                      </div>
                  </SelectTrigger>
                  <SelectContent position="popper">
                      <SelectGroup>
                      <Field orientation="horizontal">
                          <Input type="search" placeholder="Search..." />
                      </Field>
                      </SelectGroup>
                      <SelectSeparator />
                      <SelectGroup>
                        <SelectItem value="backlog">Backlog</SelectItem>
                        <SelectItem value="todo">Todo</SelectItem>
                        <SelectItem value="inprogress">In Progess</SelectItem>
                        <SelectItem value="done">Done</SelectItem>
                        <SelectItem value="archive">Archive</SelectItem>
                      </SelectGroup>
                  </SelectContent>
              </Select>
              </div>
          </div>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
          </SheetHeader>
        </SheetContent>
    </Sheet>
  );
}