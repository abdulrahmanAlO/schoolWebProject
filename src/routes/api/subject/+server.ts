import { db } from "$lib/server/db";
import { error, json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type { lang_optional_arg, load_lessons_from_subject_req, text_content_based_request } from "$lib/server/api";

export const GET: RequestHandler = async () => {
  let subjects = await db.subject.findMany();
  return json(subjects);
};

export const POST: RequestHandler = async ({ request }) => {
  let req: Prisma.SubjectCreateInput = await request.json();
  let res = await db.subject.create({ data: req });
  return json(res);
};

export const PATCH: RequestHandler = async ({request}) => {
    let req: text_content_based_request = await request.json()
    let nameargs: {"de"?: string, "en"?: string} = {} satisfies Prisma.SubjectWhereInput["name"]
    nameargs[req.lang] = req.text_content
    let subject = await db.subject.findFirst({where: {name: nameargs}})
    if (!subject) {
        throw error(404, "No subject found for text_content: " + req.text_content)
    }
    return json(subject.id)
}

/** END OF REST API */

export const PUT: RequestHandler = async ({ request }) => {
  let args: load_lessons_from_subject_req = await request.json();
  let where: { name: { de?: string; en?: string } } = {
    name: {},
  } satisfies Prisma.SubjectWhereInput;
  where["name"][args.lang] = args.text_content;
  let lang_select: Prisma.string_contentSelect = {id: true};
  lang_select[args.lang] = true;
  let subject: Prisma.SubjectGetPayload<{
    include: {
      Lessons: { include: { Header: { select: { de?: true; en?: true } } } };
    };
  }> | null = await db.subject.findFirst({
    where,
    include: { Lessons: { include: { Header: { select: lang_select } } } },
  });
  return json(subject?.Lessons || []);
};
