import type { Prisma, Subject } from "@prisma/client";
import type { LayoutLoad } from "./$types";

export const load: LayoutLoad = async ({ params, fetch, parent }) => {
  let subject: Prisma.SubjectGetPayload<{ include: { name: true } }> =
    await fetch(`/api/subject/${params.subject_id}`).then((r) => r.json());
  if (!subject) {
    throw "No subject provided";
  }
  return { subject };
};
