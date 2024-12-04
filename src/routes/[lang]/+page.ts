import type { Grade } from "@prisma/client";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({fetch}) => {
    let grades: Grade[] = await fetch("/api/grade").then(r=> r.json())
    return {grades}
};