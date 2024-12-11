import { Prisma, PrismaClient, SolutionTypeEnum, string_content } from "@prisma/client";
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

    await prisma.grade.create({
        data: {
            number: 0
        }
    })

    let newSubject = await prisma.subject.create({
        data: {
            Grade: { connect: { number: 0 } },
            name: { create: { de: "Mathe", en: "Math"}}
        }
    });

    DE.forEach(async element => {

        let solution_values: typeof solutionData[keyof typeof solutionData][] = myDataDE[element].Solutions.map(sol_val => solutionData[sol_val])

        let assignment_values = myDataDE[element].Assignments
        let create_inputs: Prisma.AssignmentCreateNestedManyWithoutLessonInput["create"] = assignment_values.map(
            (assignment_val, idx) => {
                let solutionType: typeof solutionTypeData[keyof typeof solutionTypeData] = solutionTypeData[solution_values[idx].Typ]
                let solutionValue = solution_values[idx].Loesung
                return {
                    op: solutionType.op as SolutionTypeEnum,
                    solution: typeof solutionValue == "number" ? String(solutionValue) : solutionValue.join(";"),
                    text: { create: { de: assignment_values[idx], en: assignment_values[idx] } }
                }
            })

        let descriptionDE = (myDataDE[element] as { Description: string | undefined }).Description;
        let descriptionEN = (myDataEN[element] as { Description: string | undefined }).Description;
        let description_val: string_content | undefined;

        if (descriptionDE && descriptionEN) {
            description_val = await prisma.string_content.create({
                data: {
                    de: descriptionDE,
                    en: descriptionEN
                }
            })
        }

        let formulaDE = (myDataDE[element] as { Formula: string | undefined }).Formula;
        let formulaEN = (myDataEN[element] as { Formula: string | undefined }).Formula;
        let formula_val: string_content | undefined;

        if (formulaDE && formulaEN) {
            formula_val = await prisma.string_content.create({
                data: {
                    de: formulaDE,
                    en: formulaEN
                }
            })
        }

        await prisma.lesson.create({
            data: {
                Header: { create: { de: myDataDE[element].Header, en: myDataEN[element].Header } },

                Subject: { connect: { id: newSubject.id } },

                Topic: { create: { de: myDataDE[element].Topic, en: myDataEN[element].Topic } },

                Description: description_val ? { connect: { id: description_val.id } } : undefined,

                formula: formula_val ? { connect: { id: formula_val.id } } : undefined,

                Example: { create: { de: myDataDE[element].Example, en: myDataEN[element].Example } },

                Assignments: { create: create_inputs }
            }
        })
    });


}

main()