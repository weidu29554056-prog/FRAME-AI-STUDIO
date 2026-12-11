<script setup lang="ts">
import { ArrowRight, Award, Bookmark, Camera, Check, ChevronRight, Clapperboard, Film, Flame, Settings2, Star, UserRound } from 'lucide-vue-next'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { courses, imageUrl } from '../data/studio'

const router = useRouter()
const editing = ref(false)
const name = ref('片场新导演')
const draft = ref(name.value)
const notice = ref('')
function saveName() { name.value = draft.value.trim() || '片场新导演'; editing.value = false; notice.value = '个人资料已保存'; window.setTimeout(() => notice.value = '', 2200) }
function openSettings() { notice.value = '设置选项将在后续版本开放'; window.setTimeout(() => notice.value = '', 2200) }
</script>

<template>
  <div class="content-page profile-page">
    <div class="eyebrow"><span class="eyebrow-line"></span>YOUR DIRECTOR'S PASS <span class="eyebrow-number">MEMBER Nº 00001</span></div>
    <div class="profile-hero"><div class="profile-avatar"><UserRound :size="38" :stroke-width="1.1" /><button aria-label="更换头像" @click="notice = '头像功能将在后续版本开放'"><Camera :size="13" /></button></div><div class="profile-intro"><span class="member-tag">NEWCOMER · FIRST DAY ON SET</span><h1 v-if="!editing">{{ name }}<button class="edit-name" @click="draft = name; editing = true">编辑</button></h1><div v-else class="edit-name-form"><input v-model="draft" maxlength="16" @keyup.enter="saveName" /><button @click="saveName"><Check :size="15" /></button></div><p>每一部伟大的电影，都始于一句“我想试试”。</p></div><button class="settings-button" @click="openSettings"><Settings2 :size="16" /> 设置</button></div>
    <div class="stat-cards"><div><span><Film :size="16" /> 已看课程</span><strong>01<small> / 30</small></strong><i class="stat-rule"><b></b></i></div><div><span><Clapperboard :size="16" /> 创作作品</span><strong>00<small> 部</small></strong><i class="stat-rule"><b></b></i></div><div><span><Flame :size="16" /> 连续学习</span><strong>01<small> 天</small></strong><i class="stat-rule"><b class="short"></b></i></div><div><span><Star :size="16" /> 获得灵感</span><strong>03<small> 次</small></strong><i class="stat-rule"><b class="mid"></b></i></div></div>
    <div class="profile-columns"><section class="profile-section"><div class="profile-section-heading"><div><span class="eyebrow-number">KEEP ROLLING</span><h2>最近在学</h2></div><button @click="router.push('/learn')">课程目录 <ArrowRight :size="14" /></button></div><div class="continue-course"><img :src="imageUrl(courses[0]!.image, 450)" alt="导演的第一堂课" /><div><span>入门基础 · 2 / 6 节</span><h3>导演的第一堂课</h3><p>从一个念头，到一个镜头</p><button @click="router.push('/learn')">继续学习 <ArrowRight :size="14" /></button></div><span class="course-ring">33<small>%</small></span></div></section><section class="profile-section achievements"><div class="profile-section-heading"><div><span class="eyebrow-number">LITTLE VICTORIES</span><h2>片场成就</h2></div><span class="achievement-total">01 / 08</span></div><div class="achievement-list"><div class="achievement-item earned"><div><Award :size="20" /></div><span><strong>第一天入组</strong><small>完成首次学习 · 2024.06.01</small></span><Check :size="15" /></div><div class="achievement-item"><div><Clapperboard :size="20" /></div><span><strong>开机大吉</strong><small>发布你的第一部作品</small></span><span class="locked">LOCKED</span></div><div class="achievement-item"><div><Bookmark :size="20" /></div><span><strong>灵感收藏家</strong><small>收藏 5 个案例故事</small></span><span class="locked">LOCKED</span></div></div></section></div>
    <section class="profile-callout"><div><span>YOUR NEXT SCENE IS WAITING</span><h3>好故事，需要一个开始。</h3><p>去实验室试试，把今天的灵感变成你的第一份分镜。</p></div><button @click="router.push('/lab')">去创作 <ChevronRight :size="16" /></button></section>
    <div v-if="notice" class="toast"><Check :size="15" /> {{ notice }}</div>
  </div>
</template>
