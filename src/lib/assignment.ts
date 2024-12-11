import type { SolutionTypeEnum } from "@prisma/client";
import type { load_lesson } from "./server/api";

export function solution_format_error(
  solution_type: SolutionTypeEnum,
  line: number
) {
  switch (solution_type) {
    case "chart":
    case "split_decimal":
    case "part":
      return new Error(
        "ln " +
          line +
          ": solutions should be of type number array for " +
          solution_type
      );
    case "str_comp":
      return new Error(
        "ln " +
          line +
          ": solutions should be of type number for " +
          solution_type
      );
  }
}

export function response_array_format_error(
  type: "number" | "number array",
  line: number
) {
  return new Error(
    "ln " +
      line +
      ": response array with contents of type  " +
      type +
      " wasn't correctly initialized of updated"
  );
}

export function mapAssignmentSolutions(lesson: load_lesson) {
  if (!lesson) {
    return [];
  }
  return lesson.Assignments.map((assignment) =>
    assignment.solution.split(";").map((entry) => Number(entry))
  );
}

export function splitString(assignment_solution: string, op: SolutionTypeEnum) {
  switch (op) {
    case "str_comp":
      return Number(assignment_solution)
    case "part":
    case "split_decimal":
    case "chart":
      return assignment_solution.split(";").map((val) => Number(val))
    default:
      break;
  }
}

export function extractSplitDecimal(nums: string | number[], solved?: boolean) {
  let solution_nums: number[] =
    typeof nums == "string" ? splitString(nums, "split_decimal") as number[]: nums;
  return {
    solution_nums,
    split_decimal_high: solution_nums[0],
    split_decimal_steps: solution_nums.slice(0, -1),
    split_decimal_result: solved
      ? solution_nums.slice(0, -1)
      : Array(solution_nums.length - 1),
  };
}
