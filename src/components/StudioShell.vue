<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { computed } from 'vue'
import { Aperture, Archive, ArrowUpRight, BookOpen, Clapperboard, Compass, Menu, Plus, UserRound, X } from 'lucide-vue-next'
import { ref } from 'vue'

const route = useRoute()
const router = useRouter()
const menuOpen = ref(false)
const navItems = [
  { label: '片场首页', path: '/', icon: Compass },
  { label: '学习中心', path: '/learn', icon: BookOpen },
  { label: '创作实验室', path: '/lab', icon: Clapperboard },
  { label: '案例档案馆', path: '/archive', icon: Archive },
  { label: '个人中心', path: '/profile', icon: UserRound },
]
const currentName = computed(() => navItems.find((item) => item.path === route.path)?.label ?? '片场首页')
function navigate(path: string) {
  router.push(path)
  menuOpen.value = false
}
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar" :class="{ 'sidebar-open': menuOpen }">
      <div class="brand-lockup" @click="navigate('/')">
        <div class="brand-mark"><Aperture :size="22" :stroke-width="1.5" /></div>
        <div><span class="brand-name">FRAME<span class="brand-ai"> AI</span></span><span class="brand-sub">STUDIO · 片场</span></div>
      </div>
      <div class="sidebar-label">YOUR BACKLOT <span>01 — 05</span></div>
      <nav class="main-nav">
        <button v-for="(item, index) in navItems" :key="item.path" class="nav-item" :class="{ active: route.path === item.path }" @click="navigate(item.path)">
          <component :is="item.icon" :size="18" :stroke-width="1.65" />
          <span>{{ item.label }}</span>
          <span v-if="index === 2" class="nav-new">NEW</span>
        </button>
      </nav>
      <div class="sidebar-bottom">
        <div class="reel-card">
          <div class="reel-card-top"><span class="live-dot"></span>本周片场挑战</div>
          <p>用三个镜头，讲完一场久别重逢。</p>
          <button class="reel-link" @click="navigate('/lab')">去拍一场 <ArrowUpRight :size="14" /></button>
          <div class="reel-decoration">07</div>
        </div>
        <div class="sidebar-footer"><span>EST. MMXXIV</span><span>VOL. 001</span></div>
      </div>
    </aside>
    <button v-if="menuOpen" class="mobile-scrim" aria-label="关闭导航" @click="menuOpen = false"></button>
    <main class="main-column">
      <header class="topbar">
        <button class="mobile-menu icon-button" aria-label="打开导航" @click="menuOpen = !menuOpen"><component :is="menuOpen ? X : Menu" :size="19" /></button>
        <div class="breadcrumb"><span>FRAME AI STUDIO</span><span class="breadcrumb-slash">/</span><strong>{{ currentName }}</strong></div>
        <div class="topbar-right"><span class="topbar-date">A PLACE FOR STORIES · 2024</span><button class="topbar-create" @click="navigate('/lab')"><Plus :size="16" /> 开始创作</button></div>
      </header>
      <div class="page-wrap"><RouterView /></div>
      <footer class="page-footer"><span>FRAME AI STUDIO</span><span>为每一个故事，留一帧。</span><span>© 2024 · FILM SCHOOL FOR EVERYONE</span></footer>
    </main>
  </div>
</template>
