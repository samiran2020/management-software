import {
  Calendar,
  Plus,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";

// import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input"

import { Button } from "@/components/ui/button";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

import { Calendar as CalendarPicker } from "@/components/ui/calendar";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { useState } from "react";
import { format } from "date-fns";

export default function CreateProject() {
  const [date, setDate] = useState<Date>();
  const [description, setDescription] = useState("");

  return (
    <Card className="shadow-none border-0 w-full">
      <CardContent className="p-0 gap-5 flex flex-col">

        {/* Project */}
        {/* <div className="grid grid-cols-[120px_1fr] items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Project Name
          </p>

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select Project" />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="website">
                Website Redesign
              </SelectItem>

              <SelectItem value="crm">
                CRM Dashboard
              </SelectItem>

              <SelectItem value="mobile">
                Mobile App
              </SelectItem>
            </SelectContent>
          </Select>
        </div> */}

        {/* Progress */}
        {/* <div className="grid grid-cols-[120px_1fr] items-center gap-4">

          <p className="text-sm text-muted-foreground">
            Progress
          </p>

          <div className="flex items-center gap-3">
            <Progress value={70} className="flex-1" />
            <span className="text-sm">70%</span>
          </div>
        </div> */}

        <div className="grid grid-cols-[120px_1fr] items-center gap-4">
          <p className="text-sm text-muted-foreground">
            Project Name
          </p>
          <Input type="text" />  
        </div>

         <div className="grid grid-cols-[120px_1fr]  gap-4 items-start">
          <p className="text-sm text-muted-foreground">
            Description
          </p>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter task description..."
            className="min-h-[150px]"
          />
        </div>

        {/* Members */}
        <div className="grid grid-cols-[120px_1fr] items-center gap-4">

          <p className="text-sm text-muted-foreground">
            Members
          </p>

          <div className="flex items-center gap-2">

            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatar1.png" />
              <AvatarFallback>SD</AvatarFallback>
            </Avatar>

            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatar2.png" />
              <AvatarFallback>RK</AvatarFallback>
            </Avatar>

            <Avatar className="h-8 w-8">
              <AvatarImage src="/avatar3.png" />
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 rounded-full"
            >
              <Plus size={14} />
            </Button>

          </div>
        </div>

        {/* Due Date */}
        <div className="grid grid-cols-[120px_1fr] items-center gap-4">

          <p className="text-sm text-muted-foreground">
            Due Date
          </p>

          <Popover>

            <PopoverTrigger asChild>

              <Button
                variant="outline"
                className="justify-between"
              >
                {date
                  ? format(date, "dd MMM yyyy")
                  : "Select date"}

                <Calendar size={16} />
              </Button>

            </PopoverTrigger>

            <PopoverContent className="w-auto p-0">
              <CalendarPicker
                mode="single"
                selected={date}
                onSelect={setDate}
              />
            </PopoverContent>

          </Popover>

        </div>

      </CardContent>
    </Card>
  );
}