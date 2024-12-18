<script module lang="ts">
  export type content_type = {
    unique_key: string | number;
    display_content: string | number;
  };
  export type content_container = (content_type & {
    sub_contents?: content_type[];
  })[];
  export type input_content_type = content_type & {
    category_unique_key?: number;
  };
</script>

<script lang="ts">
  import Edublock from "./Edublock.svelte";
  import { edit_mode } from "$lib/stores/Authentification.svelte";

  let data: {
    clickAction: (arg: string | number) => void;
    changeWindowToForm: () => void;
    content: input_content_type[];
    categorize?: content_type[];
  } = $props();
  let categorized_content: { [key: string | number]: content_type[] } = {};
  let content: content_container = $derived(
    formContent(data.content, data.categorize)
  );
  function formContent(
    content: typeof data.content,
    categorize: typeof data.categorize
  ) {
    if (!categorize) {
      return content;
    }
    let final_content: content_container = [];
    categorized_content = {};

    content.forEach((value) => {
      if (value.category_unique_key) {
        if (categorized_content[value.category_unique_key]) {
          categorized_content[value.category_unique_key].push(value);
        } else {
          categorized_content[value.category_unique_key] = [value];
        }
      } else {
        final_content.push(value);
      }
    });
    categorize.forEach((value) => {
      if (categorized_content[value.unique_key]) {
        final_content.push({
          display_content: value.display_content,
          unique_key: value.unique_key,
          sub_contents: categorized_content[value.unique_key],
        });
      }
    });
    console.log(final_content);

    return final_content.sort((a, b) =>
      a.display_content < b.display_content
        ? -1
        : a.display_content == b.display_content
          ? 0
          : 1
    );
  }
</script>

<div>
  <div class="center">
    {#each content as c, i}
      {#key c.display_content}
        {#if c.sub_contents}
          {#each c.sub_contents as sub_content}
            <Edublock
              click={() => data.clickAction(sub_content.unique_key)}
              display={sub_content.display_content}
              title={c.display_content}
            ></Edublock>
          {/each}
        {:else}
          <Edublock
            click={() => data.clickAction(c.unique_key)}
            display={c.display_content}
          ></Edublock>
        {/if}
      {/key}
    {/each}
  </div>
  {#if $edit_mode == "create"}
    <Edublock display="+" click={() => data.changeWindowToForm()}></Edublock>
  {/if}
</div>

<style>
  div.center {
    background-color: transparent;
    margin: 5em 0em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
    /* animation: aasba 2s forwards; */
    will-change: transform, box-shadow;
    backface-visibility: hidden;
  }
  @keyframes aasba {
    0% {
      transform: scale(1);
      transform: translateY(3em);
      box-shadow: none;
    }
    100% {
      transform: scale(1.2);
      transform: translateY(-3em);
      box-shadow: none;
    }
  }

  @keyframes box-shadow {
    0% {
      box-shadow: 0 0 0px rgb(0, 0, 0);
    }
    100% {
      box-shadow: 0 0 2em rgb(0, 0, 0);
    }
  }
</style>
