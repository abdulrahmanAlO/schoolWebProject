<script lang="ts">
  import { keys, lang } from "$lib/stores/lang.svelte";
    import type { MouseEventHandler } from "svelte/elements";
  
    let { submit_func }: { submit_func: MouseEventHandler<HTMLButtonElement> } =
      $props();
  </script>
  
  <button onclick={submit_func}>{$keys["Action"][$lang]["delete"]}</button>
  