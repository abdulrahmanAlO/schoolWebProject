import type { SolutionTypeEnum } from "@prisma/client"
import type { load_lesson } from "./server/api"

export function solution_format_error(solution_type: SolutionTypeEnum, line: number) {
    switch (solution_type) {
        case "chart":
        case "split_decimal":
        case "part":
            return new Error("ln " + line + ": solutions should be of type number array for " + solution_type)
        case "str_comp":
            return new Error("ln " + line + ": solutions should be of type number for " + solution_type)

    }
}

export function response_array_format_error(type: "number" | "number array", line: number) {
    return new Error("ln " + line + ": response array with contents of type  " + type + " wasn't correctly initialized of updated")
}

export function mapAssignmentSolutions(lesson: load_lesson) {
    console.log(lesson);
    if (!lesson) {
        return []
    }
    return lesson.Assignments.map(assignment=>assignment.solution.split(";").map(entry=> Number(entry)))
}