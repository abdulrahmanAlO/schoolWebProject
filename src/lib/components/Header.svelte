<script lang="ts">
  import { goto } from "$app/navigation";
  import { page } from "$app/stores";
  import {
    parent_authenticated,
    teacher_authenticated,
    edit_mode,
    password,
  } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import type { Grade, Prisma } from "@prisma/client";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";
  import {
    faArrowRightFromBracket,
    faUser,
    faUserLock,
  } from "@fortawesome/free-solid-svg-icons";
  let { url }: { url: string } = $props();

  let url_decomposed = $derived(url.split("/"));

  let visiting_grade: Grade | undefined = $derived($page.data.grade);
  let visiting_subject:
    | Prisma.SubjectGetPayload<{ include: { name: true } }>
    | undefined = $derived($page.data.subject);
  let visiting_lesson: Prisma.LessonGetPayload<{ include: { Header: true } }> =
    $derived($page.data.lesson);

  function logout() {
    $parent_authenticated = false;
    $teacher_authenticated = false;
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
          <span>
            {$lang == "de" ? "Unterricht" : "Lesson"}
            {visiting_lesson.Header[$lang]}
          </span>
        {/if}
      {/if}
    {/if}
  </div>
  {#if visiting_lesson}
    {#if ($parent_authenticated || $teacher_authenticated) && visiting_lesson.Header}
      <div class="access assignmentdownload">
        <a
          class="download"
          href="/generated/{$lang}/{visiting_lesson.id}/solved/format.pdf"
          download="{visiting_lesson.Header[$lang]}.pdf"
          >{$keys.Solution[$lang].download}</a
        >
      </div>
    {:else if visiting_lesson.Header}
      <div class="access assignmentdownload">
        <a
          class="download"
          href="/generated/{$lang}/{visiting_lesson.id}/format.pdf"
          download="{visiting_lesson.Header[$lang]}.pdf"
          >{$keys.Assignments[$lang].download}</a
        >
      </div>
    {/if}
  {/if}
  <div>
    {#if $teacher_authenticated}
      <span>{$keys["Action"][$lang]["info"]}</span>
      <button
        class:selected={$edit_mode === "create"}
        onclick={() => ($edit_mode = "create")}
        >{$keys["Action"][$lang]["create"]}</button
      >
      <button
        class:selected={$edit_mode === "edit"}
        onclick={() => ($edit_mode = "edit")}
        >{$keys["Action"][$lang]["edit"]}</button
      >
      <button
        class:selected={$edit_mode === undefined}
        onclick={() => ($edit_mode = undefined)}
        >{$keys["Action"][$lang]["navigate"]}</button
      >
    {/if}
  </div>
  <div>
    {#if $teacher_authenticated}
      {$keys.Login[$lang].logged_in_as_teacher}
    {:else if $parent_authenticated}
      {$keys.Login[$lang].logged_in_as_parent}
    {/if}
    <a href="/{$lang}/auth">
      {#if $teacher_authenticated || $teacher_authenticated}
        <div class="fa_container">
          <FontAwesomeIcon icon={faUser} style="width: 100%; height: 100%"></FontAwesomeIcon>
        </div>
      {:else}
        <div class="fa_container">
          <FontAwesomeIcon icon={faUserLock} style="width: 100%; height: 100%"></FontAwesomeIcon>
        </div>
      {/if}
    </a>
  </div>

  <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
  {#if $parent_authenticated || $teacher_authenticated}
    <div class="access">
      <button type="button" class="logout" onclick={logout}>
        <div class="fa_container">
          <FontAwesomeIcon icon={faArrowRightFromBracket} style="width: 100%; height: 100%"></FontAwesomeIcon>
        </div>
      </button>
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
  button.selected {
    background-color: gray;
  }
  div.fa_container {
    height: 1.5em;
    width: 1.5em;
  }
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
