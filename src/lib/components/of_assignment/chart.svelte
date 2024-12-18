<script lang="ts">
  import Chart from "chart.js/auto";
  import { onDestroy, onMount } from "svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import { afterNavigate, beforeNavigate } from "$app/navigation";
  let ctx: HTMLCanvasElement | null = $state(null);
  let {
    result = $bindable(),
    load_result = false,
  }: { result: number[]; load_result?: boolean } = $props();
  let inputval = $state(1);
  let chart: Chart<"pie"> | null = null;
  let fill = 100;
  afterNavigate(() => {
    fill = 100;
    render();
  });

  

  let unsubscribe = lang.subscribe((new_lang) => change_label_lang(new_lang));
  let error = $state({ overflow: false, negative_input: false });
  function render(ev?: MouseEvent) {
    if (!ctx) {
      return null;
    }

    if (chart) {
      chart.data.datasets[0].data = [fill, ...$state.snapshot(result)];
      chart.update();
    } else {
      let data: number[] = []
      if (load_result) {
        data = result.map(res=> {
          fill-= res
          return res;
        })
      } else {
        data[0] = fill;
      }
      chart = new Chart(ctx, {
        type: "pie",
        data: {
          datasets: [
            {
              data,
              borderWidth: 1,
              label: $keys.Chart[$lang].label + "%",
              backgroundColor: [
                "#eeeeee",
                "#334195",
                "#647AA3",
                "#95B2B0",
                "#C6EBBE",
              ],
            },
          ],
        },
      });
    }
  }
  function remove(index: number) {
    if (!chart) {
      throw "Chart expected to exist";
    }
    chart.data.datasets[0].data.splice(index + 1, 1);
    fill += result[index];
    chart.data.datasets[0].data[0] = fill;
    chart.update();
    result = result.filter((_, i) => i != index);
  }
  function add_to_valarr() {
    if (check_val_validity()) {
      fill -= inputval;
      result.push(inputval);
      render();
    }
  }
  function check_val_validity() {
    if (
      inputval > 100 ||
      (result.length > 0 && result.reduce((p, c) => p + c) + inputval > 100)
    ) {
      error.overflow = true;
      error.negative_input = false;
      return false;
    }
    if (inputval < 0) {
      error.negative_input = true;
      error.overflow = false;
      return false;
    }
    error.overflow = false;
    error.negative_input = false;
    return true;
  }
  function change_label_lang(lang: "de" | "en") {
    if (!chart) {
      return;
    }
    chart.data.datasets[0].label = $keys.Chart[lang].label;
    chart.update();
  }
  onDestroy(() => {
    if (chart) {
      chart.destroy();
    }
    unsubscribe();
  });
  onMount(() => {
    render();
    if (load_result) {

    result.forEach((res) => {
      inputval = res;
      add_to_valarr();
    });
  }
  });
</script>

<div class="container">
  <div class="canvas">
    <h2>{$keys.Chart[$lang].head1}</h2>
    <canvas bind:this={ctx}></canvas>
  </div>
  <div>
    <h2>
      {$keys.Chart[$lang].head2}
    </h2>
    <div class="list">
      <ul>
        {#each result as val, idx}
          <li>
            <button onclick={() => remove(idx)}>
              {val}%
            </button>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</div>
{#if result.length > 10}
  <div>
    {$keys.Chart[$lang].notice}
  </div>
{/if}
<div class="input">
  <input bind:value={inputval} type="number" min="1" />
  <button onclick={add_to_valarr}>{$keys.Chart[$lang].add}</button>
  {#if error.overflow}
    {$keys.Chart[$lang].error.overflow}
  {/if}
  {#if error.negative_input}
    {$keys.Chart[$lang].error.negative_input}
  {/if}
</div>

<style>
  .container {
    width: 100%;
    display: flex;
  }
  .list {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .input {
    margin-top: 2em;
  }
</style>
