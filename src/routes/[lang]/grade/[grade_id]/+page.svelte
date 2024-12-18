<script lang="ts">
  import { goto, invalidate } from "$app/navigation";
  import EdublockList, {
    type input_content_type,
  } from "$lib/components/EdublockList.svelte";
  import StringContent from "$lib/components/forms/StringContentEdit.svelte";
  import SubjectForm from "$lib/components/forms/Subject.svelte";
  import type { load_subjects_from_grade } from "$lib/server/api.js";
  import { edit_mode } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  import { window_width } from "$lib/stores/window.store.js";

  let { data } = $props();
  let string_contents = $derived(
    data.subjects?.map((subject) => {
      if (subject.name) return subject.name[$lang];
      else return "";
    })
  );
  let edit_subject: load_subjects_from_grade[number] | undefined = $state();
  let edit_subject_name_id = $derived(edit_subject?.name?.id)
  function changeWindow(arg: string | number) {
    goto(`/${data.lang}/grade/${data.grade.id}/subject/${arg}`);
  }
  let clickAction: typeof changeWindow = $state(changeWindow);

  function reload() {
    invalidate("/api/grade");
    edit_subject = undefined
  }

  function editGrade(arg: string | number) {
    if (!data.subjects) {
      throw "There should always exist a subject at this point";
    }

    edit_subject = data.subjects.find((subject) => {
      if (!subject.name) {
        throw "There should always exist a subject at this point";
      }
      return subject.id == arg; // the combo of subject_id and name.de and name.en is unique on a database level
    });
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
    display_subject_form = false;
    edit_subject = undefined;
  });

  let calc_width = $state(0);

  let edublockContent = $derived(mapSubjects(data.subjects));

  function mapSubjects(subjects: typeof data.subjects) {
    if (!subjects) throw "Subjects should be defined";
    return subjects.map((subject) => {
      if (!subject.name) {
        throw "Name should be defined here";
      }
      return {
        display_content: subject.name[$lang],
        unique_key: subject.id,
      } satisfies input_content_type;
    });
  }
</script>

<div class="full_block" style="width: {$window_width - calc_width}px">
  {#if string_contents}
    <EdublockList {clickAction} {changeWindowToForm} content={edublockContent}
    ></EdublockList>
  {:else}
    Keine subjects :&#40;
  {/if}
</div>
{#if $edit_mode == "create" && display_subject_form}
  <SubjectForm notify={reload} grade_id={data.grade.id} bind:width={calc_width}
  ></SubjectForm>
{:else if $edit_mode == "edit" && edit_subject && edit_subject_name_id}
  <StringContent
    notify={reload}
    parent_id={edit_subject.id}
    parent_string="subject"
    string_content_id={edit_subject_name_id}
    bind:width={calc_width}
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
