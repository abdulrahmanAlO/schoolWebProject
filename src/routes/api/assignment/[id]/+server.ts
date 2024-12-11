import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";

export const GET: RequestHandler = async ({params}) => {
    let id: number = Number(params.id)
    let assignments = await db.assignment.findUnique({where: {id}, include: {text: true}}).catch(e=>console.log(e))
    return json(assignments);
};

export const PATCH: RequestHandler = async ({params, request}) => {
    let id: number = Number(params.id)
    let update_args: Prisma.AssignmentUpdateInput = await request.json()
    let updated = await db.assignment.update({where: {id}, data: update_args}).catch(e=>console.log(e))
    return json(updated);
};

export const DELETE: RequestHandler= async ({params})=> {
    let id: number = Number(params.id)
    await db.assignment.delete({where: {id}}).catch(e=>console.log(e))
    return json(null, {status: 200})
}
