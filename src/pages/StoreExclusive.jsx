import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Shell from '../components/Shell'
import { useToast } from '../components/Toast'
import { EX_TODAY, EX_STORES, EX_BUILD0, EX_TAGS, EX_REASONS, EX_NOTICE, EX_SIMILAR, IMG } from '../data/demo'

const TODAY = new Date(EX_TODAY)
const left = (d) => Math.round((new Date(d) - TODAY) / 86400000)
const money = (v) => '¥' + Number(v).toFixed(2)
const wan = (v) => (v >= 10000 ? '¥' + (v / 10000).toFixed(1) + ' 万' : '¥' + Math.round(v).toLocaleString('en-US'))
const pill = (bg, c) => ({ flex: 'none', fontSize: 12, fontWeight: 600, borderRadius: 999, padding: '0 9px', lineHeight: '22px', whiteSpace: 'nowrap', background: bg, color: c })
const RS = {
  pending: ['待审核', pill('var(--warnbg)', 'var(--warn)')],
  approved: ['已通过', pill('var(--brand-a12)', 'var(--brand)')],
  rejected: ['已驳回', pill('var(--chip2)', 'var(--tx2)')],
  expired: ['已下架', pill('rgba(229,72,77,.1)', '#C4323A')]
}
const SRC = { 我邀请: pill('var(--chip2)', 'var(--tx2)'), 供应商邀请: pill('var(--info-a08)', 'var(--info)') }
const SS = { 合作中: pill('var(--brand-a12)', 'var(--brand)'), 已到期: pill('var(--chip2)', 'var(--tx3)'), 已终止: pill('var(--chip2)', 'var(--tx3)') }
const logo = (s, n) => ({ width: n, height: n, flex: 'none', borderRadius: n > 44 ? 14 : 12, background: `rgba(${s.hue},.14)`, color: `rgb(${s.hue})`, fontSize: n > 44 ? 22 : 18, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' })
const inSquare = (g) => g.review === 'approved' || (g.type === 'chg' && (g.review === 'pending' || g.review === 'rejected'))
const avgOf = (s) => { const a = s.goods.filter(inSquare); return a.length ? '¥' + Math.round(a.reduce((x, g) => x + g.now, 0) / a.length) : '—' }
const FMAP = { all: () => true, pending: (g) => g.review === 'pending', approved: (g) => g.review === 'approved', rejected: (g) => g.review === 'rejected', expired: (g) => g.review === 'expired' }
const GGRID = 'minmax(0,2.4fr) minmax(0,1.4fr) minmax(0,.8fr) minmax(0,1fr) minmax(0,1.5fr) minmax(0,.7fr) minmax(0,.9fr)'

export default function StoreExclusive() {
  const flash = useToast()
  const nav = useNavigate()
  const [store, setStore] = useState('')
  const [tab, setTab] = useState('goods')
  const [filter, setFilter] = useState('all')
  const [drawer, setDrawer] = useState('')
  const [dtab, setDtab] = useState('review')
  const [reason, setReason] = useState('')
  const [reviews, setReviews] = useState({})
  const [relist, setRelist] = useState({})
  const [resent, setResent] = useState({})
  const [invites, setInvites] = useState([])

  useEffect(() => {
    if (!drawer) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setDrawer('') }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [drawer])

  // working copy with review overlay
  const STORES = EX_STORES.map((s) => ({ ...s, goods: s.goods.map((g) => ({ ...g, malls: [...g.malls], prevMalls: g.prevMalls ? [...g.prevMalls] : null, changes: g.changes ? g.changes.map((c) => [...c]) : null })) }))
  STORES.forEach((s) => s.goods.forEach((g) => {
    const o = reviews[g.id]
    if (o) {
      g.review = o.r; g.reason = o.reason; g.wasExpired = o.was === 'expired'
      if (g.review === 'approved' && g.next) { g.now = g.next; g.next = null }
      if (g.review === 'approved') g.changes = null
      if (g.review === 'approved' && g.prevMalls && relist[g.id]) { g.malls = g.prevMalls; g.prevMalls = null }
    }
  }))

  const allGoods = STORES.flatMap((s) => s.goods)
  const soonEnd = STORES.filter((s) => s.until && left(s.until) <= 30).length
  const building = invites.map((v) => ({ phone: v.phone, at: v.at, st: v.exists ? '待卖家接受' : '卖家入驻中', note: v.exists ? '已是平台卖家，等卖家在「合作申请」里接受并报价' : '未入驻平台，已发入驻短信，等卖家注册认证' }))
    .concat(EX_BUILD0.map((b) => (resent[b.phone] ? { ...b, at: '11-25', st: '待卖家接受', note: '已重新发送邀请', expired: false } : b)))
  const pendingAll = allGoods.filter((g) => g.review === 'pending' || g.review === 'expired').length
  const dues = allGoods.filter((g) => g.review === 'pending' && g.due).map((g) => g.due).sort()
  const sums = [
    { label: '合作中的专供店', value: STORES.filter((s) => s.status === '合作中').length + ' 家', sub: '另有 ' + building.filter((b) => !b.expired).length + ' 家合作建立中' + (soonEnd ? '；' + soonEnd + ' 家 30 天内到期' : '') },
    { label: '待我审核的商品', value: pendingAll + ' 件', sub: dues.length ? '信息变更最早 ' + dues[0].slice(5) + ' 到期，超期自动下架' : '新品与信息变更都需审核', warn: pendingAll > 0 },
    { label: '已通过 · 可在资源广场选', value: allGoods.filter(inSquare).length + ' 件', sub: '含变更审核中仍按原信息售卖的' },
    { label: '专供商品 · 近 30 天订单', value: allGoods.reduce((a, g) => a + g.orders, 0) + ' 单', sub: '销售额 ' + wan(allGoods.reduce((a, g) => a + g.gmv, 0)) }
  ]

  const openStore = (s, f) => { setStore(s.id); setTab('goods'); setFilter(f); setDrawer('') }
  const cs = STORES.find((s) => s.id === store) || STORES[0]

  // ---------- list view ----------
  if (!store) {
    return (
      <Shell defaultMod="store">
        <header className="page-head" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="crumb">店铺 › 专供店铺</div>
            <h1 className="page-title">专供店铺</h1>
            <div className="page-desc">供应商为你开的专供店，只有已建立专供关系的店铺才会出现在这里。商品经你审核通过后，才会出现在资源广场里供选品。</div>
          </div>
          <div style={{ marginLeft: 'auto' }}>
            <button className="btn-ai" onClick={() => nav('/store/invite')}>邀请供应商开店</button>
          </div>
        </header>

        <div className="card" role="status" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', marginBottom: 14 }}>
          <span className="pill pill-info" style={{ flex: 'none' }}>新的专供关系</span>
          <span style={{ flex: 1, minWidth: 0, fontSize: 14, color: 'var(--tx2)' }}><b style={{ color: 'var(--tx1)' }}>织锦家纺专供店</b>（绍兴织锦家纺有限公司）通过邀请链接邀请你成为它的客户，你已是平台会员，11-02 已自动建立专供关系。它供给你的商品仍需你审核后才进资源广场。</span>
        </div>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 12, marginBottom: 16 }}>
          {sums.map((k) => (
            <div className="card" key={k.label} style={{ padding: '14px 16px' }}>
              <div style={{ fontSize: 12, color: 'var(--tx2)' }}>{k.label}</div>
              <div className="num" style={{ fontSize: 24, fontWeight: 700, margin: '2px 0', color: k.warn ? 'var(--warn)' : 'var(--tx1)' }}>{k.value}</div>
              <div style={{ fontSize: 12, color: 'var(--tx3)' }}>{k.sub}</div>
            </div>
          ))}
        </section>

        <section aria-label="专供店铺列表" className="store-grid">
          {STORES.map((s) => {
            const p = s.goods.filter((g) => g.review === 'pending' || g.review === 'expired').length
            const mallSet = new Set(s.goods.flatMap((g) => g.malls))
            const thumbs = s.goods.filter(inSquare).concat(s.goods.filter((g) => !inSquare(g))).slice(0, 4)
            const passed = s.goods.filter(inSquare).length
            return (
              <div className="card lift" key={s.id} style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={logo(s, 48)}>{s.ini}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <b style={{ fontSize: 16, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</b>
                      <span style={SS[s.status]}>{s.status}</span>
                      <span style={SRC[s.src]}>{s.src}</span>
                    </span>
                    <span style={{ display: 'block', fontSize: 12, color: 'var(--tx2)', marginTop: 3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.corp}</span>
                  </span>
                  {p > 0 && <span style={{ flex: 'none', fontSize: 12, fontWeight: 600, color: 'var(--warn)', background: 'var(--warnbg)', borderRadius: 999, padding: '0 10px', lineHeight: '24px' }}>{p} 件待审核</span>}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {s.tags.map((t) => <span key={t} className={'stag ' + EX_TAGS[t].cls}>{EX_TAGS[t].n}</span>)}
                </div>
                <div style={{ fontSize: 12, color: 'var(--tx2)' }}><span style={{ color: 'var(--tx3)' }}>主营类目</span> {s.cats}<span style={{ color: 'var(--bd)', margin: '0 8px' }}>|</span><span style={{ color: 'var(--tx3)' }}>发货地</span> {s.city}</div>
                <div className="svc-band">
                  <div className="svc-group">
                    <span className="svc-cap">服务能力</span>
                    <div className="svc-cells">
                      <span><span className="svc-v">{s.svc.daily}</span><span className="svc-l">日均发货单</span></span>
                      <span><span className="svc-v">{s.svc.ship48}</span><span className="svc-l">48h 发货率</span></span>
                      <span><span className="svc-v">{s.svc.pick24}</span><span className="svc-l">24h 揽收率</span></span>
                    </div>
                  </div>
                  <div className="svc-group">
                    <span className="svc-cap">商品能力</span>
                    <div className="svc-cells">
                      <span><span className="svc-v">{passed}<small> / {s.goods.length}</small></span><span className="svc-l">已通过/供货</span></span>
                      <span><span className="svc-v">{s.newMonthly}</span><span className="svc-l">月上新</span></span>
                      <span><span className="svc-v">{avgOf(s)}</span><span className="svc-l">专供价平均</span></span>
                    </div>
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 8 }}>
                  {thumbs.map((g) => <div className="thumb" key={g.id} title={g.name}><img src={IMG(g.img)} alt={g.name} /><span>专供价 {money(g.now).replace('.00', '')}</span></div>)}
                </div>
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 12, borderTop: '1px solid var(--line-1)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 12, color: 'var(--tx3)' }}>合作至 <span className="num">{s.until}</span></span>
                    {left(s.until) <= 30 && <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--warn)', background: 'var(--warnbg)', borderRadius: 999, padding: '0 8px', lineHeight: '20px' }}>剩 {left(s.until)} 天到期</span>}
                    <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--tx3)' }}>已铺 <b className="num" style={{ color: 'var(--tx1)' }}>{mallSet.size}</b> 个商城 · 近 30 天 <b className="num" style={{ color: 'var(--tx1)' }}>{s.goods.reduce((a, g) => a + g.orders, 0)}</b> 单</span>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className={p > 0 ? 'btn-ai' : 'btn-ghost'} style={{ flex: 1, justifyContent: 'center', height: 36 }} onClick={() => openStore(s, p > 0 ? 'pending' : 'all')}>{p > 0 ? '进店审核 · ' + p + ' 件' : '进店查看'}</button>
                    <button className="btn-ghost" style={{ flex: 1, justifyContent: 'center', height: 36 }} onClick={() => openStore(s, 'approved')}>去看货</button>
                  </div>
                </div>
              </div>
            )
          })}

          {building.map((b) => (
            <div className="card" key={b.phone} title="合作建立中，卖家接受并报价后可进店" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12, padding: '18px 20px', border: '1px dashed var(--bd)', background: 'var(--chip)', boxShadow: 'none', cursor: 'default' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%' }}>
                <span style={{ width: 44, height: 44, flex: 'none', borderRadius: 12, background: 'var(--chip2)', color: 'var(--tx3)', fontSize: 18, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>☎</span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <b className="num" style={{ fontSize: 16, color: 'var(--tx2)' }}>{b.phone}</b>
                    <span style={{ flex: 'none', fontSize: 12, fontWeight: 600, borderRadius: 999, padding: '0 9px', lineHeight: '22px', background: 'var(--chip2)', color: 'var(--tx2)' }}>合作建立中</span>
                    <span style={b.expired ? pill('var(--chip2)', 'var(--tx3)') : b.st === '卖家入驻中' ? pill('var(--info-a08)', 'var(--info)') : pill('var(--warnbg)', 'var(--warn)')}>{b.st}</span>
                  </span>
                  <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 3 }}>我邀请 · {b.at} 发出 · {b.note}</span>
                </span>
                {b.expired && <button className="btn-ghost" style={{ flex: 'none', height: 30, fontSize: 12 }} onClick={() => { setResent((m) => ({ ...m, [b.phone]: true })); flash('已重新发送邀请短信') }}>重新邀请</button>}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 12, color: 'var(--tx3)', lineHeight: 1.6, flex: 1 }}>卖家接受并报价后显示店铺名称、服务能力和商品，才可进店</span>
                <a href="#" style={{ fontSize: 12, whiteSpace: 'nowrap' }} onClick={(e) => { e.preventDefault(); nav('/store/invite') }}>查看邀请函 →</a>
              </span>
            </div>
          ))}
        </section>
      </Shell>
    )
  }

  // ---------- detail view ----------
  const shown = cs.goods.filter(FMAP[filter] || FMAP.all)
  const cnt = (k) => cs.goods.filter(FMAP[k]).length
  const filters = [['all', '全部'], ['pending', '待审核'], ['approved', '已通过'], ['rejected', '已驳回'], ['expired', '已下架']]
  const csMalls = new Set(cs.goods.flatMap((g) => g.malls))
  const sinceDate = cs.since + ' 至 ' + cs.until + (left(cs.until) <= 30 ? '（剩 ' + left(cs.until) + ' 天）' : '')

  const mallCount = {}
  cs.goods.forEach((g) => g.malls.forEach((m) => { mallCount[m] = (mallCount[m] || 0) + Math.round(g.orders / g.malls.length) }))
  const mallTotal = Object.values(mallCount).reduce((a, b) => a + b, 0) || 1
  const statMalls = Object.keys(mallCount).sort((a, b) => mallCount[b] - mallCount[a]).map((m) => ({ n: m, v: mallCount[m] + ' 单 · ' + Math.round((mallCount[m] / mallTotal) * 100) + '%', w: (mallCount[m] / mallTotal) * 100 }))
  const statKpis = [
    { l: '已通过商品', v: cs.goods.filter(inSquare).length + ' 件', s: '共供货 ' + cs.goods.length + ' 件' },
    { l: '已铺商城', v: Object.keys(mallCount).length + ' 个', s: '上架过本店商品的商城' },
    { l: '近 30 天订单', v: cs.goods.reduce((a, g) => a + g.orders, 0) + ' 单', s: '商城订单 + 代发订单' },
    { l: '近 30 天销售额', v: wan(cs.goods.reduce((a, g) => a + g.gmv, 0)), s: '按商城售价计' }
  ]
  const statGoods = cs.goods.filter((g) => g.orders > 0 || g.malls.length).map((g) => ({ n: g.name, m: g.malls.length, o: g.orders, g: wan(g.gmv) }))

  const rg = cs.goods.find((g) => g.id === drawer)
  const setRev = (r) => {
    setReviews((m) => ({ ...m, [rg.id]: { r, reason, was: rg.review } }))
    setDrawer(r === 'approved' && rg.prevMalls ? rg.id : '')
  }
  const approve = () => setRev('approved')
  const reject = () => { if (!reason) { flash('请先选择驳回原因'); return } setRev('rejected') }
  const relistNow = () => { setRelist((m) => ({ ...m, [rg.id]: true })); setDrawer(''); flash('已上架到原商城，按商城原售价恢复售卖') }

  return (
    <Shell defaultMod="store">
      <button onClick={() => { setStore(''); setDrawer('') }} style={{ border: 0, background: 'transparent', color: 'var(--brand)', fontSize: 14, fontFamily: 'inherit', cursor: 'pointer', padding: 0, marginBottom: 10 }}>← 专供店铺</button>

      {/* 店铺头部 */}
      <section className="card" style={{ padding: '18px 20px', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <span style={logo(cs, 56)}>{cs.ini}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>{cs.name}</h1>
              <span style={SS[cs.status]}>{cs.status}</span>
              <span style={SRC[cs.src]}>{cs.src}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 8 }}>
              {cs.tags.map((t) => <span key={t} className={'stag ' + EX_TAGS[t].cls}>{EX_TAGS[t].n}</span>)}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: '6px 24px', marginTop: 12, fontSize: 12, color: 'var(--tx2)' }}>
              <span>企业主体：<b style={{ color: 'var(--tx1)', fontWeight: 500 }}>{cs.corp}</b></span>
              <span>联系人：<b style={{ color: 'var(--tx1)', fontWeight: 500 }}>{cs.contact}</b></span>
              <span>发货地：<b style={{ color: 'var(--tx1)', fontWeight: 500 }}>{cs.city}</b></span>
              <span>主营类目：<b style={{ color: 'var(--tx1)', fontWeight: 500 }}>{cs.cats}</b></span>
              <span>合作有效期：<b style={{ color: 'var(--tx1)', fontWeight: 500 }}>{sinceDate}</b></span>
            </div>
          </div>
          <div style={{ flex: 'none', textAlign: 'right', fontSize: 12, color: 'var(--tx3)' }}>已铺 <b className="num" style={{ fontSize: 16, color: 'var(--tx1)' }}>{csMalls.size}</b> 个商城<br />近 30 天 <b className="num" style={{ fontSize: 16, color: 'var(--tx1)' }}>{cs.goods.reduce((a, g) => a + g.orders, 0)}</b> 单</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 24px', marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--bd)' }}>
          <div className="krow" style={{ gridTemplateColumns: '62px repeat(4, minmax(0,1fr))' }}><span className="kl">服务能力</span><span><span className="kv">{cs.svc.daily}</span><span className="ks">日均发货单</span></span><span><span className="kv">{cs.svc.ship48}</span><span className="ks">48h 发货率</span></span><span><span className="kv">{cs.svc.pick24}</span><span className="ks">24h 揽收率</span></span><span><span className="kv">{cs.svc.after}</span><span className="ks">订单售后率</span></span></div>
          <div className="krow" style={{ gridTemplateColumns: '62px repeat(3, minmax(0,1fr))' }}><span className="kl">商品能力</span><span><span className="kv">{cs.goods.filter(inSquare).length}<span style={{ fontSize: 12, fontWeight: 400, color: 'var(--tx3)' }}> / {cs.goods.length}</span></span><span className="ks">已通过 / 供货商品</span></span><span><span className="kv n">{cs.newMonthly}</span><span className="ks">月上新</span></span><span><span className="kv n">{avgOf(cs)}</span><span className="ks">专供价平均</span></span></div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--tx3)', marginTop: 10 }}>供货说明：{cs.note}</div>
      </section>

      {/* tabs + filters */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
        <div className="pill-tabs" role="tablist">
          {[['goods', '供货商品'], ['stats', '数据统计']].map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={'pill-tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>{label}</button>
          ))}
        </div>
        {tab === 'goods' && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {filters.map(([k, label]) => {
              const on = filter === k
              return <button key={k} onClick={() => setFilter(k)} style={{ height: 28, padding: '0 10px', borderRadius: 999, fontSize: 12, fontFamily: 'inherit', cursor: 'pointer', border: '1px solid ' + (on ? 'var(--brand-a32)' : 'var(--bd)'), background: on ? 'var(--brand-a08)' : 'var(--solid)', color: on ? 'var(--brand)' : 'var(--tx2)', fontWeight: on ? 600 : 400, transition: 'background .15s, border-color .15s, color .15s' }}>{label} {cnt(k)}</button>
            })}
          </div>
        )}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--tx3)' }}>信息变更需在有效期内确认，期间按原信息售卖；超期自动下架</span>
      </div>

      {tab === 'goods' && (
        <section className="card" style={{ padding: '6px 14px 10px' }}>
          <div className="hscroll">
          <div style={{ minWidth: 920 }}>
          <div style={{ display: 'grid', gridTemplateColumns: GGRID, gap: 12, padding: '10px 8px', fontSize: 12, color: 'var(--tx3)', borderBottom: '1px solid var(--bd)' }}>
            <span>商品</span><span>专供代发价（含税）</span><span style={{ textAlign: 'right' }}>市场价</span><span>审核状态</span><span>已铺商城</span><span style={{ textAlign: 'right' }}>近 30 天订单</span><span style={{ textAlign: 'right' }}>操作</span>
          </div>
          {shown.map((g) => {
            const warns = []
            if (g.review === 'pending' && g.ref && (g.next || g.now) > g.ref) warns.push('高于平台同款')
            if (g.review === 'pending' && g.imgWarn) warns.push('主图待确认')
            if (g.review === 'rejected') warns.push('原因：' + (g.reason || '其他'))
            if (g.review === 'pending' && g.due) warns.unshift((left(g.due) <= 3 ? '剩 ' + left(g.due) + ' 天' : g.due.slice(5) + ' 截止') + '，期间按原信息售卖')
            if (g.review === 'expired') warns.push(g.due.slice(5) + ' 超期未确认，已自动下架')
            const chgNames = g.changes ? g.changes.map((c) => c[0].replace('（含税）', '')).filter((n) => n.indexOf('专供代发价') < 0) : []
            const verText = chgNames.length && g.review !== 'approved' ? '变更：' + chgNames.join('、') : '当前有效版 ' + g.ver
            const status = RS[g.review][0] + (g.review === 'pending' ? (g.type === 'chg' ? ' · 信息变更' : ' · 新品') : g.review === 'expired' ? ' · 超期' : '')
            const malls = g.malls.slice(0, 2).concat(g.malls.length > 2 ? ['+' + (g.malls.length - 2)] : [])
            const noMallText = g.prevMalls ? (g.review === 'approved' ? '需重新上架（原 ' + g.prevMalls.length + ' 个商城）' : '已从 ' + g.prevMalls.length + ' 个商城撤下') : g.review === 'approved' ? '还未上架到商城' : '审核通过后可上架'
            const btn = g.review === 'pending' || g.review === 'expired' ? (g.review === 'expired' ? '重新审核' : '审核') : '查看'
            const btnCls = g.review === 'pending' || g.review === 'expired' ? 'btn-ai' : 'btn-ghost'
            return (
              <div key={g.id} className="grow" style={{ display: 'grid', gridTemplateColumns: GGRID, gap: 12, alignItems: 'center', padding: '12px 8px', borderBottom: '1px solid var(--bd)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <img src={IMG(g.img)} alt={g.name} style={{ width: 48, height: 48, flex: 'none', borderRadius: 8, objectFit: 'cover', border: '1px solid var(--bd)' }} />
                  <span style={{ minWidth: 0 }}><button className="gname" style={{ display: 'block', width: '100%', border: 0, background: 'transparent', padding: 0, fontFamily: 'inherit', fontSize: 14, fontWeight: 600, color: 'var(--tx1)', textAlign: 'left', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', cursor: 'pointer' }} title="查看商品详情" onClick={() => { setDrawer(g.id); setReason(''); setDtab('info') }}>{g.name}</button><span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 2 }}>{g.spec} · {g.stock}</span><span style={{ display: 'block', fontSize: 12, color: 'var(--tx2)', marginTop: 2 }}>{g.supply} · {g.lead}</span></span>
                </span>
                <span>
                  <b className="num" style={{ fontSize: 14 }}>{money(g.now)}</b>
                  {g.next
                    ? <span style={{ display: 'block', fontSize: 12, marginTop: 2 }}><span style={{ color: 'var(--tx3)' }}>新报价 {g.ver}</span> <b className="num" style={{ color: 'var(--warn)' }}>{money(g.next)}</b> <span style={{ color: 'var(--warn)' }}>↑ {((g.next / g.now - 1) * 100).toFixed(1)}%</span></span>
                    : <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 2 }}>{verText}</span>}
                </span>
                <span className="num" style={{ textAlign: 'right', color: 'var(--tx2)' }}>{money(g.market)}</span>
                <span><span style={RS[g.review][1]}>{status}</span>{warns.length > 0 && <span style={{ display: 'block', fontSize: 12, color: 'var(--warn)', marginTop: 4 }}>{warns.join('、')}</span>}</span>
                <span style={{ display: 'flex', flexWrap: 'wrap', gap: 4, minWidth: 0 }}>
                  {g.malls.length > 0 ? malls.map((m) => <span key={m} className="chip" style={{ lineHeight: '22px', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m}</span>) : <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{noMallText}</span>}
                </span>
                <span className="num" style={{ textAlign: 'right', fontWeight: 600 }}>{g.orders}</span>
                <span style={{ textAlign: 'right' }}><button className={btnCls} style={{ height: 30, fontSize: 12 }} onClick={() => { setDrawer(g.id); setReason(''); setDtab(g.review === 'pending' || g.review === 'expired' ? 'review' : 'info') }}>{btn}</button></span>
              </div>
            )
          })}
          {shown.length === 0 && (
            <div className="empty">
              {cs.goods.length ? '这个筛选下没有商品' : '供应商还没有开店供货'}
              {cs.goods.length > 0 && filter !== 'all' && <button className="btn-ghost btn-sm" onClick={() => setFilter('all')}>查看全部商品</button>}
            </div>
          )}
          </div>
          </div>
        </section>
      )}

      {tab === 'stats' && (
        <section>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 12, marginBottom: 14 }}>
            {statKpis.map((k) => (
              <div className="card" key={k.l} style={{ padding: '14px 16px' }}><div style={{ fontSize: 12, color: 'var(--tx2)' }}>{k.l}</div><div className="num" style={{ fontSize: 24, fontWeight: 700, marginTop: 2 }}>{k.v}</div><div style={{ fontSize: 12, color: 'var(--tx3)' }}>{k.s}</div></div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)', gap: 14 }}>
            <div className="card" style={{ padding: '16px 18px' }}>
              <div style={{ fontWeight: 600, marginBottom: 10 }}>按商品 · 近 30 天</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) .8fr .8fr 1fr', gap: 10, fontSize: 12, color: 'var(--tx3)', paddingBottom: 6, borderBottom: '1px solid var(--bd)' }}><span>商品</span><span style={{ textAlign: 'right' }}>已铺商城</span><span style={{ textAlign: 'right' }}>订单</span><span style={{ textAlign: 'right' }}>销售额</span></div>
              {statGoods.map((r) => (
                <div key={r.n} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2fr) .8fr .8fr 1fr', gap: 10, alignItems: 'center', fontSize: 14, padding: '9px 0', borderBottom: '1px solid var(--bd)' }}><span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.n}</span><span className="num" style={{ textAlign: 'right' }}>{r.m}</span><span className="num" style={{ textAlign: 'right' }}>{r.o}</span><span className="num" style={{ textAlign: 'right', fontWeight: 600 }}>{r.g}</span></div>
              ))}
            </div>
            <div className="card" style={{ padding: '16px 18px' }}>
              <div style={{ fontWeight: 600, marginBottom: 10 }}>按商城 · 订单占比</div>
              {statMalls.map((r) => (
                <div key={r.n} style={{ marginBottom: 10 }}>
                  <div style={{ display: 'flex', fontSize: 12, marginBottom: 4 }}><span>{r.n}</span><span className="num" style={{ marginLeft: 'auto', color: 'var(--tx2)' }}>{r.v}</span></div>
                  <div style={{ height: 6, borderRadius: 999, background: 'var(--chip2)' }}><div style={{ height: 6, borderRadius: 999, background: 'var(--brand)', width: r.w + '%', transition: 'width .3s ease' }} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 审核抽屉 */}
      {rg && <ReviewDrawer rg={rg} dtab={dtab} setDtab={setDtab} reason={reason} setReason={setReason} onClose={() => setDrawer('')} approve={approve} reject={reject} relistNow={relistNow} flash={flash} />}
    </Shell>
  )
}

function ReviewDrawer({ rg, dtab, setDtab, reason, setReason, onClose, approve, reject, relistNow, flash }) {
  const price = rg.next || rg.now
  const ck = rg.checks || [1, 1, 1, 1]
  const ckT = ['尺寸 ≥ 800 × 800，清晰无拉伸', '无水印、二维码和联系方式', rg.imgWarn || '主图文字与专供价一致，无促销误导', '与商品名称、规格一致']
  const pw = []
  if (rg.next && rg.review === 'pending') pw.push('新报价比当前有效价上涨 ' + ((rg.next / rg.now - 1) * 100).toFixed(1) + '%；已上架的 ' + rg.malls.length + ' 个商城在新价生效后毛利会下降。')
  if (rg.ref && price > rg.ref) pw.push('高于平台同款参考价 ' + money(rg.ref) + '（' + ((price / rg.ref - 1) * 100).toFixed(1) + '%），可要求供应商调整。')
  const type = rg.review === 'pending' ? (rg.type === 'chg' ? '信息变更 · ' + rg.ver : '新品 · 首次供货') : rg.review === 'expired' ? '已下架 · 超期未确认' : RS[rg.review][0]
  const hasDue = (rg.review === 'pending' || rg.review === 'expired') && !!rg.due
  const dueTitle = rg.review === 'expired' ? '已于 ' + rg.due + ' 超期自动下架' : '请在 ' + rg.due + ' 前确认（剩 ' + left(rg.due) + ' 天）'
  const dueText = rg.review === 'expired'
    ? '供应商 ' + (rg.submitted || '').slice(5) + ' 提交的信息变更未在有效期内确认，商品已从资源广场和 ' + rg.prevMalls.length + ' 个商城撤下。重新审核通过后回到资源广场，需要再上架到商城。'
    : '供应商 ' + (rg.submitted || '').slice(5) + ' 提交变更并指定了确认有效期。确认前按原商品信息继续售卖；超期未确认会自动下架，之后需重新审核再上架、铺货到商城。'
  const prices = [
    { l: rg.next ? '新报价（' + rg.ver + '，含税）' : '专供代发价（含税）', v: money(price), s: rg.supply + ' · 起订 1 件', hl: true },
    { l: rg.next ? '当前有效价' : '市场价', v: rg.next ? money(rg.now) : money(rg.market), s: rg.next ? '审核通过前仍按此价供货' : '供应商填写' },
    { l: '平台同款参考价', v: rg.ref ? money(rg.ref) : '—', s: rg.ref ? '同品关联：猫超 / 京东同款' : '无可匹配同款' },
    { l: '建议零售价 · 毛利空间', v: money(rg.market), s: '按市场价售卖毛利 ' + ((1 - price / rg.market) * 100).toFixed(1) + '%' }
  ]
  const after = rg.cat.indexOf('卡券') === 0 ? '发码后不退' : '支持七天无理由退换货'
  const sims = EX_SIMILAR[rg.id] || []
  const pending = rg.review === 'pending' || rg.review === 'expired'
  const passLabel = rg.review === 'expired' ? '重新审核通过 · 回到资源广场' : rg.type === 'chg' ? '确认变更 · 新信息立即生效' : '审核通过 · 进入资源广场'
  const doneText = rg.review === 'approved'
    ? (rg.prevMalls ? '已通过，已回到资源广场。原来铺货的 ' + rg.prevMalls.length + ' 个商城需要重新上架。' : rg.wasExpired ? '已通过，已回到资源广场并重新上架到原商城。' : '已通过：在资源广场「专供」来源里可选，可上架商城或代发下单。')
    : '已驳回（' + (rg.reason || '其他') + '），已通知供应商修改后重新提交。'
  const canRelist = rg.review === 'approved' && !!rg.prevMalls
  const passNote = rg.review === 'expired' ? '通过后回到资源广场，不会自动恢复到原商城，可在通过后一键上架到原商城。' : rg.type === 'chg' ? '通过后新信息立即生效；驳回则有效期内仍按原信息售卖，供应商修改后重新提交，到期仍未确认则自动下架。' : '通过后进入资源广场，只对你可见；驳回原因会同步给供应商。'

  return (
    <>
      <div className="mask" onClick={onClose} />
      <aside className="drawer" role="dialog" aria-label="商品审核">
        <div className="drawer-head">
          <span className="drawer-title">{dtab === 'info' ? '商品详情' : '商品审核'}</span>
          <span style={RS[rg.review][1]}>{type}</span>
          <button className="drawer-x" onClick={onClose} aria-label="关闭">×</button>
        </div>
        <div className="drawer-body">
          <div className="pill-tabs" role="tablist" style={{ marginBottom: 14 }}>
            {[['review', '审核信息'], ['info', '商品详情']].map(([k, label]) => (
              <button key={k} role="tab" aria-selected={dtab === k} className={'pill-tab' + (dtab === k ? ' on' : '')} onClick={() => setDtab(k)}>{label}</button>
            ))}
          </div>
          {dtab === 'info' ? (
            <GoodsInfo rg={rg} pending={pending} onReview={() => setDtab('review')} />
          ) : (<>
          {hasDue && (
            <div style={{ borderRadius: 12, padding: '10px 12px', marginBottom: 14, fontSize: 12, lineHeight: 1.7, background: rg.review === 'expired' ? 'rgba(229,72,77,.08)' : 'var(--warnbg)', color: rg.review === 'expired' ? '#C4323A' : 'var(--warn)' }}>
              <b style={{ display: 'block', fontSize: 14, marginBottom: 2 }}>{dueTitle}</b>{dueText}
            </div>
          )}
          <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
            <img src={IMG(rg.img)} alt={rg.name} style={{ width: 180, height: 180, flex: 'none', borderRadius: 12, objectFit: 'cover', border: '1px solid var(--bd)' }} />
            <div style={{ minWidth: 0 }}>
              <b style={{ display: 'block', fontSize: 16, lineHeight: 1.5 }}>{rg.name}</b>
              <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 4 }}>{rg.spec} · {rg.stock}</div>
              <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 2 }}>{rg.supply} · {rg.lead}</div>
              <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 2 }}>{rg.cat} · 品牌 {rg.brand}</div>
              <div style={{ fontWeight: 600, margin: '14px 0 6px' }}>主图检查</div>
              {ck.map((ok, i) => (
                <div key={i} style={{ display: 'flex', gap: 6, fontSize: 12, marginBottom: 4 }}>
                  <span style={{ width: 16, flex: 'none', fontWeight: 700, color: ok ? 'var(--brand)' : 'var(--warn)' }}>{ok ? '✓' : '!'}</span>
                  <span style={{ color: 'var(--tx2)' }}>{ckT[i]}</span>
                </div>
              ))}
              <div style={{ marginTop: 10 }}><button className="btn-ghost btn-sm" onClick={() => setDtab('info')}>查看完整商品详情 →</button></div>
            </div>
          </div>

          {rg.changes && rg.changes.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>变更内容</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.6fr', gap: 10, fontSize: 12, color: 'var(--tx3)', padding: '0 0 6px', borderBottom: '1px solid var(--bd)' }}><span>字段</span><span>原信息（有效期内继续使用）</span><span>新信息</span></div>
              {rg.changes.map((c) => (
                <div key={c[0]} style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr 1.6fr', gap: 10, fontSize: 12, padding: '7px 0', borderBottom: '1px solid var(--bd)' }}><span style={{ color: 'var(--tx2)' }}>{c[0]}</span><span style={{ color: 'var(--tx3)', textDecoration: 'line-through' }}>{c[1]}</span><b style={{ fontWeight: 600, color: 'var(--tx1)' }}>{c[2]}</b></div>
              ))}
            </div>
          )}

          <div style={{ borderRadius: 14, background: 'var(--chip)', padding: '14px 16px', marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 10 }}>价格审核</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 10 }}>
              {prices.map((p) => (
                <div key={p.l} style={{ borderRadius: 10, background: 'var(--solid)', padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, color: 'var(--tx3)' }}>{p.l}</div>
                  <div className="num" style={{ fontSize: 20, fontWeight: 700, margin: '2px 0', color: p.hl ? 'var(--brand)' : 'var(--tx1)' }}>{p.v}</div>
                  <div style={{ fontSize: 12, color: 'var(--tx3)' }}>{p.s}</div>
                </div>
              ))}
            </div>
            {pw.map((w) => <div key={w} style={{ display: 'flex', gap: 6, marginTop: 10, fontSize: 12, color: 'var(--warn)', lineHeight: 1.6 }}><span>!</span><span>{w}</span></div>)}
          </div>

          <div style={{ borderRadius: 14, background: 'var(--chip)', padding: '14px 16px', marginBottom: 14 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>相似品对比</span>
              <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{sims.length ? sims.length + ' 个相似品 · 价差按本品' + (rg.next ? '新报价' : '专供价') + '计算' : '无匹配相似品'}</span>
            </div>
            {sims.map((s, i) => {
              const diff = (s.price / price - 1) * 100
              return (
                <div key={s.name} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '8px 0', borderBottom: i < sims.length - 1 ? '1px solid var(--line-1)' : 'none' }}>
                  <img src={IMG(s.img)} alt={s.name} style={{ width: 40, height: 40, flex: 'none', borderRadius: 8, objectFit: 'cover', border: '1px solid var(--bd)' }} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <b style={{ display: 'block', fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.name}</b>
                    <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 2 }}>{s.spec} · {s.supply} · {s.lead}</span>
                  </span>
                  <span style={{ flex: 'none', textAlign: 'right' }}>
                    <span className="chip" style={{ display: 'inline-block', lineHeight: '20px', fontSize: 11 }}>{s.src}</span>
                    <span style={{ display: 'block', marginTop: 2 }}><b className="num" style={{ fontSize: 14 }}>{money(s.price)}</b> <span style={{ fontSize: 12, fontWeight: 600, color: diff >= 0 ? 'var(--success)' : 'var(--warn)' }}>{diff >= 0 ? '高' : '低'} {Math.abs(diff).toFixed(1)}%</span></span>
                  </span>
                </div>
              )
            })}
            {sims.length > 0 && <div style={{ fontSize: 12, color: 'var(--tx3)', marginTop: 8 }}>平台同款为平台售价，我的商城在售为你商城当前售价，仅供审核比价参考。</div>}
          </div>

          <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.7, marginBottom: 14 }}>售后：{after} · 发票：供应商开具商品增值税专票</div>

          {pending ? (
            <div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>驳回原因（驳回时必选）</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                {EX_REASONS.map((r) => {
                  const on = reason === r
                  return <button key={r} onClick={() => setReason(r)} style={{ height: 30, padding: '0 12px', borderRadius: 999, fontSize: 12, fontFamily: 'inherit', cursor: 'pointer', border: '1px solid ' + (on ? 'var(--warn)' : 'var(--bd)'), background: on ? 'var(--warnbg)' : 'var(--solid)', color: on ? 'var(--warn)' : 'var(--tx2)' }}>{r}</button>
                })}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn-ai" style={{ flex: 1, justifyContent: 'center', height: 40 }} onClick={approve}>{passLabel}</button>
                <button className="btn-ghost" style={{ height: 40, padding: '0 18px' }} onClick={reject}>驳回</button>
              </div>
              <div style={{ fontSize: 12, color: 'var(--tx3)', marginTop: 8 }}>{passNote}</div>
            </div>
          ) : (
            <div style={{ borderRadius: 12, background: 'var(--chip)', padding: '12px 14px', fontSize: 14 }}>
              {doneText}
              {canRelist && <div style={{ marginTop: 10 }}><button className="btn-ai" style={{ height: 34 }} onClick={relistNow}>一键上架到原 {rg.prevMalls.length} 个商城</button></div>}
            </div>
          )}
          </>)}
        </div>
      </aside>
    </>
  )
}

function GoodsInfo({ rg, pending, onReview }) {
  const after = rg.cat.indexOf('卡券') === 0 ? '发码后不退' : '支持七天无理由退换货'
  const sec = { borderRadius: 14, background: 'var(--chip)', padding: '14px 16px', marginBottom: 14 }
  const h = { fontWeight: 600, marginBottom: 10 }
  const row = { display: 'grid', gridTemplateColumns: '88px minmax(0,1fr)', gap: 10, fontSize: 13, padding: '5px 0' }
  const lab = { color: 'var(--tx3)' }
  const basic = [
    ['商品名称', rg.name],
    ['商品类目', rg.cat],
    ['商品品牌', rg.brand],
    ['商品条码', rg.barcode || '—'],
    ['商品卖点', rg.sell]
  ]
  const sale = [
    ['规格', rg.spec],
    ['库存', rg.stock],
    ['供货方式', rg.supply],
    ['出货时效', rg.lead],
    ['专供代发价', money(rg.now) + '（含税）' + (rg.next ? ' · 新报价 ' + rg.ver + ' ' + money(rg.next) + '，审核通过后生效' : '')],
    ['市场价', money(rg.market)],
    ['起订量', '1 件']
  ]
  return (
    <div>
      <div style={sec}>
        <div style={h}>基础信息</div>
        <div style={{ display: 'flex', gap: 14, marginBottom: 10 }}>
          <img src={IMG(rg.img)} alt={rg.name} style={{ width: 96, height: 96, flex: 'none', borderRadius: 10, objectFit: 'cover', border: '1px solid var(--bd)' }} />
          <span style={{ fontSize: 12, color: 'var(--tx3)', lineHeight: 1.7 }}>主图 1 张<br />尺寸 ≥ 800 × 800<br />供应商上传</span>
        </div>
        {basic.map(([l, v]) => <div key={l} style={row}><span style={lab}>{l}</span><span style={{ color: 'var(--tx1)', minWidth: 0 }}>{v}</span></div>)}
      </div>
      <div style={sec}>
        <div style={h}>销售信息</div>
        {sale.map(([l, v]) => <div key={l} style={row}><span style={lab}>{l}</span><span className={l.indexOf('价') >= 0 ? 'num' : undefined} style={{ color: 'var(--tx1)', minWidth: 0 }}>{v}</span></div>)}
      </div>
      <div style={sec}>
        <div style={h}>商品详情</div>
        {(rg.detail || []).map((p) => <p key={p} style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--tx2)', lineHeight: 1.8 }}>{p}</p>)}
      </div>
      <div style={sec}>
        <div style={h}>资质与售后</div>
        {(rg.quals || []).map((q) => <div key={q} style={{ display: 'flex', gap: 6, fontSize: 13, color: 'var(--tx2)', marginBottom: 6 }}><span style={{ color: 'var(--brand)', fontWeight: 700 }}>✓</span><span>{q}</span></div>)}
        <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.7, marginTop: 8 }}>售后：{after} · 发票：供应商开具商品增值税专票</div>
      </div>
      {pending && <button className="btn-ai" style={{ width: '100%', justifyContent: 'center', height: 40 }} onClick={onReview}>返回审核 · 给出审核结论</button>}
    </div>
  )
}