<script lang="ts">
  import Chart from "$lib/components/chart.svelte";
  let result: number[] = $state([])
</script>
<Chart bind:result></Chart>