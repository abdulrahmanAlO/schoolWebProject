<script lang="ts">
  import { SolutionTypeEnum, type Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";
  import Assignment from "./AssignmentContained.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  type LessonCreate = Prisma.LessonCreateInput;
  type Optional<T> = T | undefined;
  type stringcontent = Prisma.string_contentCreateInput;
  type ImageCreate = Prisma.ImageCreateInput;
  type AssignmentCreate = Prisma.AssignmentCreateWithoutLessonInput & {text: Prisma.string_contentCreateNestedOneWithoutForAssignmentInput & {create: Prisma.string_contentCreateWithoutForAssignmentInput}}
  interface lesson_recipe_type {
    description: Optional<stringcontent>;
    example: Optional<stringcontent>;
    formula: Optional<string>;
    header: stringcontent;
    image: Optional<ImageCreate>;
    refer_to: Optional<number>;
    topic: Optional<stringcontent>;
    assignments: AssignmentCreate[];
  }
  let { subject_id, notify, width=$bindable() }: { subject_id: number, notify?: ()=>void, width?: number } = $props();

  let lesson_recipe: lesson_recipe_type = $state({
    description: undefined,
    example: undefined,
    formula: undefined,
    header: { de: "", en: "" },
    image: undefined,
    refer_to: undefined,
    topic: undefined,
    assignments: [],
  });

  let solution_ops = Object.keys(SolutionTypeEnum) as SolutionTypeEnum[];
  // svelte-ignore non_reactive_update
  let new_assignment_op: SolutionTypeEnum;

  function unlockstring_content(key: keyof lesson_recipe_type) {
    if (!lesson_recipe[key]) {
      (lesson_recipe[key] as Optional<stringcontent>) = { de: "", en: "" };
    } else {
      (lesson_recipe[key] as Optional<stringcontent>) = undefined
    }
  }
  function unlockformula() {
    if (lesson_recipe.formula != "") {
      lesson_recipe.formula = "";
    }
  }

  function addAssignment() {
    let a = {
      op: new_assignment_op,
      solution: "",
      text: { create: { de: "", en: "" } },
    };
    lesson_recipe.assignments.push({
      op: new_assignment_op,
      solution: "",
      text: { create: { de: "", en: "" } },
    });
  }

  function removeAssignment(filter_idx: number) {
    lesson_recipe.assignments = lesson_recipe.assignments.filter((a, idx) => idx!=filter_idx)
    
  }

  async function submit() {
    if (
      lesson_recipe.header.de.length == 0 ||
      lesson_recipe.header.en.length == 0
    ) {
      alert("Name muss gesetzt sein");
      return;
    }
    let req: LessonCreate = {
      Subject: { connect: { id: subject_id } },
    };
    if (lesson_recipe.description) {
      req.Description = { create: lesson_recipe.description };
    }
    if (lesson_recipe.example) {
      req.Example = { create: lesson_recipe.example };
    }
    if (lesson_recipe.formula) {
      req.formula = lesson_recipe.formula;
    }
    if (lesson_recipe.header) {
      req.Header = { create: lesson_recipe.header };
    }
    if (lesson_recipe.image) {
      req.Image = { create: lesson_recipe.image };
    }
    if (lesson_recipe.refer_to) {
      req.ReferTo = { connect: { id: lesson_recipe.refer_to } };
    }
    if (lesson_recipe.topic) {
      req.Topic = { create: lesson_recipe.topic };
    }
    if (lesson_recipe.assignments.length > 0) {
      req.Assignments = { create: lesson_recipe.assignments };
    }
    let res = await fetch("/api/lesson", {
      method: "POST",
      body: JSON.stringify(req),
    });
    if (notify) {
      notify();
    }
    console.log(res);
  }
</script>

<div transition:fly={{ x: "100%", duration: 200 }} bind:clientWidth={width}>
  <input
    type="text"
    bind:value={lesson_recipe.header.de}
    placeholder="deutscher titel"
  />
  <input
    type="text"
    bind:value={lesson_recipe.header.en}
    placeholder="english title"
  />

  <button onclick={() => unlockstring_content("description")}>
    {#if lesson_recipe.description}
      Beschreibung entfernen
    {:else}
      Beschreibung hinzufügen
    {/if}
  </button>
  {#if lesson_recipe.description}
    <input
      type="text"
      bind:value={lesson_recipe.description.de}
      placeholder="deutscher text"
    />
    <input
      type="text"
      bind:value={lesson_recipe.description.en}
      placeholder="englischer text"
    />
  {/if}

  <button onclick={() => unlockstring_content("example")}>
    Beispiel hinzufügen
  </button>
  {#if lesson_recipe.example}
    <input
      type="text"
      bind:value={lesson_recipe.example.de}
      placeholder="deutscher text"
    />
    <input
      type="text"
      bind:value={lesson_recipe.example.en}
      placeholder="englischer text"
    />
  {/if}

  <button onclick={() => unlockstring_content("topic")}>
    Thema hinzufügen
  </button>
  {#if lesson_recipe.topic}
    <input
      type="text"
      bind:value={lesson_recipe.topic.de}
      placeholder="deutscher text"
    />
    <input
      type="text"
      bind:value={lesson_recipe.topic.en}
      placeholder="englischer text"
    />
  {/if}

  <button onclick={unlockformula}> Formel hinzufügen </button>
  {#if lesson_recipe.formula == ""}
    <input
      type="text"
      bind:value={lesson_recipe.formula}
      placeholder="formel für alle Sprachen gleich"
    />
  {/if}

  <div>
    <select bind:value={new_assignment_op}>
      {#each solution_ops as op}
        <option value={op}>{$keys.SolutionType[$lang][op].op}</option>
      {/each}
    </select>
    <button onclick={addAssignment}> + </button>
  </div>
  {#each lesson_recipe.assignments as assignment, i}
    <Assignment
      bind:de_text={lesson_recipe.assignments[i].text.create.de}
      bind:en_text={lesson_recipe.assignments[i].text.create.en}
      op={assignment.op}
      bind:solution_str={lesson_recipe.assignments[i].solution}
    ></Assignment>
    <button onclick={()=>removeAssignment(i)}>-</button>
  {/each}

  <SubmitButton submit_func={submit}></SubmitButton>
</div>

<style>
  div {
    display: flex;
    flex-direction: column;
    gap: 1em;
    width: 20%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
    position: absolute;
    right: 0;
    top: 10px;
  }
</style>
