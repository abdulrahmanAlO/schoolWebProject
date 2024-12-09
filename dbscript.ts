import { PrismaClient, SolutionTypeEnum } from "@prisma/client";
import myDataDE from "./static/lectures/de.json";
import myDataEN from "./static/lectures/en.json";
import solutionType from "./static/solutionType.json";
import solution from "./static/solution.json";
const prisma = new PrismaClient()

let DE = Object.keys(myDataDE) as (keyof typeof myDataDE)[];
let EN = Object.keys(myDataEN) as (keyof typeof myDataDE)[];

async function main() {
    console.log(myDataDE[DE['1']].Assignments[0]);
    /*
    DE.forEach(element => {
        let de = myDataDE[element];
        let en
        prisma.string_content.create({
        data: {
            de : de,
            en : en
        }
    });
    });
    */

    let newSubject = await prisma.subject.create({
        data: {
            Grade: { create: { number: 0 } }
        }
    });

    DE.forEach(async element => {
        
        await prisma.lesson.create({
            data: {
                Header: { create: { de: myDataDE[element].Header, en: myDataEN[element].Header } },

                Subject: { connect: { id: newSubject.id } },

                Topic: { create: { de: myDataDE[element].Topic, en: myDataEN[element].Topic } },

                //Description: { create: { de: myDataDE[element].Description, en: myDataEN[element].Description } },

                Example: { create: { de: myDataDE[element].Example, en: myDataEN[element].Example } },

                Assignments: {createMany: {create: {}}}
            }
        })
    });


}

main()