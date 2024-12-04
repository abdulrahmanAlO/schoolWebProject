import type { Subject } from "@prisma/client";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({params, fetch, parent}) => {
    let subjects: Subject[] = await fetch("/api/subject").then(r=> r.json())
    let {grade_id} = await parent()
    
    let subject_id = subjects.find(subject=>subject.grade_id == grade_id)?.id
    if (!subject_id) {
        throw "Subject id wasn't defined "
    }
    return {subject_name: params.subject_name, subject_id: subject_id}
};