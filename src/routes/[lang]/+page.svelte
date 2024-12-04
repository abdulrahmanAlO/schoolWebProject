<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import GradeForm from "$lib/components/forms/Grade.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte.js";

  let { data } = $props();
  function changeWindow(arg: string | number) {
    goto(`${data.lang}/grade/${arg}`);
  }
  let display_grade_form = $state(false);
  function changeWindowToForm() {
    display_grade_form = true
  }
</script>

<div >
  <EdublockList {changeWindowToForm} {changeWindow} string_contents={data.grades.map((grade)=> `${$keys["Grade"][$lang]} ${grade.number}`)} unique_keys={data.grades.map((grade)=> grade.number)}></EdublockList>
  
  {#if display_grade_form}
    <GradeForm></GradeForm>
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>