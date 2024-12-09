import { db } from "$lib/server/db";
import { json } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";
import type { Prisma } from "@prisma/client";
import type {
  load_lesson,
  load_lesson_includes,
  load_lesson_req,
} from "$lib/server/api";

export const GET: RequestHandler = async () => {
  let lessons = await db.lesson.findMany();
  return json(lessons);
};

export const POST: RequestHandler = async ({ request }) => {
  let req: Prisma.LessonCreateInput = await request.json();
  let res = await db.lesson.create({ data: req });
  return json(res);
};

/** END OF REST API */

export const PUT: RequestHandler = async ({ request }) => {
  let req: load_lesson_req = await request.json();
  let header_where: Prisma.string_contentWhereInput = {};
  header_where[req.lang] = req.text_content;
  let includes: load_lesson_includes = {
    Header: { select: {id: true} },
    Assignments: { include: { text: { select: {} } } },
    Description: { select: {id: true} },
    Example: { select: {id: true} },
    ReferTo: { select: { Header: { select: {} } } },
    Topic: { select: {id: true} },
    Image: true,
  } satisfies Prisma.LessonInclude;
  includes["Assignments"]["include"]["text"]["select"][req.lang] = true;
  includes["Description"]["select"][req.lang] = true;
  includes["Example"]["select"][req.lang] = true;
  includes["ReferTo"]["select"]["Header"]["select"][req.lang] = true;
  includes["Topic"]["select"][req.lang] = true;
  includes["Header"]["select"][req.lang] = true;

  let lesson = (await db.lesson.findFirst({
    where: { Header: header_where },
    include: includes,
  })) as load_lesson;
  return json(lesson);
};
