import type { Prisma } from "@prisma/client";
import type { LayoutLoad } from "./$types";
import { error } from "@sveltejs/kit";

export const load: LayoutLoad = async ({params, fetch}) => {
    let lesson: Prisma.LessonGetPayload<{include: {Header: true}}> = await fetch(`/api/lesson/${params.lesson_id}`).then(r=>r.json())
    if (!lesson) {
        throw error(400, "No lesson provided")
    }

    return {lesson}
};