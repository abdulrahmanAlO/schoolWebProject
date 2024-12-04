<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte.js";

  let { data } = $props();
  function changeWindow(arg: string | number) {
    goto(`${data.lang}/grade/${arg}`);
  }
</script>

<EdublockList {changeWindow} string_contents={data.grades.map((grade)=> `${$keys["Grade"][$lang]} ${grade.id}`)} unique_keys={data.grades.map((grade)=> grade.id)}></EdublockList>
