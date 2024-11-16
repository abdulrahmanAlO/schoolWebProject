<script lang="ts">
  import { goto } from "$app/navigation";
  import { accessGranted, password } from "$lib/stores/Authentification.svelte";
  import { lang } from "$lib/stores/lang.svelte";
  let inputpassword = "";
  let { keys }: {keys: keys} = $props();
  function checkPassword() {
    if (inputpassword === $password) {
      $accessGranted = true; // Zugriff gewähren, wenn das Passwort korrekt ist
    } else {
      alert("Falsches Passwort!"); // Warnung bei falschem Passwort
      $accessGranted = false;
    }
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

<div>
  <a class="title" href="/{$lang}">School Project</a>

  <!-- Eingabefeld und Schaltfläche zur Passwortprüfung -->
  {#if !$accessGranted}
    <div>
      <label for="password">{keys.password[$lang][0]}:</label>
      <input type="password" bind:value={inputpassword} id="password" />
      <button onclick={checkPassword}>{keys.password[$lang][1]}</button>
    </div>
  {/if}

  <!-- Geschützter Bereich, der nur bei korrektem Passwort angezeigt wird -->
  {#if $accessGranted}
    <div>
        <a class="download" href="/Nachhilfematerial_fuer_fuenfte_Klasse_first_five.pdf" download
          >{keys.solutions[$lang]}</a
        >
    </div>
  {/if}

  <table>
    <tbody>
      <tr>
        <td>
          <button onclick={() => change_language("de")}
            ><img src="/ger.png" alt="de" /></button
          >
        </td>
        <td>
          <button onclick={() => change_language("en")}
            ><img src="/en.png" alt="en" /></button
          >
        </td>
      </tr>
    </tbody>
  </table>
</div>

<style>
  img {
    object-fit: contain;
    height: 2em;
    width: 2em;
    justify-content: right;
  }
  img.selected {
    background-color: black;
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
    color: black;
  }
  header {
  }
</style>
