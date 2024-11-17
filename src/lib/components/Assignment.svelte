<script lang="ts">
  import { solution_format_error } from "$lib/assignment";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import Chart from "./of_assignment/chart.svelte";
  import Part from "./of_assignment/part.svelte";
  import SplitDecimal from "./of_assignment/split_decimal.svelte";

  let {
    lesson,
    solutions,
    solutionTypes,
  }: {
    lesson: lecture;
    solutions: solution[];
    solutionTypes: solutionTypejson;
  } = $props();

  let type: solutionType[] = Array.from(
    solutions,
    (k, v) => solutionTypes[Number(k.Typ)]
  );

  let response: number[] | number[][] = $state(
    type[0].op == "str_comp" ? [] : Array.from(solutions, (sol, i) => [])
  );
  let check_response: string[] = $state(new Array(lesson.Assignments.length));
  $inspect(check_response);
  function ueberpruefung(idx: number) {
    check_response[idx] = compareResult(idx);
  }
  function compareResult(idx: number) {
    let correct = "richtig!";
    let wrong = "falsch";
    let res_arr: number[];
    switch (type[idx].op) {
      case "str_comp":
        if (solutions[idx].Loesung == response[idx]) {
          return correct;
        } else {
          return wrong;
        }
      case "part":
        console.log(solutions[idx].Loesung, response[idx]);

        res_arr = response[idx] as number[];
        if (
          (solutions[idx].Loesung as number[]).every(
            (num, i) => res_arr[i] == num
          )
        ) {
          return correct;
        }
        return wrong + " (kürzen nicht vergessen!)";
      case "split_decimal":
        if (typeof solutions[idx].Loesung == "number")
          throw solution_format_error("split_decimal");
        res_arr = response[idx] as number[];
        if (res_arr.length != solutions[idx].Loesung.length - 1) {
          return wrong;
        }
        for (let i = 0; i < res_arr.length; i++) {
          if (res_arr[i] != solutions[idx].Loesung[i + 1]) {
            return wrong;
          }
        }
        return correct;
      case "chart":
        if (typeof solutions[idx].Loesung == "number")
          throw solution_format_error("chart");
        res_arr = response[idx] as number[];
        if (res_arr.length != solutions[idx].Loesung.length) {
          return wrong;
        }
        let multiplier_to_100 = 100/ res_arr.reduce((prev,cur, cur_i, arr)=>prev+=cur)
        for (let i = 0; i < res_arr.length; i++) {
          if (!(solutions[idx].Loesung as number[]).includes(res_arr[i]* multiplier_to_100)) {
            return wrong;
          }
        }
        return correct;
    }
    return wrong;
  }

  function getSplitDecimalHigh(idx: number) {
    if (typeof solutions[idx].Loesung == "number")
      throw solution_format_error("split_decimal");
    return solutions[idx].Loesung[0] as number;
  }

  function getSplitDecimalsSteps(idx: number) {
    if (typeof solutions[idx].Loesung == "number")
      throw solution_format_error("split_decimal");
    return solutions[idx].Loesung.slice(1) as number[];
  }
</script>

<h2>
  {lesson.Topic}
</h2>
{#if lesson.Description}
  <h3>{$keys.Descripton[$lang]}</h3>
  <p>
    {lesson.Description}
  </p>
{/if}
{#if lesson.Formula}
  <h3>{$keys.Formula[$lang]}</h3>
  <p>
    {lesson.Formula}
  </p>
{/if}
<h3>{$keys.Example[$lang]}</h3>
<p>
  {lesson.Example}
</p>
<h3>{$keys.Assignments[$lang].title}</h3>
{#each lesson.Assignments as assignment, idx}
  <div>
    <p>
      {assignment}
    </p>
    <div class="contain_sol">
      {#if type[idx].op == "split_decimal"}
        <SplitDecimal
          high={getSplitDecimalHigh(idx)}
          steps={getSplitDecimalsSteps(idx)}
          bind:result={response[idx]}
        ></SplitDecimal>
      {:else if type[idx].op == "str_comp"}
        <input bind:value={response[idx]} type="number" />
      {:else if type[idx].op == "part"}
        <Part bind:result={response[idx]}></Part>
      {:else if type[idx].op == "chart"}
        <Chart bind:result={response[idx]}></Chart>
      {/if}
    </div>
    <button class="solve" onclick={() => ueberpruefung(idx)}
      >{$keys.Assignments[$lang].solve}</button
    >
    {#if check_response[idx] !== undefined}
      {check_response[idx]}
    {/if}
  </div>
{/each}
<h3>{$keys.Verweis[$lang]}</h3>
<a href="/{$lang}/lesson/{lesson.ReferTo.id}">
  {lesson.ReferTo.text}
</a>
<style>
  div.contain_sol {
    margin-left: 2em;
    margin-bottom: 2em;
  }
  button.solve {
    margin-left: 2em;
  }
</style>
