import { type Lesson, Prisma, PrismaClient } from "@prisma/client";
import type { RequestHandler } from "./$types";
import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { forSelect as forSelectType, search_result } from "$lib/server/api";

export const POST: RequestHandler = async ({ request }) => {
    let LessonInclude = { Subject: { include: { Grade: true, name: true } }, Header: true } satisfies Prisma.LessonInclude
    let search_val: string = await request.json();
    let result = await db.string_content.findMany({
        where: {
            OR: [
                { de: { contains: search_val } },
                { en: { contains: search_val } },
            ]
        },
        include: {
            forSubject: { include: { Grade: true, name: true } },
            forAssignment: { include: { Lesson: { include: { Header: true, Subject: { include: { name: true, Grade: true } } } } } },
            forCategory: { include: { Lessons: { include: { Subject: { include: { Grade: true, name: true } } }, take: 1 } } },
            forFormula: { include: LessonInclude },
            forDesciption: { include: LessonInclude },
            forExample: { include: LessonInclude },
            forHeader: { include: LessonInclude },
            forTopic: { include: LessonInclude }
        }
    })

    let result_content: search_result[] = result.map(element => {
        let clean_result: search_result | undefined
        let forSelect: forSelectType | undefined = Object.keys(element).find((key) => element[key as keyof typeof element] != null && key.startsWith("for")) as forSelectType | undefined
        if (!forSelect) { throw "there should be an element" }
        switch (forSelect) {
            case "forAssignment":
                if (element["forAssignment"]) {
                    let lesson = element["forAssignment"].Lesson
                    clean_result = { lesson, subject: lesson.Subject, grade: lesson.Subject.Grade }
                }
                break;
            case "forCategory":
                if (element["forCategory"]) {
                    let category = element["forCategory"]
                    clean_result = { subject: category.Lessons[0].Subject, grade: category.Lessons[0].Subject.Grade }
                }
                break;
            case "forSubject":
                if (element["forSubject"]) {
                    let subject = element["forSubject"]
                    clean_result = { subject, grade: subject.Grade }
                }
                break;
            case "forExample":
            case "forDesciption":
            case "forTopic":
            case "forHeader":
            case "forFormula":
                if (element[forSelect]) {
                    let lesson = element[forSelect]
                    clean_result = { lesson, subject: lesson.Subject, grade: lesson.Subject.Grade }
                }
                break;
            default:
                clean_result = undefined
                break;
        }
        if (!clean_result) {
            console.error(element);

            throw "Wasn't correctly formatted"
        }

        return clean_result

    })
    return json(result_content);
};