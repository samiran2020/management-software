import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Field } from "@/components/ui/field"
import { ChevronsUpDown, Trash2,ListFilter,UsersRound,Plus   } from 'lucide-react';

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FieldGroup, FieldLabel } from "@/components/ui/field"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
} from "@/components/ui/alert-dialog"

import AddTask from "../AddTask/AddTaskForm";

export function PageFilter() {


  return (
    <div className="filter flex flex-row items-center gap-2 relative">
        <div className="short">
            <Select>
                <SelectTrigger className=" custome-buton-filter w-full max-w-48  shadow-none border-px border-gray-300  rounded-3xl text-gray-500 cursor-pointer p-0  px-1 text-xs">
                    <div className=" flex flex-row items-center ">
                        <ChevronsUpDown/>
                        <SelectValue placeholder="Short" className="p-0 h-4 " />
                    </div>
                </SelectTrigger>
                <SelectContent position="popper">
                    <SelectGroup>
                    <SelectLabel>Short</SelectLabel>
                    <Field orientation="horizontal">
                        <Input type="search" placeholder="Search..." />
                    </Field>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectGroup>
                    <SelectItem value="carrot">Carrot</SelectItem>
                    <SelectItem value="broccoli">Broccoli</SelectItem>
                    <SelectItem value="spinach">Spinach</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
        <div className="filter">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="custome-buton-filter gap-1 w-full max-w-48  shadow-none border-px border-gray-300  rounded-3xl text-gray-500 hover:text-gray-500 cursor-pointer p-0  px-1 text-xs bg-transparent">
                        <ListFilter />
                        Filter
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full min-w-125 max-w-125 p-4 shadow-none border-0" align="end">
                    <div className=" flex flex-row items-center justify-between">
                        <small>Filters</small>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">Saved Filters</Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-full min-w-75 max-w-75 p-4 shadow-none">
                                <strong>No saved filters yet</strong>
                                <p>Save filters you use often to quickly apply them to any view.</p>
                                <Button variant="outline">Save new filter</Button>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    {/* <DropdownMenuSeparator /> */}
                    <div className="_select-filter-option flex flex-row items-center justify-between mt-8 bg-[#00000006] p-5 rounded-xl">
                        <Select>
                            <SelectTrigger className="w-full max-w-48  shadow-none rounded-md bg-white">
                                <div className=" flex flex-row items-center border-px border-gray-600 ">
                                    <ChevronsUpDown/>
                                    <SelectValue placeholder="Short" />
                                </div>
                            </SelectTrigger>
                            <SelectContent position="popper">
                                <SelectGroup>
                                <SelectLabel>Short</SelectLabel>
                                <Field orientation="horizontal">
                                    <Input type="search" placeholder="Search..." />
                                </Field>
                                </SelectGroup>
                                <SelectSeparator />
                                <SelectGroup>
                                <SelectItem value="carrot">Carrot</SelectItem>
                                <SelectItem value="broccoli">Broccoli</SelectItem>
                                <SelectItem value="spinach">Spinach</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <Button variant="ghost" className="text-gray-400 hover:text-red-500 cursor-pointer hover:bg-red-100"><Trash2/></Button>
                    </div>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="assigne">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="custome-buton-filter w-full max-w-48  shadow-none border-px border-gray-300  rounded-3xl text-gray-500 hover:text-gray-500 cursor-pointer p-0  px-1 text-xs bg-transparent gap-1">
                        <UsersRound />
                        Assignee
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full min-w-62.5 max-w-62.5 p-4 shadow-none border-0" align="end">
                    <div className=" flex flex-col items-start mb-3">
                        <small>Assignees</small>
                        <Field orientation="horizontal">
                            <Input type="search" placeholder="Search..." />
                        </Field>
                    </div>
                    <div className="assign-person">
                        <div className="flex flex-row justify-between items-center">
                            <small>People</small>
                            <Button variant="ghost" className="shadow-none bg-transparent text-gray-500 hover:text-gray-500 cursor-pointer">
                                Select All
                            </Button>
                        </div>
                        <FieldGroup className="mx-auto w-full mb-3">
                            <Field orientation="horizontal" className="pr-5">
                                <FieldLabel htmlFor="terms-checkbox-basic">
                                    <Avatar size="sm">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    Peter Smith
                                </FieldLabel>
                                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                            </Field>
                        </FieldGroup>
                        <FieldGroup className="mx-auto w-full mb-3">
                            <Field orientation="horizontal" className="pr-5">
                                <FieldLabel htmlFor="terms-checkbox-basic">
                                    <Avatar size="sm">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    Peter Smith
                                </FieldLabel>
                                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                            </Field>
                        </FieldGroup>
                        <FieldGroup className="mx-auto w-full mb-3">
                            <Field orientation="horizontal" className="pr-5">
                                <FieldLabel htmlFor="terms-checkbox-basic">
                                    <Avatar size="sm">
                                        <AvatarImage src="https://github.com/shadcn.png" />
                                        <AvatarFallback>CN</AvatarFallback>
                                    </Avatar>
                                    Peter Smith
                                </FieldLabel>
                                <Checkbox id="terms-checkbox-basic" name="terms-checkbox-basic" />
                            </Field>
                        </FieldGroup>

                    </div>
                    
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="button-group flex flex-row gap-2 ml-4">
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="outline" className="custome-buton-filter shadow-none border-px border-gray-300 font-normal  rounded-sm bg-[#202020] hover:bg-[#202020] text-xs gap-1 text-white hover:text-white  cursor-pointer p-0">
                        <Plus />
                        Add Task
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
    </div>
  );
}