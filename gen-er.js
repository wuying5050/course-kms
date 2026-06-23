const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const T = [
  { id: 't1', name: '1.机器人状态统计', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '异常数', pk: 0, fk: '' },
    { n: '异常中的机器人', pk: 0, fk: '机器人编号' },
    { n: '任务中数', pk: 0, fk: '' },
    { n: '任务中的机器人列表', pk: 0, fk: '机器人编号' },
    { n: '空闲数', pk: 0, fk: '' },
    { n: '空闲中的机器人列表', pk: 0, fk: '机器人编号' },
    { n: '充电中数', pk: 0, fk: '' },
    { n: '充电中的机器人列表', pk: 0, fk: '机器人编号' },
    { n: '离线数', pk: 0, fk: '' },
    { n: '离线中的机器人列表', pk: 0, fk: '机器人编号' },
    { n: '在线数', pk: 0, fk: '' },
    { n: '在线中的机器人列表', pk: 0, fk: '机器人编号' }
  ]},
  { id: 't2', name: '2.机器人类型统计', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '机器人类型', pk: 1, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '数量', pk: 0, fk: '' }
  ]},
  { id: 't3', name: '3.机器人状态信息详情', core: true, fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '机器人类型', pk: 0, fk: '机器人类型' },
    { n: '机器人编号', pk: 1, fk: '' },
    { n: '电量', pk: 0, fk: '' },
    { n: '运行状态', pk: 0, fk: '' },
    { n: '是否自动泊车', pk: 0, fk: '' },
    { n: '是否自动充电', pk: 0, fk: '' },
    { n: '任务编号', pk: 0, fk: '任务编号' },
    { n: '总里程数', pk: 0, fk: '' },
    { n: '连接状态', pk: 0, fk: '' },
    { n: '地图编码', pk: 0, fk: '' },
    { n: '控制模式', pk: 0, fk: '' },
    { n: '调度模式', pk: 0, fk: '' },
    { n: 'X坐标', pk: 0, fk: '' },
    { n: 'Y坐标', pk: 0, fk: '' },
    { n: '当前速度', pk: 0, fk: '' },
    { n: '定位状态', pk: 0, fk: '' }
  ]},
  { id: 't4', name: '4.机器人电池信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '电池ID', pk: 0, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '健康度', pk: 0, fk: '' },
    { n: '电量百分比', pk: 0, fk: '' },
    { n: '当前电量', pk: 0, fk: '' },
    { n: '电池温度', pk: 0, fk: '' },
    { n: '电池充电次数', pk: 0, fk: '' },
    { n: '充电电流', pk: 0, fk: '' },
    { n: '放电电流', pk: 0, fk: '' },
    { n: '电池电压', pk: 0, fk: '' }
  ]},
  { id: 't5', name: '5.任务信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '任务编号', pk: 1, fk: '' },
    { n: '任务状态', pk: 0, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '任务流程ID', pk: 0, fk: '任务流程ID' },
    { n: '创建时间', pk: 0, fk: '' },
    { n: '完成时间', pk: 0, fk: '' }
  ]},
  { id: 't6', name: '6.任务流程信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '任务流程ID', pk: 1, fk: '' },
    { n: '编码', pk: 0, fk: '' },
    { n: '名称', pk: 0, fk: '' },
    { n: '优先级', pk: 0, fk: '' },
    { n: '发布状态', pk: 0, fk: '' },
    { n: '创建时间', pk: 0, fk: '' },
    { n: '修改时间', pk: 0, fk: '' }
  ]},
  { id: 't7', name: '7.节点信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '节点编码', pk: 1, fk: '' },
    { n: '节点类型', pk: 0, fk: '' },
    { n: '节点名称', pk: 0, fk: '' },
    { n: '节点提示', pk: 0, fk: '' },
    { n: '动作分类', pk: 0, fk: '' },
    { n: '创建时间', pk: 0, fk: '' }
  ]},
  { id: 't8', name: '8.节点持续时间详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '节点编码', pk: 0, fk: '节点编码' },
    { n: '节点名称', pk: 0, fk: '' },
    { n: '节点类型', pk: 0, fk: '' },
    { n: '成功平均执行时长', pk: 0, fk: '' },
    { n: '失败平均执行时长', pk: 0, fk: '' }
  ]},
  { id: 't9', name: '9.订单信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: 'id', pk: 0, fk: '' },
    { n: '订单编号', pk: 1, fk: '' },
    { n: '订单来源', pk: 0, fk: '' },
    { n: '物料编码', pk: 0, fk: '' },
    { n: '起点库区', pk: 0, fk: '' },
    { n: '起点库位', pk: 0, fk: '' },
    { n: '终点库区', pk: 0, fk: '' },
    { n: '终点库位', pk: 0, fk: '' },
    { n: '优先级', pk: 0, fk: '' },
    { n: '订单状态', pk: 0, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '创建时间', pk: 0, fk: '' }
  ]},
  { id: 't10', name: '10.运单信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '运单ID', pk: 0, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '订单编号', pk: 0, fk: '订单编号' },
    { n: '任务流程Id', pk: 0, fk: '任务流程ID' },
    { n: '任务编号', pk: 0, fk: '任务编号' },
    { n: '状态', pk: 0, fk: '' },
    { n: '创建时间', pk: 0, fk: '' }
  ]},
  { id: 't11', name: '11.异常信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: 'id', pk: 0, fk: '' },
    { n: '异常编码', pk: 0, fk: '' },
    { n: '异常等级', pk: 0, fk: '' },
    { n: '异常来源', pk: 0, fk: '' },
    { n: '状态', pk: 0, fk: '' },
    { n: '机器人编号', pk: 0, fk: '机器人编号' },
    { n: '任务ID', pk: 0, fk: '任务编号' },
    { n: '设备ID', pk: 0, fk: '' },
    { n: '创建时间', pk: 0, fk: '' },
    { n: '关闭时间', pk: 0, fk: '' },
    { n: '描述', pk: 0, fk: '' },
    { n: '解决措施', pk: 0, fk: '' }
  ]},
  { id: 't12', name: '12.服务器信息详情', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '服务器唯一编码', pk: 0, fk: '' },
    { n: '操作系统', pk: 0, fk: '' },
    { n: '操作系统版本', pk: 0, fk: '' },
    { n: 'CPU型号', pk: 0, fk: '' },
    { n: 'CPU温度', pk: 0, fk: '' },
    { n: 'CPU核数', pk: 0, fk: '' },
    { n: '线程总数', pk: 0, fk: '' },
    { n: '内存', pk: 0, fk: '' },
    { n: '硬盘容量', pk: 0, fk: '' },
    { n: 'CPU使用率', pk: 0, fk: '' },
    { n: '内存使用率', pk: 0, fk: '' },
    { n: '硬盘使用率', pk: 0, fk: '' },
    { n: 'Java版本', pk: 0, fk: '' },
    { n: 'JavaCpu使用率', pk: 0, fk: '' },
    { n: 'MysqlCpu使用率', pk: 0, fk: '' },
    { n: 'Java内存使用率', pk: 0, fk: '' },
    { n: 'Mysql内存使用率', pk: 0, fk: '' },
    { n: 'MySQLInsert', pk: 0, fk: '' },
    { n: 'MySQLUpdate', pk: 0, fk: '' },
    { n: 'MySQLDelete', pk: 0, fk: '' },
    { n: 'MySQLSelect', pk: 0, fk: '' }
  ]},
  { id: 't13', name: '13.设备数量统计', fields: [
    { n: '时间戳', pk: 0, fk: '' },
    { n: '货架数量', pk: 0, fk: '' },
    { n: '充电桩数量', pk: 0, fk: '' },
    { n: '自动门数量', pk: 0, fk: '' },
    { n: '风淋门数量', pk: 0, fk: '' },
    { n: '暂存架数量', pk: 0, fk: '' },
    { n: '提升机数量', pk: 0, fk: '' }
  ]}
];

const CONNECTIONS = [
  { from: 't3', fromField: '机器人编号', to: 't1', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '机器人编号', to: 't2', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '机器人类型', to: 't2', toField: '机器人类型', fk: '机器人类型' },
  { from: 't3', fromField: '机器人编号', to: 't4', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '机器人编号', to: 't5', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '任务编号', to: 't5', toField: '任务编号', fk: '任务编号' },
  { from: 't3', fromField: '机器人编号', to: 't9', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '机器人编号', to: 't10', toField: '机器人编号', fk: '机器人编号' },
  { from: 't3', fromField: '机器人编号', to: 't11', toField: '机器人编号', fk: '机器人编号' },
  { from: 't5', fromField: '任务编号', to: 't10', toField: '任务编号', fk: '任务编号' },
  { from: 't5', fromField: '任务编号', to: 't11', toField: '任务ID', fk: '任务编号' },
  { from: 't5', fromField: '任务流程ID', to: 't6', toField: '任务流程ID', fk: '任务流程ID' },
  { from: 't6', fromField: '任务流程ID', to: 't10', toField: '任务流程Id', fk: '任务流程ID' },
  { from: 't9', fromField: '订单编号', to: 't10', toField: '订单编号', fk: '订单编号' },
  { from: 't7', fromField: '节点编码', to: 't8', toField: '节点编码', fk: '节点编码' }
];

const FK_COLORS = {
  '机器人编号': '#c2410c',
  '任务编号': '#1d4ed8',
  '订单编号': '#15803d',
  '任务流程ID': '#b45309',
  '节点编码': '#7e22ce',
  '机器人类型': '#0e7490'
};

const FH = 20;
const HH = 30;
const PAD = 6;
const FONT_SIZE = 11;
const HEADER_FONT = 12;

function calcTextWidth(text, size) {
  let w = 0;
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      w += size;
    } else {
      w += size * 0.6;
    }
  }
  return w;
}

function calcTableWidth(t) {
  let maxW = calcTextWidth(t.name, HEADER_FONT) + 40;
  for (const f of t.fields) {
    let fw = 20;
    fw += calcTextWidth(f.n, FONT_SIZE);
    if (f.pk) fw += 30;
    if (f.fk) fw += calcTextWidth('→' + f.fk, 9) + 10;
    if (fw > maxW) maxW = fw;
  }
  return Math.ceil(maxW) + 20;
}

const tMap = {};
T.forEach(t => { tMap[t.id] = t; t._w = calcTableWidth(t); t._h = HH + PAD * 2 + t.fields.length * FH; });

const layout = [
  { id: 't6', col: 0, row: 0 },
  { id: 't5', col: 0, row: 1 },
  { id: 't7', col: 0, row: 2 },
  { id: 't8', col: 0, row: 3 },
  { id: 't12', col: 0, row: 4 },
  { id: 't13', col: 0, row: 5 },
  { id: 't3', col: 1, row: 0 },
  { id: 't10', col: 1, row: 1 },
  { id: 't11', col: 1, row: 2 },
  { id: 't9', col: 1, row: 3 },
  { id: 't2', col: 2, row: 0 },
  { id: 't1', col: 2, row: 1 },
  { id: 't4', col: 2, row: 2 }
];

const COL_GAP = 140;
const ROW_GAP = 32;
const MARGIN = 50;

const colMaxW = [0, 0, 0];
layout.forEach(item => {
  const t = tMap[item.id];
  if (t._w > colMaxW[item.col]) colMaxW[item.col] = t._w;
});

const colX = [MARGIN];
for (let i = 1; i <= 2; i++) {
  colX[i] = colX[i - 1] + colMaxW[i - 1] + COL_GAP;
}

const positions = {};
const rowY = {};
layout.forEach(item => {
  const t = tMap[item.id];
  const col = item.col;
  if (rowY[col] === undefined) rowY[col] = MARGIN;
  item.x = colX[col];
  item.y = rowY[col];
  item.w = t._w;
  item.h = t._h;
  positions[item.id] = item;
  rowY[col] += t._h + ROW_GAP;
});

const svgW = Math.max(...layout.map(l => l.x + l.w)) + MARGIN;
const svgH = Math.max(...layout.map(l => l.y + l.h)) + MARGIN + 40;

let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}" height="${svgH}" viewBox="0 0 ${svgW} ${svgH}">`;
svg += `<rect width="${svgW}" height="${svgH}" fill="#fffbf5"/>`;

svg += `<defs>
<marker id="arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#9ca3af"/></marker>
<style>
  .th { font-family: "Microsoft YaHei","PingFang SC",sans-serif; }
  .tm { font-family: "Consolas","Courier New",monospace; }
</style>
</defs>`;

svg += `<text x="${svgW / 2}" y="28" text-anchor="middle" class="th" fill="#9a3412" font-size="16" font-weight="700">调度系统数据表关联关系 ER 图</text>`;

const connLines = [];
CONNECTIONS.forEach(c => {
  const from = positions[c.from];
  const to = positions[c.to];
  if (!from || !to) return;
  const color = FK_COLORS[c.fk] || '#9ca3af';

  const fromT = tMap[c.from];
  const toT = tMap[c.to];
  let fromFI = fromT.fields.findIndex(f => f.n === c.fromField);
  let toFI = toT.fields.findIndex(f => f.n === c.toField);
  if (fromFI < 0) fromFI = 0;
  if (toFI < 0) toFI = 0;

  const fromY = from.y + HH + PAD + fromFI * FH + FH / 2;
  const toY = to.y + HH + PAD + toFI * FH + FH / 2;

  let pts;
  if (from.x + from.w < to.x) {
    const midX = from.x + from.w + (to.x - from.x - from.w) / 2;
    pts = [
      [from.x + from.w, fromY],
      [midX, fromY],
      [midX, toY],
      [to.x, toY]
    ];
  } else if (from.x > to.x + to.w) {
    const midX = to.x + to.w + (from.x - to.x - to.w) / 2;
    pts = [
      [from.x, fromY],
      [midX, fromY],
      [midX, toY],
      [to.x + to.w, toY]
    ];
  } else {
    const goRight = from.x < to.x;
    const exitX = goRight ? from.x + from.w + 16 : from.x - 16;
    const entryX = goRight ? to.x - 16 : to.x + to.w + 16;
    const midX = (exitX + entryX) / 2;
    const midY = fromY + (toY - fromY) / 2;
    pts = [
      [goRight ? from.x + from.w : from.x, fromY],
      [exitX, fromY],
      [exitX, midY],
      [entryX, midY],
      [entryX, toY],
      [goRight ? to.x : to.x + to.w, toY]
    ];
  }

  const ptsStr = pts.map(p => p.join(',')).join(' ');
  connLines.push(`<polyline points="${ptsStr}" fill="none" stroke="${color}" stroke-width="1.2" opacity="0.55"/>`);

  const labelX = pts[1][0] + 3;
  const labelY = Math.min(fromY, toY) - 3;
  connLines.push(`<text x="${labelX}" y="${labelY}" class="th" fill="${color}" font-size="9" opacity="0.8">${c.fk}</text>`);
});

svg += connLines.join('\n');

layout.forEach(item => {
  const t = tMap[item.id];
  const x = item.x, y = item.y, w = item.w, h = item.h;
  const isCore = t.core;

  svg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="#fff" stroke="${isCore ? '#f97316' : '#d6d3d1'}" stroke-width="${isCore ? '1.5' : '0.8'}"/>`;

  const headerColor = isCore ? '#f97316' : '#fb923c';
  svg += `<rect x="${x}" y="${y}" width="${w}" height="${HH}" rx="5" fill="${headerColor}"/>`;
  svg += `<rect x="${x}" y="${y + HH - 5}" width="${w}" height="5" fill="${headerColor}"/>`;
  svg += `<text x="${x + w / 2}" y="${y + HH - 8}" text-anchor="middle" class="th" fill="#fff" font-size="${HEADER_FONT}" font-weight="700">${t.name}</text>`;

  t.fields.forEach((f, i) => {
    const fy = y + HH + PAD + i * FH;
    const isPk = f.pk;
    const isFk = !!f.fk;

    if (i % 2 === 0) {
      svg += `<rect x="${x + 1}" y="${fy}" width="${w - 2}" height="${FH}" fill="#fffaf5" opacity="0.5"/>`;
    }

    let prefix = '';
    let fColor = '#57534e';
    let fWeight = '400';
    if (isPk) {
      prefix = 'PK ';
      fColor = '#9a3412';
      fWeight = '700';
    } else if (isFk) {
      prefix = 'FK ';
      fColor = '#1e40af';
      fWeight = '600';
    }

    svg += `<text x="${x + 8}" y="${fy + FH - 5}" class="tm" fill="${fColor}" font-size="${FONT_SIZE}" font-weight="${fWeight}">${prefix}${f.n}</text>`;

    if (isFk) {
      svg += `<text x="${x + w - 8}" y="${fy + FH - 5}" text-anchor="end" class="tm" fill="#60a5fa" font-size="9">→${f.fk}</text>`;
    }
  });
});

const legendX = MARGIN;
const legendY = svgH - 30;
let legendItems = Object.entries(FK_COLORS).map(([k, v]) =>
  `<line x1="0" y1="-3" x2="18" y2="-3" stroke="${v}" stroke-width="2"/>`
  + `<text x="22" y="0" class="th" fill="#78716c" font-size="10">${k}</text>`
);
let lx = legendX;
legendItems.forEach(item => {
  svg += `<g transform="translate(${lx},${legendY})">${item}</g>`;
  lx += 100;
});

svg += `</svg>`;

const svgPath = path.join('C:\\Users\\wwuyi\\Desktop\\2026042sample\\New_sample', '调度系统ER图.svg');
const pngPath = path.join('C:\\Users\\wwuyi\\Desktop\\2026042sample\\New_sample', '调度系统ER图.png');

fs.writeFileSync(svgPath, svg, 'utf-8');
console.log('SVG saved:', svgPath);

sharp(Buffer.from(svg))
  .png()
  .toFile(pngPath)
  .then(() => {
    console.log('PNG saved:', pngPath);
    console.log('Done! Image size:', svgW, 'x', svgH);
  })
  .catch(err => {
    console.error('PNG conversion error:', err.message);
    console.log('SVG file is still available at:', svgPath);
  });
