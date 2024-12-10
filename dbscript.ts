import { Prisma, PrismaClient, SolutionTypeEnum } from "@prisma/client";
import myDataDE from "./static/lectures/de.json";
import myDataEN from "./static/lectures/en.json";
import solutionTypeData from "./static/solutionType.json";
import solutionData from "./static/solution.json";
const prisma = new PrismaClient()

let DE = Object.keys(myDataDE) as (keyof typeof myDataDE)[];
let EN = Object.keys(myDataEN) as (keyof typeof myDataDE)[];
let solution = Object.keys(solutionData) as (keyof typeof solutionData)[];
let solutionType = Object.keys(solutionTypeData) as (keyof typeof solutionTypeData)[];

async function main() {
    let newSubject = await prisma.subject.create({
        data: {
            Grade: { create: { number: 0 } }
        }
    });

    DE.forEach(async element => {


        /*
                    text: { create: { de: myDataDE[element1].Assignments[0], en: myDataEN[element1].Assignments[0] } },
                    solution: typeof solutionData[element1].Loesung,
                    op: solutionTypeData[solutionData[element1].Typ]             
        */
        let solution_values: typeof solutionData[keyof typeof solutionData][] = myDataDE[element].Solutions.map(sol_val => solutionData[sol_val])

        let assignment_values = myDataDE[element].Assignments
        let create_inputs: Prisma.AssignmentCreateNestedManyWithoutLessonInput["create"] = assignment_values.map(
            (assignment_val, idx) => {
                let solutionType: typeof solutionTypeData[keyof typeof solutionTypeData] = solutionTypeData[solution_values[idx].Typ]
                let solutionValue = solution_values[idx].Loesung
                return {
                    op: solutionType.op as SolutionTypeEnum,
                    solution: typeof solutionValue == "number" ? String(solutionValue) : solutionValue.join(";"),
                    text: { create: { de: myDataDE[element].Assignments[0], en: myDataEN[element].Assignments[0] } }
                }
            })
        await prisma.lesson.create({
            data: {
                Header: { create: { de: myDataDE[element].Header, en: myDataEN[element].Header } },

                Subject: { connect: { id: newSubject.id } },

                Topic: { create: { de: myDataDE[element].Topic, en: myDataEN[element].Topic } },

                //Description: { create: { de: myDataDE[element].Description, en: myDataEN[element].Description } },

                Example: { create: { de: myDataDE[element].Example, en: myDataEN[element].Example } },

                Assignments: { create: create_inputs }
            }
        })
    });


}

main()