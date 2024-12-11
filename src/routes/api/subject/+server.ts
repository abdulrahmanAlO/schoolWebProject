import { db } from "$lib/server/db";
import { error, json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { load_lessons_from_subject_req } from "$lib/server/api";

export const GET: RequestHandler = async () => {
  let subjects = await db.subject.findMany();
  return json(subjects);
};

export const POST: RequestHandler = async ({ request }) => {
  let req: Prisma.SubjectCreateInput = await request.json();
  let res = await db.subject.create({ data: req });
  return json(res);
};

/** END OF REST API */

export const PUT: RequestHandler = async ({ request }) => {
  let args: load_lessons_from_subject_req = await request.json();
  if (!args.id) {
    throw error(400, "no id provided")
  }
  let where: Prisma.SubjectWhereUniqueInput = {id: args.id};
  let lang_select: Prisma.string_contentSelect = {id: true};
  lang_select[args.lang] = true;
  let subject: Prisma.SubjectGetPayload<{
    include: {
      Lessons: { include: { Header: { select: { de?: true; en?: true } } } };
    };
  }> | null = await db.subject.findUnique({where,
    include: { Lessons: { include: { Header: { select: lang_select } } } },
  });
  return json(subject?.Lessons || []);
};