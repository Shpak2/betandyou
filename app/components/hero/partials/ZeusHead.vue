<script setup>
</script>

<template>
  <div class="zeus zeus-head">
    <div class="zeus zeus-head__beard"></div>
    <div class="zeus zeus-head__mustache-left"></div>
    <div class="zeus zeus-head__mustache-right"></div>
    <div class="zeus zeus-head__eye-left"></div>
    <div class="zeus zeus-head__eye-right"></div>
    <div class="zeus zeus-head__crown"></div>
    <div class="zeus zeus-head__hair"></div>
  </div>
</template>

<style scoped lang="scss">
  .zeus-head {
    background-position: -1899px -85px;
    width: 67px;
    height: 62px;
    top: 100px;
    left: 79px;
    transform: rotate(94deg);
    transform-origin: right center;
    &__hair {
      background-position: -1855px -817px;
      width: 89px;
      height: 127px;
      top: -7px;
      left: -7px;
      transform: rotate(349deg);
      transform-origin: center left;
    }
    &__beard {
      background-position: -940px -25px;
      width: 84px;
      height: 94px;
      top: -14px;
      left: 30px;
      transform: rotate(352deg);
      transform-origin: center left;
    }
    &__crown {
      background-position: -799px -347px;
      width: 86px;
      height: 45px;
      top: 11px;
      left: -39px;
      transform: rotate(271deg) scale(0.82);
      transform-origin: center center;
      z-index: 40;
    }
    &__mustache {
      &-left {
        background-position: -1014px -353px;
        width: 29px;
        height: 36px;
        top: 8px;
        left: 60px;
        transform: rotate(237deg);
        transform-origin: center left;
        z-index: 0;
      }
      &-right {
        background-position: -1014px -353px;
        width: 29px;
        height: 36px;
        top: 17px;
        left: 60px;
        transform: rotate(282deg) scale(-1, 1);
        transform-origin: center left;
        z-index: 2;
      }
    }
    &__eye {
      &-left {
        background-position: -863px -336px;
        width: 17px;
        height: 10px;
        top: 23px;
        left: 27px;
        transform: rotate(266deg);
        transform-origin: center left;
        z-index: 0;
      }
      &-right {
        background-position: -863px -336px;
        width: 17px;
        height: 10px;
        top: 33px;
        left: 28px;
        transform: rotate(266deg) scale(-1, 1);
        transform-origin: center left;
        z-index: 0;
      }
    }

  }
</style>