<script setup lang="ts">
import { ArrowRight, Check, Clock3, Play, Search } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { courses, imageUrl } from '../data/studio'

const router = useRouter()
const selected = ref('全部课程')
const query = ref('')
const categories = ['全部课程', '入门基础', '提示词', '镜头语言', '后期制作']
const visibleCourses = computed(() => courses.filter((course) => (selected.value === '全部课程' || course.category === selected.value) && `${course.title} ${course.subtitle}`.includes(query.value.trim())))
const activeCourse = ref(1)
function startCourse(id: number) {
  activeCourse.value = id
  const course = courses.find((item) => item.id === id)
  window.alert(`已打开「${course?.title}」\n\n演示课程即将开始，正式版将提供分步视频与练习。`)
}
</script>

<template>
  <div class="content-page">
    <div class="eyebrow"><span class="eyebrow-line"></span>THE FILM SCHOOL <span class="eyebrow-number">CHAPTER 01</span></div>
    <div class="page-title-row"><div><h1 class="page-title">学习中心<em>。</em></h1><p class="page-subtitle">从第一个镜头开始，把想象变成故事。</p></div><div class="learning-progress"><span>YOUR PROGRESS</span><strong>01 <small>/ 30 lessons</small></strong><div class="progress-line"><i></i></div></div></div>
    <section class="learning-banner"><img :src="imageUrl('sunset')" alt="原创西部边境落日片场" /><div class="learning-banner-shade"></div><div class="learning-banner-content"><span class="banner-kicker">START HERE · EPISODE 01</span><h2>没有基础，<br />就是最好的开始。</h2><p>每节课只需 5 分钟。今天，先学会看一个镜头。</p><button class="button button-cream" @click="startCourse(1)"><Play :size="14" fill="currentColor" /> 继续学习 <ArrowRight :size="15" /></button></div><span class="banner-index">I.</span><span class="banner-film-label">THE BEGINNING OF SOMETHING</span></section>
    <div class="course-toolbar"><div class="filter-tabs"><button v-for="category in categories" :key="category" :class="{ selected: selected === category }" @click="selected = category">{{ category }}</button></div><label class="search-field"><Search :size="16" /><input v-model="query" placeholder="寻找一门课" /></label></div>
    <div class="learning-course-grid"><article v-for="course in visibleCourses" :key="course.id" class="learning-card"><div class="learning-image"><img :src="imageUrl(course.image, 700)" :alt="course.title" /><span>{{ course.level }}</span><button @click="startCourse(course.id)" aria-label="开始课程"><Play :size="15" fill="currentColor" /></button></div><div class="learning-card-copy"><div class="learning-card-meta"><span>{{ course.category }}</span><span><Clock3 :size="13" /> {{ course.duration }}</span></div><h3>{{ course.title }}</h3><p>{{ course.subtitle }}</p><div class="learning-card-footer"><span v-if="course.progress" class="in-progress"><i></i> 学习中 · {{ course.progress }}/{{ course.lessons }} 节</span><span v-else>{{ course.lessons }} 节课程</span><button @click="startCourse(course.id)">{{ course.progress ? '继续' : '开始学习' }} <ArrowRight :size="14" /></button></div></div></article><div v-if="!visibleCourses.length" class="empty-state">没有找到这门课，试试其他关键词。</div></div>
    <div class="learning-note"><span><Check :size="15" /></span><p><strong>为零基础设计</strong> · 没有复杂术语，每节课都有能立刻上手的小练习。</p><button @click="router.push('/lab')">边学边做 <ArrowRight :size="14" /></button></div>
  </div>
</template>
