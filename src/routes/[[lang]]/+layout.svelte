<script lang="ts">
  import Header from "$lib/components/Header.svelte";
  import type { Snippet } from "svelte";
  import type { LayoutData } from "./$types";
  let {data, children}: {data: LayoutData, children: Snippet} = $props()
</script>
<Header keys={data.keys}/>
{@render children()}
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




