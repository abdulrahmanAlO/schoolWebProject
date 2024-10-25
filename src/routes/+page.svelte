<script lang="ts">
  import { goto } from "$app/navigation";
  import type { PageData } from "./$types";

  export let data: PageData;
  function changeWindow(location: string) {
    goto("/" + location);
  }
</script>

<h1>School Project</h1>
<div class="center">
  {#each data.lectures as lesson}
    <button class="edublock" on:click={() => changeWindow(lesson)}
      >{lesson}</button
    >
  {/each}
</div>

<div class="Module-List">
  <ol>
    <li><a href="#">math</a></li>
    <li><a href="#">physik</a> </li>
    <li><a href="#">informatik</a> </li>
    <li><a href="#">chemie</a> </li>
  </ol>
</div>

<style>
  a {
    text-decoration: none;
    color: grey; 
  }

  .Module-List {
    margin-top: 2em;
    display: flex;
    justify-content: center;
    flex-direction: row;
    align-items: center;
    animation: myAnimation 1s forwards;
    height: 100px;
    width: 50%;
    margin-left: 25%;
    border-radius: 2em;
  }
  li {
    
    list-style: none;
    padding: 20px;
    display: inline;
    font-size: 20px;
  }

  li:hover {
    list-style: none;
    padding: 20px;
    display: inline;
    transition: all 100ms;
    font-size: 3em;
  }

  div.center {
    display: flex;
    justify-content: center;
    gap: 10px;
  }
  button.edublock {
    padding: 20px;
    background-color: cornflowerblue;
    cursor: pointer;
    animation: myAnimation 1s forwards;
  }

  @keyframes myAnimation {
    0% {
      transform: scale(1);
      transform: translateY(3em);
      box-shadow: 0 0 0px;
    }
    100% {
      transform: scale(1.2);
      transform: translateY(-3em);
      box-shadow: 0 0 20px;
    }
  }
</style>
