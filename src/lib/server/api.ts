import type { Prisma } from "@prisma/client";

export type lang_optional_arg = lang_optional_arg_wo_id & { id: true };
export type lang_optional_arg_wo_id = { de?: true; en?: true };
export type lang = "en" | "de";
export interface text_content_based_request {
  text_content: string;
  lang: lang;
}

export type load_lessons_from_subject =
  | Prisma.SubjectGetPayload<{
      include: {
        Lessons: { include: { Header: { select: lang_optional_arg } } };
      };
    }>["Lessons"]
  | null;

export type load_lessons_from_subject_req = text_content_based_request;

export type load_subjects_from_grade = Prisma.GradeGetPayload<{
  include: {
    Subjects: {
      include: {
        name: {
          select: lang_optional_arg;
        };
      };
    };
  };
}>["Subjects"];

export interface load_subjects_from_grade_req {
  number?: number;
  lang: lang;
}

export type load_lesson_req = text_content_based_request;

export type load_lesson_includes = {
  Header: { select: lang_optional_arg };
  Assignments: {
    include: {
      text: { select: lang_optional_arg_wo_id };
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
        select: lang_optional_arg_wo_id;
      };
    };
  };
  Topic: {
    select: lang_optional_arg;
  };
  Image: true;
};

export type load_lesson = Prisma.LessonGetPayload<{
  include: load_lesson_includes;
}>;

export type find_subject_id_by_name = text_content_based_request;

export type forSelect = NonNullable<
  {
    [key in keyof Prisma.string_contentCreateInput]: key extends `for${string}`
      ? key
      : never;
  }[keyof Prisma.string_contentCreateInput]
>;
export type lang_defined = {[key in keyof lang_optional_arg_wo_id]-?: string};
export type string_content_create_req = {
  forSelect: forSelect;
  id: number;
} & lang_defined;
export type string_content_create_prep = Prisma.string_contentCreateInput;
