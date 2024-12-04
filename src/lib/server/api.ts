import type { Prisma } from "@prisma/client";

export type lang_optional_arg = {de?: true, en?:true}
export type lang = "en" | "de";
export interface text_content_based_request {
  text_content: string;
  lang: lang;
}

export type load_lessons_from_subject =
  | Prisma.SubjectGetPayload<{
      include: {
        Lessons: { include: { Header: { select: { en?: true; de?: true } } } };
      };
    }>["Lessons"]
  | null;

export type load_lessons_from_subject_req  = text_content_based_request

export type load_subjects_from_grade = Prisma.GradeGetPayload<{
  include: {
    Subjects: {
      include: {
        name: {
          select: { en?: boolean; de?: boolean };
        };
      };
    };
  };
}>["Subjects"];



export interface load_subjects_from_grade_req {
  number?: number;
  lang: lang;
}



export type load_lesson_req = text_content_based_request



export type load_lesson_includes = {
    Header: {select: lang_optional_arg}
    Assignments: {
        include: {
            text: {select: lang_optional_arg};
        };
    };
    Description: {
        select: lang_optional_arg;
    };
    Example: {
        select: lang_optional_arg;
    };
    ReferTo: {
        select: {
            Header: {
                select: lang_optional_arg;
            };
        };
    };
    Topic: {
        select: lang_optional_arg;
    };
    Image: true
}

export type load_lesson = Prisma.LessonGetPayload<{include: load_lesson_includes}>

export type find_subject_id_by_name = text_content_based_request