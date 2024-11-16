<script lang="ts">
  import { keys, lang } from "$lib/stores/lang.svelte";
  import Chart from "./of_assignment/chart.svelte";
import SplitDecimal from "./of_assignment/split_decimal.svelte";

  let {
    lesson,
    solutions,
    solutionTypes,
    keys
  }: {
    lesson: lecture;
    solutions: solution[];
    solutionTypes: solutionTypejson;
    keys: keys
  } = $props();

  let type: solutionType[] = Array.from(
    solutions,
    (k, v) => solutionTypes[Number(k.Typ)]
  );

    let response: string[] | number[][] = $state(type[0].op == "chart" ||type[0].op == "split_decimal"? Array.from(solutions, (sol,i) => []) : [])
  let check_response: boolean[] = $state(
    new Array(lesson.Assignments.length)
  );
  $inspect(check_response)
  function ueberpruefung(idx: number) {
    check_response[idx] = compareResult(idx);
  }
  function compareResult(idx: number) {
    let correct = true;
    let wrong = false;
    let s_ar: string[];
    let n_ar: number[];
    switch (type[idx].op) {
      case "str_comp":
        if (solutions[idx].Loesung == response[idx]) {
          return correct;
        } else {
          return wrong;
        }
      case "part":
        n_ar = (response[idx] as string).split("/").map((chars: string) => Number(chars));
        if (
          (solutions[idx].Loesung as number[]).every((num) =>
            n_ar.includes(num)
          )
        ) {
          return correct;
        }
        return wrong;
      case "split_decimal":
        n_ar = response[idx] as number[];
        if (n_ar.length != solutions[idx].Loesung.length -1) {
          return wrong
        }
        for (let i = 0; i < n_ar.length; i++) {
          if (n_ar[i] != solutions[idx].Loesung[i+1]) {
            return wrong;
          }
        }
        return correct;
      case "chart":
        n_ar = response[idx] as number[];
        console.log(solutions[idx].Loesung, n_ar);

        if (n_ar.length != solutions[idx].Loesung.length) {
          return wrong
        }
        
        for (let i = 0; i < n_ar.length; i++) {
          if (!(solutions[idx].Loesung as number[]).includes(n_ar[i])) {
            return wrong;
          }
        }
        return correct;
      }
    return wrong
  }

  

  function getSplitDecimalHigh(idx: number) {
    return solutions[idx].Loesung[0] as number;
  }

  function getSplitDecimalsSteps(idx: number) {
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
    {assignment}
    {#if type[idx].op == "split_decimal"}
      <SplitDecimal
        high={getSplitDecimalHigh(idx)}
        steps={getSplitDecimalsSteps(idx)}
        bind:choice={response[idx]}
      ></SplitDecimal>
    {:else if type[idx].op == "str_comp"}
      <input bind:value={response[idx]} />
    {:else if type[idx].op == "part"}
      <input bind:value={response[idx]} />
    {:else if type[idx].op == "chart"}
      <Chart bind:result={response[idx]}></Chart>
    {/if}
    <button onclick={() => ueberpruefung(idx)}>{$keys.Assignments[$lang].solve}</button>
    {#if check_response[idx] !== undefined}
      {check_response[idx]}
    {/if}
  </div>
{/each}
