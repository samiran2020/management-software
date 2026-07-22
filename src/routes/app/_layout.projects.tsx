import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '#/components/pageComponent/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageFilter } from '#/components/pageComponent/pageFilter';
import { List,  SquareKanban } from 'lucide-react';
import { ListView } from '#/components/listView/ListView';
import KanbanBoard from '#/components/Kanban/KanbanBoard';


export const Route = createFileRoute('/app/_layout/projects')({
  component: Projects,
})

import {
  CircleDashed,
  Target,
  CircleCheck,
  Archive,
  Circle,
} from "lucide-react";

export const taskLists = [
  {
    id: 1,
    title: "All Tasks",
    count: 2,
    icon: CircleDashed,
    defaultOpen: true,
  },
  {
    id: 2,
    title: "Todo",
    count: 1,
    icon: Circle,
    defaultOpen: false,
  },
  {
    id: 3,
    title: "In Progress",
    count: 0,
    icon: Target,
    defaultOpen: false,
  },
   {
    id: 4,
    title: "Done",
    count: 3,
    icon: CircleCheck,
    defaultOpen: false,
  },
  {
    id: 4,
    title: "Archive",
    count: 3,
    icon: Archive,
    defaultOpen: false,
  },
];


function Projects() {
  return (
    <div className='flex flex-col gap-4'>
      <PageHeader/>
      <div className="body-content">
        <Tabs defaultValue="list" className="w-full gap-0">
          <div className=" flex flex-row justify-between items-center border-b border-b-gray-200 w-full px-4">
            <TabsList variant="line">
              <TabsTrigger value="list" className='text-xs font-medium'> <span className='w-5.5 h-5.5 p-0.5  bg-gray-300 rounded-sm flex flex-col item-center justify-center '><List size={3} className='relative -right-px'/></span> List</TabsTrigger>
              <TabsTrigger value="card" className='text-xs font-medium'> <span className='w-5.5 h-5.5 p-0.5  bg-gray-300 rounded-sm flex flex-col item-center justify-center relative -right-1'>< SquareKanban size={3} className='relative -right-px'/></span>Board</TabsTrigger>
            </TabsList>
            <PageFilter/>
          </div>
          <div className="">
            <TabsContent value="list" className='_list_view'>
              {taskLists.map((item) => (
                  <ListView
                    key={item.id}
                    title={item.title}
                    count={item.count}
                    icon={item.icon}
                    defaultOpen={item.defaultOpen}
                  />
                ))}
            </TabsContent>
            <TabsContent value="card">
                  <KanbanBoard />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}