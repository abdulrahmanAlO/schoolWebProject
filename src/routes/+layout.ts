import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({fetch}) => {

    let lectures: lecturejson = await fetch("/lecture.json").then(r=> r.json());
    let solutions: solutionjson = await fetch("/solution.json").then(r=> r.json());
    let solutionTypes: solutionTypejson = await fetch("/solutionType.json").then(r=> r.json());
    return {lectures, solutions, solutionTypes}
};