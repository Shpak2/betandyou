<script setup>
  import { ref, onMounted } from 'vue'

  const arm = ref(null)
  const { $gsap } = useNuxtApp()

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
      yoyo: true,
    })

    tl.to(arm.value, {
      rotation: 90,
      y: 1,
      duration: 0.9,
      ease: 'sine.inOut',
    }).to(arm.value, {
      rotation: 93,
      y: -2,
      duration: 0.9,
      ease: 'sine.inOut',
    })
  })
</script>

<template>
  <div ref="arm" class="zeus zeus-arm__right">
    <div class="zeus zeus-arm__right-hand"></div>
  </div>
</template>

<style scoped lang="scss">
  .zeus-arm__right {
    background-position: -411px -5px;
    width: 191px;
    height: 80px;
    transform-origin: left top;
    transform: rotate(91deg);
    top: 139px;
    left: 94px;
    &-hand {
      background-position: -377px -720px;
      width: 52px;
      height: 36px;
      top: 46px;
      left: 184px;
      transform: rotate(355deg);
      transform-origin: left center;
    }
  }
</style>