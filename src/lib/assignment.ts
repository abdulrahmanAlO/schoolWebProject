export function solution_format_error(solution_type: solutionOpType) {
    switch (solution_type) {
        case "chart":
        case "split_decimal":
            return new Error("solutions should be of type number array for " + solution_type)
        case "str_comp":
        case "part":
            return new Error("solutions should be of type number for " + solution_type)
    }
}