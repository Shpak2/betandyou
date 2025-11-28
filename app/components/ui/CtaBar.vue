<script setup>
const props = defineProps({
  text: {
    type: String,
    required: true
  }
})

const letters = props.text.split("")
</script>

<template>
  <div class="cta-bar">
    <p class="cta-bar__text">
      <span
        v-for="(letter, index) in letters"
        :key="index"
        class="letter"
        :style="{ '--i': index }"
      >
        {{ letter === ' ' ? '\u00A0' : letter }}
      </span>
    </p>
  </div>
</template>

<style scoped lang="scss">
  .cta-bar {
    margin-top: auto;
    background: $bg-cta-bar;
    z-index: 1;
    width: fit-content;
    padding: vmin(17px) vmin(24px);
    font-weight: 800;
    font-size: vmin(16px);
    line-height: 1;
    text-transform: uppercase;
    box-shadow: 0px 0px vmin(10.88px) 0px $bg-cta-shadow;
    transform: translateY(vmin(700px));
    animation: bar-enter 0.8s ease-out 0.8s forwards;
    @include respond(lg) {
      padding: 17px 24px;
      margin: 0 auto 8vh;
      font-size: 32px;
      justify-self: center;
    }
    &__text {
      margin: 0;
      overflow: hidden;
      & .letter {
        display: inline-block;
        opacity: 0;
        transform: translateY(vmin(15px));
        animation-name: letter-enter;
        animation-duration: 0.35s;
        animation-timing-function: ease-out;
        animation-fill-mode: forwards;
        animation-delay: calc(1.2s + var(--i) * 0.02s);
      }
    }
  }

  @keyframes bar-enter {
    0% {
      transform: translate(0, vmin(700px));
    }

    40% {
      transform: translate(0, -3%);
    }

    85% {
      transform: translate(0, vmin(32px));
    }
    100% {
      transform: translate(0, vmin(32px));
    }
  }
  @keyframes letter-enter {
    0% {
      transform: translate(0, vmin(15px));
      opacity: 0;
    }

    40% {
      transform: translate(0, vmin(-3px));
      opacity: 1;
    }
    100%, 85% {
      transform: translate(0, 0);
      opacity: 1;
    }
  }
</style>