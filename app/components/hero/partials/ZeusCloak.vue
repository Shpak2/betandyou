<script setup>
  import { ref, onMounted } from 'vue'

  const { $gsap } = useNuxtApp()
  const cloakBack = ref(null)

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
      yoyo: true,
    })

    tl.to(cloakBack.value, {
      rotation: 4,
      duration: 0.9,
      ease: 'sine.inOut',
    }).to(cloakBack.value, {
      rotation: 0,
      duration: 0.9,
      ease: 'sine.inOut',
    })

  })
</script>

<template>
  <div ref="cloakBack" class="zeus zeus-cloak__back">
    <div class="zeus zeus-clothes__right"></div>
  </div>
</template>

<style scoped lang="scss">
  .zeus-cloak__back {
    background-position: 0px -1075px;
    width: 315px;
    height: 339px;
    top: 275px;
    left: 43px;
    transform: rotate(2deg);
    transform-origin: 20% top;
  }
  .zeus-clothes {
    &__right {
      background-position: 0px -17px;
      width: 277px;
      height: 71px;
      top: 5px;
      left: 70px;
      transform: rotate(91deg);
      transform-origin: left top;
    }
  }
</style>