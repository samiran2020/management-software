import { Link, useMatchRoute } from "@tanstack/react-router";
import { Menu, Plus,  ChevronDown } from "lucide-react";
// import { useNavigate } from '@tanstack/react-router'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils";
import HeaderIcon from"../../public/asstes/Icon/weather.svg";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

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

import CreateProject from "./createProject/CreactProjectForm";

const navItems = [
  {
    label: "Dashboard",
    to: "/",
  },
  // {
  //   label: "Features",
  //   to: "/features",
  // },
  {
    label: "Projects",
    to: "/app/projects",
  },
  // {
  //   label: "Docs",
  //   to: "/docs",
  // },
];

export function Header() {
  const matchRoute = useMatchRoute();

  // const navigate = useNavigate()

  // const logout = () => {
  //   localStorage.removeItem('token')

  //   navigate({
  //     to: '/auth/login',
  //   })
  // }

  return (
    <header className="mx-auto w-full max-w-container px-4 md:px-6 lg:px-8 flex h-16 items-center justify-between ">

      <div className="_logosection flex  flex-row gap-8 items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 "
        >
          <h1 className="font-semibold text-md uppercase">
            Project Management
          </h1>
        </Link>
        <span className="_seperator w-px h-full bg-gray-300 flex min-h-12.5"></span>
        <div className="_day_stat flex flex-row gap-1.5 items-center ">
            <div className="iconImage w-8.75">
              <img src={HeaderIcon} alt="icon"/>
            </div>
            <div className="_stat_content">
              <h2>Good Morning, <span>User Name</span></h2>
              <small>Let's make this day productive.</small>
            </div>
        </div>
      </div>
      <div className="flex h-16 items-center justify-end gap-10">
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = matchRoute({
              to: item.to,
              fuzzy: item.to !== "/",
            });

            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "rounded-md px-4 py-2 text-sm font-normal transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-1">
          {/* <Button variant="outline" className="h-12 w-12 cursor-pointer shadow-none  hover:bg-white">
            <Settings/>
          </Button> */}
          {/* <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-12 w-12 cursor-pointer shadow-none  hover:bg-white  focus-visible:shadow-none focus-visible:border-2"><Settings/></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem>Team</DropdownMenuItem>
                <DropdownMenuItem>Subscription</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu> */}
          {/* <button onClick={logout}>
            Logout
          </button> */}

          
          <AlertDialog>
              <AlertDialogTrigger asChild>
                  <Button className="custome-button font-normal cursor-pointer h-10">
                    <Plus /> Create Project
                  </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Create New Project</AlertDialogTitle>
                    <AlertDialogDescription>
                        Create a project to manage your work, track milestones, and collaborate efficiently
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <div className="flex">
                    <CreateProject/>
                  </div>
                  <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Create Project</AlertDialogAction>
                  </AlertDialogFooter>
              </AlertDialogContent>
          </AlertDialog>
          <div className="user_profile">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-10  cursor-pointer shadow-none  hover:bg-[#E8E8E8] active:bg-[#E8E8E8]  focus-visible:shadow-none focus-visible:border-2  rounded-4xl">
                  <span className=" w-8 h-8 flex flex-col items-center justify-center text-white bg-[#202020] rounded-full">SD</span>
                  <ChevronDown size={10}/>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem>Profile</DropdownMenuItem>
                  <DropdownMenuItem>Billing</DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>Team</DropdownMenuItem>
                  <DropdownMenuItem>Subscription</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="ghost"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right">
              <div className="mt-8 flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="rounded-md px-3 py-2 text-sm hover:bg-muted"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-6 flex flex-col gap-2">
                  {/* <Button variant="outline">
                    Login
                  </Button> */}

                  <Button className="custome-button">
                    <Plus /> Create Workspace
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

    </header>
  );
}