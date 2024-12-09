<script lang="ts">
  import type { MouseEventHandler } from "svelte/elements";

    let {submit_func}: {submit_func:MouseEventHandler<HTMLButtonElement>} = $props()
</script>

<button onclick={submit_func}>submit</button>