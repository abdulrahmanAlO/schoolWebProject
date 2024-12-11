<script lang="ts">
  import { goto, invalidate } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import SubjectForm from "$lib/components/forms/Subject.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  import { window_width } from "$lib/stores/window.store.js";
  import type { string_content } from "@prisma/client";
  import { onDestroy } from "svelte";

  let { data } = $props();
  let string_contents = $derived(
    data.subjects?.map((subject) => {
      if (subject.name) return subject.name[$lang];
      else return "";
    })
  );
  let unique_keys = $derived(
    data.subjects?.map((subject)=> {
      return subject.id
    } 
  ) || [])
  let edit_subject_name_id: number | undefined = $state(undefined);
  function changeWindow(arg: string | number) {
    goto(`/${data.lang}/grade/${data.grade.id}/subject/${arg}`);
  }
  let clickAction: typeof changeWindow = $state(changeWindow);

  function reload() {
    invalidate("/api/grade");
  }

  function editGrade(arg: string | number) {
    if (!data.subjects) {
      throw "There should always exist a subject at this point";
    }
    console.log(data.subjects);
    
    edit_subject_name_id = data.subjects.find((subject) => {
      
      if (!subject.name) {
        throw "There should always exist a subject at this point";
      }
      return subject.id == arg; // the combo of subject_id and name.de and name.en is unique on a database level
    })?.name?.id;
    console.log(edit_subject_name_id);
    
  }

  let display_subject_form = $state(false);

  function changeWindowToForm() {
    display_subject_form = !display_subject_form;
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
    if (!($edit_mode=="edit" && edit_subject_name_id) && !($edit_mode == "create" && display_subject_form)) calc_width = 0;
  });

</script>

<div class="full_block" style="width: {$window_width - calc_width}px">
  {#if string_contents}
    <EdublockList
      {clickAction}
      {changeWindowToForm}
      {string_contents}
      {unique_keys}
    ></EdublockList>
  {:else}
    Keine subjects :&#40;
  {/if}
</div>
{#if $edit_mode == "create" && display_subject_form}
  <SubjectForm notify={reload} grade_id={data.grade.id} bind:width={calc_width}
  ></SubjectForm>
{:else if $edit_mode == "edit" && edit_subject_name_id}
  <StringContent notify={reload} string_content_id={edit_subject_name_id} bind:width={calc_width}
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
