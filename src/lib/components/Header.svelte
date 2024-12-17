<script lang="ts">
  import { goto } from "$app/navigation";
  import {
    accessGranted,
    Authenticated,
    edit_mode,
    password,
  } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  let { lesson_topic, url }: { lesson_topic: string | undefined; url: string } =
    $props();

  let url_decomposed = $derived(url.split("/").map((s)=> decodeURI(s)));
  let inputpassword = $state("");
  function checkPassword() {
    if (inputpassword === $password) {
      $accessGranted = true; // Zugriff gewähren, wenn das Passwort korrekt ist
    } else {
      alert("Falsches Passwort!"); // Warnung bei falschem Passwort
      $accessGranted = false;
    }
  }
  function logout() {
    $accessGranted = false;
  }
  function change_language(new_lang: "de" | "en") {
    let new_ref = "/" + new_lang;
    let keep_path = "";
    let domain_args = window.location.pathname.split("/");
    if (["de", "en"].includes(domain_args[1])) {
      keep_path = "/" + window.location.pathname.split("/").slice(2).join("/");
    } else {
      keep_path = window.location.pathname;
    }
    if (keep_path) {
      new_ref += keep_path;
    }
    goto(new_ref);
  }

  function fill_url(index_of_url_part: number) {
    return url_decomposed.slice(0, index_of_url_part + 1).join("/");
  }

  function switchAuthMode() {
    switch ($edit_mode) {
      case "create":
        $edit_mode = "edit";
        break;
      case "edit":
        $edit_mode = undefined;
        break;
      default:
        $edit_mode = "create";
        break;
    }
  }
</script>

<div class="area1">
  <a class="title" href="/{$lang}"
    ><img src="/bild.png" alt="School Project Logo" /></a
  >
  <div class="router">
    {#each url_decomposed as url_part, i}
      {#if i % 2}
        <a href={fill_url(i)}>
          {url_part}
        </a>/
      {:else}
        {url_part}/
      {/if}
    {/each}
  </div>
  <div>
    {#if $Authenticated}
    {$edit_mode}
    <button onclick={switchAuthMode}>Switch auth mode</button>
    {:else}
    <a href="/auth">Login</a>
    {/if}
  </div>
  {#if lesson_topic}
    {#if !$accessGranted}
      <div class="access assignmentdownload">
        <a
          class="download"
          href="/generated/{$lang}/{lesson_topic}/format.pdf"
          download="{lesson_topic?.replaceAll(' ', '_')}.pdf"
          >{$keys.Assignments[$lang].download}</a
        >
      </div>
    {:else}
      <div class="access assignmentdownload">
        <a
          class="download"
          href="/generated/{$lang}/{lesson_topic}/solved/format.pdf"
          download="{lesson_topic?.replaceAll(' ', '_')}.pdf"
          >{$keys.Solution[$lang].download}</a
        >
        <button type="button" class="logout" onclick={logout}
          ><img src="/right-from-bracket-solid.svg" alt="logout" /></button
        >
      </div>
    {/if}
  {/if}
  <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
  {#if !$accessGranted}
    <div class="pwinput">
      <label for="password">{$keys.Password[$lang][0]}:</label>
      <input type="password" bind:value={inputpassword} id="password" />
      <button onclick={checkPassword}>{$keys.Password[$lang][1]}</button>
    </div>
  {:else if $accessGranted && !lesson_topic}
    <div class="access">
      {$keys.Solution[$lang].notice}
      <button type="button" class="logout" onclick={logout}
        ><img src="/right-from-bracket-solid.svg" alt="logout" /></button
      >
    </div>
  {/if}

  <!-- Geschützter Bereich, der nur bei korrektem Passwort angezeigt wird -->

  <div class="lang">
    <button
      type="button"
      class="transport"
      class:selected={$lang == "de"}
      onclick={() => change_language("de")}
      ><img src="/ger.png" alt="Sprache de" /></button
    >
    <button
      type="button"
      class="transport"
      class:selected={$lang == "en"}
      onclick={() => change_language("en")}
      ><img src="/en.png" alt="Language en" /></button
    >
  </div>
</div>

<style>
  .assignmentdownload {
    margin-right: 1em;
  }
  .access {
    display: flex;
    gap: 1em;
  }
  div.lang {
    display: flex;
    height: min-content;
    margin-left: 0.5em;
  }
  img {
    display: inline-block;
    vertical-align: middle;
    height: 2em;
    width: 2em;
  }
  .transport,
  .logout {
    background: transparent;
    border: none;
    cursor: pointer;
    padding: 1px;
    border-radius: 9999px;
  }
  .transport:hover {
    background-color: white;
  }
  .transport.selected {
    border: 1px solid gray;
    background-color: #c7caff;
  }
  div {
    height: 4em;
    display: flex;
    align-items: center;
  }
  div.router {
    flex-grow: 1;
    align-items: left;
  }
  a.title {
    font-weight: 700;
    font-size: xx-large;
    text-decoration: none;
    margin: 20px;
  }
  a:visited {
    color: rgb(0, 0, 0);
  }
</style>
