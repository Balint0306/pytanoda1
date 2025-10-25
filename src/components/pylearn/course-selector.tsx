"use client";

import { type Course } from "@/lib/courses";
import { Button } from "../ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../ui/card";
import { PyLearnLogo } from "../icons/pylearn-logo";
import { ArrowRight, Book, Star } from "lucide-react";
import Link from "next/link";
import { useUser } from "@/firebase/auth/use-user";

interface CourseSelectorProps {
    courses: Course[];
    onSelectCourse: (course: Course) => void;
}

export function CourseSelector({ courses, onSelectCourse }: CourseSelectorProps) {
    const { user } = useUser();
    return (
        <div className="min-h-screen bg-secondary/40">
            <header className="bg-background border-b sticky top-0 z-10">
                <div className="container mx-auto flex items-center justify-between p-4">
                <Link href="/" className="flex items-center gap-2">
                    <PyLearnLogo className="w-8 h-8 text-primary" />
                    <span className="font-headline text-2xl font-bold text-foreground">
                    PyTanoda
                    </span>
                </Link>
                <div className="flex items-center gap-4">
                    {user ? (
                        <Button asChild variant="outline">
                            <Link href="/dashboard">Műszerfal</Link>
                        </Button>
                    ) : (
                        <Button asChild variant="outline">
                            <Link href="/login">Bejelentkezés</Link>
                        </Button>
                    )}
                </div>
                </div>
            </header>
            <main className="container mx-auto p-4 md:p-8">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold font-headline">Válassz egy kurzust!</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto mt-4">Kezdd az alapokkal, vagy mélyítsd el a tudásod a haladó témakörökben. A tanulás a te kezedben van.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {courses.map(course => (
                        <Card key={course.id} className="flex flex-col hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    {course.id === 'advanced-python' ? <Star className="w-7 h-7 text-amber-500" /> : <Book className="w-7 h-7 text-primary" />}
                                    <span className="font-headline text-2xl">{course.title}</span>
                                </CardTitle>
                                <CardDescription className="pt-2">{course.description}</CardDescription>
                            </CardHeader>
                            <CardFooter className="mt-auto">
                                <Button className="w-full" onClick={() => onSelectCourse(course)}>
                                    Kurzus indítása <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </main>
        </div>
    );
}
