export interface Course {
  id: number
  title: string
  subtitle: string
  duration: string
  lessons: number
  progress: number
  image: string
  category: string
  level: string
}

export interface FilmCase {
  id: number
  title: string
  creator: string
  description: string
  background: string
  synopsis: string
  themeTags: string[]
  visualAdvice: string
  image: string
  tags: string[]
  likes: number
}

export const courses: Course[] = [
  { id: 1, title: '导演的第一堂课', subtitle: '从一个念头，到一个镜头', duration: '32 min', lessons: 6, progress: 2, image: 'desk', category: '入门基础', level: 'BEGINNER' },
  { id: 2, title: '写给 AI 的场景', subtitle: '提示词不是咒语，是剧本', duration: '48 min', lessons: 8, progress: 0, image: 'sunset', category: '提示词', level: 'BEGINNER' },
  { id: 3, title: '光线会说话', subtitle: '用光影写下情绪', duration: '41 min', lessons: 7, progress: 0, image: 'cemetery', category: '镜头语言', level: 'BEGINNER' },
  { id: 4, title: '剪辑的呼吸', subtitle: '让每一次切换都有意义', duration: '56 min', lessons: 9, progress: 0, image: 'desk', category: '后期制作', level: 'BEGINNER' },
]

export const cases: FilmCase[] = [
  {
    id: 1, title: '最后一班去图森的车', creator: '林间来信',
    description: '在荒漠小镇生活四十年的旅人，终于登上最后一班列车，向故人和旧日生活告别。',
    background: '铁路即将停运，小镇也快被风沙吞没。旅人在这里生活了四十年，熟悉每一条街巷，也记得那些再没有机会道别的人。',
    synopsis: '出发前夜，他沿着旧街逐一告别。列车驶入荒漠时，他明白自己并不是要逃离过去，而是在接受那些无法带走的部分。天亮后，小镇只剩地平线上的一点灯火。',
    themeTags: ['告别', '孤独', '时间'],
    visualAdvice: '以墓园、空站台和车窗反光建立时间感。多用静态远景、留白与缓慢推镜，夕照暖赭和低饱和阴影保持离别情绪的克制。',
    image: 'caseCemetery', tags: ['公路片', 'Midjourney'], likes: 128,
  },
  {
    id: 2, title: '七号酒馆没有钟', creator: 'Mori',
    description: '荒漠边缘没有时钟的酒馆里，陌生人各自带着秘密，在一夜之间相遇。',
    background: '七号酒馆孤零零地立在边境小镇外。墙上没有钟，老板也从不回答时间；每个夜晚，总有人带着一段不能公开的往事推门而入。',
    synopsis: '一场沙暴把几位旅人困在酒馆。停电之后，桌上多出一封没有署名的信，每个人都认出了其中的一句话。随着夜色加深，他们开始猜测彼此的来意，也不得不面对自己的选择。',
    themeTags: ['命运', '悬念', '人性'],
    visualAdvice: '用门口的逆光剪影引入人物，以酒杯、手指和空墙面上的钟痕作细节特写。保持室内暖灯与窗外冷蓝沙夜的对照，少量横移逐步揭示人物关系。',
    image: 'caseFrontierTown', tags: ['悬疑', '可灵 AI'], likes: 86,
  },
  {
    id: 3, title: '晚风吹过野蔷薇', creator: '小满同学',
    description: '离乡多年的牛仔踏上归途，想起一封始终没有寄出的信。',
    background: '多年以前，他离开故乡时答应写信，却把信纸留在了马鞍袋最深处。如今归途经过熟悉的山脊，野蔷薇仍在路边盛开。',
    synopsis: '牛仔在旅途中几次停下，反复读那封没有寄出的信。信里没有惊天动地的承诺，只有迟来的歉意和一个没能兑现的约定。抵达故乡后，他决定把信交给收信人，即使得到的只会是沉默。',
    themeTags: ['乡愁', '爱情', '遗憾'],
    visualAdvice: '用逆光中的骑马剪影和路边花枝表现漫长归途。交替使用开阔远景与信纸、手部的近景，让风声和停顿承担情绪，夕阳色调保持柔和而不甜腻。',
    image: 'caseLoneCowboy', tags: ['剧情', 'Runway'], likes: 214,
  },
  {
    id: 4, title: '无名之地', creator: '纸飞机',
    description: '蒸汽火车穿过无边荒漠，乘客各怀秘密，却无人知道终点在哪里。',
    background: '这条铁路没有出现在新地图上，列车时刻表也没有终点站。乘客来自不同地方，彼此不相识，却都收到过同一张没有落款的车票。',
    synopsis: '火车驶过一座座废弃站台，乘客发现车厢里不断出现不属于自己的行李。每个人都隐瞒了登车的原因；当列车在地图之外减速，他们必须决定是下车寻找答案，还是继续驶向未知。',
    themeTags: ['旅途', '秘密', '未知'],
    visualAdvice: '用蒸汽遮挡切换车厢内外视角，建立封闭空间里的悬念。车轮、轨道和窗外地貌可作重复节奏点；以广角荒漠远景衬托人物在列车中的局促。',
    image: 'caseDesertTrain', tags: ['西部', 'AI 短片'], likes: 73,
  },
  {
    id: 5, title: '雨落在旧唱片上', creator: '阿迟',
    description: '暴雨把陌生人困在酒馆，老唱片一遍遍转动，每个人都在等一个不会来的人。',
    background: '夜雨封住了出镇的路，酒馆里的留声机仍能播放同一张旧唱片。坐在不同桌边的陌生人都声称只等雨停，却总把目光投向门口。',
    synopsis: '唱针每次落回唱片，酒馆里就有人说起一段旧记忆。一个空位始终无人坐下，直到店主透露那张唱片属于多年前失约的客人。天快亮时，雨停了，门外依旧没有人影。',
    themeTags: ['记忆', '等待', '怀旧'],
    visualAdvice: '用唱针、雨水玻璃和桌面倒影串联记忆。镜头以固定构图和缓慢细节特写为主，让唱片的重复旋转形成节奏；室内灯火暖而局促，窗外雨夜偏冷。',
    image: 'caseSaloonInterior', tags: ['文艺', '即梦 AI'], likes: 156,
  },
  {
    id: 6, title: '红色沙丘', creator: 'north.07',
    description: '一辆马车穿越险峻峡谷护送秘密，护送者逐渐发现真正需要保护的并不是那件东西。',
    background: '峡谷的旧驿道只在旱季开放。一支小队受托护送一只封存的铁匣穿越红色沙丘，雇主没有说明里面是什么，也不允许任何人打开。',
    synopsis: '行程中，马车遭遇塌方和追踪者，队员之间的信任逐渐松动。当铁匣意外开启，他们发现任务真正牵涉的是一个人的安危。护送者必须在按约交付与保护同行者之间作出选择。',
    themeTags: ['冒险', '信任', '抉择'],
    visualAdvice: '用峡谷纵深、马蹄扬尘和车轮特写推动旅途节奏。追逐段落采用低机位跟拍与短切，关键抉择时切回稳定中近景，借红土与冷色阴影拉开情绪反差。',
    image: 'caseCanyonStagecoach', tags: ['冒险', '视觉实验'], likes: 92,
  },
]

const localImages: Record<string, string> = {
  sunset: frontierSunset,
  cemetery: frontierCemetery,
  desk: directorDesk,
  caseCemetery,
  caseFrontierTown,
  caseLoneCowboy,
  caseDesertTrain,
  caseSaloonInterior,
  caseCanyonStagecoach,
}

export const imageUrl = (scene: string, _width = 900) => localImages[scene] ?? frontierSunset
import frontierSunset from '../assets/frontier-sunset.jpg'
import frontierCemetery from '../assets/frontier-cemetery.jpg'
import directorDesk from '../assets/director-desk.jpg'
import caseCemetery from '../assets/cases/01_desert_cemetery.jpg'
import caseFrontierTown from '../assets/cases/02_frontier_town.jpg'
import caseLoneCowboy from '../assets/cases/03_lone_cowboy.jpg'
import caseDesertTrain from '../assets/cases/04_desert_train.jpg'
import caseSaloonInterior from '../assets/cases/05_saloon_interior.jpg'
import caseCanyonStagecoach from '../assets/cases/06_canyon_stagecoach.jpg'

