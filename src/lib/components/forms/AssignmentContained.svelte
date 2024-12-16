<script lang="ts">
  import { extractSplitDecimal, splitString } from "$lib/assignment";
  import Chart from "$lib/components/of_assignment/chart.svelte";
  import Part from "$lib/components/of_assignment/part.svelte";
  import SplitDecimal from "$lib/components/of_assignment/split_decimal.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import type { SolutionTypeEnum } from "@prisma/client";

  let {
    solution_str = $bindable(""),
    op = $bindable(),
    en_text = $bindable(""),
    de_text = $bindable(""),
    edit_mode = false
  }: {
    solution_str: string;
    op: SolutionTypeEnum;
    en_text: string;
    de_text: string;
    edit_mode?: boolean
  } = $props();
  let solution_nums: number[] = $state([]);
  let solution_num = $state(0);
  let split_decimal_high: number = $state(1);
  let split_decimal_steps: number[] = $state([0]);
  let split_decimal_result: number[] = $state([0]);

  $effect(() => {
    switched_op_in_create_mode(op);
  });
  if (solution_str != "") {
    switch (op) {
      case "chart":
        solution_nums = splitString(solution_str, "chart") as number[];
        break;
      case "str_comp":
        solution_num = splitString(solution_str, "str_comp") as number;
        break;
      case "part":
        solution_nums = splitString(solution_str, "part") as number[];
        break;
      case "split_decimal":
        let extracted = extractSplitDecimal(
          splitString(solution_str, "split_decimal") as number[],
          true
        );
        solution_nums = extracted.solution_nums;
        split_decimal_high = extracted.split_decimal_high;
        split_decimal_steps = extracted.split_decimal_steps;
        split_decimal_result = extracted.split_decimal_result;
    }
  }

  $effect(() => {
    console.log(solution_str, solution_nums, solution_num);

    switch (op) {
      case "chart":
      case "part":
        solution_str = solution_nums.join(";");
        break;
      case "str_comp":
        solution_str = String(solution_num);
        break;
      case "split_decimal":
        solution_str = `${split_decimal_high};${split_decimal_result.join(";")}`;
    }
  });
  function switched_op_in_create_mode(new_op: typeof op) {
    solution_str = "";
  }
  function mult10() {
    split_decimal_high *= 10;
  }
  function div10() {
    split_decimal_high /= 10;
  }
  function addField() {
    split_decimal_steps.push(0);
  }

</script>

<div class="assignmentText">
  <h4>Aufgabentext</h4>
  <input bind:value={de_text} placeholder="deutsch" />
  <input bind:value={en_text} placeholder="englisch" />
</div>
{#if op == "chart"}
  <h4>
    {$keys.SolutionType[$lang].chart.create}
  </h4>
  <Chart bind:result={solution_nums} load_result={edit_mode}></Chart>
{:else if op == "part"}
  <h4>
    {$keys.SolutionType[$lang].part.create}
  </h4>
  <Part bind:result={solution_nums}></Part>
{:else if op == "split_decimal"}
  <h4>
    {$keys.SolutionType[$lang].split_decimal.create}
  </h4>
  <div>
    <input type="number" bind:value={split_decimal_high} /><button
      onclick={mult10}>x10</button
    ><button onclick={div10}>&#247;10</button>
  </div>
  <button onclick={addField}>+</button>
  <SplitDecimal
    bind:high={split_decimal_high}
    bind:result={split_decimal_result}
    steps={split_decimal_steps}
    load_result={edit_mode}
  />
{:else if op == "str_comp"}
  <h4>
    {$keys.SolutionType[$lang].str_comp.create}
  </h4>
  <input type="number" bind:value={solution_num} />
{:else}
  not defined op {op}
{/if}

<style>
  .assignmentText > input {
    width: 45%;
  }
</style>
