<script lang="ts">
  import Assignment from "$lib/components/Assignment.svelte";
import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let lesson  = data.lectures[data.lessonName];
  let solutions = Array.from(lesson.Loesungen, (v, k) => data.solutions[Number(v)])
</script>

<Assignment {lesson} {solutions} solutionTypes={data.solutionTypes}></Assignment>

