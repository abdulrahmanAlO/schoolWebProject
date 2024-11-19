<script lang="ts">
  import { goto } from "$app/navigation";
  import { accessGranted, password } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  let inputpassword = "";
  function checkPassword() {
    if (inputpassword === $password) {
      $accessGranted = true; // Zugriff gewähren, wenn das Passwort korrekt ist
    } else {
      alert("Falsches Passwort!"); // Warnung bei falschem Passwort
      $accessGranted = false;
    }
  }
  function logout() {
    $accessGranted = false
  }
  function change_language(new_lang: "de" | "en") {
    let new_ref = "/" + new_lang;
    let keep_path = window.location.pathname.split("/").slice(2).join("/");
    if (keep_path) {
      new_ref += "/" + keep_path;
    }
    goto(new_ref);
  }
</script>

<div class="area1">
  <a class="title" href="/{$lang}"
    ><img src="/bild.png" alt="School Project Logo" /></a
  >

  <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
  {#if !$accessGranted}
    <div>
      <label for="password">{$keys.Password[$lang][0]}:</label>
      <input type="password" bind:value={inputpassword} id="password" />
      <button onclick={checkPassword}>{$keys.Password[$lang][1]}</button>
    </div>
  {/if}

  <!-- Geschützter Bereich, der nur bei korrektem Passwort angezeigt wird -->
  {#if $accessGranted}
    <div class="access">
      <a
        class="download"
        href="/Nachhilfematerial_fuer_fuenfte_Klasse_first_five.pdf"
        download>{$keys.Solution[$lang].download}</a
      >
      <button
        type="button"
        class="logout"
        onclick={logout}
      ><img src="/right-from-bracket-solid.svg" alt="logout" /></button>
    </div>
  {/if}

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
  .transport, .logout {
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
  a.title {
    flex-grow: 1;
    font-weight: 700;
    font-size: xx-large;
    text-decoration: none;
    margin: 20px;
  }
  a:visited {
    color: rgb(0, 0, 0);
  }
</style>
