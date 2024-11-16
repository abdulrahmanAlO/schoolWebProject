<script lang="ts">
  import { goto } from "$app/navigation";
  import { lang } from "$lib/stores/lang.svelte";
  import type { PageData } from "./$types";

  let {data}: {data: PageData} = $props();
  let lectureIds = $derived(Object.keys(data.lectures))
  function changeWindow(location: string) {
    goto("/"+$lang+"/lesson/" + location);
  }

</script>

<div class="center">
  {#each lectureIds as lecture_id}
    <button class="edublock" onclick={() => changeWindow(lecture_id)}
      >{data.lectures[lecture_id].Topic}</button
    >
  {/each}
</div>


<div class="area">
  <div class="circles">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
      <img src="bild.png" alt="circle">
  </div>
</div>



<!-- <div class="card-container">
  <a href="#" class="card">falsh</a>
  <a href="#" class="card1">richig</a>
  <a href="#" class="card2">noch nicht gemacht</a>
</div> -->


<style>
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }



  .area {
    background: linear-gradient(to left, #8f94fb, #ffffff);
    width: 100%;
    height: 100vh;
    position: fixed;
    top: 0;
    z-index: -1;
  }

  .circles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  .circles img {
    position: absolute;
    display: block;
    animation: animate 25s linear infinite;
    bottom: -150px;
    opacity: 0.2;
  }

  .circles img:nth-child(1) {
    left: 25%;
    width: 80px;
    height: 80px;
    animation-delay: 0s;
  }
  .circles img:nth-child(2) {
    left: 10%;
    width: 20px;
    height: 20px;
    animation-delay: 2s;
    animation-duration: 12s;
  }
  .circles img:nth-child(3) {
    left: 70%;
    width: 20px;
    height: 20px;
    animation-delay: 4s;
  }
  .circles img:nth-child(4) {
    left: 40%;
    width: 60px;
    height: 60px;
    animation-delay: 0s;
    animation-duration: 18s;
  }
  .circles img:nth-child(5) {
    left: 65%;
    width: 20px;
    height: 20px;
    animation-delay: 0s;
  }
  .circles img:nth-child(6) {
    left: 75%;
    width: 110px;
    height: 110px;
    animation-delay: 3s;
  }
  .circles img:nth-child(7) {
    left: 35%;
    width: 150px;
    height: 150px;
    animation-delay: 7s;
  }
  .circles img:nth-child(8) {
    left: 50%;
    width: 25px;
    height: 25px;
    animation-delay: 15s;
    animation-duration: 45s;
  }
  .circles img:nth-child(9) {
    left: 20%;
    width: 15px;
    height: 15px;
    animation-delay: 2s;
    animation-duration: 35s;
  }
  .circles img:nth-child(10) {
    left: 85%;
    width: 150px;
    height: 150px;
    animation-delay: 0s;
    animation-duration: 11s;
  }

  @keyframes animate {
    0% {
      transform: translateY(0) rotate(0deg);
      opacity: 1;
      border-radius: 0;
    }
    100% {
      transform: translateY(-1000px) rotate(720deg);
      opacity: 0;
      border-radius: 50%;
    }
  }

  /* Card styles */
  .card-container {
    display: flex;
    gap: 2em;
    z-index: 1;
    position: relative;
  }

  .card {
    margin: 2em;
    font-size: 2em;
    box-shadow: 0 0 3px black;
    padding: 3em;
    border-radius: 10%;
    background-color: rgba(206, 243, 113, 0.1);
    transition: box-shadow 0.2s;
  }

  .card:hover {
    animation: box-shadow-pulse 2s infinite;
  }

  @keyframes box-shadow-pulse {
    0% {
      box-shadow: 0 0 0em rgb(255, 0, 0);
    }
    50% {
      box-shadow: 0 0 3em rgb(245, 26, 26);
    }
    100% {
      box-shadow: 0 0 0em rgb(255, 0, 0);
    }
  }

  .card1 {
    margin: 2em;
    font-size: 2em;
    box-shadow: 0 0 3px black;
    padding: 3em;
    border-radius: 10%;
    background-color: rgba(206, 243, 113, 0.1);
    transition: box-shadow 0.2s;
  }

  .card1:hover {
    animation: box-shadow-pulse1 2s infinite;
  }

  @keyframes box-shadow-pulse1 {
    0% {
      box-shadow: 0 0 0em rgb(56, 255, 0);
    }
    50% {
      box-shadow: 0 0 3em rgb(56, 255, 0);
    }
    100% {
      box-shadow: 0 0 0em rgb(56, 255, 0);
    }
  }

  .card2 {
    margin: 2em;
    font-size: 2em;
    box-shadow: 0 0 3px black;
    padding: 3em;
    border-radius: 10%;
    background-color: rgba(206, 243, 113, 0.1);
    transition: box-shadow 0.2s;
  }

  .card2:hover {
    animation: box-shadow-pulse2 2s infinite;
  }

  @keyframes box-shadow-pulse2 {
    0% {
      box-shadow: 0 0 0em rgb(255, 255, 255);
    }
    50% {
      box-shadow: 0 0 3em rgb(255, 255, 255);
    }
    100% {
      box-shadow: 0 0 0em rgb(255, 255, 255);
    }
  }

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

  .center {
    display: flex;
    justify-content: center;
    gap: 10px;
    z-index: 1;
  }

  button.edublock {
    padding: 20px;
    background-color: cornflowerblue;
    cursor: pointer;
    animation: myAnimation 1s forwards;
    color: white;
    font-size: 1.2em;
    border: none;
    border-radius: 8px;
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

  div.center {
    margin-top: 13em;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 10px;
  }
  button.edublock {
    border: 0;
    cursor: pointer;
    border-radius: 6px;
    font-weight: bold;
    box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.2);
    color: white;

    padding: 20px;
    padding-top: 40px;
    padding-bottom: 40px;

    width: 20em;
    height: 7em;

    background-color: cornflowerblue;
    cursor: pointer;
    font-size: larger;
  }
</style>
