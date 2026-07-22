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
import { Checkbox,  } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { EllipsisVertical} from 'lucide-react';
import { Button } from "../ui/button";
import AddTaskRow from "./AddTask";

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
// import { ChevronsUpDown,  } from 'lucide-react';
import { ActionCard } from "../ActionCard";

export function ListContent() {


  return (
    <div className=" flex flex-col">
      <Sheet>
        <SheetTrigger className="list-view flex flex-row items-center gap-2 relative justify-between py-1 border-y border-y-gray-200 border-y-solid w-full min-h-12 px-5 hover:bg-white cursor-pointer">
          <div className="title-card flex flex-row items-center gap-3 relative">
              <Checkbox /> 
              <small className="text-gray-600 flex text-xs">Project Name-1</small>
              <h3 className="text-gray-900 text-sm font-normal">Created Task Name</h3>
          </div>
          <div className="status-card flex flex-row items-center gap-3">
            <div className="status-option">
              <div className="status">
                  <Select>
                      <SelectTrigger className=" custome-buton-filter w-full max-w-48  shadow-none border-px border-gray-300  rounded-2 text-gray-500 cursor-pointer p-0  px-1 text-xs">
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
            <ActionCard />
          </div>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Are you absolutely sure?</SheetTitle>
            <SheetDescription>This action cannot be undone.</SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
      <AddTaskRow/>
    </div>
  );
}