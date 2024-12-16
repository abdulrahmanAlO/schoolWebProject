<script lang="ts">
  import { onMount } from "svelte";

  let {
    high = $bindable(),
    steps,
    result = $bindable(),
    load_result = false,
  }: {
    high: number;
    steps: number[];
    result: number[];
    load_result?: boolean;
  } = $props();
  let inputs: HTMLInputElement[] = $state([]);
  let steps_decimal_part = $derived(
    Array.from(steps, (step, idx) => high / Math.pow(10, idx))
  );

  let changeValue: (
    event: Event & { currentTarget: HTMLInputElement },
    idx: number
  ) => any = (ev, idx) => {
    let int = Number(ev.currentTarget.value);
    console.log(int, ev.currentTarget.max, ev.currentTarget.min, int > 9);
    if (int > 9) {
      int = Number(ev.currentTarget.max);
      ev.currentTarget.value = String(int);
    } else if (int < 0) {
      int = Number(ev.currentTarget.min);
      ev.currentTarget.value = String(int);
    }
    result[idx] = Number(ev.currentTarget.value);
  };
  onMount(() => {
    if (load_result) {
      result.map((res, idx) => (inputs[idx].value = String(res)));
    }
  });
</script>

{#each steps as step, idx}
  <input
    bind:this={inputs[idx]}
    type="number"
    min="0"
    max="9"
    oninput={(ev) => changeValue(ev, idx)}
  />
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
