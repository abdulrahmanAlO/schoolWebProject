<script lang="ts">
    import { goto } from "$app/navigation";
    import EdublockList from "$lib/components/EdublockList.svelte";
    import { lang } from "$lib/stores/lang.svelte";
  
    let { data } = $props();
    let string_contents = $derived(data.lessons?.map((lesson) => {if(lesson.Header)return lesson.Header[$lang]; else return ""}))
    function changeWindow(arg: string | number) {
      goto(`${data.lang}/grade/${data.grade_number}/subject/${data.subject_name}/lesson/${arg}`);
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
  