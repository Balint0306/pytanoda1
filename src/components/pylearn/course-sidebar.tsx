"use client";

import type { Course } from "@/lib/courses";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Book,
  CheckCircle2,
  ChevronRight,
  Circle,
  HelpCircle,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

type ActiveItem = {
  type: "lesson" | "quiz";
  moduleId: string;
  itemId: string;
};

interface CourseSidebarProps {
  course: Course;
  activeItem: ActiveItem | null;
  completedLessons: Set<string>;
  completedQuizzes: Set<string>;
  onSelectItem: (type: "lesson" | "quiz", moduleId: string, itemId: string) => void;
}

export function CourseSidebar({
  course,
  activeItem,
  completedLessons,
  completedQuizzes,
  onSelectItem,
}: CourseSidebarProps) {
  const totalLessons = course.reduce(
    (sum, module) => sum + module.lessons.length,
    0
  );
  const totalQuizzes = course.length;
  const totalCompletableItems = totalLessons + totalQuizzes;
  const completedItems = completedLessons.size + completedQuizzes.size;
  const progress =
    totalCompletableItems > 0
      ? (completedItems / totalCompletableItems) * 100
      : 0;

  const defaultOpenModule = activeItem
    ? `module-${activeItem.moduleId}`
    : `module-${course[0]?.id}`;

  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <label className="text-sm font-medium text-muted-foreground">
          Haladás a kurzussal
        </label>
        <div className="flex items-center gap-2 mt-1">
          <Progress value={progress} className="h-2" />
          <span className="text-xs font-semibold">{Math.round(progress)}%</span>
        </div>
      </div>
      <Accordion
        type="single"
        collapsible
        className="w-full px-2"
        defaultValue={defaultOpenModule}
      >
        {course.map((module) => {
          const isModuleActive = activeItem?.moduleId === module.id;
          return (
            <AccordionItem key={module.id} value={`module-${module.id}`}>
              <AccordionTrigger className="hover:no-underline hover:bg-sidebar-accent rounded-md px-2 text-base font-semibold">
                <div className="flex items-center gap-2">
                  <ChevronRight
                    className={`h-5 w-5 transition-transform duration-200 ${
                      isModuleActive ? "rotate-90" : ""
                    }`}
                  />
                  {module.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-4">
                <SidebarMenu>
                  {module.lessons.map((lesson) => (
                    <SidebarMenuItem key={lesson.id}>
                      <SidebarMenuButton
                        onClick={() =>
                          onSelectItem("lesson", module.id, lesson.id)
                        }
                        isActive={activeItem?.itemId === lesson.id}
                        className="justify-start w-full"
                      >
                        {completedLessons.has(lesson.id) ? (
                          <CheckCircle2 className="text-green-500" />
                        ) : (
                          <Book className="text-muted-foreground" />
                        )}
                        <span>{lesson.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() => onSelectItem("quiz", module.id, module.id)}
                      isActive={
                        activeItem?.type === "quiz" &&
                        activeItem?.moduleId === module.id
                      }
                      className="justify-start w-full"
                    >
                      {completedQuizzes.has(module.id) ? (
                        <CheckCircle2 className="text-green-500" />
                      ) : (
                        <HelpCircle className="text-muted-foreground" />
                      )}
                      <span>Modulzáró kvíz</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
