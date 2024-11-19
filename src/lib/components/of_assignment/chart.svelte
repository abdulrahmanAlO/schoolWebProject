<script lang="ts">
  import Chart from "chart.js/auto";
  import { onDestroy, onMount } from "svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  let ctx: HTMLCanvasElement | null = $state(null);
  let {result=$bindable()}: {result: number[]} = $props()
  let inputval = $state(1);
  let chart: Chart<"pie"> | null = null;
  lang.subscribe(new_lang=> change_label_lang(new_lang))
  function render(ev?: MouseEvent) {
    if (!ctx || result.length == 0) {
      if (chart) {
        chart.destroy();
      }
      return null;
    }
    if (chart) {
      chart.data.datasets[0].data = $state.snapshot(result);
      chart.update();
    } else {
      chart = new Chart(ctx, {
        type: "pie",
        data: {
          datasets: [
            {
              data: $state.snapshot(result),
              borderWidth: 1,
              label: $keys.Chart[$lang].label,
              backgroundColor: ["#020887", "#334195", "#647AA3", "#95B2B0", "#C6EBBE"]
            },
          ],
        },
      });
    }
  }
  function remove (index: number) {
    if (!chart) {
      throw "Chart expected to exist"
    }
    chart.data.datasets[0].data.splice(index, 1)
    chart.update()
    result = result.filter((_,i) => i!= index)
  }
  function add_to_valarr() {
    if (inputval > 0) {
      result.push(inputval);
    }
    render();
  }
  function change_label_lang(lang: "de" | "en") {
    if (!chart) {
      return
    }
    chart.data.datasets[0].label = $keys.Chart[lang].label
    chart.update()
  }
  onDestroy(() => {
    if (chart) {
      chart.destroy();
    }
  });
  onMount(() => {
    render();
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
            <button onclick={()=>remove(idx)}>
              {val}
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
</div>

<style>
  .container {
    width: 5000%;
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
