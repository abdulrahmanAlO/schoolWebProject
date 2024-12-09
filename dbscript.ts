import { PrismaClient } from "@prisma/client";
import myDataDE from "./static/lectures/de.json";
import EN from "./static/lectures/en.json";
const prisma = new PrismaClient()

let DE = Object.keys(myDataDE) as (keyof typeof myDataDE)[];

async function main() {
    console.log(myDataDE[DE['1']].Assignments[1]); 
        
    
}

main()