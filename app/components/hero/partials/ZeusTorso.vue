<script setup>
</script>

<template>
  <div class="zeus zeus-torso">
    <div class="zeus zeus-torso__shoulder">
    </div>
    <div class="zeus zeus-torso__shoulder-shadow"></div>
  </div>
</template>

<style scoped lang="scss">
  .zeus-torso {
    background-position: -732px -136px;
    width: 154px;
    height: 200px;
    position: absolute;
    top: 100px;
    left: 73px;
    &__shoulder {
      background-position: -1278px -140px;
      width: 120px;
      height: 94px;
      top: 17px;
      left: 78px;
      transform: rotate(6deg);
      transform-origin: center left;
      z-index: 1;
      &-shadow {
        background-position: -1767px -1167px;
        width: 29px;
        height: 20px;
        top: 72px;
        left: 166px;
      }
    }
  }
</style>