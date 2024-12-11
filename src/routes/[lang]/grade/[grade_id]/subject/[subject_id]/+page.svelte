<script lang="ts">
  import { goto, invalidate } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import LessonForm from "$lib/components/forms/LessonFull.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  import { window_width } from "$lib/stores/window.store.js";

  let { data } = $props();
  let string_contents = $derived(
    data.lessons?.map((lesson) => {
      if (lesson.Header) return lesson.Header[$lang];
      else return "";
    })
  );
  let unique_keys = $derived(data.lessons?.map((lesson)=> {
    return lesson.id
  }) ||[])
  
  function changeWindow(arg: string | number) {
    goto(
      `/${data.lang}/grade/${data.grade.id}/subject/${data.subject.id}/lesson/${arg}`
    );
  }

  function reload() {
    invalidate("/api/subject");
  }

  let edit_lesson_header_id: number | undefined = $state(undefined);
  let display_lesson_form = $state(false);

  function changeWindowToForm() {
    display_lesson_form = !display_lesson_form;
  }

  let clickAction: typeof changeWindow = $state(changeWindow);

  function editGrade(arg: string | number) {
    if (!data.lessons) {
      throw "There should always exist a subject at this point";
    }
    edit_lesson_header_id = data.lessons.find((lesson) => {
      if (!lesson.Header) {
        throw "There should always exist a subject at this point";
      }
      return lesson.Header[$lang] == arg; // the combo of lesson_id and name.de and name.en is unique on a database level
    })?.Header?.id;
  }

  edit_mode.subscribe((val) => {
    if (val == "edit") {
      clickAction = editGrade;
    } else {
      clickAction = changeWindow;
    }
  });

  let calc_width = $state(0);
  $effect(() => {
    if (!($edit_mode=="edit" && edit_lesson_header_id) && !($edit_mode == "create" && display_lesson_form)) calc_width = 0;
  });
</script>

<div class="full_block" style="width: {$window_width - calc_width}px">
  {#if string_contents}
    <EdublockList
      {changeWindowToForm}
      {clickAction}
      {string_contents}
      {unique_keys}
    ></EdublockList>
  {:else}
    Keine lessons :&#40;
  {/if}
</div>

{#if $edit_mode == "create" && display_lesson_form}
  <LessonForm notify={reload} subject_id={data.subject.id} bind:width={calc_width}></LessonForm>
{:else if $edit_mode == "edit" && edit_lesson_header_id}
  <StringContent notify={reload} string_content_id={edit_lesson_header_id} bind:width={calc_width}
  ></StringContent>
{/if}

<style>
  div.full_block {
    display: flex;
    justify-content: space-evenly;
    transition-property: width;
    transition-duration: 200ms;
  }
</style>
