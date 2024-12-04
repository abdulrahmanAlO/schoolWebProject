<script lang="ts">
  import { goto } from "$app/navigation";
  import EdublockList from "$lib/components/EdublockList.svelte";
  import { lang } from "$lib/stores/lang.svelte";

  let { data } = $props();
  let string_contents = $derived(data.subjects?.map((subject) => {if(subject.name)return subject.name[$lang]; else return ""}))
  function changeWindow(arg: string | number) {
    goto(`${data.lang}/grade/${data.grade_number}/subject/${arg}`);
  }
</script>

{#if string_contents}
  <EdublockList
    {changeWindow}
    {string_contents}
    unique_keys={string_contents}
  ></EdublockList>
{:else}
    Keine subjects :(
{/if}
