<script setup lang="ts">
import { ArrowDown, ArrowRight, ArrowUpRight, Play, Sparkles, Star } from 'lucide-vue-next'
import { useRouter } from 'vue-router'
import { cases, courses, imageUrl } from '../data/studio'

const router = useRouter()
</script>

<template>
  <div class="home-page">
    <section class="hero-film">
      <img class="hero-image" :src="imageUrl('sunset')" alt="原创西部边境小镇与荒漠公路的日落场景" />
      <div class="hero-vignette"></div><div class="hero-sprocket sprocket-left">▥</div><div class="hero-sprocket sprocket-right">▥</div>
      <div class="hero-content">
        <div class="eyebrow light-eyebrow"><span class="eyebrow-line"></span>WELCOME TO THE BACKLOT <span class="eyebrow-number">Nº 001</span></div>
        <h1>故事，从<br /><em>第一帧</em>开始。</h1>
        <p class="hero-copy">每个人心里，都住着一位导演。<br />这里是你的片场，来拍一部属于自己的电影。</p>
        <div class="hero-actions"><button class="button button-cream" @click="router.push('/learn')">从零开始学习 <ArrowRight :size="16" /></button><button class="hero-play" @click="router.push('/archive')"><span><Play :size="14" fill="currentColor" /></span> 看看别人拍了什么</button></div>
      </div>
      <div class="hero-stamp">A.I.<br /><span>STORY<br />TELLER</span></div>
      <div class="hero-meta"><span>35° 41′ N &nbsp; 117° 50′ W</span><span>FRAME 001 · WIDE OPEN</span></div>
      <div class="film-edge"><span>FRAME 01</span><span>● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ● &nbsp; ●</span><span>24 FPS</span></div>
    </section>

    <section class="intro-strip">
      <div class="intro-label">A NEW KIND OF<br />FILM SCHOOL <span>✳</span></div>
      <p>不需要昂贵的设备，不需要电影学院的门票。<strong>只要一个故事，和一点点好奇。</strong></p>
      <button class="text-link" @click="router.push('/learn')">认识片场 <ArrowUpRight :size="15" /></button>
    </section>

    <section class="section-block">
      <div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span>YOUR FIRST TAKE <span class="eyebrow-number">01 / LEARN</span></div><h2>先学会 <em>看。</em></h2></div><button class="text-link" @click="router.push('/learn')">全部课程 <ArrowRight :size="15" /></button></div>
      <div class="course-row">
        <article v-for="course in courses.slice(0, 3)" :key="course.id" class="course-card" @click="router.push('/learn')">
          <div class="course-image-wrap"><img :src="imageUrl(course.image, 650)" :alt="course.title" /><span class="course-index">LESSON 0{{ course.id }}</span><span class="course-play"><Play :size="14" fill="currentColor" /></span></div>
          <div class="course-card-body"><div class="course-meta"><span>{{ course.category }}</span><span>{{ course.duration }}</span></div><h3>{{ course.title }}</h3><p>{{ course.subtitle }}</p><div class="course-bottom"><span>{{ course.lessons }} 节短课</span><span class="tiny-arrow"><ArrowUpRight :size="14" /></span></div></div>
        </article>
      </div>
    </section>

    <section class="feature-panel">
      <div class="feature-copy"><div class="eyebrow"><span class="eyebrow-line"></span>THE DIRECTOR'S DESK <span class="eyebrow-number">02 / MAKE</span></div><h2>把脑海里的<br /><em>画面，拍出来。</em></h2><p>一句话，一个场景，一部短片的雏形。<br />从分镜到提示词，你的灵感值得被认真对待。</p><button class="button button-dark" @click="router.push('/lab')"><Sparkles :size="15" /> 进入创作实验室 <ArrowRight :size="15" /></button></div>
      <div class="feature-visual"><img :src="imageUrl('desk')" alt="原创木质电影工作台与分镜卡片" /><div class="viewfinder"><i></i><i></i><i></i><i></i><span>REC <b></b></span></div><div class="feature-caption"><span>DIRECTOR'S VIEWFINDER</span><span>24MM · F/1.4</span></div></div>
      <div class="feature-number">02</div>
    </section>

    <section class="section-block archive-preview">
      <div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span>THE COMMUNITY REEL <span class="eyebrow-number">03 / WATCH</span></div><h2>别人的故事，<em>也很动人。</em></h2></div><button class="text-link" @click="router.push('/archive')">走进档案馆 <ArrowRight :size="15" /></button></div>
      <div class="case-row"><article v-for="item in cases.slice(0, 3)" :key="item.id" class="case-card" @click="router.push('/archive')"><div class="case-image"><img :src="imageUrl(item.image, 700)" :alt="item.title" /><span class="case-format">SHORT FILM&nbsp; / &nbsp;AI</span><span class="case-like"><Star :size="13" /> {{ item.likes }}</span></div><div class="case-info"><div><h3>{{ item.title }}</h3><span>导演 · {{ item.creator }}</span></div><ArrowUpRight :size="17" /></div></article></div>
    </section>
    <button class="back-top" @click="window.scrollTo({ top: 0, behavior: 'smooth' })"><ArrowDown :size="14" class="upside-down" /> 回到片头</button>
  </div>
</template>

<script lang="ts">
export default { data: () => ({ window }) }
</script>
