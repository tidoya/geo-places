<template>
  <div class="about">
    <div class="container about__inner">
      <section class="about__profile">
        <h1 class="about__name">{{ aboutProfile.name }}</h1>
        <p class="about__role">{{ aboutProfile.role }}</p>
        <p class="about__description">{{ aboutProfile.description }}</p>
        <ul class="about__contacts">
          <li v-for="contact in aboutProfile.contacts" :key="contact.label">
            <a v-if="contact.href" :href="contact.href">{{ contact.label }} · {{ contact.value }}</a>
            <span v-else>{{ contact.label }} · {{ contact.value }}</span>
          </li>
        </ul>
      </section>

      <section class="about__skills">
        <h2 class="about__section-title">Скиллы</h2>
        <div v-for="group in aboutProfile.skillGroups" :key="group.title" class="skill-group">
          <h3 class="skill-group__title">{{ group.title }}</h3>
          <ul class="skill-group__list">
            <li v-for="skill in group.skills" :key="skill.name" class="skill-group__item">
              <span class="skill-group__name">{{ skill.name }}</span>
              <span class="skill-group__level">{{ skill.level }}</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { aboutProfile } from '@/helpers/about';
</script>

<style scoped>
.about__inner {
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding-top: 24px;
  max-width: 760px;
}

.about__name {
  margin: 0;
  font-size: 32px;
}

.about__role {
  margin: 4px 0 12px;
  color: #1f6feb;
  font-weight: 600;
}

.about__description {
  margin: 0 0 16px;
  line-height: 1.6;
}

.about__contacts {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
}

.about__contacts a {
  color: inherit;
  text-decoration: none;
}

.about__contacts a:hover {
  text-decoration: underline;
}

.about__section-title {
  margin: 0 0 16px;
  font-size: 22px;
}

.skill-group {
  margin-bottom: 20px;
}

.skill-group__title {
  margin: 0 0 8px;
  font-size: 16px;
  color: rgba(128, 128, 128, 0.9);
}

.skill-group__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-group__item {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 6px 12px;
  border: 1px solid rgba(128, 128, 128, 0.25);
  border-radius: 8px;
  font-size: 14px;
}

.skill-group__name {
  font-weight: 600;
}

.skill-group__level {
  color: rgba(128, 128, 128, 0.8);
}
</style>
