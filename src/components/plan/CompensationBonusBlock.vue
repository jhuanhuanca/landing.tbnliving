<script setup>
defineProps({
  bonus: { type: Object, required: true },
})
</script>

<template>
  <article class="tbn-plan-bonus">
    <div class="tbn-plan-bonus__head">
      <span class="blurb-minimal__icon tbn-plan-bonus__icon">
        <span class="icon" :class="bonus.icon"></span>
      </span>
      <div>
        <span class="tbn-plan-bonus__tag">{{ bonus.tag }}</span>
        <h3 class="tbn-plan-bonus__title">{{ bonus.title }}</h3>
      </div>
    </div>

    <p class="tbn-plan-bonus__summary">{{ bonus.summary }}</p>

    <ul class="tbn-plan-bonus__list">
      <li v-for="item in bonus.bullets" :key="item">{{ item }}</li>
    </ul>

    <aside v-if="bonus.example" class="tbn-plan-bonus__example">
      <h6>{{ bonus.example.title }}</h6>
      <p v-for="line in bonus.example.lines" :key="line">{{ line }}</p>
      <p v-if="bonus.example.note" class="tbn-plan-bonus__note">{{ bonus.example.note }}</p>
    </aside>
  </article>
</template>
