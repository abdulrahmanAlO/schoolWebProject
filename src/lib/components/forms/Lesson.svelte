<script lang="ts">
  import { type Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";
  import { fly } from "svelte/transition";
  import { onDestroy } from "svelte";
  type LessonCreate = Prisma.LessonCreateInput;
  type Optional<T> = T | undefined;
  type stringcontent = Prisma.string_contentCreateInput;
  interface lesson_recipe_type {
    header: stringcontent;
    refer_to: Optional<number>;
  }
  let { subject_id, notify, width=$bindable() }: { subject_id: number, notify?: ()=>void, width?: number } = $props();

  let lesson_recipe: lesson_recipe_type = $state({
    header: { de: "", en: "" },
    refer_to: undefined,
  });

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
    if (lesson_recipe.header) {
      req.Header = { create: lesson_recipe.header };
    }
    if (lesson_recipe.refer_to) {
      req.ReferTo = { connect: { id: lesson_recipe.refer_to } };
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
  onDestroy(()=>width=0)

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
