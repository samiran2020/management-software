import { useState } from "react";
import { ListviewHeader } from "./ListviewHeader";
import { ListContent } from "./ListContent";

import type { LucideIcon } from "lucide-react";

type ListViewProps = {
  title: string;
  count: number;
  icon: LucideIcon;
  defaultOpen?: boolean;
};

export function ListView({
  title,
  count,
  icon,
  defaultOpen = false,
}: ListViewProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="flex flex-col w-full list-view-inner">
      <ListviewHeader
        title={title}
        count={count}
        icon={icon}
        isOpen={isOpen}
        onToggle={() => setIsOpen((prev) => !prev)}
      />

      {isOpen && (
        <div className="_content-body">
          <ListContent />
        </div>
      )}
    </div>
  );
}