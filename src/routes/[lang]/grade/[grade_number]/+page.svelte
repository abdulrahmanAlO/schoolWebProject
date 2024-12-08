<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import SubjectForm from "$lib/components/forms/Subject.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  import type { string_content } from "@prisma/client";

  let { data } = $props();
  let string_contents = $derived(
    data.subjects?.map((subject) => {
      if (subject.name) return subject.name[$lang];
      else return "";
    })
  );
  type dataSubject = Exclude<typeof data.subjects, undefined>[number]
  let edit_subject_name_id: number | undefined = $state(undefined)
  function changeWindow(arg: string | number) {
    goto(`/${data.lang}/grade/${data.grade_number}/subject/${arg}`);
  }
  let clickAction: typeof changeWindow = $state(changeWindow);

  

  function editGrade(arg: string | number) {
    if (!data.subjects) {
      throw "There should always exist a subject at this point"
    }
    edit_subject_name_id = data.subjects.find(
      (subject) => {
        if (!subject.name) {
          throw "There should always exist a subject at this point"
        }
        return subject.name[$lang] == arg // the combo of subject_id and name.de and name.en is unique on a database level
      }
    )?.name?.id;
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
</script>

<div>
  {#if string_contents}
    <EdublockList
      {clickAction}
      {changeWindowToForm}
      {string_contents}
      unique_keys={string_contents}
    ></EdublockList>
  {:else}
    Keine subjects :&#40;
  {/if}

  {#if $edit_mode == "create" && display_subject_form}
    <SubjectForm grade_id={data.grade_id}></SubjectForm>
  {:else if $edit_mode =="edit" && edit_subject_name_id}
    <StringContent string_content_id={edit_subject_name_id}></StringContent>    
  {/if}
</div>

<style>
  div {
    display: flex;
    justify-content: space-evenly;
  }
</style>
