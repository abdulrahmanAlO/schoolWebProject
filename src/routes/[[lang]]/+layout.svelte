<script lang="ts">
  import Header from "$lib/components/Header.svelte";
  import type { Snippet } from "svelte";
  import type { LayoutData } from "./$types";
  let {data, children}: {data: LayoutData, children: Snippet} = $props()
  let lesson_topic =$derived(data.lesson_id == undefined? undefined: data.lectures[data.lesson_id].Topic);
</script>

<Header lesson_id={data.lesson_id} {lesson_topic}/>
{@render children()}
