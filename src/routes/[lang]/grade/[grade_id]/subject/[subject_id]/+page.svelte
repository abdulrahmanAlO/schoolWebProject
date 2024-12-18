<script lang="ts">
  import { goto, invalidate } from "$app/navigation";
  import EdublockList, {
    type content_type,
    type input_content_type,
  } from "$lib/components/EdublockList.svelte";
  import Category from "$lib/components/forms/LessonCategory.svelte";
  import LessonForm from "$lib/components/forms/Lesson.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import type { load_lesson_from_subject } from "$lib/server/api.js";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  import { window_width } from "$lib/stores/window.store.js";

  let { data } = $props();

  
  let edit_lesson_id: number | undefined = $state(undefined);
  let edit_lesson_category: load_lesson_from_subject[number] | undefined =
    $derived(data.lessons?.find((lesson) => lesson.id == edit_lesson_id));
  let display_lesson_form = $state(false);

  let clickAction = $state(changeWindow);
  let calc_width = $state(0);

  let edublockContent = $derived(mapLessons(data.lessons));
  let eduBlockCategories = $derived(mapCategories(data.categories));
  function editLessonCategory(arg: string | number) {
    if (!data.lessons) {
      throw "There should always exist a subject at this point";
    }

    edit_lesson_id = arg as number;
  }
  function changeWindowToForm() {
    display_lesson_form = !display_lesson_form;
  }

  function changeWindow(arg: string | number) {
    goto(
      `/${data.lang}/grade/${data.grade.id}/subject/${data.subject.id}/lesson/${arg}`
    );
  }

  function reload(category?: boolean) {
    if (category) {
      edit_lesson_id = undefined;
    }
    invalidate("/api/subject");
  }

  function mapCategories(categories: typeof data.categories) {
    if (!categories) throw "Categories should be defined";
    return categories.map((category) => {
      if (!category.name) {
        throw "Name should be defined here";
      }
      return {
        display_content: category.name[$lang],
        unique_key: category.id,
      } satisfies content_type;
    });
  }
  function mapLessons(lessons: typeof data.lessons) {
    if (!lessons) throw "Subjects should be defined";
    return lessons.map((lesson) => {
      if (!lesson.Header) {
        throw "Name should be defined here";
      }

      return {
        display_content: lesson.Header[$lang],
        unique_key: lesson.id,
        category_unique_key: lesson.category_id || undefined,
      } satisfies input_content_type;
    });
  }

  edit_mode.subscribe((val) => {
    if (val == "edit") {
      clickAction = editLessonCategory;
    } else {
      clickAction = changeWindow;
    }
    display_lesson_form = false;
    edit_lesson_id = undefined;
  });
</script>

<div class="full_block" style="width: {$window_width - calc_width}px">
  <EdublockList
    {changeWindowToForm}
    {clickAction}
    content={edublockContent}
    categorize={eduBlockCategories}
  ></EdublockList>
</div>
{#if $edit_mode == "create" && display_lesson_form}
  <LessonForm
    notify={reload}
    subject_id={data.subject.id}
    bind:width={calc_width}
  ></LessonForm>
{:else if $edit_mode == "edit" && edit_lesson_category}
  <Category
    notify={reload}
    notifyDelete={() => reload(true)}
    lesson={edit_lesson_category}
    subject_id={data.subject.id}
    bind:width={calc_width}
  ></Category>
{/if}

<style>
  div.full_block {
    display: flex;
    justify-content: space-evenly;
    transition-property: width;
    transition-duration: 200ms;
  }
</style>
