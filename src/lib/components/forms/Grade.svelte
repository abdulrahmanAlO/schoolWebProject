<script lang="ts">
  import type { Prisma } from "@prisma/client";
  import SubmitButton from "./SubmitButton.svelte";

  let req: Prisma.GradeCreateInput = { number: 0 };

  async function submit(event: MouseEvent) {
    let res = await fetch("/api/grade", {method: "POST", body: JSON.stringify(req)}).then(r=> r.json())
    console.log("created", res);
    
  }
</script>
<input type="number" bind:value={req.number} placeholder="Klassennummer bzw. grade number" />
<SubmitButton submit_func={submit}></SubmitButton>
