<script lang="ts">
  import Assignment from "$lib/components/Assignment.svelte";
import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let lesson  = $derived(data.lectures[data.lessonName])
  let solutions = $derived(Array.from(lesson?.Solutions, (v, k) => data.solutions[Number(v)]))
</script>

<Assignment {lesson} {solutions} solutionTypes={data.solutionTypes} keys={data.keys}></Assignment>

