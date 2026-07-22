import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

export default function AddTaskRow() {
  const [isAdding, setIsAdding] = useState(false);
  const [taskName, setTaskName] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddClick = () => {
    setIsAdding(true);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  console.log(e.key); // Check what key is being detected

  if (e.key === "Escape") {
    e.preventDefault();

    setTaskName("");
    setIsAdding(false);
  }

  if (e.key === "Enter") {
    e.preventDefault();

    if (taskName.trim()) {
      console.log(taskName);

      setTaskName("");
    }
  }
};

  return (
    <div className=" bg-white border-b border-gray-200 px-5 py-2">

      {!isAdding ? (
        <Button
          variant="ghost"
          className="p-0 text-xs hover:bg-transparent cursor-pointer"
          onClick={handleAddClick}
        >
          <Plus size={12} className="mr-1" />
          Add Task
        </Button>
      ) : (
        <div className="space-y-1">
            <div className="addtask_input flex flex-row gap-1 items-center justify-between">
                <small className="text-gray-400 min-w-25 text-xs">Project Name-1</small>
                <Input
                    ref={inputRef}

                    placeholder=" Add New Task"
                    className=" shadow-none rounded-none border-0 focus:shadow-none, focus-visible:shadow-none, focus-within:shadow-none"

                    value={taskName}
                    onChange={(e) => setTaskName(e.target.value)}
                    onKeyDown={handleKeyDown}
                    autoFocus
                />
          </div>  
          <p className="text-xs text-gray-500">
            Press <kbd>Enter</kbd> to add another work item. Press <kbd>Esc</kbd> to cancel.
          </p>
        </div>
      )}

    </div>
  );
}