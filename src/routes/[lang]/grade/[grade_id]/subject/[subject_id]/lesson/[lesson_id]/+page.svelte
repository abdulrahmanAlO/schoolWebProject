<script>
  import { mapAssignmentSolutions } from "$lib/assignment";
  import Lesson from "$lib/components/Lesson.svelte";
  let {data} = $props();
  let solutions = $derived(mapAssignmentSolutions(data.full_lesson))
</script>

<Lesson lesson={data.full_lesson} {solutions}></Lesson>