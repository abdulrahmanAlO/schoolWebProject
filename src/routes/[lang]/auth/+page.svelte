<script lang="ts">
  import { goto } from "$app/navigation";
  import {
    parent_authenticated,
    teacher_authenticated,
  } from "$lib/stores/Authentification.svelte";
  import { keys, lang } from "$lib/stores/lang.svelte";
  import { faEye } from "@fortawesome/free-solid-svg-icons";
  import { faEyeSlash } from "@fortawesome/free-solid-svg-icons";
  import { FontAwesomeIcon } from "@fortawesome/svelte-fontawesome";

  let username = "";
  let password = "";
  let error = "";

  const handleLogin = async () => {
    if (username && password) {
      const response: null | { message: "parent" | "teacher" } = await fetch(
        "/api/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password }),
        }
      ).then((r) => r.json());
      if (response?.message == "parent") {
        goto(`/${$lang}`);
        $parent_authenticated = true; // Redirect to teacher dashboard
      } else if (response?.message == "teacher") {
        goto(`/${$lang}`);
        $teacher_authenticated = true;
      } else {
        error = "Invalid credentials. Please try again.";
      }
    } else {
      error = "Please fill out all fields.";
    }
  };

  let select: "teacher" | "parent" = "teacher";
  let password_visible = false;
</script>

<div class="login-container">
  <h2>Login</h2>
  <div class="switch">
    <button
      onclick={() => (select = "teacher")}
      class:selected={select == "teacher"}
      class="teacher">{$keys["Login"][$lang]["teacher"]}</button
    >
    <button
      onclick={() => (select = "parent")}
      class:selected={select == "parent"}
      class="parent">{$keys["Login"][$lang]["parent"]}</button
    >
  </div>

  <!-- Input Fields -->
  <div class="inputs">
    <input type="text" bind:value={username} placeholder="Email or Username" />
    <input
      type={password_visible ? "text" : "password"}
      bind:value={password}
      placeholder="Password"
    />
    <button onclick={() => (password_visible = !password_visible)}>
      {#if password_visible}
        <FontAwesomeIcon icon={faEyeSlash}></FontAwesomeIcon>
      {:else}
        <FontAwesomeIcon icon={faEye}></FontAwesomeIcon>
      {/if}
    </button>
  </div>

  <!-- Error Message -->
  {#if error}
    <p class="error">{error}</p>
  {/if}

  <!-- Submit Button -->
  <button onclick={handleLogin}>Login</button>
</div>

<style>
  div.inputs {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5em;
  }
  div.inputs > button {
    width: min-content;
  }
  div.switch {
    display: flex;
  }
  button.selected {
    background-color: #1361b4;
  }
  button.teacher {
    border-radius: 1em 0 0 1em;
  }
  button.parent {
    border-radius: 0 1em 1em 0;
  }
  .login-container {
    width: 20%;
    margin: 2em auto;
    border-radius: 1em;
    padding: 0.25em 4em 1em 4em;
    border-radius: 5px;
    text-align: center;
    background-color: white;
  }
  input {
    max-width: fit-content;
    width: 100%;
    padding: 10px;
    margin: 10px 0;
    border-radius: 5px;
    border: 1px solid #ccc;
  }
  button {
    width: 100%;
    padding: 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
  }
  button:hover {
    background-color: #0056b3;
  }
  .error {
    color: red;
    font-size: 14px;
    margin-top: 10px;
  }
  h2 {
    margin-bottom: 20px;
  }
</style>
