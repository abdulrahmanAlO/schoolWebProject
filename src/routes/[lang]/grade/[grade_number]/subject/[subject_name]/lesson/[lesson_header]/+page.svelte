<script>
  import { mapAssignmentSolutions } from "$lib/assignment.js";
  import Lesson from "$lib/components/Lesson.svelte";
  let {data} = $props();
  let solutions = $derived(mapAssignmentSolutions(data.lesson))
</script>

<Lesson lesson={data.lesson} {solutions}></Lesson>