<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import {
    accessGranted,
    Authenticated,
    edit_mode,
    password,
  } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import type { Grade, Prisma } from "@prisma/client";
  let { url }: { url: string } = $props();

  let url_decomposed = $derived(url.split("/"));
  let lesson_topic = $derived(
    url_decomposed.length == 7 ? url_decomposed[7] : undefined
  );
  let inputpassword = $state("");

  let visiting_grade: Grade | undefined = $derived($page.data.grade);
  let visiting_subject:
    | Prisma.SubjectGetPayload<{ include: { name: true } }>
    | undefined = $derived($page.data.subject);
  let visiting_lesson: Prisma.LessonGetPayload<{ include: { Header: true } }> =
    $derived($page.data.lesson);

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
    <a href="/{$lang}">/{$lang}</a>
    /
    {#if visiting_grade}
      <a href="/{$lang}/grade/{visiting_grade.id}"
        >{$lang == "de" ? "Stufe" : "Grade"} {visiting_grade.number}</a
      >
      /
      {#if visiting_subject && visiting_subject.name}
        <a
          href="/{$lang}/grade/{visiting_grade.id}/subject/{visiting_subject.id}"
          >{$lang == "de" ? "Thema" : "Subject"}
          {visiting_subject.name[$lang]}</a
        >/
        {#if visiting_lesson && visiting_lesson.Header}
          <a
            href="/{$lang}/grade/{visiting_grade.id}/subject/{visiting_subject.id}"
          >
            {$lang == "de" ? "Unterricht" : "Lesson"}
            {visiting_lesson.Header[$lang]}
          </a>
        {/if}
      {/if}
    {/if}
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
  div.area1 {
    padding: 2em 0;
    border-bottom: 0.125em solid black;
  }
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
