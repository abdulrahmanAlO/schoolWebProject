<script lang="ts">
  let {
    high,
    steps,
    choice = $bindable(),
  }: { high: number; steps: number[]; choice: number[] } = $props();

  let steps_decimal_part = Array.from(
    steps,
    (setp, idx) => high / Math.pow(10, idx)
  );
</script>
{#each steps as step, idx}
  <input bind:value={choice[idx]} />
  <span>
    x {steps_decimal_part[idx]}
  </span>
{/each}

<style>
  span {
    margin-left: 0.5em;
    margin-right: 0.5em;
  }
</style>
