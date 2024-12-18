import type { Grade, Prisma } from "@prisma/client";

export type lang_optional_arg = lang_optional_arg_wo_id & { id: true };
export type lang_optional_arg_wo_id = { de?: true; en?: true };
export type lang = "en" | "de";
export interface lang_based_request {
  id: number;
  lang: lang;
}

export type load_lessons_from_subject = load_lesson_from_subject | null;

export type load_lesson_from_subject = Prisma.SubjectGetPayload<{
  include: {
    Lessons: { include: { Header: { select: lang_optional_arg } } };
  };
}>["Lessons"]

export type load_lessons_from_subject_req = lang_based_request;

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

export type load_categories_from_subjects = Prisma.CategoryGetPayload<{ include: { name: true } }>[]
export type load_categories_from_subject_req = { subject_id: number };


export interface load_subjects_from_grade_req {
  id: number;
  lang: lang;
}

export type load_lesson_req = lang_based_request;

export type load_lesson_includes = {
  Header: { select: lang_optional_arg };
  Assignments: {
    include: {
      text: { select: lang_optional_arg };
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
      },
      id: true;
      Subject: { select: { id: true, grade_id: true } }
    };
  };
  Topic: {
    select: lang_optional_arg;
  };
  formula: { select: lang_optional_arg };
  Image: true;
};

export type load_lesson = Prisma.LessonGetPayload<{
  include: load_lesson_includes;
}>;

export type forSelect = NonNullable<
  {
    [key in keyof Prisma.string_contentCreateInput]: key extends `for${string}`
    ? key
    : never;
  }[keyof Prisma.string_contentCreateInput]
>;
export type lang_defined = { [key in keyof lang_optional_arg_wo_id]-?: string };
export type string_content_create_req = {
  forSelect: forSelect;
  id: number;
} & lang_defined;
export type string_content_create_prep = Prisma.string_contentCreateInput;

export type search_result =  { lesson?: Prisma.LessonGetPayload<{include: {Header: true}}>, subject?: Prisma.SubjectGetPayload<{include: {name: true}}>, grade?: Grade }