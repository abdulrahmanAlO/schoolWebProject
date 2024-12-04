<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";

  let { grade_id }: { grade_id: number } = $props();
  let req = { Grade: { connect: { id: grade_id } }, name: {create: {de: "", en: ""}} } satisfies Prisma.SubjectCreateInput;
  async function submit(event: MouseEvent) {
    let res = await fetch("/api/subject", {method: "POST", body: JSON.stringify(req)}).then(r=> r.json())
    console.log("created", res);
    
  }
</script>

<input type="text" bind:value={req.name.create.de} placeholder="deutscher Name des Themas">
<input type="text" bind:value={req.name.create.en} placeholder="english name of subject">
<SubmitButton submit_func={submit}></SubmitButton>