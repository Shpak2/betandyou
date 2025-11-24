<script setup>
  import Logo from '@/components/ui/Logo.vue';
  import SlotMachine from '@/components/game/SlotMachine.vue';
  import CtaBar from '@/components/ui/CtaBar.vue';

  import imgZeus from '@/assets/images/zeus.webp';


  const emit = defineEmits(['spin'])

  const onSpin = () => {
    emit('spin')
  }
</script>

<template>
  <div class="game-frame">
    <Logo small />

    <div class="game-frame__hero">
      <img :src="imgZeus" alt="Zeus" class="game-frame__hero-image" />
    </div>

    <ClientOnly>
      <CtaBar text="Spin to get a bonus" />
      <SlotMachine @spin="onSpin" />
    </ClientOnly>
  </div>
</template>

<style scoped lang="scss">
  .game-frame {
    position: relative;
    height: 100svh;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    overflow: hidden;
    min-height: vmin(620px);
    @media (max-height: 600px) and (orientation: landscape) {
      min-height: vmin(720px);
    }
    &__hero {
      position: absolute;
      left: 50%;
      top: vmin(80px);
      width: 100%;
      transform: translate(-50%, 120%);
      animation: zeus-enter 0.8s ease-out 1s forwards;
      max-width: vmin(380px);
      @media (max-height: 800px) {
        top: vmin(30px);
      }
      &-image {
        width: 100%;
        height: auto;
        animation: zeus-float 3s ease-in-out infinite;
        will-change: transform;
      }
    }
  }

  @keyframes zeus-enter {
    0% {
      transform: translate(-50%, 120%);
    }

    40% {
      transform: translate(-50%, -3%);
    }

    85% {
      transform: translate(-50%, 0%);
    }
    100% {
      transform: translate(-50%, 0);
    }
  }

  @keyframes zeus-float {
    0%,
    100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(vmin(-6px));
    }
  }
</style>