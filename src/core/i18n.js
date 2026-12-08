// Interface text, Chinese and English. No emoji anywhere.

export const STR = {
  zh: {
    title: '山河 · 缸中世界',
    fall: '优胜美地瀑布',
    timeScale: '时间',
    paused: '已暂停',
    scale: '比例',
    tools: { hand: '手', bolt: '雷', fog: '雾', wipe: '拭', sun: '日', season: '季' },
    hint: {
      dragCloud: '拖动云',
      holdStill: '按住不动',
      squeezeLonger: '挤久一点',
      orbit: '拖动空白处环绕',
      enter: '双击地面进去',
      micro: 'W 加速 · S 减速 · 拖动转头 · N 换路线 · Esc 出缸',
      here: '你刚才在这里',
      cloudDry: '这朵云挤干了，等它慢慢恢复',
    },
    story: {
      rain: '站到雨里去看看',
      flow: '水正流向瀑布',
      woke: '瀑布醒了',
      peak: '进去看看',
      bolt: '第一道闪电',
      season: '季节变了',
      weather: '天气变了',
      prov: '此刻落下的水里，约 {p}% 是你 {t}在{where}挤下的那场雨',
      where: { n: '北岸', s: '南岸', v: '谷底' },
      ago: { now: '刚刚', sec: '{n} 秒前', min: '{n} 分钟前' },
    },
    marker: { enter: '进去看看' },
    micro: { boost: '加速', next: '下一条', exit: '出缸', ff: '快进' },
    pauseToast: '已暂停：移云、拖太阳、拨季节、擦玻璃仍可用',
    settings: {
      title: '设置', lang: '语言', quality: '画质', qauto: '自动', qlow: '低', qmedium: '中', qhigh: '高',
      fps: '帧率上限', fpsoff: '不限', mute: '静音', narrative: '叙事', narrativeOn: '开', narrativeOff: '关',
      hints: '重新显示引导', motion: '减少动态效果', motionOn: '开', motionOff: '关', about: '关于', close: '关闭',
    },
    help: {
      title: '操作',
      head: ['动作', '鼠标 / 键盘', '触屏'],
      rows: [
        ['转镜头', '左键拖空白处', '单指拖空白处'],
        ['缩放', '滚轮（朝指向处推近）', '双指捏合'],
        ['抓云', '按住云拖动', '按住云拖动'],
        ['挤雨', '按住云不动', '按住云不动'],
        ['闪电', '抓着云快速来回摇；或选「雷」点一下', '抓着云快速来回摇；或选「雷」点一下'],
        ['凝云', '按住地面不动', '按住地面不动'],
        ['吹风', '按住地面再拖', '按住地面再拖'],
        ['起雾', '选「雾」在地面涂抹', '选「雾」在地面涂抹'],
        ['擦玻璃', '选「拭」在玻璃上擦', '选「拭」在玻璃上擦'],
        ['改时刻', '拖灯珠；或选「日」左右滑', '拖灯珠；或选「日」左右滑'],
        ['拨季节', '拖节气环；或选「季」左右滑', '拖节气环；或选「季」左右滑'],
        ['进缸', '双击地面，或 Enter', '双点地面'],
        ['缸里', 'W 加速 · S 减速 · 拖动转头 · N 下一条 · 按住 T 快进 · Esc 出缸', '按住「加速」· 拖动转头 · 「下一条」· 按住「快进」· 「出缸」'],
        ['其他', '1–6 选工具 · 空格暂停 · [ ] 时间倍率 · 双击背景复位', '工具在屏幕下方'],
      ],
    },
    about: { title: '关于', data: '数据', sim: '模拟', tech: '技术' },
    intro: '山河 · 缸中世界',
    skip: '跳过',
  },
  en: {
    title: 'Shanhe · A World in a Tank',
    fall: 'Yosemite Falls',
    timeScale: 'Time',
    paused: 'Paused',
    scale: 'Scale',
    tools: { hand: 'Hand', bolt: 'Bolt', fog: 'Fog', wipe: 'Wipe', sun: 'Sun', season: 'Season' },
    hint: {
      dragCloud: 'Drag a cloud',
      holdStill: 'Hold still',
      squeezeLonger: 'Squeeze a little longer',
      orbit: 'Drag empty space to look around',
      enter: 'Double-click the ground to go in',
      micro: 'W faster · S slower · drag to look · N next route · Esc to leave',
      here: 'You were just here',
      cloudDry: 'This cloud is wrung out; it needs time to refill',
    },
    story: {
      rain: 'Go and stand in the rain',
      flow: 'The water is making for the falls',
      woke: 'The falls have woken',
      peak: 'Go in and see',
      bolt: 'The first lightning',
      season: 'The season has turned',
      weather: 'The weather is changing',
      prov: 'About {p}% of the water falling right now is the rain you squeezed {t} over the {where}',
      where: { n: 'north rim', s: 'south rim', v: 'valley floor' },
      ago: { now: 'a moment ago', sec: '{n} seconds ago', min: '{n} minutes ago' },
    },
    marker: { enter: 'Go in and see' },
    micro: { boost: 'Faster', next: 'Next', exit: 'Leave', ff: 'Fast' },
    pauseToast: 'Paused: moving clouds, the sun, the season and the glass still work',
    settings: {
      title: 'Settings', lang: 'Language', quality: 'Quality', qauto: 'Auto', qlow: 'Low', qmedium: 'Medium', qhigh: 'High',
      fps: 'Frame cap', fpsoff: 'Off', mute: 'Mute', narrative: 'Story lines', narrativeOn: 'On', narrativeOff: 'Off',
      hints: 'Show the hints again', motion: 'Reduce motion', motionOn: 'On', motionOff: 'Off', about: 'About', close: 'Close',
    },
    help: {
      title: 'Controls',
      head: ['Action', 'Mouse / keyboard', 'Touch'],
      rows: [
        ['Look around', 'Left-drag empty space', 'One-finger drag on empty space'],
        ['Zoom', 'Wheel (towards the pointer)', 'Pinch'],
        ['Grab a cloud', 'Press on a cloud and drag', 'Press on a cloud and drag'],
        ['Squeeze rain', 'Hold a cloud still', 'Hold a cloud still'],
        ['Lightning', 'Shake a cloud; or pick Bolt and tap', 'Shake a cloud; or pick Bolt and tap'],
        ['Condense', 'Hold on the ground', 'Hold on the ground'],
        ['Gust', 'Hold on the ground, then drag', 'Hold on the ground, then drag'],
        ['Fog', 'Pick Fog and paint the ground', 'Pick Fog and paint the ground'],
        ['Wipe', 'Pick Wipe and rub the glass', 'Pick Wipe and rub the glass'],
        ['Time of day', 'Drag the bead; or pick Sun and slide', 'Drag the bead; or pick Sun and slide'],
        ['Season', 'Drag the ring; or pick Season and slide', 'Drag the ring; or pick Season and slide'],
        ['Go in', 'Double-click the ground, or Enter', 'Double-tap the ground'],
        ['Inside', 'W faster · S slower · drag to look · N next · hold T to fast-forward · Esc to leave', 'Hold Faster · drag to look · Next · hold Fast · Leave'],
        ['Other', '1-6 tools · Space pause · [ ] time rate · double-click the hall to reset', 'Tools sit at the bottom of the screen'],
      ],
    },
    about: { title: 'About', data: 'Data', sim: 'Simulation', tech: 'Technology' },
    intro: 'Shanhe · A World in a Tank',
    skip: 'Skip',
  },
};

export class I18n {
  constructor(lang) {
    this.set(lang);
  }

  set(lang) {
    this.lang = lang === 'en' ? 'en' : 'zh';
    this.s = STR[this.lang];
  }

  /* t('story.prov', { p: 70, t: '2 分钟前', where: '北岸' }) */
  t(key, vars) {
    let v = this.s;
    for (const part of key.split('.')) v = v ? v[part] : undefined;
    if (typeof v !== 'string') return key;
    if (vars) for (const k of Object.keys(vars)) v = v.split('{' + k + '}').join(String(vars[k]));
    return v;
  }
}

export function detectLang() {
  try {
    const n = (typeof navigator !== 'undefined' && (navigator.language || (navigator.languages && navigator.languages[0]))) || 'zh';
    return /^zh/i.test(n) ? 'zh' : 'en';
  } catch (e) {
    return 'zh';
  }
}
