<script setup>
  import ZeusLightning from '@/components/hero/partials/ZeusLightning.vue'

  import { ref, onMounted } from 'vue'

  const arm = ref(null)
  const { $gsap } = useNuxtApp()

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
      yoyo: true,
    })

    tl.to(arm.value, {
      rotation: 93,
      y: -2,
      duration: 0.9,
      ease: 'sine.inOut',
    }).to(arm.value, {
      rotation: 90,
      y: 1,
      duration: 0.9,
      ease: 'sine.inOut',
    })
  })
</script>

<template>
  <div ref="arm" class="zeus zeus-arm__left">
    <div class="zeus zeus-arm__left-hand"></div>
    <ZeusLightning />
  </div>
</template>

<style scoped lang="scss">
  .zeus-arm__left {
    background-position: -1686px -204px;
    width: 162px;
    height: 79px;
    top: 86px;
    left: 200px;
    transform: rotate(91deg);
    transform-origin: bottom left;
    &-hand {
      background-position: -321px -719px;
      width: 54px;
      height: 36px;
      top: -7px;
      left: 147px;
      transform: rotate(8deg);
      transform-origin: center left;
    }

  }
</style>