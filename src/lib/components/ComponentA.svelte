<script lang="ts">
  import { browser } from "$app/environment";

  if (browser) {
    setTimeout(() => {
      let el = document.getElementById("test");
      console.log(el);

      el?.style.setProperty("font-weight", "800");
    });
  }
</script>

<div id="test">Text</div>

<style>
  #test {
    color: red;
  }
</style>
