import { pythonBasicsCourse, type Course } from "./python-basics";
import { advancedPythonCourse } from "./advanced-courses";

export type { Course, Module, Lesson, Question, LessonTask } from './python-basics';

export const allCourses: Course[] = [
    pythonBasicsCourse,
    advancedPythonCourse
];
