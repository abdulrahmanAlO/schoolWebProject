<script lang="ts">
  import Chart from "$lib/components/of_assignment/chart.svelte";
  let result: number[] = $state([])
</script>
<Chart bind:result></Chart>