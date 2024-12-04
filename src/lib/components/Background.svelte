<div class="area">
  <div class="circles">
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
    <img src="bild.png" alt="circle" />
  </div>
</div>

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
    width: 110px;
    height: 115px;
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
    left: 10%;
    width: 150px;
    height: 150px;
    animation-delay: 0s;
    animation-duration: 8s;
  }
  .circles img:nth-child(11) {
    left: 90%;
    width: 60px;
    height: 60px;
    animation-delay: 0s;
    animation-duration: 12s;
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
      border-radius: 80%;
    }
  }
</style>
