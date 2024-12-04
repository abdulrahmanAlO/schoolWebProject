<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";
  type LessonCreate = Prisma.LessonCreateInput;
  type Optional<T> = T | undefined;
  type stringcontent = Prisma.string_contentCreateInput;
  type ImageCreate = Prisma.ImageCreateInput;
  interface lesson_recipe_type {
    description: Optional<stringcontent>;
    example: Optional<stringcontent>;
    formula: Optional<string>;
    header: stringcontent;
    image: Optional<ImageCreate>;
    refer_to: Optional<number>;
    topic: Optional<stringcontent>;
  }
  let { subject_id }: { subject_id: number } = $props();

  let lesson_recipe: lesson_recipe_type = $state({
    description: undefined,
    example: undefined,
    formula: undefined,
    header: { de: "", en: "" },
    image: undefined,
    refer_to: undefined,
    topic: undefined,
  });

  function unlockstring_content(key: keyof lesson_recipe_type) {
    if (!lesson_recipe[key]) {
      (lesson_recipe[key] as Optional<stringcontent>) = { de: "", en: "" };
    }
  }
  function unlockformula() {
    if (lesson_recipe.formula != "") {
      lesson_recipe.formula = "";
    }
  }

  async function submit() {
    let req: Prisma.LessonCreateInput = {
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
    let res = await fetch("/api/lesson", {
      method: "POST",
      body: JSON.stringify(req),
    });
    console.log(res);
  }
</script>

<div transition:fly={{x: 100}}>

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
    Beschribung hinzufügen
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
  
  <SubmitButton submit_func={submit}></SubmitButton>
</div>

<style>
  div {
    display: flex ;
    flex-direction: column;
    gap: 1em;
    width: 30%;
    background-color: gray;
    padding: 2em;
    border-radius: 1em;
  }

</style>