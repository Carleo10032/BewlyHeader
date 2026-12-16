export const LEFT_NAV_CONFIG = {
  logo: {
    label: '首页',
    href: 'https://www.bilibili.com/',
    hasPanel: false,
  },
  categories: {
    label: '分区',
    href: 'https://www.bilibili.com/',
    hasPanel: true,
  },
  bangumi: {
    label: '番剧',
    href: 'https://www.bilibili.com/anime/',
    hasPanel: false,
  },
  live: {
    label: '直播',
    href: 'https://live.bilibili.com/',
    hasPanel: true,
  },
  ranking: {
    label: '排行榜',
    href: 'https://www.bilibili.com/v/popular/rank/all',
    hasPanel: false,
  },
  game: {
    label: '游戏中心',
    href: 'https://game.bilibili.com/platform',
    hasPanel: false,
  },
  mall: {
    label: '会员购',
    href: 'https://show.bilibili.com/platform/home.html',
    hasPanel: false,
  },
  manga: {
    label: '漫画',
    href: 'https://manga.bilibili.com/',
    hasPanel: false,
  },
  download: {
    label: '下载客户端',
    href: 'https://app.bilibili.com/',
    hasPanel: false,
  },
}

export const RIGHT_NAV_CONFIG = {
  userInfo: {
    label: '登录',
    href: 'https://space.bilibili.com/',
    hasPanel: true,
  },
  vip: {
    label: '大会员',
    href: 'https://account.bilibili.com/big',
    hasPanel: false,
  },
  messages: {
    label: '消息',
    href: 'https://message.bilibili.com/',
    hasPanel: true,
  },
  dynamics: {
    label: '动态',
    href: 'https://t.bilibili.com/',
    hasPanel: true,
  },
  favorites: {
    label: '收藏',
    href: 'https://space.bilibili.com/',
    hasPanel: true,
  },
  watchlater: {
    label: '稍后再看',
    href: 'https://www.bilibili.com/list/watchlater',
    hasPanel: true,
  },
  history: {
    label: '历史',
    href: 'https://www.bilibili.com/account/history',
    hasPanel: true,
  },
  upload: {
    label: '投稿',
    href: 'https://member.bilibili.com/platform/upload/video/frame',
    hasPanel: true,
  },
}

export const CATEGORIES_PRIMARY = [
  { name: '番剧', href: 'https://www.bilibili.com/anime/', icon: 'header-icon-anime' },
  { name: '国创', href: 'https://www.bilibili.com/guochuang/', icon: 'header-icon-guochuang' },
  { name: '电影', href: 'https://www.bilibili.com/movie/', icon: 'header-icon-movie' },
  { name: '电视剧', href: 'https://www.bilibili.com/tv/', icon: 'header-icon-tv' },
  { name: '综艺', href: 'https://www.bilibili.com/variety/', icon: 'header-icon-zongyi' },
  { name: '纪录片', href: 'https://www.bilibili.com/documentary/', icon: 'header-icon-documentary' },
  { name: '动画', href: 'https://www.bilibili.com/v/douga/', icon: 'header-icon-douga' },
  { name: '游戏', href: 'https://www.bilibili.com/v/game/', icon: 'header-icon-game' },
  { name: '鬼畜', href: 'https://www.bilibili.com/v/kichiku/', icon: 'header-icon-kichiku' },
  { name: '音乐', href: 'https://www.bilibili.com/v/music/', icon: 'header-icon-music' },
  { name: '舞蹈', href: 'https://www.bilibili.com/v/dance/', icon: 'header-icon-dance' },
  { name: '影视', href: 'https://www.bilibili.com/v/cinephile/', icon: 'header-icon-cinephile' },
  { name: '娱乐', href: 'https://www.bilibili.com/v/ent/', icon: 'header-icon-ent' },
  { name: '知识', href: 'https://www.bilibili.com/v/knowledge/', icon: 'header-icon-knowledge' },
  { name: '科技', href: 'https://www.bilibili.com/v/tech/', icon: 'header-icon-tech' },
  { name: '资讯', href: 'https://www.bilibili.com/v/information/', icon: 'header-icon-information' },
  { name: '美食', href: 'https://www.bilibili.com/v/food/', icon: 'header-icon-food' },
  { name: '生活', href: 'https://www.bilibili.com/v/life/', icon: 'header-icon-life' },
  { name: '汽车', href: 'https://www.bilibili.com/v/car/', icon: 'header-icon-car' },
  { name: '时尚', href: 'https://www.bilibili.com/v/fashion/', icon: 'header-icon-fashion' },
  { name: '运动', href: 'https://www.bilibili.com/v/sports/', icon: 'header-icon-sports' },
  { name: '动物圈', href: 'https://www.bilibili.com/v/animal/', icon: 'header-icon-animal' },
]

export const CATEGORIES_EXTRA = [
  { name: '专栏', href: 'https://www.bilibili.com/read/home', icon: 'header-icon-read' },
  { name: '直播', href: 'https://live.bilibili.com/', icon: 'header-icon-live' },
  { name: '活动', href: 'https://www.bilibili.com/blackboard/x/act_list', icon: 'header-icon-activit' },
  { name: '课堂', href: 'https://www.bilibili.com/cheese/', icon: 'header-icon-mooc' },
  { name: '新歌热榜', href: 'https://music.bilibili.com/pc/music-center/', icon: 'header-icon-musicplus' },
  { name: '搞笑', href: 'https://www.bilibili.com/v/life/funny/', icon: 'header-icon-gaoxiao' },
]

export const MESSAGE_LINKS = [
  { key: 'reply', label: '回复我的', href: 'https://message.bilibili.com/#/reply' },
  { key: 'at', label: '@ 我的', href: 'https://message.bilibili.com/#/at' },
  { key: 'like', label: '收到的赞', href: 'https://message.bilibili.com/#/love' },
  { key: 'sys', label: '系统消息', href: 'https://message.bilibili.com/#/system' },
  { key: 'dm', label: '我的消息', href: 'https://message.bilibili.com/#/whisper' },
]

export const UPLOAD_LINKS = [
  { id: 'article', label: '专栏投稿', icon: 'upload-article', href: 'https://member.bilibili.com/platform/upload/text/apply' },
  { id: 'audio', label: '音频投稿', icon: 'upload-audio', href: 'https://member.bilibili.com/platform/upload/audio/frame' },
  { id: 'video', label: '视频投稿', icon: 'upload-video', href: 'https://member.bilibili.com/platform/upload/video/frame' },
  { id: 'manage', label: '投稿管理', icon: 'upload-manage', href: 'https://member.bilibili.com/platform/upload-manager/article' },
  { id: 'creator', label: '创作首页', icon: 'upload-creator', href: 'https://member.bilibili.com/platform/home' },
]
