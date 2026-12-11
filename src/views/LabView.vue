<script setup lang="ts">
import { ArrowRight, Check, Clapperboard, Copy, Film, Lightbulb, RefreshCw, WandSparkles, Save, FolderOpen, FileText } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import { imageUrl } from '../data/studio'

type ToolMode = 'script' | 'storyboard'
type ScriptAct = { opening: string; development: string; climax: string; resolution: string }
type ScriptResult = {
  title: string
  logline: string
  theme: string
  characters: string
  setting: string
  acts: ScriptAct
  fullPlot: string
  directorAdvice: string
}
type ScriptInput = { idea: string; genre: string; tone: string; duration: string; protagonist: string; location: string }
type SavedProject = { id: string; title: string; updatedAt: string; input: ScriptInput; result: ScriptResult }
type StoryCore = { seed: string; protagonist: string; location: string; scene: string; object: string; objectDetail: string; event: string; supportingRole: string }
type ConsistencyCheck = { label: string; ok: boolean; note: string }

const STORAGE_KEY = 'frame-ai-script-projects-v1'
const activeTool = ref<ToolMode>('script')
const idea = ref('一名守灯人发现，荒漠铁路的末班车每晚都会多停靠一个不存在的站台。')
const genre = ref('悬疑')
const tone = ref('紧张')
const duration = ref('3分钟')
const protagonist = ref('')
const location = ref('')
const result = ref<ScriptResult | null>(null)
const storyCore = ref<StoryCore | null>(null)
const regeneration = ref(0)
const currentProjectId = ref('')
const selectedProjectId = ref('')
const savedProjects = ref<SavedProject[]>(readProjects())
const statusMessage = ref('')
const copied = ref(false)

const genres = ['西部', '悬疑', '爱情', '科幻', '奇幻', '现实']
const tones = ['温暖', '悲伤', '紧张', '史诗', '幽默']
const durations = ['30秒', '1分钟', '3分钟', '5分钟']

function readProjects(): SavedProject[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch { return [] }
}
function persistProjects() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects.value)); return true }
  catch { statusMessage.value = '保存失败：浏览器本地存储不可用。'; return false }
}
const stripPunctuation = (text: string) => text.trim().replace(/^[，。！？；：、,.!?;:\s]+|[，。！？；：、,.!?;:\s]+$/g, '')
const roleWords = ['陌生人', '来客', '访客', '邮差', '旅人', '旅客', '医生', '警长', '店主', '牛仔', '女孩', '男孩', '女人', '男人', '老人']
const objectWords = ['怀表', '钟表店', '钟表', '手表', '信件', '信', '列车', '火车', '马车', '钥匙', '照片', '戒指', '唱片', '地图', '枪', '药瓶', '相机', '包裹', '船票']

function inferProtagonist(seed: string) {
  const lead = seed.replace(/^(?:有个|有一位|有一名|一个|一位|一名)/, '')
  const prefix = lead.match(/^(.{1,18}?)(?=在|于|经营|守着|守护|来到|发现|遇见|遇到|乘上|收到|带着|等到|每天|独自|一直)/u)?.[1]
  if (prefix && prefix.length > 1) return stripPunctuation(prefix.replace(/的$/, ''))
  return roleWords.filter(role => seed.includes(role)).sort((a, b) => b.length - a.length)[0] || '故事主角'
}

function inferLocation(seed: string) {
  return seed.match(/(?:在|于|来到|身处)([^，。；！？,]{2,24}?)(?=经营|守着|守护|发现|遇见|遇到|乘上|收到|带着|等到|值夜|上班|工作|生活|照看|等待|直到|却|并|$)/u)?.[1]?.replace(/^(?:了|一个|一座|某个)/, '').trim() || ''
}

function extractObject(text: string) {
  return objectWords.filter(word => text.includes(word)).sort((a, b) => b.length - a.length)[0] || ''
}

function extractObjectDetail(text: string, object: string) {
  if (!object) return ''
  if (object === '怀表' || object === '手表') return text.match(/(?:停在(?:午夜|黄昏|清晨|某一刻)(?:的)?|午夜的)?(?:怀表|手表)/u)?.[0] || object
  if (object === '钟表店') return text.match(/(?:最后一家|唯一一家)?钟表店/u)?.[0] || object
  return object
}

function extractStoryCore(input: ScriptInput): StoryCore {
  const seed = stripPunctuation(input.idea)
  const event = stripPunctuation(seed.match(/(?:直到(?:有一天|某天)?|某天|突然|却发现|后来)[，,]?([^。；！？]+)/u)?.[1] || seed)
  const inferredProtagonist = inferProtagonist(seed)
  const protagonist = inferredProtagonist !== '故事主角' ? inferredProtagonist : stripPunctuation(input.protagonist) || inferredProtagonist
  const location = stripPunctuation(input.location) || inferLocation(seed) || '故事创意所述地点'
  const object = extractObject(event) || extractObject(seed) || '这件关键物件'
  const objectDetail = extractObjectDetail(seed, object)
  const scene = seed.match(/(?:最后一家|唯一一家)[^，。；！？]{1,12}(?:店|馆|站|屋|院)/u)?.[0]
    || seed.match(/(?:钟表店|酒馆|照相馆|车站|火车站|驿站|墓园|诊所|学校|农场)/u)?.[0]
    || location
  const supportingRole = roleWords.filter(role => event.includes(role) && !protagonist.includes(role)).sort((a, b) => b.length - a.length)[0] || ''
  return { seed, protagonist, location, scene, object, objectDetail, event, supportingRole }
}

function titleForCore(core: StoryCore, version: number) {
  const object = core.object === '怀表' && /午夜/.test(core.objectDetail) ? '午夜怀表' : core.scene !== core.location ? core.scene : core.objectDetail || core.object
  const titleBase = object.length <= 10 ? object : `${object.slice(0, 10)}…`
  const variants = ['最后一刻', '停在午夜', '仍未说完']
  return version ? `${titleBase} · ${variants[(version - 1) % variants.length]}` : titleBase
}

function buildScript(input: ScriptInput, version: number): ScriptResult {
  const core = extractStoryCore(input)
  const toneDirection = ({ 温暖: '让人物的动作带出温暖，不替情绪作解释', 悲伤: '以克制的停顿和未完成的动作承载悲伤', 紧张: '用倒计时、画外声和逐步缩短的镜头制造紧张', 史诗: '用人物与辽阔环境的对照表现史诗感', 幽默: '让人物对具体处境的反应带出幽默' } as Record<string, string>)[input.tone]
  const genreLens = ({ 西部: '边境生活中的尊严与选择', 悬疑: '物件留下的线索与真相', 爱情: '关系中的靠近与错过', 科幻: '技术变化中的人的选择', 奇幻: '未知规则带来的代价', 现实: '日常生活中的具体困境' } as Record<string, string>)[input.genre]
  const objectKind = /表|钟/.test(core.object) ? 'timepiece' : /信/.test(core.object) ? 'letter' : /列车|火车|马车|船票/.test(core.object) ? 'journey' : 'other'
  const clockShop = /钟表店|钟表铺/.test(core.scene)
  const objectAction = objectKind === 'timepiece'
    ? `${core.protagonist}把${core.objectDetail}放到修理台上，检查指针、发条和机芯。机芯没有断裂，真正异常的是指针始终停在午夜。`
    : objectKind === 'letter'
      ? `${core.protagonist}沿着${core.object}上的字迹和折痕追查，试着分辨哪些话写给了收信人，哪些话被写信人藏了起来。`
      : objectKind === 'journey'
        ? `${core.protagonist}检查${core.object}留下的路线、时刻或磨损痕迹，发现它指向的不是一个简单的目的地，而是一段尚未完成的行程。`
        : `${core.protagonist}反复检查${core.object}，从它的来源、状态和关键细节中寻找答案；每次判断都让主角更接近这次事件真正要求的选择。`
  const objectChoice = objectKind === 'timepiece'
    ? `修好${core.objectDetail}，让指针越过午夜，还是保留它停住的时刻？${core.protagonist}必须判断，是否让这段时间重新开始。`
    : objectKind === 'letter'
      ? `把信交到收件人手中，还是尊重写信人没有说完的部分？主角必须决定是否让信中的话继续改变现实。`
      : `继续追查${core.object}背后的去向，还是接受眼前已经发生的事？${core.protagonist}必须作出一个无法代替其完成的决定。`
  const objectQuestion = objectKind === 'timepiece'
    ? `这块${core.objectDetail}为何停在这一刻`
    : objectKind === 'letter'
      ? `这封${core.object}为何在此时出现`
      : objectKind === 'journey'
        ? `${core.object}正把主角带向什么终点`
        : `${core.object}为何在此时出现`
  const theme = /表|钟|午夜|时间|岁月|年/.test(core.seed) || objectKind === 'timepiece'
    ? '时间留下的痕迹、告别，以及是否愿意让过去继续向前。'
    : /信|故乡|归|离开|等/.test(core.seed) || objectKind === 'letter'
      ? '未说出口的心意、等待，以及回应迟来的消息。'
      : `主角如何面对${core.object}带来的改变，并为自己的选择承担结果。`
  const toneLine = `${input.tone}基调：${toneDirection}。`
  const pacing = input.duration === '30秒' ? '压缩为一个发现、一次选择和一个呼应开场的画面。' : input.duration === '1分钟' ? '聚焦两次线索变化，在结尾完成一次明确选择。' : input.duration === '5分钟' ? '放慢检查物件与人物沉默的段落，让选择的代价逐步显现。' : '用四段推进：呈现事件、追查物件、作出抉择、回到开场意象。'
  const settingStyle = input.genre === '西部' ? '旷野的风声、木质店面与尘土中的逆光' : input.genre === '悬疑' ? '遮挡构图、局部细节和不完整的信息' : input.genre === '爱情' ? '人物视线、距离变化与未完成的动作' : input.genre === '科幻' ? '清晰的环境规则与克制的技术细节' : input.genre === '奇幻' ? '稳定的视觉规则与少量超现实细节' : '自然光、生活物件与观察式镜头'
  const title = titleForCore(core, version)
  const logline = `${core.protagonist}身处${core.location}的${core.scene}时，${core.event}；${objectQuestion}，成为主角必须亲自解开的悬念。`
  const protagonistRole = `主角｜${core.protagonist}：创意明确给出的核心人物。在${core.location}的日常被「${core.event}」打断，目标是处理${core.objectDetail}带来的问题。`
  const otherRole = core.supportingRole
    ? `关键人物｜${core.supportingRole}：由创意中的关键事件带入；其带来的${core.objectDetail}推动主角追问这件物品为何在此刻出现。`
    : '其他人物｜创意没有明确提供第二位角色，因此本稿不添加新的关键人物。'
  const opening = `开端｜在${core.location}的${core.scene}里，${core.protagonist}以此为日常生活和工作的中心。某天，${core.event}。${objectKind === 'timepiece' && /钟表店|钟表铺/.test(core.scene) ? '店里仍在走动的钟与停在午夜的怀表形成反差。' : `${core.objectDetail}成为打断日常、引出悬念的关键。`}`
  const development = `发展｜${objectAction}${core.supportingRole ? ` ${core.supportingRole}留在${core.scene}，谈话始终围绕这次来意和${core.objectDetail}展开。` : ''}线索逐渐集中到一个问题：${objectQuestion}？${pacing}`
  const climax = objectKind === 'timepiece'
    ? `高潮｜${core.protagonist}确认，这块${core.object}可以重新走动，但让指针越过午夜，也意味着不再把那一刻封存。${core.supportingRole ? `${core.supportingRole}终于说明，自己带表而来的真正疑问，是这段停住的时间能否被放下。` : '主角必须独自面对是否放下这段停住的时间。'}主角决定亲手为它上弦；秒针开始移动，选择也无法撤回。`
    : `高潮｜答案仍从同一事件和物件中揭开：${core.event}。${core.protagonist}面对${objectChoice}，并用行动给出选择。`
  const resolution = objectKind === 'timepiece'
    ? `结局｜怀表越过午夜，走到第一分钟。${core.supportingRole ? `${core.supportingRole}把它收好，离开前回头看了一眼${core.scene}。` : `主角把怀表收好，留在${core.scene}里。`}${clockShop ? `${core.protagonist}听着店里所有钟重新汇成同一节拍；` : `${core.protagonist}听着表针重新走动的轻响；`}开场那块停住的表不再停留在原地。${toneLine}`
    : `结局｜${core.protagonist}按自己的判断处理${core.objectDetail}，并让开端留下的疑问得到回应。结尾回到${core.location}里的同一件物件或动作：${core.objectDetail}不再只是事件的证据，而成为主角选择的结果。${toneLine}`
  const fullPlot = `【开端】${opening}\n\n【发展】${development}\n\n【高潮】${climax}\n\n【结局】${resolution}`
  return {
    title,
    logline,
    theme: `题材视角（${input.genre}）：${genreLens}。从创意「${core.seed}」提炼的核心主题：${theme} ${toneLine}`,
    characters: `${protagonistRole}\n${otherRole}`,
    setting: `故事地点｜${core.location}。主要场景｜${core.location}中的${core.scene}。${core.protagonist}以此为生活和工作的中心；核心事件是${core.event}。主角身份、地点和事件均沿用你的输入，题材只影响表达方式。`,
    acts: { opening, development, climax, resolution },
    fullPlot,
    directorAdvice: `镜头围绕同一地点${core.location}、同一主角${core.protagonist}与核心物件${core.object}展开。开场用建立镜头交代地点，再用特写呈现「${core.event}」里的关键细节；发展段落让视线和动作跟随物件，高潮收紧景别表现主角的选择，结尾回到开场的物件或动作。${settingStyle}服务于${input.genre}题材；${toneLine}${input.duration}时长建议：${pacing}${version ? `本次重生成调整节奏版本 ${version}，故事核心保持不变。` : ''}`,
  }
}

const inputToneForCheck = ref('')
const consistencyChecks = computed<ConsistencyCheck[]>(() => {
  if (!result.value || !storyCore.value) return []
  const core = storyCore.value
  const r = result.value
  const allText = `${r.logline}\n${r.theme}\n${r.characters}\n${r.setting}\n${r.acts.opening}\n${r.acts.development}\n${r.acts.climax}\n${r.acts.resolution}\n${r.fullPlot}\n${r.directorAdvice}`
  const plotText = `${r.acts.opening}\n${r.acts.development}\n${r.acts.climax}\n${r.acts.resolution}\n${r.fullPlot}`
  const acts = [r.acts.opening, r.acts.development, r.acts.climax, r.acts.resolution]
  const explicitContradiction = [`主角不是${core.protagonist}`, `主角并非${core.protagonist}`, `故事不发生在${core.location}`, `地点并非${core.location}`, `核心物件不是${core.object}`].some(phrase => allText.includes(phrase))
  return [
    { label: '地点一致', ok: r.setting.includes(core.location) && plotText.includes(core.location), note: core.location },
    { label: '主角一致', ok: allText.includes(core.protagonist), note: core.protagonist },
    { label: '核心物件', ok: plotText.includes(core.object), note: core.object },
    { label: '关键事件', ok: plotText.includes(core.event), note: core.event },
    { label: '基调符合', ok: r.theme.includes(inputToneForCheck.value) && r.directorAdvice.includes(inputToneForCheck.value), note: inputToneForCheck.value },
    { label: '剧情连贯', ok: acts.every(act => act.includes(core.protagonist) && act.includes(core.object)) && plotText.includes(core.event) && !explicitContradiction, note: explicitContradiction ? '发现与故事核心直接冲突的表述' : '四幕保持同一主角和物件，关键事件贯穿剧情' },
  ]
})
function generateScript(isRegenerate = false) {
  if (!idea.value.trim()) { statusMessage.value = '请先写下一句话故事创意。'; return }
  if (isRegenerate) regeneration.value += 1
  else regeneration.value = 0
  const input = { idea: idea.value, genre: genre.value, tone: tone.value, duration: duration.value, protagonist: protagonist.value, location: location.value }
  storyCore.value = extractStoryCore(input)
  inputToneForCheck.value = input.tone
  result.value = buildScript(input, regeneration.value)
  if (!isRegenerate) currentProjectId.value = ''
  statusMessage.value = isRegenerate ? '已生成新的剧本版本。' : '剧本草稿已生成，可以继续编辑。'
}
function scriptText() {
  if (!result.value) return ''
  const r = result.value
  return `作品标题\n${r.title}\n\n一句话梗概\n${r.logline}\n\n核心主题\n${r.theme}\n\n主要人物\n${r.characters}\n\n故事背景\n${r.setting}\n\n开端\n${r.acts.opening}\n\n发展\n${r.acts.development}\n\n高潮\n${r.acts.climax}\n\n结局\n${r.acts.resolution}\n\n完整剧情\n${r.fullPlot}\n\n导演创作建议\n${r.directorAdvice}`
}
async function copyScript() {
  if (!result.value) return
  try { await navigator.clipboard.writeText(scriptText()); copied.value = true; statusMessage.value = '剧本已复制到剪贴板。'; window.setTimeout(() => copied.value = false, 1600) }
  catch { statusMessage.value = '复制失败，请检查浏览器剪贴板权限。' }
}
function saveProject() {
  if (!result.value) { statusMessage.value = '请先生成剧本再保存。'; return }
  const id = currentProjectId.value || `script-${Date.now()}`
  const project: SavedProject = {
    id, title: result.value.title || '未命名剧本', updatedAt: new Date().toLocaleString('zh-CN'),
    input: { idea: idea.value, genre: genre.value, tone: tone.value, duration: duration.value, protagonist: protagonist.value, location: location.value },
    result: JSON.parse(JSON.stringify(result.value)),
  }
  const index = savedProjects.value.findIndex(item => item.id === id)
  if (index >= 0) savedProjects.value.splice(index, 1, project)
  else savedProjects.value.unshift(project)
  currentProjectId.value = id
  selectedProjectId.value = id
  if (persistProjects()) statusMessage.value = '项目已保存在本机浏览器。'
}
function openProject() {
  const project = savedProjects.value.find(item => item.id === selectedProjectId.value)
  if (!project) { statusMessage.value = '请先选择一个已保存项目。'; return }
  idea.value = project.input.idea; genre.value = project.input.genre; tone.value = project.input.tone; duration.value = project.input.duration
  protagonist.value = project.input.protagonist; location.value = project.input.location
  storyCore.value = extractStoryCore(project.input); inputToneForCheck.value = project.input.tone
  result.value = JSON.parse(JSON.stringify(project.result)); currentProjectId.value = project.id; activeTool.value = 'script'
  statusMessage.value = `已打开「${project.title}」，可以继续编辑。`
}
function newScript() {
  result.value = null; storyCore.value = null; inputToneForCheck.value = ''; currentProjectId.value = ''; selectedProjectId.value = ''; idea.value = ''; statusMessage.value = '新建剧本：写下新的故事创意。'
}

// Existing storyboard lab stays available as the second tool.
const mood = ref('孤独而温柔')
const shotCount = ref(3)
const generated = ref(false)
const storyboardCopied = ref(false)
const storyboardTones = ['孤独而温柔', '紧张悬疑', '炽热浪漫', '荒诞幽默']
const shots = computed(() => [
  { number: '01', type: '远景 · 建立镜头', desc: '烈日下的小镇空无一人。热浪扭曲了远处的地平线，一块褪色的招牌在风中轻响。', prompt: 'Wide cinematic shot, a lonely western desert town at high noon, heat haze on the horizon, faded wooden sign swaying in the dry wind, warm sepia color grading, 35mm film grain' },
  { number: '02', type: '中景 · 人物入场', desc: '一位白发老人推开照相馆的木门。他停在光线边缘，手里握着一张泛黄的收件单。', prompt: 'Medium shot, elderly cowboy with silver hair pushing open an old photography studio door, standing at the edge of warm window light, holding an aged delivery slip, western film still' },
  { number: '03', type: '特写 · 情绪落点', desc: '他的手指轻轻拂过墙上空着的相框。窗外，夕阳终于落下。', prompt: 'Close-up, weathered hand gently tracing an empty wooden picture frame on a dusty wall, golden sunset slipping away beyond the window, tender melancholy, analog film grain' },
  { number: '04', type: '插入 · 细节', desc: '柜台上，一只怀表停在五点十七分。指针没有再动。', prompt: 'Insert shot, an old pocket watch stopped at 5:17 on a wooden counter, dust particles suspended in golden light, quiet western atmosphere' },
  { number: '05', type: '收尾 · 余韵', desc: '老人走进夕阳，身后的门慢慢合上。画面停在空荡荡的街道。', prompt: 'Wide final shot, a lone old cowboy walking into a desert sunset, studio door slowly closing behind him, empty main street, poetic western ending, anamorphic lens flare' },
])
const visibleShots = computed(() => shots.value.slice(0, shotCount.value))
function makeStoryboard() { generated.value = true; storyboardCopied.value = false }
async function copyPrompt(prompt: string) {
  try { await navigator.clipboard.writeText(prompt); storyboardCopied.value = true; window.setTimeout(() => storyboardCopied.value = false, 1800) }
  catch { window.alert(`分镜提示词：\n\n${prompt}`) }
}
</script>

<template>
  <div class="content-page lab-page">
    <div class="eyebrow"><span class="eyebrow-line"></span>THE DIRECTOR'S DESK <span class="eyebrow-number">A CREATIVE PLAYGROUND</span></div>
    <div class="page-title-row"><div><h1 class="page-title">创作实验室<em>。</em></h1><p class="page-subtitle">从一句灵感开始，逐步完成你的电影故事。</p></div><span class="lab-badge"><span></span> DEMO MODE · AI 未接入</span></div>
    <div class="lab-tool-tabs" role="tablist" aria-label="创作工具"><button :class="{ active: activeTool === 'script' }" role="tab" :aria-selected="activeTool === 'script'" @click="activeTool = 'script'"><FileText :size="16" /> 剧本规划 <small>STORY PLANNER</small></button><button :class="{ active: activeTool === 'storyboard' }" role="tab" :aria-selected="activeTool === 'storyboard'" @click="activeTool = 'storyboard'"><Clapperboard :size="16" /> 分镜实验室 <small>STORYBOARD</small></button></div>

    <template v-if="activeTool === 'script'">
      <div class="script-intro"><div class="lab-intro-icon"><FileText :size="23" /></div><div><strong>剧本规划工作台</strong><p>整理故事结构，获得一份可继续修改的短片剧本草稿。</p></div><span class="lab-intro-num">SCRIPT / 001</span></div>
      <div class="script-workbench">
        <section class="script-input-panel">
          <div class="panel-heading"><span>01 / STORY SEED</span><span>创作输入</span></div>
          <label class="field-label" for="script-idea">故事创意 <span>必填</span></label>
          <textarea id="script-idea" v-model="idea" maxlength="500" placeholder="写下一句话或一段故事描述……"></textarea><div class="field-count">{{ idea.length }} / 500</div>
          <div class="script-field-grid">
            <label class="script-field">故事题材<select v-model="genre"><option v-for="item in genres" :key="item">{{ item }}</option></select></label>
            <label class="script-field">故事基调<select v-model="tone"><option v-for="item in tones" :key="item">{{ item }}</option></select></label>
            <label class="script-field">视频时长<select v-model="duration"><option v-for="item in durations" :key="item">{{ item }}</option></select></label>
            <label class="script-field">主角设定 <span>可选</span><input v-model="protagonist" maxlength="80" placeholder="例如：沉默寡言的年轻邮差" /></label>
            <label class="script-field script-field-wide">故事发生地点 <span>可选</span><input v-model="location" maxlength="100" placeholder="例如：红岩峡谷边的旧驿站" /></label>
          </div>
          <button class="button button-dark generate-button" :disabled="!idea.trim()" @click="generateScript()"><WandSparkles :size="16" />{{ result ? '重新生成剧本' : '生成剧本' }}<ArrowRight :size="15" /></button>
          <p class="demo-disclaimer"><Lightbulb :size="14" /> 演示模式：根据你的输入组合生成，不会调用外部 AI 服务。</p>
          <div class="saved-projects"><div class="saved-heading"><span>已保存项目</span><small>{{ savedProjects.length }} PROJECTS</small></div><div class="saved-controls"><select v-model="selectedProjectId" aria-label="选择已保存项目"><option value="">选择一个项目继续编辑</option><option v-for="project in savedProjects" :key="project.id" :value="project.id">{{ project.title }} · {{ project.updatedAt }}</option></select><button class="button button-outline" :disabled="!selectedProjectId" @click="openProject"><FolderOpen :size="15" /> 打开</button></div><button class="new-script-button" @click="newScript"><FileText :size="14" /> 新建剧本</button></div>
        </section>

        <section class="script-result-panel" aria-live="polite">
          <div class="script-result-head"><div><span class="panel-overline">02 / SCRIPT DEVELOPMENT</span><h2>{{ result ? '故事结构草稿' : '让故事开始生长。' }}</h2></div><span v-if="result" class="script-scene-stamp">DRAFT · {{ duration.toUpperCase() }}</span></div>
          <div v-if="!result" class="script-empty"><div class="empty-clapper"><Film :size="34" :stroke-width="1" /></div><p>剧本将在这里展开</p><span>填写左侧创作设定，<br />点击「生成剧本」开始规划。</span><div class="empty-rule"></div><small>SCENE 01 · A STORY TAKES SHAPE</small></div>
          <div v-else class="script-editor">
            <div class="script-actions"><span><Check :size="14" /> 草稿可直接编辑</span><div><button class="button button-outline" @click="generateScript(true)"><RefreshCw :size="14" /> 再生成</button><button class="button button-outline" @click="copyScript"><Check v-if="copied" :size="14" /><Copy v-else :size="14" /> {{ copied ? '已复制' : '复制剧本' }}</button><button class="button button-gold" @click="saveProject"><Save :size="14" /> 保存项目</button></div></div>
            <div class="consistency-checks" aria-label="故事一致性检查"><div class="consistency-heading"><strong>故事核心核对</strong><small>STORY CONTINUITY</small></div><div class="consistency-grid"><div v-for="check in consistencyChecks" :key="check.label" :class="['consistency-item', { passed: check.ok, failed: !check.ok }]"><Check v-if="check.ok" :size="13" /><span v-else class="consistency-cross">!</span><span><strong>{{ check.label }}</strong><small>{{ check.ok ? check.note : `未匹配：${check.note}` }}</small></span></div></div></div>
            <label class="result-field result-title-field"><span>作品标题 <small>PROJECT TITLE</small></span><input v-model="result.title" /></label>
            <label class="result-field"><span>一句话故事梗概 <small>LOGLINE</small></span><textarea v-model="result.logline" rows="2"></textarea></label>
            <label class="result-field"><span>核心主题 <small>THEME</small></span><textarea v-model="result.theme" rows="2"></textarea></label>
            <label class="result-field"><span>主要人物设定 <small>CAST</small></span><textarea v-model="result.characters" rows="4"></textarea></label>
            <label class="result-field"><span>故事背景 <small>SETTING</small></span><textarea v-model="result.setting" rows="3"></textarea></label>
            <div class="act-grid"><label class="result-field"><span>开端 <small>ACT I</small></span><textarea v-model="result.acts.opening" rows="4"></textarea></label><label class="result-field"><span>发展 <small>ACT II</small></span><textarea v-model="result.acts.development" rows="4"></textarea></label><label class="result-field"><span>高潮 <small>ACT III</small></span><textarea v-model="result.acts.climax" rows="4"></textarea></label><label class="result-field"><span>结局 <small>ACT IV</small></span><textarea v-model="result.acts.resolution" rows="4"></textarea></label></div>
            <label class="result-field"><span>完整剧情内容 <small>FULL STORY</small></span><textarea v-model="result.fullPlot" rows="10"></textarea></label>
            <label class="result-field"><span>导演创作建议 <small>DIRECTOR'S NOTES</small></span><textarea v-model="result.directorAdvice" rows="5"></textarea></label>
            <p v-if="statusMessage" class="script-status" role="status">{{ statusMessage }}</p>
          </div>
          <p v-if="!result && statusMessage" class="script-status" role="status">{{ statusMessage }}</p>
        </section>
      </div>
      <div class="lab-footnote">✳ &nbsp; 剧本保存在当前浏览器中。演示模式无需账号，不会上传你的创作内容。</div>
    </template>

    <template v-else>
      <div class="lab-intro"><div class="lab-intro-icon"><Clapperboard :size="24" /></div><div><strong>今天，你是导演。</strong><p>写下一个故事的种子，选择它的情绪。我们会为你整理成一份分镜草稿。</p></div><span class="lab-intro-num">TAKE 001</span></div>
      <div class="lab-workbench">
        <section class="idea-panel"><div class="panel-heading"><span>01 / THE IDEA</span><span>写下你的故事</span></div><label for="idea-input" class="field-label">一句话灵感 <span>STORY SEED</span></label><textarea id="idea-input" v-model="idea" maxlength="300" placeholder="一个人，一件事，或者一个你不想忘记的瞬间……"></textarea><div class="field-count">{{ idea.length }} / 300</div>
          <div class="field-label mood-label">选择故事的情绪 <span>MOOD &amp; TONE</span></div><div class="mood-options"><button v-for="item in storyboardTones" :key="item" :class="{ picked: mood === item }" @click="mood = item">{{ item }}<Check v-if="mood === item" :size="13" /></button></div>
          <div class="field-label shot-label">分镜数量 <span>SHOT LIST</span></div><div class="shot-choice"><button v-for="n in [3, 5]" :key="n" :class="{ picked: shotCount === n }" @click="shotCount = n">{{ n }} 个镜头</button></div>
          <button class="button button-dark generate-button" :disabled="!idea.trim()" @click="makeStoryboard"><WandSparkles :size="16" />{{ generated ? '重新整理分镜' : '整理成分镜草稿' }}<ArrowRight :size="15" /></button><p class="demo-disclaimer"><Lightbulb :size="14" /> 当前为演示体验，生成内容为预设样例。</p>
        </section>
        <section class="storyboard-panel"><div class="storyboard-head"><div><span class="panel-overline">02 / THE STORYBOARD</span><h2>{{ generated ? '你的第一份分镜。' : '你的故事，等着开拍。' }}</h2></div><button class="reset-button" @click="generated = false; idea = ''"><RefreshCw :size="14" /> 重置</button></div>
          <div v-if="!generated" class="storyboard-empty"><div class="empty-clapper"><Film :size="34" :stroke-width="1" /></div><p>还没有分镜</p><span>左边写下你的故事，<br />这里就是它开始的地方。</span><div class="empty-rule"></div><small>SCENE 01 · YOUR STORY BEGINS HERE</small></div>
          <div v-else class="shot-list"><article v-for="shot in visibleShots" :key="shot.number" class="shot-card"><div class="shot-image"><img :src="imageUrl(shot.number === '01' || shot.number === '05' ? 'sunset' : shot.number === '02' || shot.number === '04' ? 'cemetery' : 'desk')" :alt="shot.type" /><span>{{ shot.number }}</span><i></i></div><div class="shot-copy"><div class="shot-title"><span>{{ shot.type }}</span><span>0{{ shot.number }} / 0{{ shotCount }}</span></div><p>{{ shot.desc }}</p><div class="prompt-box"><small>PROMPT STARTER · {{ mood.toUpperCase() }}</small><span>{{ shot.prompt }}</span><button @click="copyPrompt(shot.prompt)"><Check v-if="storyboardCopied" :size="13" /> <Copy v-else :size="13" /> {{ storyboardCopied ? '已复制' : '复制提示词' }}</button></div></div></article><div class="storyboard-end"><span>END OF SEQUENCE</span><span>✳</span><span>故事由你继续</span></div></div>
        </section>
      </div>
      <div class="lab-footnote">✳ &nbsp; 原有分镜体验已保留。剧本规划与分镜工具可以在上方切换。</div>
    </template>
  </div>
</template>
