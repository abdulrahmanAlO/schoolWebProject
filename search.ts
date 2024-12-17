import { Lesson, Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
let search_var = "mathe" // <-- Input for search variable needed


async function main() {

    let result = await prisma.string_content.findMany({
        where: {

            OR: [
                { de: { contains: search_var } },
                { en: { contains: search_var } },
            ]
        },
        include: {
            forFormula: { include: { Subject: { include: { Grade: true } } } },
            forAssignment: { include: { Lesson: { include: { Subject: { include: { Grade: true } } } } } },
            forCategory: { include: { Lessons: { include: { Subject: { include: { Grade: true } } } } } },
            forDesciption: { include: { Subject: { include: { Grade: true } } } },
            forExample: { include: { Subject: { include: { Grade: true } } } },
            forHeader: { include: { Subject: { include: { Grade: true } } } },
            forSubject: { include: { Grade: true } },
            forTopic: { include: { Subject: { include: { Grade: true } } } }
        }
    })

    let result_id = result.map(element => {
        let result: any = undefined
        let entry = Object.entries(element).find(keyvalue => keyvalue[1] != null && keyvalue[0].startsWith("for"))
        if (!entry) { throw "there should be an element" }
        if (entry[0] == "forAssignment") {
            let lesson: Prisma.LessonGetPayload<{ include: { Subject: { include: { Grade: true } } } }> = (entry[1] as any).Lesson as Prisma.LessonGetPayload<{ include: { Subject: { include: { Grade: true } } } }>
            console.log(lesson)
            result = { lesson_id: lesson.id, subject_id: lesson.subject_id, grade_id: lesson.Subject.grade_id }
        } else if (entry[0] == "forCategory") {
            let category: Prisma.CategoryGetPayload<{ include: { Lessons: { include: { Subject: { include: { Grade: true } } } } } }> = entry[1] as Prisma.CategoryGetPayload<{ include: { Lessons: { include: { Subject: { include: { Grade: true } } } } } }>
            result = { lesson_id: category.Lessons[0].id, subject_id: category.Lessons[0].subject_id, grade_id: category.Lessons[0].Subject.grade_id }
        } else if (entry[0] == "forSubject") {
            let subject: Prisma.SubjectGetPayload<{ include: { Grade: true } }> = entry[1] as Prisma.SubjectGetPayload<{ include: { Grade: true } }>
            result = { lesson_id: null, subject_id: subject.id, grade_id: subject.grade_id }
        }
        else {
            let lesson: Prisma.LessonGetPayload<{ include: { Subject: { include: { Grade: true } } } }> = entry[1] as Prisma.LessonGetPayload<{ include: { Subject: { include: { Grade: true } } } }>
            result = { lesson_id: lesson.id, subject_id: lesson.subject_id, grade_id: lesson.Subject.grade_id }
        }
        return {
            result
        }
    })


    console.log(result_id);

}

main()
