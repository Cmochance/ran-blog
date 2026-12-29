// 二十四节气日期表（北京时间日期）
// 2026 年据国立天文台暦要項（JST）与 daokeyi 的北京时间换算核对；
// 2027 年据同表（个别临近午夜的节气与北京时间可能差 1 天，届时以当年实测为准）；
// 2028 年小寒/大寒仅作跨年兜底。
// 每行：[名称, 月, 日, 季节小标（站内口径：初/仲/晚，与站点头图徽章一致）, emoji, 一句话]
const TERMS_BY_YEAR = {
  2026: [
    ['小寒', 1, 5, '晚冬', '⛄', '冷气积久，岁暮天寒'],
    ['大寒', 1, 20, '晚冬', '⛄', '一年最冷，春在咫尺'],
    ['立春', 2, 4, '初春', '🌱', '东风解冻，万物始生'],
    ['雨水', 2, 18, '初春', '💧', '雨润无声，春回大地'],
    ['惊蛰', 3, 5, '仲春', '🐛', '春雷乍动，虫醒花开'],
    ['春分', 3, 20, '仲春', '🌸', '昼夜均分，花开正好'],
    ['清明', 4, 5, '晚春', '🌿', '气清景明，踏青时节'],
    ['谷雨', 4, 20, '晚春', '🌧️', '雨生百谷，春将暮矣'],
    ['立夏', 5, 5, '初夏', '☀️', '夏日初长，万物并秀'],
    ['小满', 5, 21, '初夏', '🌾', '麦粒渐满，小得盈满'],
    ['芒种', 6, 6, '仲夏', '🌾', '有芒之谷，抢种抢收'],
    ['夏至', 6, 21, '仲夏', '🌞', '昼最长，夜最短'],
    ['小暑', 7, 7, '晚夏', '🌡️', '温风至，暑气渐盛'],
    ['大暑', 7, 23, '晚夏', '🔥', '一年最热，荷香满塘'],
    ['立秋', 8, 7, '初秋', '🍂', '暑去凉来，秋意初现'],
    ['处暑', 8, 23, '初秋', '🍃', '暑气渐退，秋高气爽'],
    ['白露', 9, 7, '仲秋', '💧', '露凝而白，秋意渐浓'],
    ['秋分', 9, 23, '仲秋', '🍁', '昼夜均分，丹桂飘香'],
    ['寒露', 10, 8, '晚秋', '🌫️', '露冷寒生，秋意深浓'],
    ['霜降', 10, 23, '晚秋', '🌨️', '霜降草枯，秋之尾声'],
    ['立冬', 11, 7, '初冬', '🧣', '冬日始，万物收藏'],
    ['小雪', 11, 22, '初冬', '❄️', '雪落无声，初冬渐深'],
    ['大雪', 12, 7, '仲冬', '🌨️', '雪压青松，冬意正浓'],
    ['冬至', 12, 22, '仲冬', '🥟', '昼最短，夜最长'],
  ],
  2027: [
    ['小寒', 1, 5, '晚冬', '⛄', '冷气积久，岁暮天寒'],
    ['大寒', 1, 20, '晚冬', '⛄', '一年最冷，春在咫尺'],
    ['立春', 2, 4, '初春', '🌱', '东风解冻，万物始生'],
    ['雨水', 2, 19, '初春', '💧', '雨润无声，春回大地'],
    ['惊蛰', 3, 6, '仲春', '🐛', '春雷乍动，虫醒花开'],
    ['春分', 3, 21, '仲春', '🌸', '昼夜均分，花开正好'],
    ['清明', 4, 5, '晚春', '🌿', '气清景明，踏青时节'],
    ['谷雨', 4, 20, '晚春', '🌧️', '雨生百谷，春将暮矣'],
    ['立夏', 5, 6, '初夏', '☀️', '夏日初长，万物并秀'],
    ['小满', 5, 21, '初夏', '🌾', '麦粒渐满，小得盈满'],
    ['芒种', 6, 6, '仲夏', '🌾', '有芒之谷，抢种抢收'],
    ['夏至', 6, 21, '仲夏', '🌞', '昼最长，夜最短'],
    ['小暑', 7, 7, '晚夏', '🌡️', '温风至，暑气渐盛'],
    ['大暑', 7, 23, '晚夏', '🔥', '一年最热，荷香满塘'],
    ['立秋', 8, 8, '初秋', '🍂', '暑去凉来，秋意初现'],
    ['处暑', 8, 23, '初秋', '🍃', '暑气渐退，秋高气爽'],
    ['白露', 9, 7, '仲秋', '💧', '露凝而白，秋意渐浓'],
    ['秋分', 9, 23, '仲秋', '🍁', '昼夜均分，丹桂飘香'],
    ['寒露', 10, 8, '晚秋', '🌫️', '露冷寒生，秋意深浓'],
    ['霜降', 10, 23, '晚秋', '🌨️', '霜降草枯，秋之尾声'],
    ['立冬', 11, 8, '初冬', '🧣', '冬日始，万物收藏'],
    ['小雪', 11, 22, '初冬', '❄️', '雪落无声，初冬渐深'],
    ['大雪', 12, 7, '仲冬', '🌨️', '雪压青松，冬意正浓'],
    ['冬至', 12, 22, '仲冬', '🥟', '昼最短，夜最长'],
  ],
  2028: [
    ['小寒', 1, 5, '晚冬', '⛄', '冷气积久，岁暮天寒'],
    ['大寒', 1, 20, '晚冬', '⛄', '一年最冷，春在咫尺'],
  ],
};

function toDayNum(y, m, d) {
  return Date.UTC(y, m - 1, d) / 86400000;
}

function dayNumToDate(n) {
  const d = new Date(n * 86400000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// now 默认当前时间；按北京时间日期算当前节气、下一节气与倒计时
export function getSolarTermInfo(now = new Date()) {
  const bj = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 60000);
  const y = bj.getFullYear();
  const m = bj.getMonth() + 1;
  const d = bj.getDate();
  const todayNum = toDayNum(y, m, d);

  const seq = [];
  for (const yr of [y - 1, y, y + 1]) {
    const rows = TERMS_BY_YEAR[yr];
    if (!rows) continue;
    for (const [name, mo, da, season, emoji, desc] of rows) {
      seq.push({
        name,
        season,
        emoji,
        desc,
        date: `${yr}-${String(mo).padStart(2, '0')}-${String(da).padStart(2, '0')}`,
        dayNum: toDayNum(yr, mo, da),
      });
    }
  }
  seq.sort((a, b) => a.dayNum - b.dayNum);

  let current = seq[0];
  let next = seq[1];
  for (let i = 0; i < seq.length; i++) {
    if (seq[i].dayNum <= todayNum) {
      current = seq[i];
      next = seq[i + 1];
    }
  }

  const totalDays = next.dayNum - current.dayNum;
  const elapsed = todayNum - current.dayNum;
  const daysToNext = next.dayNum - todayNum;
  const progress = Math.min(100, Math.max(0, Math.round((elapsed / totalDays) * 100)));
  return {
    today: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
    current,
    next,
    // 本节气截止日 = 下一节气前一日
    currentEnd: dayNumToDate(next.dayNum - 1),
    elapsed,
    totalDays,
    daysToNext,
    progress,
  };
}

// 冬至装饰（页眉小徽章 + 饺子）：冬至前 7 天起显示倒计时，
// 冬至节气期间（至小寒前一日）显示正式徽章，其余时间不显示。
// 入参为 getSolarTermInfo() 的返回值，构建时算好、每天同步重建自动切换。
export function getWinterSolsticeDecor(info) {
  if (info.current.name === '冬至') {
    return { show: true, phase: 'current', daysTo: 0, date: info.current.date };
  }
  if (info.next.name === '冬至' && info.daysToNext <= 7) {
    return { show: true, phase: 'countdown', daysTo: info.daysToNext, date: info.next.date };
  }
  return { show: false, phase: 'off', daysTo: null, date: null };
}

// 圣诞装饰（页眉小徽章 + 圣诞树/星星/铃铛/礼物）：12-23 起倒计时，
// 12-24 平安夜，12-25 至 12-26 圣诞快乐，12-27 起自动收起。
// 入参为 getSolarTermInfo() 的返回值（用其中的北京时间 today），
// 构建时算好、每天同步重建自动切换；每年同窗口生效。
export function getChristmasDecor(info) {
  const [y, m, d] = info.today.split('-').map(Number);
  const date = `${y}-12-25`;
  if (m !== 12) return { show: false, phase: 'off', daysTo: null, date: null };
  if (d === 23) return { show: true, phase: 'countdown', daysTo: 2, date };
  if (d === 24) return { show: true, phase: 'eve', daysTo: 1, date };
  if (d === 25 || d === 26) return { show: true, phase: 'current', daysTo: 0, date };
  return { show: false, phase: 'off', daysTo: null, date: null };
}

// 元旦装饰（页眉小徽章 + 烟花/彩带小挂件）：12-29 起倒计时，
// 12-31 跨年夜，1-01 至 1-02 元旦快乐，1-03 起自动收起
// （冬至饺子回来至小寒前一日）。入参为 getSolarTermInfo() 的返回值
// （用其中的北京时间 today），构建时算好、每天同步重建自动切换；
// 每年同窗口生效，跨年时 date 指向次年 1 月 1 日。
export function getNewYearDecor(info) {
  const [y, m, d] = info.today.split('-').map(Number);
  if (m === 12 && d >= 29 && d <= 30) {
    return { show: true, phase: 'countdown', daysTo: 32 - d, date: `${y + 1}-01-01` };
  }
  if (m === 12 && d === 31) {
    return { show: true, phase: 'eve', daysTo: 1, date: `${y + 1}-01-01` };
  }
  if (m === 1 && (d === 1 || d === 2)) {
    return { show: true, phase: 'current', daysTo: 0, date: `${y}-01-01` };
  }
  return { show: false, phase: 'off', daysTo: null, date: null };
}
