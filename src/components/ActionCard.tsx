// import { Link} from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { Copy, EllipsisVertical, Pencil, Trash2} from 'lucide-react';
import { Button } from "./ui/button";

export function ActionCard() {


  return (
    <div className="card-action">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="p-0 relative z-10 hover:bg-gray-200 cursor-pointer"><EllipsisVertical /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full min-w-45 max-w-50 p-2 shadow-none border border-gray-200 flex flex-col items-start" align="end">
                <Button variant="ghost" className="p-0 relative z-10 hover:bg-gray-200 cursor-pointer w-full flex flex-row items-center justify-start font-xs text-gray-700"><Pencil /> Edit</Button>
                <Button variant="ghost" className="p-0 relative z-10 hover:bg-gray-200 cursor-pointer w-full flex flex-row items-center justify-start font-xs text-gray-700"><Copy /> Make a Copy</Button>
                <Button variant="ghost" className="p-0 relative z-10 hover:bg-gray-200 cursor-pointer w-full flex flex-row items-center justify-start font-xs text-gray-700"><Trash2 /> Delete</Button>
            </DropdownMenuContent>
        </DropdownMenu>
    </div>
  );
}