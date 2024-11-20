<script lang="ts">
  import { afterNavigate } from "$app/navigation";
  import { solution_format_error } from "$lib/assignment";
  import { accessGranted } from "$lib/stores/Authentification.svelte";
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

  let type: solutionType[] = $derived(
    Array.from(solutions, (k, v) => solutionTypes[Number(k.Typ)])
  );
  let response: number[] | number[][] | undefined = $state(undefined);
  $effect(() => {
    response =
      type[0].op == "str_comp" ? [] : Array.from(solutions, (sol, i) => []);
  });
  let check_response: boolean[] = $state(new Array());
  afterNavigate(() => (check_response = []));
  function ueberpruefung(idx: number) {
    check_response[idx] = compareResult(idx);
    let element = document.getElementById(String(idx));
    let inputStyleClass = check_response[idx] ? "cardGreen" : "cardRed";

    if (element) {
      element.classList.add(inputStyleClass);
      element.classList.remove("animate_solution");
      setTimeout(() => {
        element.classList.remove(inputStyleClass);
      }, 2000);
    }
  }
  function compareResult(idx: number) {
    if (!response) {
      return false;
    }
    let correct = true;
    let wrong = false;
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
        return wrong;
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
        if (
          res_arr.every((r) => (solutions[idx].Loesung as number[]).includes(r))
        ) {
          return correct;
        }
        return wrong;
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

<div>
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
  {#if lesson.Image}
    <h4>{lesson.Image.title}</h4>
    <img src={lesson.Image.src} alt="{lesson.Image.title} accompanying image" />
  {/if}
  <h3>{$keys.Assignments[$lang].title}</h3>
  {#each lesson.Assignments as assignment, idx}
    <div>
      <p>
        {idx + 1}&#41; {assignment}
      </p>
      <div id={String(idx)} class="contain_sol animate_solution">
        {#if response}
          {#if type[idx].op == "split_decimal" && response[0] instanceof Array}
            <SplitDecimal
              high={getSplitDecimalHigh(idx)}
              steps={getSplitDecimalsSteps(idx)}
              bind:result={response[idx]}
            ></SplitDecimal>
          {:else if type[idx].op == "str_comp"}
            <input bind:value={response[idx]} type="number" />
          {:else if type[idx].op == "part" && response[0] instanceof Array}
            <Part bind:result={response[idx]}></Part>
          {:else if type[idx].op == "chart" && response[0] instanceof Array}
            <Chart bind:result={response[idx]}></Chart>
          {/if}
        {/if}
      </div>
      <button class="solve" onclick={() => ueberpruefung(idx)}
        >{$keys.Assignments[$lang].solve}</button
      >

      {#if check_response[idx] !== undefined}
        <div
          class="response-container"
          class:correct={check_response[idx]}
          class:incorrect={!check_response[idx]}
        >
          {$keys.Solution[$lang][check_response[idx] ? "right" : "wrong"]}
        </div>
      {/if}
    </div>
  {/each}
  {#if $accessGranted}
    <h3>
      {$keys.Solution[$lang].head}
    </h3>
    {#each solutions as solution, idx}
      <p>
        {idx + 1}) {solution.Loesung}
      </p>
    {/each}
  {/if}
  <h3>{$keys.Verweis[$lang]}</h3>
  <a href="/{$lang}/lesson/{lesson.ReferTo.id}">
    {lesson.ReferTo.text}
  </a>
</div>

<style>
  img {
    height: 20em;
  }
  .response-container {
    margin: 1em;
    padding-left: 1em;
  }
  .contain_sol {
    width: fit-content;
    margin: 2em 4em;
  }
  @keyframes box-shadow-pulse {
    0% {
      box-shadow: 0 0 0em rgb(33, 181, 139);
    }
    50% {
      box-shadow: 0 0 3em rgb(245, 237, 26);
    }
    100% {
      box-shadow: 0 0 0em rgb(245, 237, 26);
    }
  }

  button.solve {
    margin-left: 2em;
    margin-top: 1em;
  }

  /* Styles pour l'état correct */
  .correct {
    background-color: rgba(76, 175, 80, 0.3); /* Vert clair */
    color: green;
  }

  /* Styles pour l'état incorrect */
  .incorrect {
    background-color: rgba(244, 67, 54, 0.3); /* Rouge clair */
    color: red;
  }
</style>
