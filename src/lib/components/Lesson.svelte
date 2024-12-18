<script lang="ts">
  import { afterNavigate, goto, invalidate } from "$app/navigation";
  import {
    response_array_format_error,
    solution_format_error,
  } from "$lib/assignment";
  import type {
    forSelect as forSelectType,
    load_lesson,
  } from "$lib/server/api";
  import {
    parent_authenticated,
    edit_mode,
  } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import type { Prisma, SolutionTypeEnum } from "@prisma/client";
  import Chart from "./of_assignment/chart.svelte";
  import Part from "./of_assignment/part.svelte";
  import SplitDecimal from "./of_assignment/split_decimal.svelte";
  import StringContent from "./forms/StringContentEdit.svelte";
  import StringContentCreate from "./forms/StringContentCreate.svelte";
  import AssignmentSingle from "./forms/AssignmentSingle.svelte";
  import ReferTo from "./forms/ReferTo.svelte";

  let {
    lesson,
    solutions,
  }: {
    lesson: load_lesson;
    solutions: number[][];
  } = $props();

  let assignmentTypes: SolutionTypeEnum[] = $derived(
    Array.from(lesson.Assignments, (k, v) => k.op)
  );
  let response: number[] | undefined = $state(undefined);
  let response_complex: number[][] | undefined = $state(undefined);
  let check_response: boolean[] = $state(new Array());

  $effect(() => {
    response = [];
    response_complex = Array.from(lesson.Assignments, (sol, i) => []);
  });
  afterNavigate(() => (check_response = []));
  function ueberpruefung(idx: number) {
    check_response[idx] = compareResult(idx);
    let element = document.getElementById(String(idx));
    let inputStyleClass = check_response[idx] ? "cardGreen" : "cardRed";

    if (element) {
      element.classList.add(inputStyleClass);
      element.classList.remove("animate_solution");
      setTimeout(() => {
        element.classList.remove(inputStyleClass);
      }, 2000);
    }
  }
  function compareResult(idx: number) {
    let correct = true;
    let wrong = false;
    switch (assignmentTypes[idx]) {
      case "str_comp":
        // catching wrong formats
        if (!response) {
          throw response_array_format_error("number", 53);
        }

        // solution logic
        if (solutions[idx][0] == response[idx]) {
          return correct;
        } else {
          return wrong;
        }
      case "part":
        // catching wrong formats

        if (!response_complex || !response_complex[idx]) {
          throw response_array_format_error("number array", 68);
        }

        // solution logic
        if (
          (solutions[idx] as number[]).every(
            (num, i) => (response_complex as number[][])[idx][i] == num
          )
        ) {
          return correct;
        }
        return wrong;
      case "split_decimal":
        // catching wrong formats

        if (!response_complex) {
          return false;
        }

        // solution logic
        if (response_complex[idx].length != solutions[idx].length - 1) {
          return wrong;
        }
        for (let i = 0; i < response_complex[idx].length; i++) {
          if (response_complex[idx][i] != solutions[idx][i + 1]) {
            return wrong;
          }
        }
        return correct;
      case "chart":
        if (!response_complex) {
          return false;
        }
        if (response_complex[idx].length != solutions[idx].length) {
          return wrong;
        }
        if (
          (solutions[idx] as number[]).every((r) =>
            (response_complex as number[][])[idx].includes(r)
          )
        ) {
          return correct;
        }
        return wrong;
    }
    return wrong;
  }

  function getSplitDecimalHigh(idx: number) {
    if (typeof solutions[idx] == "number")
      throw solution_format_error("split_decimal", 121);
    return solutions[idx][0] as number;
  }

  function getSplitDecimalsSteps(idx: number) {
    if (typeof solutions[idx] == "number")
      throw solution_format_error("split_decimal", 127);
    return solutions[idx].slice(1) as number[];
  }

  /**Edit and create utility*/
  let forSelect: forSelectType | undefined = $state(undefined);
  let editForSelectId: number | undefined = $state(undefined);
  let editAssignmentIdx: number | undefined = $state(undefined);
  let edit_assignment = $derived(
    typeof editAssignmentIdx == "number"
      ? lesson.Assignments[editAssignmentIdx]
      : undefined
  );

  let refer_to_by: number | undefined = $state(undefined);
  let create_assignment = $state(false);
  function setEditStringContent(
    forSelectChoice: forSelectType,
    id: number | undefined
  ) {
    if (!id)
      throw "We allow undefined as type but this function cannot be called without Id";
    resetCRUDs();
    forSelect = forSelectChoice;
    editForSelectId = id;
  }

  function setCreateStringContent(forSelectChoice: forSelectType) {
    resetCRUDs();
    forSelect = forSelectChoice;
  }

  function setEditAssignment(idx: number) {
    resetCRUDs();
    editAssignmentIdx = idx;
  }

  function notify() {
    resetCRUDs();
    invalidate("/api/lesson");
  }

  function setReferTo() {
    resetCRUDs();
    refer_to_by = lesson.id
  }

  function resetCRUDs() {
    forSelect = undefined;
    editAssignmentIdx = undefined;
    editForSelectId = undefined;
    refer_to_by = undefined;
    create_assignment = false;
  }
</script>

<div class="top">
  {#if $edit_mode == "create"}
    {#if forSelect}
      <StringContentCreate {forSelect} parent_id={lesson.id} {notify}
      ></StringContentCreate>
    {:else if create_assignment}
      <AssignmentSingle lesson_id={lesson.id} {notify}></AssignmentSingle>
    {/if}
  {/if}
  {#if $edit_mode == "edit"}
    {#if editForSelectId && forSelect}
      <StringContent string_content_id={editForSelectId} delete_self={forSelect != "forHeader"} {notify}
      ></StringContent>
    {:else if edit_assignment && typeof editAssignmentIdx == "number"}
      {#key edit_assignment.id}
        <AssignmentSingle
          lesson_id={lesson.id}
          edit_with_op={edit_assignment.op}
          self_id={edit_assignment.id}
          text_id={edit_assignment.text?.id}
          input_str={edit_assignment.solution}
          {notify}
        ></AssignmentSingle>
      {/key}
    {/if}
  {/if}
  {#if $edit_mode && refer_to_by}
    <ReferTo
      refer_to_by_id={refer_to_by}
      parent_subject_id={lesson.subject_id}
      refer_to_id={lesson.ReferTo?.id}
      {notify}
    ></ReferTo>
  {/if}
  <div>
    {#if lesson.Header}
      <h2>
        {lesson.Header[$lang]}
      </h2>
      {#if $edit_mode == "edit"}
        <button
          onclick={() => setEditStringContent("forHeader", lesson.Header?.id)}
          >edit</button
        >
      {/if}
    {:else if $edit_mode == "create"}
      <h2>Kopfzeile</h2>
      <button onclick={() => setCreateStringContent("forHeader")}
        >anlegen</button
      >
    {/if}
    {#if lesson.Topic}
      <h2>
        {lesson.Topic[$lang]}
      </h2>
      {#if $edit_mode == "edit"}
        <button
          onclick={() => setEditStringContent("forTopic", lesson.Topic?.id)}
          >edit</button
        >
      {/if}
    {:else if $edit_mode == "create"}
      <h2>Thema Zeile</h2>
      <button onclick={() => setCreateStringContent("forTopic")}>anlegen</button
      >
    {/if}
    {#if lesson.Description}
      <h3>{$keys.Descripton[$lang]}</h3>
      <p>
        {lesson.Description[$lang]}
      </p>
      {#if $edit_mode == "edit"}
        <button
          onclick={() =>
            setEditStringContent("forDesciption", lesson.Description?.id)}
          >edit</button
        >
      {/if}
    {:else if $edit_mode == "create"}
      <h2>Beschreibung</h2>
      <button onclick={() => setCreateStringContent("forDesciption")}
        >anlegen</button
      >
    {/if}
    {#if lesson.formula}
      <h3>{$keys.Formula[$lang]}</h3>
      <p>
        {lesson.formula[$lang]}
      </p>
      {#if $edit_mode == "edit"}
        <button
          onclick={() => setEditStringContent("forFormula", lesson.formula?.id)}
          >edit</button
        >
      {/if}
    {:else if $edit_mode == "create"}
      <h2>Formel</h2>
      <button onclick={() => setCreateStringContent("forFormula")}
        >hinzufügen</button
      >
    {/if}
    {#if lesson.Example}
      <h3>{$keys.Example[$lang]}</h3>
      <p>
        {lesson.Example[$lang]}
      </p>
      {#if $edit_mode == "edit"}
        <button
          onclick={() => setEditStringContent("forExample", lesson.Example?.id)}
          >edit</button
        >
      {/if}
    {:else if $edit_mode == "create"}
      <h2>Beispiel</h2>
      <button onclick={() => setCreateStringContent("forExample")}
        >anlegen</button
      >
    {/if}
    {#if lesson.Image}
      <h4>{lesson.Image.title}</h4>
      <img
        src={lesson.Image.src}
        alt="{lesson.Image.title} accompanying image"
      />
    {/if}
    <h3>{$keys.Assignments[$lang].title}</h3>

    {#each lesson.Assignments as assignment, idx}
      <div>
        <p>
          {idx + 1}&#41;
          {#if assignment.text}
            {assignment.text[$lang]}
          {/if}
          {#if $edit_mode == "edit"}
            <button onclick={() => setEditAssignment(idx)}>ändern</button>
          {/if}
        </p>
        <div id={String(idx)} class="contain_sol animate_solution">
          {#if response && assignmentTypes[idx] == "str_comp"}
            <input bind:value={response[idx]} type="number" />
          {:else if response_complex && response_complex[idx]}
            {#if assignmentTypes[idx] == "split_decimal"}
              <SplitDecimal
                high={getSplitDecimalHigh(idx)}
                steps={getSplitDecimalsSteps(idx)}
                bind:result={response_complex[idx]}
              ></SplitDecimal>
            {:else if assignmentTypes[idx] == "part"}
              <Part bind:result={response_complex[idx]}></Part>
            {:else if assignmentTypes[idx] == "chart"}
              <Chart bind:result={response_complex[idx]}></Chart>
            {/if}
          {/if}
        </div>
        <button class="solve" onclick={() => ueberpruefung(idx)}
          >{$keys.Assignments[$lang].solve}</button
        >

        {#if check_response[idx] !== undefined}
          <div
            class="response-container"
            class:correct={check_response[idx]}
            class:incorrect={!check_response[idx]}
          >
            {$keys.Solution[$lang][check_response[idx] ? "right" : "wrong"]}
          </div>
        {/if}
      </div>
    {/each}
    {#if $edit_mode == "create"}
      <button onclick={() => (create_assignment = true)}>
        Assignment hinzufügen
      </button>
    {/if}
    {#if $parent_authenticated}
      <h3>
        {$keys.Solution[$lang].head}
      </h3>
      {#each solutions as solution, idx}
        <p>
          {idx + 1}&#41; {solution}
        </p>
      {/each}
    {/if}
    {#if lesson.ReferTo?.Header}
      <h3>{$keys.Verweis[$lang]}</h3>
      {#if $edit_mode}
        <button onclick={setReferTo}>ändern</button>
      {/if}
      <a
        href="/{$lang}/grade/{lesson.ReferTo.Subject.grade_id}/subject/{lesson
          .ReferTo.Subject.id}/lesson/{lesson.ReferTo.id}"
      >
        {lesson.ReferTo.Header[$lang]}
      </a>
    {:else if $edit_mode == "create"}
      <h3>{$keys.Verweis[$lang]}</h3>
      <button onclick={setReferTo}>anlegen</button>
    {/if}
  </div>
</div>

<style>
  .top {
    position: relative;
  }
  img {
    height: 20em;
  }
  .response-container {
    margin: 1em;
    padding-left: 1em;
  }
  .contain_sol {
    width: fit-content;
    margin: 2em 4em;
  }
  @keyframes box-shadow-pulse {
    0% {
      box-shadow: 0 0 0em rgb(33, 181, 139);
    }
    50% {
      box-shadow: 0 0 3em rgb(245, 237, 26);
    }
    100% {
      box-shadow: 0 0 0em rgb(245, 237, 26);
    }
  }

  button.solve {
    margin-left: 2em;
    margin-top: 1em;
  }

  /* Styles pour l'état correct */
  .correct {
    background-color: rgba(76, 175, 80, 0.3); /* Vert clair */
    color: green;
  }

  /* Styles pour l'état incorrect */
  .incorrect {
    background-color: rgba(244, 67, 54, 0.3); /* Rouge clair */
    color: red;
  }
</style>
