<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import SubjectForm from "$lib/components/forms/Subject.svelte";
  import { lang } from "$lib/stores/lang.svelte";

  let { data } = $props();
  let string_contents = $derived(
    data.subjects?.map((subject) => {
      if (subject.name) return subject.name[$lang];
      else return "";
    })
  );
  function changeWindow(arg: string | number) {
    goto(`/${data.lang}/grade/${data.grade_number}/subject/${arg}`);
  }

  let display_subject_form = $state(false);

  function changeWindowToForm() {
    display_subject_form = true;
  }
</script>

<div>
  {#if string_contents}
    <EdublockList
      {changeWindow}
      {changeWindowToForm}
      {string_contents}
      unique_keys={string_contents}
    ></EdublockList>
  {:else}
    Keine subjects :&#40;
  {/if}

  {#if display_subject_form}
    <SubjectForm grade_id={data.grade_id}></SubjectForm>
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>
