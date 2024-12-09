<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import GradeForm from "$lib/components/forms/Grade.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte.js";
  import { keys, lang } from "$lib/stores/lang.svelte.js";
  import type { Grade } from "@prisma/client";

  let { data } = $props();
  let string_contents = $derived(
    data.grades.map((grade) => `${$keys["Grade"][$lang]} ${grade.number}`)
  );

  let unique_keys = $derived(data.grades.map((grade) => grade.number));
  let edit_grade: Grade | undefined = $state(undefined);
  function changeWindow(arg: string | number) {
    goto(`${data.lang}/grade/${arg}`);
  }
  
  let display_grade_form = $state(false);
  function changeWindowToForm() {
    display_grade_form = !display_grade_form;
  }
  let clickAction: typeof changeWindow = $state(changeWindow);

  edit_mode.subscribe((val) => {
    if (val == "edit") {
      clickAction = editGrade;
    } else {
      clickAction = changeWindow;
    }
  });

  function editGrade(arg: string | number) {
    edit_grade = data.grades.find(
      (grade) => grade.number == Number(arg)
    );
  }


</script>

<div>
  <EdublockList
    {changeWindowToForm}
    {clickAction}
    {string_contents}
    {unique_keys}
  ></EdublockList>

  {#if $edit_mode == "edit" && edit_grade}
    <GradeForm id={edit_grade.id} number={edit_grade.number}></GradeForm>
  {:else if $edit_mode == "create" && display_grade_form}
    <GradeForm></GradeForm>
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>
