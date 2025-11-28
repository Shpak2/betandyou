<script setup>
  import { ref, onMounted } from 'vue'

  const lightning = ref(null)
  const { $gsap } = useNuxtApp()

  const lightnings = [
    {
      bg: '-1175px -255px',
      top: '-127px',
      left: '-21px',
      transform: 'rotate(10deg)',
      with: '294px',
      height: '190px',
    },
    {
      bg: '-983px -924px',
      top: '-128px',
      left: '-30px',
      transform: 'rotate(10deg)',
      with: '294px',
      height: '190px',
    },
    {
      bg: '-836px -413px',
      top: '-207px',
      left: '282px',
      transform: 'rotate(280deg)',
      with: '191px',
      height: '322px',
    },
    {
      bg: '-385px -85px',
      top: '-150px',
      left: '-40px',
      transform: 'rotate(10deg)',
      with: '308px',
      height: '234px',
    },
    {
      bg: '2px -88px',
      top: '-161px',
      left: '-59px',
      transform: 'rotate(10deg)',
      with: '336px',
      height: '224px',
    },
  ]

  onMounted(() => {
    const tl = $gsap.timeline({
      repeat: -1,
    })

    lightnings.forEach((frame) => {
      tl.set(lightning.value, {
        backgroundPosition: frame.bg,
        top: frame.top,
        left: frame.left,
        transform: frame.transform,
        width: frame.with,
        height: frame.height,
      })

      tl.to({}, { duration: 0.1 })
    })
  })

</script>

<template>
  <div ref="lightning" class="zeus zeus-lightning"></div>
</template>

<style scoped lang="scss">
  .zeus-lightning {
    background-position: -1175px -255px;
    width: 294px;
    height: 190px;
    top: -127px;
    left: -21px;
    transform: rotate(10deg);
    transform-origin: bottom left;
  }
</style>