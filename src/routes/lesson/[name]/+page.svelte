<script lang="ts">
  import ComponentA from "$lib/components/ComponentA.svelte";
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
  let response: string[] = $state(
    new Array(data.lesson.Uebungsaufgaben.length)
  );
  let check_response: boolean[] = $state(
    new Array(data.lesson.Uebungsaufgaben.length)
  );
  function ueberpruefung(idx: number) {
    check_response[idx] = true;
  }
</script>

<h2>
  {data.lesson.Thema}
</h2>
<h3>Erklärung</h3>
<p>
  {data.lesson.Erklaerung}
</p>
{#if data.lesson.Formel}
  <h3>Formel</h3>
  <p>
    {data.lesson.Formel}
  </p>
{/if}
<h3>Beispiel</h3>
<p>
  {data.lesson.Beispiel}
</p>
<h3>Aufgaben</h3>
{#each data.lesson.Uebungsaufgaben as aufgabe, idx}
  <p>
    {aufgabe} <input bind:value={response[idx]} /> <button onclick={()=>ueberpruefung(idx)}>überprüfen</button>
    {#if check_response[idx]}
      {#if data.lesson.Loesungen[idx] == response[idx]}
        richtig!
      {:else}
        falsch :(
      {/if}
    {/if}
  </p>
{/each}

<ComponentA></ComponentA>
