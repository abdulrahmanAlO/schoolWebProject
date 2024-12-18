<script lang="ts">
  import { goto, onNavigate } from "$app/navigation";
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
    faCircleXmark,
    faCross,
    faUser,
    faUserLock,
  } from "@fortawesome/free-solid-svg-icons";
  import type { lang as lang_type, search_result } from "$lib/server/api";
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
  let keydownTimeout: NodeJS.Timer | undefined = $state(undefined);
  let search_string = $state("");
  let search_results: search_result[]  = $state([]);
  let search_result_translated: { ref: string; display: string }[] = $derived(search_results.map((r) => {
      const { grade, subject, lesson } = r;
      let ref = buildARef(grade?.id, subject?.id, lesson?.id);
      let display = "";
      if (grade) {
        display += buildGradeString($lang, grade.number);
        if (subject && subject.name) {
          display += ", " + buildSubjectString($lang, subject.name[$lang]);
          if (lesson && lesson.Header) {
            display += ", " + buildLessonString($lang, lesson.Header[$lang]);
          }
        }
      }
      return { display, ref};
    }))
    $effect(()=> searchInput(search_string))
  function searchInput(search_string: string) {
    if (search_string !== "") {
      keydownTimeout = setTimeout(async () => {
        await search(search_string);
      }, 200);
    }
  }
  async function search(search_for: string) {
    search_results = await fetch("/api/search", {
      method: "POST",
      body: JSON.stringify(search_string),
    }).then((r) => r.json());
  }

  function buildARef(
    grade_id?: number,
    subject_id?: number,
    lesson_id?: number
  ) {
    let s = `/${$lang}`;
    if (grade_id) {
      s += `/grade/${grade_id}`;
      if (subject_id) {
        s += `/subject/${subject_id}`;
        if (lesson_id) {
          s += `/lesson/${lesson_id}`;
        }
      }
    }
    return s;
  }
  function buildGradeString(lang: lang_type, grade_number: number) {
    return `${lang == "de" ? "Stufe" : "Grade"} ${grade_number}`;
  }

  function buildSubjectString(lang: lang_type, subject_name: string) {
    return `${lang == "de" ? "Thema" : "Subject"} ${subject_name}`;
  }

  function buildLessonString(lang: lang_type, lesson_header: string) {
    return `${lang == "de" ? "Unterricht" : "Lesson"} ${lesson_header}`;
  }

  function resetSearchResults() {
    search_results = []
    search_string = ""
  }

  onNavigate(resetSearchResults)
</script>

<div class="area1 main">
  <a class="title" href="/{$lang}"
    ><img src="/bild.png" alt="School Project Logo" /></a
  >
  <div class="router">
    <a href={buildARef()}>/{$lang}</a>
    /
    {#if visiting_grade}
      <a href={buildARef(visiting_grade.id)}>
        {buildGradeString($lang, visiting_grade.id)}
      </a>
      /
      {#if visiting_subject && visiting_subject.name}
        <a href={buildARef(visiting_grade.id, visiting_subject.id)}
          >{buildSubjectString($lang, visiting_subject.name[$lang])}</a
        >/
        {#if visiting_lesson && visiting_lesson.Header}
          <span>
            {buildLessonString($lang, visiting_lesson.Header[$lang])}
          </span>
        {/if}
      {/if}
    {/if}
  </div>
  <div class="search">
    <input
      bind:value={search_string}
      placeholder="suche"
    />
    <button onclick={resetSearchResults}><FontAwesomeIcon icon={faCircleXmark}></FontAwesomeIcon></button>
    {#if search_results.length > 0}
      <div class="results_top">
        <div class="results_body">
          {#each search_result_translated as search_result}
            <a href={search_result.ref}>{search_result.display}</a>
          {/each}
        </div>
      </div>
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
          <FontAwesomeIcon icon={faUser} style="width: 100%; height: 100%"
          ></FontAwesomeIcon>
        </div>
      {:else}
        <div class="fa_container">
          <FontAwesomeIcon icon={faUserLock} style="width: 100%; height: 100%"
          ></FontAwesomeIcon>
        </div>
      {/if}
    </a>
  </div>

  <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
  {#if $parent_authenticated || $teacher_authenticated}
    <div class="access">
      <button type="button" class="logout" onclick={logout}>
        <div class="fa_container">
          <FontAwesomeIcon
            icon={faArrowRightFromBracket}
            style="width: 100%; height: 100%"
          ></FontAwesomeIcon>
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
  div.search {
    flex-grow: 1;
    padding: 0 1em;
  }
  div.results_top {
    position: relative;
  }
  div.results_body {
    position: absolute;
    top: 0;
    left: 0;
    background-color: white;
    padding: 0.5em 2em;
    margin-top: 1em;
    border-radius: 1em;
    z-index: 1;
  }
  div.results_body > a {
    display: block;
  }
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
  div.access {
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
  button.transport,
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

  div.main {
    height: 4em;
    display: flex;
    align-items: center;
  }
  div.router {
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
