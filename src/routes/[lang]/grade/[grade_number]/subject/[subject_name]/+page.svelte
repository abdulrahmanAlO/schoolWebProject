<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import LessonForm from "$lib/components/forms/Lesson.svelte";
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
    display_lesson_form = true;
  }
</script>

<div>
  {#if string_contents}
    <EdublockList
      {changeWindowToForm}
      {changeWindow}
      {string_contents}
      unique_keys={string_contents}
    ></EdublockList>
  {:else}
    Keine lessons :&#40;
  {/if}
  
  {#if display_lesson_form}
    <LessonForm subject_id={data.subject_id}></LessonForm>
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>
