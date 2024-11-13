<script lang="ts">
  import Header from "$lib/components/Header.svelte";
</script>
<Header/>
<slot></slot>
<style>
    a {
        font-weight: 700;
        font-size: xx-large;
        text-decoration: none;
        margin: 20px;
    }
    a:first-child {
        flex-grow: 1;
    }
    a:visited {
        color: black;
    }
    header {
        display: flex;
    }
</style>




