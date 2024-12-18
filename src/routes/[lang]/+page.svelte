<script lang="ts">
  import { goto, invalidate } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import GradeForm from "$lib/components/forms/Grade.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte.js";
  import { window_width } from "$lib/stores/window.store.js";
  import type { Grade } from "@prisma/client";

  let { data } = $props();

  let display_grade_form = $state(false);
  let edit_grade: Grade | undefined = $state(undefined);

  function changeWindow(arg: string | number) {
    goto(`${data.lang}/grade/${arg}`);
  }

  function reload() {
    invalidate("/api/grade");
  }

  function changeWindowToForm() {
    display_grade_form = !display_grade_form;
  }

  function editGrade(arg: string | number) {
    edit_grade = data.grades.find((grade) => grade.id == Number(arg));
  }

  let clickAction: typeof changeWindow = $state(changeWindow);

  edit_mode.subscribe((val) => {
    if (val == "edit") {
      clickAction = editGrade;
    } else {
      clickAction = changeWindow;
    }
    display_grade_form = false;
    edit_grade = undefined;
  });

  let calc_width = $state(0);
</script>

<div class="full_block" style="width: {$window_width - calc_width}px">
  <EdublockList
    {changeWindowToForm}
    {clickAction}
    content={data.grades.map(grade=>{return {display_content: grade.number, unique_key: grade.id}})}
  ></EdublockList>
</div>
{#if $edit_mode == "edit" && edit_grade}
  <GradeForm
    notify={reload}
    id={edit_grade.id}
    number={edit_grade.number}
    bind:width={calc_width}
  ></GradeForm>
{:else if $edit_mode == "create" && display_grade_form}
  <GradeForm notify={reload} bind:width={calc_width}></GradeForm>
{/if}

<style>
  div.full_block {
    display: flex;
    justify-content: space-evenly;
    transition-property: width;
    transition-duration: 200ms;
  }
</style>
