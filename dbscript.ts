import { PrismaClient } from "@prisma/client";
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

    solution.forEach(async element =>{
        await prisma.assignment.create({
            data:{
                solution: solutionData[element].Loesung,
                op: 
            }
        });
    })

    DE.forEach(async element => {

        await prisma.lesson.create({
            data: {
                Header: { create: { de: myDataDE[element].Header, en: myDataEN[element].Header } },

                Subject: { connect: { id: newSubject.id } },

                Topic: { create: { de: myDataDE[element].Topic, en: myDataEN[element].Topic } },

                //Description: { create: { de: myDataDE[element].Description, en: myDataEN[element].Description } },

                Example: { create: { de: myDataDE[element].Example, en: myDataEN[element].Example } },

                Assignments: {
                    create: [{
                        /**Assignment 1**/
                    }, {
                        /**Assignment 2**/
                    }, {
                        /**Assignment 3**/
                    }]
                }
            }
        })
    });


}

main()