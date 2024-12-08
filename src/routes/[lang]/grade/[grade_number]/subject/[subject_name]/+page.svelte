<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import LessonForm from "$lib/components/forms/Lesson.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";

  let { data } = $props();
  let string_contents = $derived(
    data.lessons?.map((lesson) => {
      if (lesson.Header) return lesson.Header[$lang];
      else return "";
    })
  );
  function changeWindow(arg: string | number) {
    goto(
      `/${data.lang}/grade/${data.grade_number}/subject/${data.subject_name}/lesson/${arg}`
    );
  }
  let display_lesson_form = $state(false);

  function changeWindowToForm() {
    display_lesson_form = !display_lesson_form;
  }

  let edit_lesson_header_id: number | undefined = $state(undefined)
  let clickAction: typeof changeWindow = $state(changeWindow);

  function editGrade(arg: string | number) {
    if (!data.lessons) {
      throw "There should always exist a subject at this point"
    }
    edit_lesson_header_id = data.lessons.find(
      (lesson) => {
        if (!lesson.Header) {
          throw "There should always exist a subject at this point"
        }
        return lesson.Header[$lang] == arg // the combo of lesson_id and name.de and name.en is unique on a database level
      }
    )?.Header?.id;
  }

  edit_mode.subscribe((val) => {
    if (val == "edit") {
      clickAction = editGrade;
    } else {
      clickAction = changeWindow;
    }
  });
</script>

<div>
  {#if string_contents}
    <EdublockList
      {changeWindowToForm}
      {clickAction}
      {string_contents}
      unique_keys={string_contents}
    ></EdublockList>
  {:else}
    Keine lessons :&#40;
  {/if}
  
  {#if $edit_mode =="create" && display_lesson_form}
    <LessonForm subject_id={data.subject_id}></LessonForm>
  {:else if $edit_mode =="edit" && edit_lesson_header_id}
    <StringContent string_content_id={edit_lesson_header_id}></StringContent>    
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>
