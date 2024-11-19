<script lang="ts">
  let { result = $bindable() }: { result: number[] } = $props();
</script>

<div class="main">
  <div class="part">
    <input bind:value={result[0]} />
    <div class="ghost">
      {result[0]}
    </div>
  </div>
  <div class="seperator">

  </div>
  <div class="part">
    <input bind:value={result[1]} />
    <div class="ghost">
      {result[1]}
    </div>
  </div>
</div>

<style>
  *{
    align-content: center;
  }
  div.main {
    display: flex;
    flex-direction: column;
    width: fit-content;
    align-items: center;
    padding: 1em;
  }
  div.part {
    width: min-content;
  }
  div.seperator {
    margin-top: 0.5em;
    margin-bottom: 0.5em;
    width: 100%;
    border-width: 1px;
    border-style: solid;
    border-color: rgb(255, 0, 0), 0, 0;
    border-top: 0px;
    border-right: 0px;
    border-left: 0px;
  }
  input {
    width: 100%;
    padding: 0;
  }
  div.ghost {
    visibility: hidden;
    height: 0px;
  }
</style>
