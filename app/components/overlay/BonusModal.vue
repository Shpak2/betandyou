<script setup>
  import BonusCard from '@/components/overlay/BonusCard.vue';
</script>

<template>
  <div class="modal-backdrop">
    <BonusCard />
  </div>
</template>

<style scoped lang="scss">
  .modal-backdrop {
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    height: 100svh;
    background-color: $bg-backdrop;
    backdrop-filter: blur(21px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10;
    transform-origin: center;
    animation: backdrop-enter 0.4s ease-out forwards;
  }

  @keyframes backdrop-enter {
    0% {
      opacity: 0;
      transform: scale(2);
      backdrop-filter: blur(50px);
    }
    100% {
      opacity: 1;
      transform: scale(1);
      backdrop-filter: blur(21px);
    }
  }
</style>