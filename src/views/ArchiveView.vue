<script setup lang="ts">
import { ArrowRight, ArrowUpRight, Heart, Search, SlidersHorizontal, X } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { cases, imageUrl } from '../data/studio'

const query = ref('')
const filter = ref('全部故事')
const filters = ['全部故事', '西部片', '剧情短片', 'AI 实验']
const liked = ref<number[]>([])
const activeCase = ref<number | null>(null)
const filteredCases = computed(() => cases.filter((item) => `${item.title} ${item.creator} ${item.description} ${item.tags.join(' ')}`.toLowerCase().includes(query.value.toLowerCase()) && (filter.value === '全部故事' || (filter.value === '西部片' ? item.tags.includes('西部') || item.tags.includes('公路片') : filter.value === '剧情短片' ? item.tags.includes('剧情') || item.tags.includes('文艺') : item.tags.includes('视觉实验') || item.tags.includes('AI 短片')))))
function toggleLike(id: number) { liked.value = liked.value.includes(id) ? liked.value.filter((item) => item !== id) : [...liked.value, id] }
function closeCase() { activeCase.value = null }
</script>

<template>
  <div class="content-page archive-page">
    <div class="eyebrow"><span class="eyebrow-line"></span>THE COMMUNITY REEL <span class="eyebrow-number">A COLLECTION OF FIRSTS</span></div>
    <div class="page-title-row"><div><h1 class="page-title">案例档案馆<em>。</em></h1><p class="page-subtitle">每一部作品，都是某个人的第一次。</p></div><div class="archive-count"><strong>06</strong><span>SHORT FILMS<br />AND COUNTING</span></div></div>
    <section class="archive-feature"><img :src="imageUrl(cases[0]!.image)" alt="荒漠墓园" /><div class="archive-feature-shade"></div><span class="archive-feature-label">FEATURED FILM · VOL. 001</span><div class="archive-feature-copy"><span>本周精选 &nbsp; ✳</span><h2>最后一班去图森的车</h2><p>一位旅人，和他迟到了四十年的告别。</p><button @click="activeCase = 1">读这个故事 <ArrowRight :size="15" /></button></div><span class="archive-feature-side">A STORY BY 林间来信</span></section>
    <div class="archive-toolbar"><div class="filter-tabs"><button v-for="item in filters" :key="item" :class="{ selected: filter === item }" @click="filter = item">{{ item }}</button></div><label class="search-field"><Search :size="16" /><input v-model="query" placeholder="按片名、作者或关键词搜索" /></label><button class="filter-icon" @click="filter = filter === '全部故事' ? 'AI 实验' : '全部故事'" aria-label="切换筛选"><SlidersHorizontal :size="17" /></button></div>
    <div class="archive-grid"><article v-for="item in filteredCases" :key="item.id" class="archive-card"><button class="archive-card-image" @click="activeCase = item.id"><img :src="imageUrl(item.image, 850)" :alt="item.title" /><span class="archive-format">AI SHORT FILM &nbsp; / &nbsp; 16:9</span><span class="archive-view"><ArrowUpRight :size="18" /></span></button><div class="archive-card-body"><div class="archive-card-top"><div><span class="creator-name">导演 · {{ item.creator }}</span><h3>{{ item.title }}</h3></div><button class="like-button" :class="{ liked: liked.includes(item.id) }" @click="toggleLike(item.id)"><Heart :size="15" :fill="liked.includes(item.id) ? 'currentColor' : 'none'" /> {{ item.likes + (liked.includes(item.id) ? 1 : 0) }}</button></div><p>{{ item.description }}</p><div class="tag-row"><span v-for="tag in item.tags" :key="tag">{{ tag }}</span></div></div></article><div v-if="!filteredCases.length" class="empty-state">没有找到相关作品，换个关键词试试？</div></div>
    <div class="archive-invite"><div><span>YOUR STORY BELONGS HERE</span><h3>下一部作品，<em>会是你的。</em></h3></div><button @click="$router.push('/lab')">开始创作 <ArrowRight :size="15" /></button></div>
    <div v-if="activeCase" class="modal-backdrop" @click.self="closeCase"><section class="case-modal"><button class="modal-close" aria-label="关闭案例详情" @click="closeCase"><X :size="18" /></button><template v-for="item in cases.filter((film) => film.id === activeCase)" :key="item.id"><img :src="imageUrl(item.image, 1200)" :alt="item.title" /><div class="case-modal-copy"><span class="eyebrow">THE COMMUNITY REEL · SHORT FILM</span><h2>{{ item.title }}</h2><p class="case-author">导演 · {{ item.creator }} &nbsp; · &nbsp; {{ item.description }}</p><div class="case-detail-section"><span class="case-detail-label">STORY BACKGROUND · 故事背景</span><p>{{ item.background }}</p></div><div class="case-detail-section"><span class="case-detail-label">PLOT SYNOPSIS · 剧情梗概</span><p>{{ item.synopsis }}</p></div><div class="case-detail-section case-theme-section"><span class="case-detail-label">THEMES · 主题关键词</span><div class="tag-row"><span v-for="tag in item.themeTags" :key="tag">{{ tag }}</span></div></div><div class="case-detail-section case-style-section"><span class="case-detail-label">DIRECTOR'S NOTE · 创作风格 / 镜头语言</span><p>{{ item.visualAdvice }}</p></div><div class="case-original-tags"><span>创作标签</span><div class="tag-row"><span v-for="tag in item.tags" :key="tag">{{ tag }}</span></div></div><button class="case-modal-like" :class="{ liked: liked.includes(item.id) }" @click="toggleLike(item.id)"><Heart :size="15" :fill="liked.includes(item.id) ? 'currentColor' : 'none'" /> {{ liked.includes(item.id) ? '已喜欢' : '喜欢这部作品' }} <span>{{ item.likes + (liked.includes(item.id) ? 1 : 0) }}</span></button></div></template></section></div>
  </div>
</template>
