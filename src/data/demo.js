// 采发发会员端 · 演示数据（与原 demo 逐字对齐）
export const IMG = (n) => import.meta.env.BASE_URL + 'images/' + n;

// ---------- 顶部组织切换 ----------
export const ORGS = [
  { id: 'fx', name: '杭州飞象福利科技有限公司', short: '杭州飞象福利科技', role: '管理员', ini: '飞' },
  { id: 'fx2', name: '杭州飞象数字科技有限公司', short: '杭州飞象数字科技', role: '成员', ini: '数' },
  { id: 'np', name: '宁波拍档贸易有限公司', short: '宁波拍档贸易', role: '成员', ini: '拍' }
];
export const ORG_KEY = 'fafa-org';

// ---------- 全局菜单（rail + 二级面板） ----------
export const MENU = [
  { id: 'fav', name: '常用', hint: '可自定义', sections: [
    { items: [ { n: '资源广场', href: '#' }, { n: '代发订单' }, { n: '售后管理', isNew: true }, { n: '我的商城' } ] } ] },
  { id: 'home', name: '工作台', link: true, href: '/workbench' },
  { id: 'goods', name: '商品', hint: '平台选货', sections: [
    { t: '选货', items: [ { n: '资源广场', href: '#', renamed: true, tip: '平台货盘在这里看明细、上架、代发；原入口只在首页' }, { n: '挑选商品', top: true }, { n: '本地生活', top: true, renamed: true, tip: '原「本地资源场景」9 项合为一个入口' } ] },
    { t: '变更通知', top: true, items: [ { n: '商品变更', renamed: true, tip: '合并：商品变更审核、商品替换日志、代发商品变更通知' } ] } ] },
  { id: 'store', name: '店铺', hint: '我的 · 专供', top: true, sections: [
    { t: '店铺', items: [
      { n: '我的店铺', isNew: true, href: '/store/upgrade', tip: '会员自营店：上传和管理自有商品，与卖家侧同一套商品管理；原「商品库、商品发布、商品导入」' },
      { n: '专供店铺', isNew: true, href: '/store/exclusive', tip: '专供店：看店铺信息、审核供货商品（含信息变更）、看铺货和订单；替代原「供应商管理」' },
      { n: '邀请供应商', isNew: true, href: '/store/invite', tip: '输入供应商手机号发邀请：已是卖家的接受并报价后建立专供关系，未入驻的走卖家入驻流程；发出后专供店铺列表出现「合作建立中」的店铺' } ] } ] },
  { id: 'mall', name: '商城', sections: [
    { t: '商城管理', items: [ { n: '我的商城' }, { n: '我的礼包' }, { n: '扩展应用', top: true, renamed: true, tip: '原「商城扩展应用」6 项合为一个入口，弹窗广告也挪到这里' } ] } ] },
  { id: 'mkt', name: '营销', sections: [
    { t: '名片营销', items: [ { n: '我的名片' }, { n: '数据监测' }, { n: '名片设置' } ] },
    { t: '卡券营销', items: [ { n: '卡券兑换' }, { n: '卡券推广' }, { n: '卡券营销' } ] } ] },
  { id: 'order', name: '订单', sections: [
    { t: '商城订单', items: [ { n: '订单管理' }, { n: '服务订单' }, { n: '下单提醒' } ] },
    { t: '代发', items: [ { n: '批量下单', renamed: true, tip: '原「猫超代发」「其他代发」各一个批量下单，已合并；原「代发选品」已取消，所有代发直接在这里下单' }, { n: '代发订单', renamed: true, tip: '合并：猫超代发 › 下单管理 + 其他代发 › 下单历史' } ] },
    { t: '售后理赔', items: [ { n: '售后管理', isNew: true, tip: '含平台猫超售后、上门取件' }, { n: '理赔管理', isNew: true, href: '/order/claims' }, { n: '退货地址设置', top: true }, { n: '售后代运营', top: true, renamed: true, tip: '原「代售后查询」；平台代处理售后的服务，开通才显示' } ] },
    { t: '猫超集采', items: [ { n: '集采报价' }, { n: '集采订单', renamed: true, tip: '原「下单管理」，改名去掉重名' } ] } ] },
  { id: 'qym', name: '企业码', sections: [
    { t: '服务企业', items: [ { n: '企业管理' }, { n: '员工管理' }, { n: '费控管理' }, { n: '额度发放' } ] },
    { t: '订单中心', items: [ { n: '消费记录' }, { n: '企业码发票', renamed: true, tip: '原「发票管理」，与财务里的同名菜单区分' }, { n: '发票汇总' } ] } ] },
  { id: 'fin', name: '财务', sections: [
    { t: '平台财务', items: [ { n: '账户管理' }, { n: '发票管理' }, { n: '集采财务' }, { n: '营业额申报', top: true } ] },
    { t: '商城财务', items: [ { n: '短信管理' }, { n: '额度管理' }, { n: '额度明细' }, { n: '开票审核' }, { n: '微信支付配置' } ] },
    { t: '交易明细', items: [ { n: '服务交易明细' }, { n: '代发交易明细', renamed: true, tip: '原「猫超交易明细」，是否改名待确认' }, { n: '商品交易明细', top: true } ] } ] },
  { id: 'data', name: '数据', sections: [
    { items: [ { n: '经营分析', isNew: true, href: '/biz', tip: '按商城看整体和每个商城的经营情况' }, { n: '订单分析' }, { n: '用户分析' }, { n: '订单明细' } ] } ] }
];

// rail 图标（21×21，stroke 1.8）
export const RAIL_ICONS = {
  fav: ['m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z'],
  home: ['M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4z'],
  goods: ['M21 8 12 3 3 8v8l9 5 9-5z', 'm3 8 9 5 9-5', 'M12 13v8'],
  store: ['M4 9.5 5.5 4h13L20 9.5', 'M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0', 'M5.5 12v8h13v-8', 'M10 20v-4h4v4'],
  mall: ['M5 8h14l-1 12H6z', 'M9 8V6.5a3 3 0 0 1 6 0V8'],
  mkt: ['M4 10v4h3l6 4V6L7 10z', 'M16.5 9a4 4 0 0 1 0 6', 'M19 6.5a7.5 7.5 0 0 1 0 11'],
  order: ['M5 3.5h14v17H5z', 'M9 8.5h6', 'M9 12h6', 'M9 15.5h3.5'],
  qym: ['M4 4h6v6H4z', 'M14 4h6v6h-6z', 'M4 14h6v6H4z', 'M14 14h2.5v2.5H14z', 'M20 14v6h-6'],
  fin: ['M3 6h18v13H3z', 'M3 10h18', 'M7 15h4'],
  data: ['M4 20h16', 'M7 16v-5', 'M12 16V7', 'M17 16v-8']
};

// ---------- 工作台 ----------
export const WB_DAYS = ['11/16', '11/17', '11/18', '11/19', '11/20', '11/21', '11/22'];

export const WB_TODOS = [
  { label: '待付款', num: 1, sub: '商城订单' },
  { label: '待发货', num: 8, sub: '其中 3 单超过 24 小时', urgent: true },
  { label: '代发待处理', tag: '已合并', num: 5, sub: '原猫超代发 2 · 原其他代发 3' },
  { label: '售后 · 理赔', tag: '平台猫超', num: 1, sub: '售后 1（含上门取件 1）· 理赔 0', sub2: '另有 2 单由平台代运营处理' },
  { label: '商品变更待确认', num: 3, sub: '代发商品下架 / 换品', urgent: true }
];

export const WB_PALLETS = [
  { name: '货盘上新 · 东方甄选', source: '飞象自营', isNew: true, meta: '128 款 · 已上架 0 个商城', note: '最新货盘，12/1 起可代发', imgs: ['rice.jpg', 'wine.jpg', 'jingmi.jpg'] },
  { name: '坚果零食礼盒', source: '平台猫超', meta: '86 款 · 已上架 3 个商城', note: '近 7 天新增 6 款', imgs: ['cashew.png', 'macadamia.png', 'crisps.png'] },
  { name: '家清日用', source: '平台猫超', meta: '52 款 · 已上架 1 个商城', note: '员工高频复购品类', imgs: ['bluemoon.jpg', 'kleenex.jpg', 'muji.jpg'] },
  { name: '暖冬关怀', source: '多渠道', isTopic: true, meta: '40 款 · 已上架 0 个商城', note: '冬季慰问场景专题', imgs: ['bear.jpg', 'muji.jpg', 'wine.jpg'] }
];

const money = (v) => '¥' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const moneyTick = (v) => '¥' + v.toLocaleString('en-US');
const up = (t) => ({ text: t, tone: 'up' });
const flat = (t) => ({ text: t, tone: 'flat' });

export const WB_BIZ = {
  mall: { kpis: [
    { id: 'gmv', label: '商城 GMV', value: money(18640), delta: up('↑ 13.5% 较上期'), series: [2108, 2726, 2462, 3077, 2638, 3341, 2288], fmt: money, tick: moneyTick },
    { id: 'ord', label: '支付订单数', value: '212', delta: up('↑ 22 单 较上期'), series: [24, 31, 28, 35, 30, 38, 26], fmt: (v) => v + ' 单', tick: String },
    { id: 'uv', label: '访问人数', behav: true, value: '1,286', delta: up('↑ 14.8% 较上期'), series: [168, 182, 171, 205, 176, 214, 170], fmt: (v) => v + ' 人', tick: String },
    { id: 'cvr', label: '兑换转化率', behav: true, value: '15.4%', delta: flat('↓ 0.6 个百分点') },
    { id: 'issue', label: '发放兑换率', value: '65.6%', delta: up('↑ 4.8 个百分点') }
  ], empty: '近 7 天商城没有订单' },
  drop: { kpis: [
    { id: 'gmv', label: '代发金额', value: money(3286), delta: up('↑ 12.5% 较上期'), series: [328, 0, 756, 412, 0, 1120, 670], fmt: money, tick: moneyTick },
    { id: 'ord', label: '代发订单数', value: '9', delta: up('↑ 2 单 较上期'), series: [1, 0, 2, 1, 0, 3, 2], fmt: (v) => v + ' 单', tick: String },
    { id: 'gp', label: '毛利额', value: money(412.5), delta: flat('↓ 3.1% 较上期'), series: [41, 0, 95, 52, 0, 140, 84.5], fmt: money, tick: moneyTick },
    { id: 'gpr', label: '毛利率', value: '12.6%', delta: flat('↓ 2.0 个百分点') },
    { id: 'asr', label: '售后率', value: '11.1%', delta: flat('上期 0.0%') }
  ] },
  bulk: { kpis: [
    { id: 'gmv', label: '集采金额', value: money(12800), delta: flat('上期 ¥0.00'), series: [0, 0, 12800, 0, 0, 0, 0], fmt: money, tick: moneyTick },
    { id: 'ord', label: '集采订单数', value: '1', delta: flat('上期 0 单'), series: [0, 0, 1, 0, 0, 0, 0], fmt: (v) => v + ' 单', tick: String },
    { id: 'quote', label: '报价单', value: '3', delta: up('↑ 1 张 较上期'), series: [1, 0, 1, 0, 1, 0, 0], fmt: (v) => v + ' 张', tick: String },
    { id: 'conv', label: '报价转化率', value: '33.3%', delta: flat('上期 0.0%') }
  ] }
};

export const WB_FSTEPS = [['进入商城', 1286], ['浏览商详', 1040], ['加购 / 立即购买', 486], ['进入确认订单', 301], ['提交订单', 248], ['创单成功', 236], ['支付成功', 198]];
export const WB_BULK_FUNNEL = [['报价单', 3], ['客户已确认', 2], ['已下单', 1]];

export const WB_TOUR = [
  { key: 'order.代发', t: '代发合并为一套', d: '「猫超代发」「其他代发」合并到这里：两个「批量下单」合二为一；「下单管理」「下单历史」合并为「代发订单」，两套历史订单都在里面。' },
  { key: 'order.售后理赔', t: '新增：售后与理赔', d: '平台猫超代发的退货退款、上门取件在「售后管理」，理赔在「理赔管理」。原「代售后查询」改名为「售后代运营」，也在这里。' },
  { key: 'goods.选货', t: '选货集中到「商品 › 选货」', d: '运营货盘都在「资源广场」，可以直接上架到商城或代发下单。原「其他代发 › 代发选品」已取消，代发统一在「订单 › 代发 › 批量下单」操作。' },
  { key: 'store.店铺', t: '新增「店铺」：我的店铺、专供店铺', d: '自有商品在「我的店铺」上传和管理（原商品库、商品发布、商品导入）；供应商为你开的专供店在「专供店铺」，供货商品经你审核通过后才进资源广场。名片营销、卡券营销在「营销」。' },
  { key: 'todo', t: '代发待办直接在工作台处理', d: '代发待处理、售后与理赔的数量都在这里，点格子直达对应列表。' },
  { key: 'guide', t: '关闭后也能随时重看', d: '指引没看完时这里有红点。下次登录还会提醒，过渡期内入口一直保留。' }
];

export const WB_BANNER = '代发入口已合并：「猫超代发」「其他代发」合并为「订单 › 代发」，两套历史订单都在「代发订单」查看。新增平台猫超售后（含上门取件）和理赔，在「订单 › 售后理赔」处理。';

// ---------- 我的店铺（store-mine） ----------
export const MINE_SHOP = {
  name: '飞象福利自营店', status: '营业中', badge: '会员自营店',
  desc: '杭州飞象福利科技 · 自有商品只供自己的商城和代发使用，上架后直接进入你的资源广场「自营」来源，无需审核'
};

export const MINE_PRODUCTS = [
  { tab: 'on', img: 'bear.jpg', name: '小熊 多功能电煮锅 1.6L', code: 'FX-BEAR-01', specs: '2 个规格', cost: 89, market: 169, sale: 139, stock: '可用 120 个', lead: '现货 3 天内出货', malls: ['吉利 · 双十一', '杭州银行 · 年货节'], orders: 64, src: '手工录入' },
  { tab: 'on', img: 'muji.jpg', name: '大豆纤维四件套 1.8m', code: 'FX-BED-02', specs: '3 个规格', cost: 146, market: 329, sale: 259, stock: '可用 80 套', lead: '订货 7 天内出货', malls: ['杭州银行 · 年货节'], orders: 23, src: '表格发品' },
  { tab: 'on', img: 'wine.jpg', name: '企业定制 酱香型白酒礼盒 500ml', code: 'FX-WINE-01', specs: '1 个规格', cost: 210, market: 468, sale: 398, stock: '可用 60 盒', lead: '现货 2 天内出货', malls: ['阿里巴巴 · 端午', '浙江电信 · 中秋国庆', '吉利 · 双十一'], orders: 118, src: '' },
  { tab: 'on', img: 'jingmi.jpg', name: '生鲜提货卡 200 元（兑换码核销）', code: 'FX-CARD-200', specs: '1 个规格', cost: 172, market: 200, sale: 198, stock: '可用 1,000 张', lead: '发码即时', malls: ['网易 · 生日'], orders: 33, src: '手工录入' },
  { tab: 'draft', img: 'kleenex.jpg', name: '湿厕纸家庭装（待补充主图）', code: 'FX-DRAFT-07', specs: '1 个规格', cost: 0, market: 0, sale: 0, stock: '—', lead: '—', malls: [], orders: 0, src: '找同款发品 · 待完善' },
  { tab: 'off', img: 'bluemoon.jpg', name: '洗衣液 3kg 自采款（已下架）', code: 'FX-OLD-03', specs: '1 个规格', cost: 42, market: 69, sale: 59, stock: '可用 0 瓶', lead: '—', malls: [], orders: 0, src: '' }
];

export const MINE_ADD_METHODS = [
  { icon: '⌕', t: '找同款发品', d: '上传一张商品图，从平台商品库找到同款，自动带出名称、类目、品牌、参数和详情。', fit: '适合：标品、平台上已有同款' },
  { icon: '▦', t: '表格发品', d: '下载模板批量填写，一次导入多个商品；导入后逐条校验并给出失败明细。', fit: '适合：存量自有商品一次性搬上来' },
  { icon: '✎', t: '手工录入', d: '按图片/视频、基础信息、规格/供价、履约/售后、详情说明五步填写，有智能录入助手。', fit: '适合：定制品、非标品' }
];

// ---------- 专供店铺（store-exclusive） ----------
export const EX_TODAY = '2026-11-25';

// 服务标签（来源卖家侧店铺设置）
export const EX_TAGS = {
  cert: { n: '企业认证', cls: 'b' }, df: { n: '一件代发', cls: 'g' }, ship: { n: '物流配送', cls: 'g' },
  code: { n: '兑换码核销', cls: 'g' }, spot: { n: '现货', cls: 'g' }, order: { n: '订货', cls: 'r' },
  r7: { n: '支持7天无理由', cls: 'a' }, nor7: { n: '非质量问题不支持退换', cls: 'r' }
};

export const EX_STORES = [
  { id: 'nl', src: '我邀请', name: '暖礼优选礼赠店', ini: '暖', hue: '15,143,132', corp: '杭州暖礼商贸有限公司', cert: '企业已认证', status: '合作中', since: '2026-10-12', until: '2027-10-11', contact: '王经理 · 138****2061', cats: '粮油、零食、家清', city: '浙江杭州',
    tags: ['cert', 'df', 'ship', 'spot', 'r7'], svc: { daily: '300+', ship48: '98%', pick24: '97%', after: '1.2%' }, newMonthly: '20+', lead: '2–3 天',
    note: '运费按实际收货地址核算，包装费用按具体要求确认；现货 3 天内出货',
    goods: [
      { id: 'rice', supply: '一件代发 · 含税', img: 'rice.jpg', name: '柴火大院 香稻贡米 5kg', spec: '5kg · 1 个规格', stock: '可供 860 袋', lead: '现货 2 天内出货', cat: '粮油米面 / 大米', brand: '柴火大院', barcode: '6923450601017', sell: '当年新米 · 东北黑土核心产区', quals: ['食品生产许可证（SC）', '批次出厂检验报告'], detail: ['东北黑土核心产区一季稻，生长期 ≥138 天；碾磨只取稻米中段，颗粒饱满半透明。', '建议米水比 1:1.2，煮饭油亮软糯、回甘明显，冷饭不回生；适合食堂集采与年节礼盒。'], now: 52.8, market: 79.9, ref: 54.9, ver: 'V1', review: 'approved', malls: ['杭州银行 · 年货节', '浙江电信 · 中秋国庆', '网易 · 生日'], orders: 186, gmv: 13207 },
      { id: 'cashew', supply: '一件代发 · 含税', img: 'cashew.png', name: '三只松鼠 炭烧腰果 500g', spec: '500g · 1 个规格', stock: '可供 420 袋', lead: '现货 3 天内出货', cat: '休闲零食 / 坚果', brand: '三只松鼠', barcode: '6923450602021', sell: '炭烧酥脆 · W240 整粒大果', quals: ['食品生产许可证（SC）', '批次出厂检验报告'], detail: ['越南 W240 整粒腰果，炭烧工艺非油炸；带衣轻盐，酥脆不油腻。', '500g 罐装充氮保鲜，配密封盖；保质期 8 个月，生产日期见罐底。'], now: 38.5, market: 59.9, ref: 41.2, ver: 'V1', review: 'approved', malls: ['杭州银行 · 年货节', '吉利 · 双十一'], orders: 94, gmv: 4982 },
      { id: 'blue', supply: '一件代发 · 含税', img: 'bluemoon.jpg', name: '蓝月亮 深层洁净洗衣液 3kg+1kg', spec: '套装 · 1 个规格', stock: '可供 300 套', lead: '现货 3 天内出货', cat: '家清日用 / 洗衣液', brand: '蓝月亮', barcode: '6902022135019', sell: '深层洁净 · 低泡易漂配方', quals: ['洗涤剂生产许可证', '批次出厂检验报告'], detail: ['深层洁净配方针对汗渍、油渍；低泡易漂，滚筒与波轮洗衣机通用。', '3kg 主瓶 + 1kg 补充装组合；2027 新包装升级瓶身握持，配方不变。'], now: 56.43, market: 79, ref: 57.9, ver: 'V2', type: 'chg', review: 'expired', submitted: '2026-11-17', due: '2026-11-24', malls: [], prevMalls: ['浙江电信 · 中秋国庆', '吉利 · 双十一'], orders: 77, gmv: 5390,
        changes: [['商品标题', '深层洁净洗衣液 3kg+1kg', '深层洁净洗衣液 3kg+1kg（2027 新包装）'], ['主图', '旧版包装图', '新版包装图（已上传）']], checks: [1, 1, 1, 1] },
      { id: 'mac', supply: '一件代发 · 含税', img: 'macadamia.png', name: '百草味 奶油味夏威夷果 500g', spec: '500g · 1 个规格', stock: '可供 380 袋', lead: '现货 3 天内出货', cat: '休闲零食 / 坚果', brand: '百草味', barcode: '6923450603035', sell: '奶油味 · 22–25mm 整粒大果', quals: ['食品生产许可证（SC）', '批次出厂检验报告'], detail: ['澳洲夏威夷果整粒 22–25mm，奶油味轻烘焙；壳身预切口，随罐附开口器。', '500g 罐装充氮保鲜，保质期 8 个月；V2 报价因原料成本上涨调整。'], now: 49.12, next: 54.8, market: 69, ref: 52.6, ver: 'V2', type: 'chg', review: 'pending', submitted: '2026-11-22', due: '2026-11-29', changes: [['专供代发价（含税）', '¥49.12', '¥54.80']], malls: ['杭州银行 · 年货节', '吉利 · 双十一'], orders: 63, gmv: 3870, checks: [1, 1, 1, 1] },
      { id: 'crisps', supply: '一件代发 · 含税', img: 'crisps.png', name: '良品铺子 酥脆薄饼礼盒 800g', spec: '800g · 1 个规格', stock: '可供 260 盒', lead: '现货 3 天内出货', cat: '休闲零食 / 饼干', brand: '良品铺子', barcode: '6923450604049', sell: '薄脆 ≤1.2mm · 礼盒 12 包', quals: ['食品生产许可证（SC）', '批次出厂检验报告'], detail: ['饼身 ≤1.2mm 烘烤非油炸；礼盒含 12 独立小包，方便办公分享。', '800g 礼盒配手提袋；保质期 9 个月，生产日期见盒侧。'], now: 42.85, market: 59, ref: 44.5, ver: 'V1', type: 'new', review: 'pending', malls: [], orders: 0, gmv: 0, checks: [1, 1, 0, 1], imgWarn: '主图含促销文字「买二送一」，与专供价不一致' },
      { id: 'kleenex', supply: '一件代发 · 含税', img: 'kleenex.jpg', name: '舒洁 湿厕纸家庭装 80 抽 × 6 包', spec: '6 包 · 1 个规格', stock: '可供 500 提', lead: '现货次日发', cat: '家清日用 / 纸品', brand: '舒洁', barcode: '6902022136023', sell: '可冲散 · 杀菌率 99.9%', quals: ['消毒产品生产企业卫生许可证', '批次出厂检验报告'], detail: ['湿厕纸采用可冲散无纺布，入水分散可直接入厕；杀菌率 99.9%。', '80 抽 × 6 包家庭装，翻盖锁水；保质期 2 年。'], now: 36.9, market: 45, ref: 33.44, ver: 'V1', type: 'new', review: 'pending', malls: [], orders: 0, gmv: 0, checks: [1, 1, 1, 1] }
    ] },
  { id: 'pd', src: '我邀请', name: '拍档福利专供店', ini: '拍', hue: '91,107,213', corp: '宁波拍档贸易有限公司', cert: '企业已认证', status: '合作中', since: '2026-08-03', until: '2026-12-15', contact: '李总 · 139****8820', cats: '酒水、生鲜卡券', city: '浙江宁波',
    tags: ['cert', 'df', 'ship', 'code', 'spot', 'nor7'], svc: { daily: '120+', ship48: '96%', pick24: '95%', after: '0.8%' }, newMonthly: '5+', lead: '3 天 / 发码即时',
    note: '酒水类不支持七天无理由；卡券类发码后不退',
    goods: [
      { id: 'wine', supply: '一件代发 · 含税', img: 'wine.jpg', name: '窖藏五年 浓香型白酒礼盒 500ml×2', spec: '礼盒 · 1 个规格', stock: '可供 120 盒', lead: '现货 3 天内出货', cat: '酒水饮料 / 白酒', brand: '拍档精选', barcode: '6923450605053', sell: '窖藏五年 · 52%vol 浓香', quals: ['食品生产许可证（SC）', '酒类批次检验报告'], detail: ['浓香型白酒窖藏五年基酒勾调，52%vol；礼盒双支 500ml 配礼袋。', '适合商务宴请与年节礼赠；酒类不支持七天无理由，下单前请确认。'], now: 268, market: 399, ref: 0, ver: 'V3', review: 'approved', malls: ['吉利 · 双十一', '杭州银行 · 年货节', '阿里巴巴 · 端午'], orders: 212, gmv: 81408 },
      { id: 'jingmi', supply: '一件代发 · 含税', img: 'jingmi.jpg', name: '京觅 全球优采生鲜礼品卡 300 元', spec: '电子卡 · 1 个规格', stock: '可供 1,000 张', lead: '发码即时', cat: '卡券 / 生鲜卡', brand: '京觅', barcode: '', sell: '全球优采 · 300 元面值电子卡', quals: ['单用途商业预付卡备案', '京觅官方授权书'], detail: ['京觅生鲜礼品卡 300 元面值，全站生鲜类目可兑；电子卡密下单后即时发码。', '卡密自发放起 12 个月有效；发码后不退，购前请确认面值与使用范围。'], now: 276, market: 300, ref: 279, ver: 'V1', type: 'new', review: 'rejected', reason: '主图不合规', malls: [], orders: 0, gmv: 0, checks: [1, 0, 1, 1] }
    ] },
  { id: 'zj', src: '供应商邀请', name: '织锦家纺专供店', ini: '织', hue: '194,103,27', corp: '绍兴织锦家纺有限公司', cert: '企业已认证', status: '合作中', since: '2026-11-02', until: '2027-11-01', contact: '陈店长 · 136****5172', cats: '家纺床品', city: '浙江绍兴',
    tags: ['cert', 'df', 'ship', 'spot', 'r7'], svc: { daily: '60+', ship48: '92%', pick24: '90%', after: '2.1%' }, newMonthly: '8+', lead: '4 天 · 德邦',
    note: '大件默认德邦配送，偏远地区另计运费',
    goods: [
      { id: 'muji', supply: '一件代发 · 含税', img: 'muji.jpg', name: '天然大豆纤维 冬被 200×230cm', spec: '200×230cm · 2 个规格', stock: '可供 90 床', lead: '现货 4 天内出货', cat: '家纺 / 被子', brand: '织锦', barcode: '6923450607071', sell: '大豆纤维填充 · A 类亲肤', quals: ['纺织品 A 类检测报告', '批次出厂检验报告'], detail: ['填充 50% 大豆蛋白纤维 + 50% 聚酯纤维，蓬松亲肤；面料达 A 类婴幼儿接触标准。', '200×230cm / 220×240cm 两规格，V2 新增 150×200cm；大件默认德邦配送。'], now: 189, next: 199, market: 359, ref: 0, ver: 'V2', type: 'chg', review: 'pending', submitted: '2026-11-24', due: '2026-12-01', changes: [['专供代发价（含税）', '¥189.00', '¥199.00'], ['主图', '白底单品图', '卧室场景图'], ['规格', '200×230cm、220×240cm', '新增 150×200cm']], malls: ['杭州银行 · 年货节'], orders: 18, gmv: 5022, checks: [1, 1, 1, 1] }
    ] }
];

// 审核相似品：平台同款（猫超 / 京东售价）、本店其他供货、我的商城在售
export const EX_SIMILAR = {
  rice: [
    { img: 'rice.jpg', name: '柴火大院 香稻贡米 5kg', spec: '5kg', price: 54.9, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'rice.jpg', name: '十月稻田 香稻贡米 5kg', spec: '5kg', price: 49.9, src: '平台同款 · 京东', supply: '平台自营', lead: '现货 次日达' }
  ],
  cashew: [
    { img: 'cashew.png', name: '三只松鼠 炭烧腰果 500g', spec: '500g', price: 41.2, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'macadamia.png', name: '百草味 奶油味夏威夷果 500g', spec: '500g', price: 49.12, src: '本店其他供货', supply: '一件代发 · 含税', lead: '现货 3 天内出货' }
  ],
  blue: [
    { img: 'bluemoon.jpg', name: '蓝月亮 深层洁净洗衣液 3kg+1kg', spec: '3kg+1kg', price: 57.9, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'bluemoon.jpg', name: '立白 全效洁净洗衣液 3kg+1kg', spec: '3kg+1kg', price: 52.9, src: '平台同款 · 京东', supply: '平台自营', lead: '现货 次日达' }
  ],
  mac: [
    { img: 'macadamia.png', name: '百草味 奶油味夏威夷果 500g', spec: '500g', price: 52.6, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'cashew.png', name: '三只松鼠 炭烧腰果 500g', spec: '500g', price: 38.5, src: '本店其他供货', supply: '一件代发 · 含税', lead: '现货 3 天内出货' }
  ],
  crisps: [
    { img: 'crisps.png', name: '良品铺子 酥脆薄饼礼盒 800g', spec: '800g', price: 44.5, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'crisps.png', name: '奥利奥 夹心饼干礼盒 800g', spec: '800g', price: 39.9, src: '平台同款 · 京东', supply: '平台自营', lead: '现货 次日达' }
  ],
  kleenex: [
    { img: 'kleenex.jpg', name: '舒洁 湿厕纸家庭装 80 抽 × 6 包', spec: '80 抽 × 6', price: 33.44, src: '平台同款 · 猫超', supply: '平台自营', lead: '现货 次日达' },
    { img: 'kleenex.jpg', name: '维达 湿厕纸家庭装 80 抽 × 6 包', spec: '80 抽 × 6', price: 36.9, src: '平台同款 · 京东', supply: '平台自营', lead: '现货 次日达' }
  ],
  wine: [
    { img: 'wine.jpg', name: '企业定制 酱香型白酒礼盒 500ml', spec: '500ml', price: 398, src: '我的商城在售', supply: '一件代发 · 含税', lead: '现货 2 天内出货' }
  ],
  jingmi: [
    { img: 'jingmi.jpg', name: '京觅 全球优采生鲜礼品卡 300 元', spec: '300 元', price: 279, src: '平台同款 · 猫超', supply: '平台自营', lead: '发码即时' },
    { img: 'jingmi.jpg', name: '生鲜提货卡 200 元（兑换码核销）', spec: '200 元', price: 198, src: '我的商城在售', supply: '一件代发 · 含税', lead: '发码即时' }
  ],
  muji: [
    { img: 'muji.jpg', name: '大豆纤维四件套 1.8m', spec: '1.8m', price: 259, src: '我的商城在售', supply: '一件代发 · 含税', lead: '订货 7 天内出货' }
  ]
};

export const EX_BUILD0 = [
  { phone: '186****3307', at: '11-22', st: '待卖家接受', note: '已是平台卖家，等卖家在「合作申请」里接受并报价' },
  { phone: '137****0934', at: '11-18', st: '卖家入驻中', note: '未入驻平台，已发入驻短信；卖家已注册，企业认证中' },
  { phone: '159****4410', at: '10-20', st: '邀请已过期', note: '14 天内卖家未处理', expired: true }
];

export const EX_REASONS = ['价格偏高', '主图不合规', '信息不完整', '类目 / 品牌不符', '其他'];

export const EX_NOTICE = '织锦家纺专供店（绍兴织锦家纺有限公司）通过邀请链接邀请你成为它的客户，你已是平台会员，11-02 已自动建立专供关系。它供给你的商品仍需你审核后才进资源广场。';

// ---------- 经营分析（biz） ----------
export const BIZ_TODAY = '2026-11-24';
export const BIZ_RAW = [
  { id: 'zjdx', name: '浙江电信 · 中秋国庆福利商城', client: '浙江电信', start: '2026-09-01', end: '2026-12-15', issued: 640000, used: 262400, gmv: 270000, gp: 40500, staff: 1600, buyers: 928, daily: 2100, cvr: '12.8%', weeks: [42, 38, 30, 26, 22, 18, 14, 12], cats: [['家清日用', 31], ['粮油米面', 24], ['坚果零食', 18], ['个护', 12], ['其他', 15]], dist: [672, 486, 322, 120] },
  { id: 'jl', name: '吉利汽车 · 双十一员工福利商城', client: '吉利汽车', start: '2026-11-01', end: '2026-11-30', issued: 300000, used: 261000, gmv: 279000, gp: 36300, staff: 750, buyers: 705, daily: 5200, cvr: '22.4%', weeks: [0, 0, 0, 0, 96, 82, 64, 37], cats: [['数码家电', 36], ['酒水饮料', 21], ['粮油米面', 17], ['坚果零食', 14], ['其他', 12]], dist: [45, 268, 301, 136] },
  { id: 'wy', name: '网易 · 员工生日福利商城', client: '网易', start: '', end: '', issued: 180000, used: 151200, gmv: 168300, gp: 28600, staff: 2200, buyers: 2002, daily: 480, cvr: '31.6%', weeks: [14, 12, 15, 13, 16, 14, 12, 13], cats: [['蛋糕卡券', 44], ['坚果零食', 23], ['个护', 12], ['家清日用', 9], ['其他', 12]], dist: [198, 1580, 380, 42] },
  { id: 'hzb', name: '杭州银行 · 2027 年货节福利商城', client: '杭州银行', start: '2026-11-01', end: '2027-01-31', issued: 1200000, used: 228000, gmv: 246500, gp: 32800, staff: 3000, buyers: 1050, daily: 9800, cvr: '16.1%', weeks: [0, 0, 0, 0, 48, 62, 71, 66], cats: [['粮油米面', 34], ['坚果零食', 26], ['酒水饮料', 14], ['家清日用', 10], ['其他', 16]], dist: [1950, 640, 330, 80] },
  { id: 'al', name: '阿里巴巴 · 端午福利商城', client: '阿里巴巴', start: '2026-05-20', end: '2026-07-20', issued: 500000, used: 472000, gmv: 496000, gp: 69400, staff: 1250, buyers: 1200, daily: 0, cvr: '27.9%', weeks: [0, 0, 0, 0, 0, 0, 0, 0], cats: [['粮油米面', 29], ['酒水饮料', 22], ['坚果零食', 19], ['生鲜', 16], ['其他', 14]], dist: [50, 512, 498, 190] }
];

export const BIZ_LAST = [68, 22, 9, 6, 18, 41, 8, 12, 52, 30, 15, 24];
export const BIZ_THIS = [82, 31, 12, 9, 26, 55, 11, 16, 71, 38, 61.2];
export const BIZ_MIX = [
  { name: '商城', pct: 95.6, val: '¥58.5 万', sub: '4 个', color: '#0D9488' },
  { name: '代发', pct: 2.3, val: '¥1.4 万', sub: '', color: '#3FAAA1' },
  { name: '集采', pct: 2.1, val: '¥1.3 万', sub: '', color: '#9AA3AE' }
];
export const BIZ_MIX_NOTE = '11 月 GMV 是去年同期的 4.1 倍，其中「吉利汽车 · 双十一」和「杭州银行 · 年货节」两个新商城贡献 ¥52.6 万。';

// ---------- 邀请供应商（invite） ----------
export const INV_DEFMSG = '老张，咱们年货节的米油礼盒还是走你这边，开个专供店以后报价直接在系统里确认，不用再对表格了。';
export const INV_LINK = 'https://s.88buys.com/i/7kQ2Xw';
export const INV_ORG = '杭州飞象福利科技';
export const INV_CONTACT = '王经理 · 138****2061';

export const INV_STEPS = [
  { who: '供应商', t: '注册并完成企业认证', d: '未入驻的走卖家入驻流程；已是平台卖家的直接登录卖家后台。' },
  { who: '供应商', t: '选商品、填代发价、设有效期', d: '供应商在自己的后台给你报价，一个客户一份供价。' },
  { who: '你', t: '审核价格和主图', d: '你在专供店铺里审核供货商品，通过后才进资源广场。' },
  { who: '你', t: '上架代发、看数据', d: '审核通过的商品可上架到商城或代发下单，订单和售后数据都看得到。' }
];

export const INV_POINTS = [
  { no: '01', t: '上新不用逐个重发', d: '供应商上新后自动同步到你的专供店，不用再来回发表格。' },
  { no: '02', t: '一个客户一份供价', d: '供应商给你的代发价单独管理，和其他客户互不影响。' },
  { no: '03', t: '老客户直接找到你', d: '已是平台卖家的供应商接受邀请后，直接和你建立专供关系。' }
];

export const INV_FAQS = [
  { q: '供应商要花钱吗？', a: '开专供店、给你供货都不收费。供应商只在成交后按平台规则结算，没有入驻费、年费。' },
  { q: '会不会被其他会员看到？', a: '不会。专供店是供应商和你一对一的关系，供价和商品只对你可见，不进公共货盘。' },
  { q: '手机号和链接有什么区别？', a: '手机号定向邀请发给指定供应商，14 天有效，发出后列表马上出现「合作建立中」；链接 / 海报通用邀请可一次发多家，90 天有效。' },
  { q: '已经在供货为什么还要开店？', a: '开店后报价、变更、审核、对账都在系统里留痕，不用再对表格；上新自动同步，售后和订单数据也看得到。' }
];

export const INV_PREVIEW_FAQS = [
  { t: '专供店不是平台货盘', d: '你的商品只供给邀请你的这一个客户，不进公共选货广场，其他会员看不到。' },
  { t: '平台只做工具和信息流', d: '采发发提供开店、报价、审核、对账的工具，不赚差价，货款按你和客户的约定结算。' }
];

// ---------- 店铺升级（store-upgrade） ----------
export const UP_MAPS = [
  { old: '商品 › 商品库', oldSub: '看和管理自有商品', now: '店铺 › 我的店铺 › 商品管理', nowSub: '已上架 / 已下架 / 草稿' },
  { old: '商品 › 商品发布', oldSub: '手工新建', now: '我的店铺 › 添加商品 › 手工录入', nowSub: '五步表单，有智能录入助手' },
  { old: '商品 › 商品导入', oldSub: '表格批量', now: '我的店铺 › 添加商品 › 表格发品', nowSub: '模板导入，带失败明细' },
  { old: '—', oldSub: '原来没有', now: '我的店铺 › 添加商品 › 找同款发品', nowSub: '传图从平台商品库找同款，自动带出资料', isNew: true }
];

export const UP_WHYS = [
  { no: '01', t: '和供应商用同一套商品资料', d: '自营店和供应商的专供店底层是同一个商品模型。资料只录一次，以后把自有商品一键供给其他会员时不用重新填。' },
  { no: '02', t: '成本价只有你自己看得到', d: '新增「成本价（采购成本）」字段，只用来在经营分析里算你的毛利，不会出现在商城、C 端和任何导出给别人的页面。' },
  { no: '03', t: '上架即可选，不用审核', d: '自营店商品上架后直接进入资源广场「自营」来源，和平台货盘、专供店商品放在一起选品、上架商城、代发下单。' }
];

export const UP_DIFFS = [
  { k: '商品数据', a: '商品库里的自有商品', b: '全部迁入自营店，名称、规格、图片、库存不变', tag: '不变', tone: 'same' },
  { k: '已上架商城', a: '商城里的商品', b: '关系保留，商城照常下单，不需要重新上架', tag: '不变', tone: 'same' },
  { k: '价格字段', a: '市场价、售价', b: '成本价（新增，仅自己可见）、市场价、建议售价（原售价，各商城仍可单独定价）', tag: '变', tone: 'chg' },
  { k: '新建商品', a: '商品发布、商品导入', b: '找同款发品、表格发品、手工录入三种；不再有采集发品', tag: '变', tone: 'chg' },
  { k: '资源广场', a: '自有商品不在资源广场', b: '上架即进入「自营」来源，可按来源筛选', tag: '变', tone: 'chg' },
  { k: '店铺名', a: '—', b: '默认取你的组织名，可在店铺信息里改', tag: '新', tone: 'nw' },
  { k: '供给其他会员', a: '—', b: '入口预留，需企业认证，即将开放', tag: '预留', tone: 'tbd' },
  { k: '费用', a: '免费', b: '自营店不收费、不收订单服务费', tag: '待确认', tone: 'tbd' }
];

export const UP_FAQS = [
  { q: '迁移后我需要补什么？', a: '不是必须。原商品没有「成本价」，经营分析里这些商品的毛利会显示「—」；在商品管理里补上成本价后即可计算。可以用「批量改价」一次补多条。' },
  { q: '原来的商品库链接还能用吗？', a: '能，到 12-31 前点开会自动跳到「我的店铺」，并提示一次「商品库已搬到店铺 › 我的店铺」。建议更新你收藏的链接。' },
  { q: '自营店的商品别的会员看得到吗？', a: '看不到。自营店只供你自己的商城和代发使用。将来开放「供给其他会员」后，由你主动选商品导入专供店，对方才能看到。' },
  { q: '我的自有猫超、优品商品也在这里吗？', a: '待确认。目前方案是归入自营店并单独标注来源，但是否能编辑还在讨论中。' },
  { q: '和「专供店铺」是什么关系？', a: '「我的店铺」是你自己给自己供货；「专供店铺」是供应商开给你的店。两者都在「店铺」菜单下，商品都会进入资源广场，来源分别标「自营」和「专供 · 店铺名」。' }
];

export const UP_MIG_ITEMS = [
  { n: '商品资料', d: '名称、规格、品牌、类目' },
  { n: '商品图片', d: '主图、详情图' },
  { n: '价格与库存', d: '市场价、售价、库存' },
  { n: '商城关系', d: '已上架商城与定价' }
];
export const UP_MIG_META = [ ['迁移单号', 'MG2026113001'], ['开始时间', '11-30 02:10'], ['商品总数', '128 件'], ['预计完成', '数小时内'] ];

// ---------- 理赔管理（order/claims，参考用户提供的截图） ----------
export const CLAIM_STATUS = {
  success: { label: '处理成功', tone: 'success' },
  doing: { label: '处理中', tone: 'info' },
  todo: { label: '待处理', tone: 'warn' },
  reject: { label: '已驳回', tone: 'danger' }
};

export const CLAIMS_FREIGHT = [
  { id: 'LP20261130001', time: '2026-11-30 17:58:38', orderNo: 'D2026913615221028568', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 12.00, done: '2026-11-30 18:20:11' },
  { id: 'LP20261130002', time: '2026-11-30 17:57:22', orderNo: 'D2026916647592714629', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 10.00, done: '2026-11-30 18:15:02' },
  { id: 'LP20261130003', time: '2026-11-30 17:56:10', orderNo: 'D2026916523921945586', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 15.00, done: '2026-11-30 18:12:40' },
  { id: 'LP20261130004', time: '2026-11-30 17:51:31', orderNo: 'D2026917141478300610', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 12.00, done: '2026-11-30 18:08:19' },
  { id: 'LP20261130005', time: '2026-11-30 17:49:52', orderNo: 'D2026920872234438679', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 18.00, done: '2026-11-30 18:05:33' },
  { id: 'LP20261130006', time: '2026-11-30 17:48:39', orderNo: 'D2026920689086762475', member: '北京礼拍档科技有限公司', reason: '七天无理由退换货', status: 'success', amount: 12.00, done: '2026-11-30 18:02:47' },
  { id: 'LP20261130007', time: '2026-11-30 16:32:05', orderNo: 'D2026918820013470921', member: '杭州飞象福利科技有限公司', reason: '商品破损 / 少件', status: 'doing', amount: 22.00, done: '' },
  { id: 'LP20261130008', time: '2026-11-30 15:10:48', orderNo: 'D2026915530998201345', member: '浙江电信实业有限公司', reason: '物流丢件', status: 'todo', amount: 28.00, done: '' },
  { id: 'LP20261129009', time: '2026-11-29 11:20:33', orderNo: 'D2026909912345670012', member: '宁波拍档贸易有限公司', reason: '七天无理由退换货', status: 'reject', amount: 15.00, done: '2026-11-29 14:02:10', rejectReason: '退货物流单号缺失，无法核实退回运费。' }
];

export const CLAIMS_QUALITY = [
  { id: 'PZ20261130001', time: '2026-11-30 16:40:12', orderNo: 'D2026917766554433221', member: '杭州飞象福利科技有限公司', reason: '商品质量问题', status: 'doing', amount: 56.43, done: '' },
  { id: 'PZ20261130002', time: '2026-11-30 14:05:51', orderNo: 'D2026916611223344556', member: '北京礼拍档科技有限公司', reason: '与描述不符', status: 'success', amount: 38.50, done: '2026-11-30 16:30:08' },
  { id: 'PZ20261129003', time: '2026-11-29 09:48:27', orderNo: 'D2026908877665544332', member: '绍兴织锦家纺有限公司', reason: '商品质量问题', status: 'success', amount: 199.00, done: '2026-11-29 15:12:44' },
  { id: 'PZ20261128004', time: '2026-11-28 17:22:09', orderNo: 'D2026907766554433221', member: '浙江电信实业有限公司', reason: '过期 / 临期', status: 'todo', amount: 42.85, done: '' },
  { id: 'PZ20261127005', time: '2026-11-27 10:15:36', orderNo: 'D2026906655443322110', member: '宁波拍档贸易有限公司', reason: '与描述不符', status: 'reject', amount: 268.00, done: '2026-11-27 16:40:22', rejectReason: '酒水类不支持 7 天无理由，且无质量凭证。' }
];