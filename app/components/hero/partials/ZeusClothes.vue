<script setup>
  import { ref, onMounted } from 'vue'

  const { $gsap } = useNuxtApp()
  const clothesPartMain = ref(null)

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
      yoyo: true,
    })

    tl.to(clothesPartMain.value, {
      rotate: 93,
      duration: 0.9,
      ease: 'sine.inOut',
    }).to(clothesPartMain.value, {
      rotate: 88,
      duration: 0.9,
      ease: 'sine.inOut',
    })

  })
</script>

<template>
  <div class="zeus zeus-clothes__underpants"></div>
  <div ref="clothesPartMain" class="zeus zeus-clothes__main"></div>
  <div class="zeus zeus-clothes__torso"></div>
  <div class="zeus zeus-clothes__belt"></div>
</template>

<style scoped lang="scss">
  .zeus-clothes {
    &__main {
      background-position: -683px -928px;
      width: 273px;
      height: 220px;
      top: 168px;
      left: 208px;
      transform: rotate(90deg);
      transform-origin: center left;
      z-index: 20;
    }
    &__underpants {
      background-position: -887px -121px;
      width: 144px;
      height: 88px;
      top: 298px;
      left: 73px;
      transform: rotate(0deg);
      transform-origin: center top;
      z-index: 10;
    }
    &__belt {
      background-position: -279px -2px;
      width: 130px;
      height: 82px;
      top: 261px;
      left: 84px;
      transform: rotate(359deg);
      transform-origin: center top;
      z-index: 30;
    }
    &__torso {
      background-position: -1155px -117px;
      width: 116px;
      height: 119px;
      top: 183px;
      left: 92px;
      transform: rotate(0deg);
      transform-origin: top center;
    }
  }
</style>