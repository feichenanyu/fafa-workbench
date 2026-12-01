import { useState } from 'react'
import Shell from '../components/Shell'
import { useToast } from '../components/Toast'
import { BIZ_TODAY, BIZ_RAW, BIZ_LAST, BIZ_THIS, BIZ_MIX, BIZ_MIX_NOTE } from '../data/demo'

const D = (s) => { const a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]) }
const TODAY = D(BIZ_TODAY)
const days = (a, b) => Math.round((b - a) / 86400000)
const wan = (v) => '¥' + (v / 10000).toFixed(1) + ' 万'
const yuan = (v) => '¥' + Math.round(v).toLocaleString('en-US')
const pct = (v) => (v * 100).toFixed(1).replace('.0', '') + '%'
const pctI = (v) => pct(v).replace(/\.\d%/, '%')
const RANK = { '核销偏慢': 0, '即将结束': 1, '未设置兑换期': 2, '健康': 3, '已结束': 4 }
const TONE = {
  '核销偏慢': { background: 'var(--warnbg)', color: 'var(--warn)' },
  '即将结束': { background: 'var(--infobg)', color: 'var(--info)' },
  '未设置兑换期': { background: 'var(--chip2)', color: 'var(--tx2)' },
  '健康': { background: 'var(--brand-a12)', color: 'var(--brand)' },
  '已结束': { background: 'var(--chip)', color: 'var(--tx3)' }
}
const GRID = 'minmax(0,2.2fr) minmax(0,1.9fr) minmax(0,.9fr) minmax(0,.7fr) minmax(0,.7fr) minmax(0,1.1fr) minmax(0,.9fr)'
const MONTHS = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
const DIST_N = ['未下单', '下单 1 次', '下单 2–3 次', '下单 4 次以上']
const DIST_C = ['#C9CFD6', 'rgba(13,148,136,.45)', 'var(--stopB)', 'var(--stopA)']
const PEAKS = { 0: '春节', 5: '端午', 8: '中秋' }

const calc = BIZ_RAW.map((p) => {
  const hasPeriod = !!(p.start && p.end)
  const cp = p.used / p.issued
  let tp = 0, left = 0, total = 0, status
  if (hasPeriod) {
    total = days(D(p.start), D(p.end)) + 1
    const el = Math.min(total, Math.max(0, days(D(p.start), TODAY) + 1))
    tp = el / total; left = Math.max(0, days(TODAY, D(p.end)))
    if (TODAY > D(p.end)) status = '已结束'
    else if (tp >= 0.5 && tp - cp >= 0.25) status = '核销偏慢'
    else if (left <= 30) status = '即将结束'
    else status = '健康'
  } else status = '未设置兑换期'
  const fcUsed = hasPeriod && status !== '已结束' ? Math.min(p.issued, p.used + p.daily * left) : p.used
  return { ...p, hasPeriod, cp, tp, left, total, status, fcUsed, fcRate: fcUsed / p.issued }
})

const top = 100
const xs = (i) => (i + 0.5) / 12 * 100
const ys = (v) => 100 - v / top * 92
const smooth = (pts) => pts.map((p, i) => {
  if (!i) return 'M' + p[0].toFixed(2) + ' ' + p[1].toFixed(2)
  const a = pts[i - 1], cx = (a[0] + p[0]) / 2
  return 'C' + cx.toFixed(2) + ' ' + a[1].toFixed(2) + ' ' + cx.toFixed(2) + ' ' + p[1].toFixed(2) + ' ' + p[0].toFixed(2) + ' ' + p[1].toFixed(2)
}).join(' ')
const ptsT = BIZ_THIS.map((v, i) => [xs(i), ys(v)])
const mThis = smooth(ptsT)
const mArea = mThis + ' L' + ptsT[ptsT.length - 1][0].toFixed(2) + ' 100 L' + ptsT[0][0].toFixed(2) + ' 100 Z'
const mLast = smooth(BIZ_LAST.map((v, i) => [xs(i), ys(v)]))
const mTicks = [0, .25, .5, .75, 1].map((f) => ({
  text: String(top * f),
  line: { position: 'absolute', left: 40, right: 8, bottom: f * 92 + '%', borderTop: '1px ' + (f ? 'dashed' : 'solid') + ' var(--chip2)' },
  label: { position: 'absolute', left: 0, width: 32, textAlign: 'right', bottom: f * 92 + '%', transform: 'translateY(50%)', fontSize: 12, color: 'var(--tx3)' }
}))

const cell = { borderRadius: 14, background: 'var(--solid)', border: '1px solid var(--bd)', padding: 14 }
const rowKV = { display: 'flex', justifyContent: 'space-between' }

export default function Biz() {
  const flash = useToast()
  const [scope, setScope] = useState('active')
  const [open, setOpen] = useState('zjdx')
  const [hm, setHm] = useState(-1)

  const scopeAll = scope === 'all'
  const inScope = calc.filter((p) => scopeAll || p.status !== '已结束')
  const sorted = inScope.slice().sort((a, b) => RANK[a.status] - RANK[b.status])
  const active = calc.filter((p) => p.status !== '已结束').length
  const risky = inScope.filter((p) => p.status === '核销偏慢').length
  const sum = (k) => inScope.reduce((a, p) => a + p[k], 0)
  const gmv = sum('gmv'), gp = sum('gp'), issued = sum('issued'), used = sum('used'), staff = sum('staff'), buyers = sum('buyers')
  const meter = (r) => ({ height: 6, borderRadius: 999, background: 'var(--grad)', width: Math.min(100, r * 100) + '%', transition: 'width .35s ease' })
  const ovKpis = [
    { label: '商城 GMV', value: wan(gmv), sub: '含员工额度支付和现金支付' },
    { label: '毛利额 · 毛利率', value: wan(gp), sub: '毛利率 ' + pct(gp / gmv) },
    { label: '额度核销率', value: pct(used / issued), sub: '已核销 ' + wan(used) + ' / 已发放 ' + wan(issued), meter: meter(used / issued) },
    { label: '员工参与率', value: pct(buyers / staff), sub: buyers.toLocaleString('en-US') + ' / ' + staff.toLocaleString('en-US') + ' 人下过单', meter: meter(buyers / staff) },
    { label: '商城', value: (scopeAll ? calc.length : active) + ' 个', sub: '进行中 ' + active + ' · 核销偏慢 ' + risky }
  ]
  const scopeNote = scopeAll ? '全部 ' + calc.length + ' 个商城，含已结束' : '进行中 ' + active + ' 个商城'

  return (
    <Shell defaultMod="data">
      <header className="page-head" style={{ alignItems: 'flex-end' }}>
        <div>
          <div className="crumb">数据 › 经营分析</div>
          <h1 className="page-title">经营分析</h1>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div role="tablist" aria-label="统计范围" className="pill-tabs">
            {[['active', '进行中商城'], ['all', '全部商城']].map(([k, label]) => (
              <button key={k} role="tab" aria-selected={scope === k} className={'pill-tab' + (scope === k ? ' on' : '')} onClick={() => setScope(k)}>{label}</button>
            ))}
          </div>
          <span className="chip">数据截至 11/24 14:00</span>
          <button className="btn-ghost" onClick={() => flash('导出即将上线：按当前范围导出商城清单和整体数据')}>导出</button>
          <button className="btn-ghost" title="AI 版能力，即将上线" onClick={() => flash('AI 经营复盘为 AI 版能力，即将上线')}><span className="gtext" style={{ fontWeight: 700 }}>✦</span> AI 经营复盘</button>
        </div>
      </header>

      <section className="card" style={{ padding: '18px 20px 20px', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>整体经营</h2>
          <span className="chip">{scopeNote}</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 10, marginBottom: 14 }}>
          {ovKpis.map((k) => (
            <div key={k.label} className="kpi" style={{ cursor: 'default', background: 'var(--solid)', border: '1px solid var(--bd)', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: 12, color: 'var(--tx2)' }}>{k.label}</span>
              <span className="num" style={{ fontSize: 24, fontWeight: 700 }}>{k.value}</span>
              <span style={{ fontSize: 12, color: 'var(--tx2)' }}>{k.sub}</span>
              {k.meter && <div style={{ height: 6, marginTop: 8, borderRadius: 999, background: 'var(--chip2)' }}><div style={k.meter} /></div>}
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.75fr) minmax(0,1fr)', gap: 14 }}>
          <div style={{ borderRadius: 14, background: 'var(--chip)', padding: '14px 16px 12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <span style={{ fontWeight: 600 }}>月度 GMV · 今年 vs 去年</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--tx2)' }}><span style={{ width: 14, height: 3, borderRadius: 2, background: 'var(--stopB)' }} />2026</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--tx2)' }}><span style={{ width: 14, height: 0, borderTop: '2px dashed #9AA3AE' }} />2025</span>
              <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--tx3)' }}>单位：万元 · 悬停看数值</span>
            </div>
            <div style={{ position: 'relative', height: 220 }}>
              {mTicks.map((g) => <div key={g.text}><div style={g.line} /><span style={g.label}>{g.text}</span></div>)}
              <div style={{ position: 'absolute', left: 40, right: 8, top: 0, bottom: 0 }}>
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
                  <defs>
                    <linearGradient id="ai-line" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0B7A70" /><stop offset=".55" stopColor="#0D9488" /><stop offset="1" stopColor="#3FAAA1" /></linearGradient>
                    <linearGradient id="ai-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0D9488" stopOpacity=".28" /><stop offset="1" stopColor="#0D9488" stopOpacity="0" /></linearGradient>
                  </defs>
                  <path d={mLast} fill="none" stroke="#9AA3AE" strokeWidth="2" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={mArea} fill="url(#ai-area)" />
                  <path d={mThis} fill="none" stroke="url(#ai-line)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex' }}>
                  {MONTHS.map((m, i) => {
                    const on = hm === i
                    const hasThis = i < BIZ_THIS.length
                    const y = hasThis ? BIZ_THIS[i] / top * 92 : BIZ_LAST[i] / top * 92
                    const vThis = hasThis ? '¥' + BIZ_THIS[i] + ' 万' + (i === 10 ? '（至 11/24）' : '') : '—'
                    return (
                      <div key={m} className="col" onMouseEnter={() => setHm(i)} onMouseLeave={() => setHm(-1)}>
                        {on && <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', borderLeft: '1px dashed var(--brand)', opacity: .5 }} />}
                        {hasThis && <div style={{ position: 'absolute', left: '50%', bottom: y + '%', width: on ? 12 : 8, height: on ? 12 : 8, transform: 'translate(-50%,50%)', borderRadius: '50%', background: 'var(--solid)', border: '2px solid var(--stopB)' }} />}
                        {PEAKS[i] && <span style={{ position: 'absolute', left: '50%', bottom: 'calc(' + y + '% + 10px)', transform: 'translateX(-50%)', fontSize: 12, color: 'var(--tx2)', whiteSpace: 'nowrap' }}>{PEAKS[i]}</span>}
                        {on && <div className="toast" style={{ left: '50%', bottom: 'calc(' + Math.max(y, BIZ_LAST[i] / top * 92) + '% + 30px)', transform: 'translateX(-50%)', position: 'absolute' }}><b>{m}</b> 2026：{vThis} 2025：¥{BIZ_LAST[i]} 万</div>}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', marginLeft: 40, marginRight: 8, fontSize: 12, color: 'var(--tx3)' }}>
              {MONTHS.map((m) => <span key={m} style={{ flex: 1, textAlign: 'center' }}>{m}</span>)}
            </div>
          </div>
          <div style={{ borderRadius: 14, background: 'var(--chip)', padding: '14px 16px' }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>业务构成 · 本月</div>
            <div style={{ fontSize: 12, color: 'var(--tx3)', marginBottom: 12 }}>GMV 合计 ¥61.2 万</div>
            <div role="img" aria-label="商城 95.6%，代发 2.3%，集采 2.1%" style={{ display: 'flex', gap: 2, height: 12, borderRadius: 999, overflow: 'hidden', marginBottom: 12 }}>
              {BIZ_MIX.map((m) => <div key={m.name} style={{ width: m.pct + '%', background: m.color }} />)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
              {BIZ_MIX.map((m) => (
                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: m.color }} />
                  {m.name}{m.sub ? '（' + m.sub + '）' : ''}
                  <span className="num" style={{ marginLeft: 'auto' }}>{m.val} · {m.pct}%</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 14, padding: '10px 12px', borderRadius: 12, background: 'var(--solid)', fontSize: 12, lineHeight: 1.7, color: 'var(--tx2)' }}>
              11 月 GMV 是去年同期的 <b style={{ color: 'var(--tx1)' }}>4.1 倍</b>，其中「吉利汽车 · 双十一」和「杭州银行 · 年货节」两个新商城贡献 ¥52.6 万。
            </div>
          </div>
        </div>
      </section>

      <section className="card" style={{ padding: '18px 20px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>商城经营</h2>
          <span className="chip">按商城独立核算 · 按风险排序</span>
          <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, color: 'var(--tx2)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 14, height: 4, borderRadius: 2, background: '#C9CFD6' }} />时间进度</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span style={{ width: 14, height: 4, borderRadius: 2, background: 'var(--stopB)' }} />额度核销进度</span>
          </span>
        </div>
        <div className="hscroll">
        <div style={{ minWidth: 880 }}>
        <div style={{ display: 'grid', gridTemplateColumns: GRID, gap: 12, padding: '8px 12px', fontSize: 12, color: 'var(--tx3)', borderBottom: '1px solid var(--bd)' }}>
          <span>商城</span><span>进度 · 时间 vs 额度核销</span><span style={{ textAlign: 'right' }}>GMV</span><span style={{ textAlign: 'right' }}>毛利率</span><span style={{ textAlign: 'right' }}>参与率</span><span style={{ textAlign: 'right' }}>剩余额度 · 天数</span><span>状态</span>
        </div>
        {sorted.map((p) => {
          const isOpen = open === p.id
          const slow = p.status === '核销偏慢'
          const wmax = Math.max.apply(null, p.weeks) || 1
          const dsum = p.dist.reduce((a, b) => a + b, 0)
          const periodText = p.hasPeriod ? p.client + ' · 兑换期 ' + p.start.replace(/-/g, '/') + ' – ' + p.end.replace(/-/g, '/') : p.client + ' · 兑换期未设置'
          const daysText = p.hasPeriod ? (p.status === '已结束' ? '已结束' : '剩 ' + p.left + ' 天') : '常年'
          return (
            <div key={p.id} style={{ borderBottom: '1px solid var(--bd)' }}>
              <button className="pjrow" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? '' : p.id)}
                style={{ display: 'grid', gridTemplateColumns: GRID, gap: 12, alignItems: 'center', width: '100%', padding: 12, border: 0, borderRadius: 12, background: isOpen ? 'var(--chip)' : 'transparent', color: 'var(--tx1)', fontFamily: 'inherit', fontSize: 14, cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ minWidth: 0, textAlign: 'left' }}>
                  <span style={{ display: 'block', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</span>
                  <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 2 }}>{periodText}</span>
                </span>
                <span style={{ minWidth: 0 }}>
                  {p.hasPeriod ? (
                    <span style={{ display: 'block' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><span style={{ flex: 1, height: 5, borderRadius: 999, background: 'var(--chip2)' }}><span style={{ display: 'block', height: 5, borderRadius: 999, background: '#C9CFD6', width: p.tp * 100 + '%', transition: 'width .3s ease' }} /></span><span className="num" style={{ width: 34, textAlign: 'right', color: 'var(--tx2)' }}>{pctI(p.tp)}</span></span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginTop: 5 }}><span style={{ flex: 1, height: 5, borderRadius: 999, background: 'var(--chip2)' }}><span style={{ display: 'block', height: 5, borderRadius: 999, background: slow ? 'var(--warn)' : 'var(--grad)', width: p.cp * 100 + '%', transition: 'width .3s ease' }} /></span><span className="num" style={{ width: 34, textAlign: 'right', fontWeight: 600, color: slow ? 'var(--warn)' : 'var(--tx1)' }}>{pctI(p.cp)}</span></span>
                    </span>
                  ) : (
                    <span style={{ display: 'block' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><span style={{ flex: 1, height: 5, borderRadius: 999, background: 'var(--chip2)' }}><span style={{ display: 'block', height: 5, borderRadius: 999, background: 'var(--grad)', width: p.cp * 100 + '%', transition: 'width .3s ease' }} /></span><span className="num" style={{ width: 34, textAlign: 'right', fontWeight: 600, color: 'var(--tx1)' }}>{pctI(p.cp)}</span></span>
                      <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 4 }}>未设置兑换期，无法对比时间进度</span>
                    </span>
                  )}
                </span>
                <span className="num" style={{ textAlign: 'right', fontWeight: 600 }}>{wan(p.gmv)}</span>
                <span className="num" style={{ textAlign: 'right' }}>{pct(p.gp / p.gmv)}</span>
                <span className="num" style={{ textAlign: 'right' }}>{pctI(p.buyers / p.staff)}</span>
                <span className="num" style={{ textAlign: 'right', fontSize: 12, color: 'var(--tx2)' }}><b style={{ fontSize: 14, color: 'var(--tx1)' }}>{wan(p.issued - p.used)}</b><br />{daysText}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, borderRadius: 999, padding: '0 9px', lineHeight: '22px', whiteSpace: 'nowrap', ...TONE[p.status] }}>{p.status}</span>
                  <span style={{ marginLeft: 'auto', color: 'var(--tx3)', transition: 'transform .15s ease', transform: isOpen ? 'rotate(180deg)' : 'none' }}>⌄</span>
                </span>
              </button>
              {isOpen && (
                <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.15fr) 1fr 1fr 1fr', gap: 12, padding: '4px 12px 16px' }}>
                  <div style={cell}>
                    <div style={{ fontWeight: 600, marginBottom: 8 }}>额度核销</div>
                    <div className="num" style={{ fontSize: 28, fontWeight: 700, margin: '2px 0 8px', color: 'var(--brand)' }}>{pct(p.cp)}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
                      <div style={rowKV}><span style={{ color: 'var(--tx2)' }}>已发放额度</span><span className="num">{yuan(p.issued)}</span></div>
                      <div style={rowKV}><span style={{ color: 'var(--tx2)' }}>已核销额度</span><span className="num">{yuan(p.used)}</span></div>
                      <div style={rowKV}><span style={{ color: 'var(--tx2)' }}>剩余额度</span><span className="num">{wan(p.issued - p.used)}</span></div>
                      <div style={rowKV}><span style={{ color: 'var(--tx2)' }}>近 14 天日均核销</span><span className="num">{yuan(p.daily)} / 天</span></div>
                    </div>
                  </div>
                  <div style={cell}>
                    <div style={{ fontWeight: 600, marginBottom: 10 }}>每周 GMV · 近 8 周</div>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 96 }}>
                      {p.weeks.map((v, i) => <div key={i} title={'第 ' + (i + 1) + ' 周 ¥' + v + ' 千'} style={{ flex: 1, borderRadius: '4px 4px 0 0', minHeight: 2, height: v / wmax * 100 + '%', background: i === 7 ? 'var(--stopB)' : 'rgba(13,148,136,.35)' }} />)}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--tx3)', marginTop: 6 }}><span>8 周前</span><span>本周</span></div>
                  </div>
                  <div style={cell}>
                    <div style={{ fontWeight: 600, marginBottom: 10 }}>品类排行 · GMV 占比</div>
                    {p.cats.map((c) => (
                      <div key={c[0]} style={{ marginBottom: 7 }}>
                        <div style={{ display: 'flex', fontSize: 12, marginBottom: 3 }}><span>{c[0]}</span><span className="num" style={{ marginLeft: 'auto', color: 'var(--tx2)' }}>{c[1]}%</span></div>
                        <div style={{ height: 5, borderRadius: 999, background: 'var(--chip2)' }}><div style={{ height: 5, borderRadius: 999, background: 'var(--grad)', width: c[1] / p.cats[0][1] * 100 + '%' }} /></div>
                      </div>
                    ))}
                  </div>
                  <div style={cell}>
                    <div style={{ fontWeight: 600, marginBottom: 10 }}>员工购买分布</div>
                    <div role="img" aria-label={p.dist.map((v, i) => DIST_N[i] + ' ' + v + ' 人').join('，')} style={{ display: 'flex', gap: 2, height: 12, borderRadius: 999, overflow: 'hidden', marginBottom: 10 }}>
                      {p.dist.map((v, i) => <div key={i} style={{ width: v / dsum * 100 + '%', background: DIST_C[i] }} />)}
                    </div>
                    {p.dist.map((v, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, marginBottom: 5 }}>
                        <span style={{ width: 10, height: 10, borderRadius: 3, flex: 'none', background: DIST_C[i] }} />{DIST_N[i]}
                        <span className="num" style={{ marginLeft: 'auto', color: 'var(--tx2)' }}>{v.toLocaleString('en-US')} 人 · {(v / dsum * 100).toFixed(0)}%</span>
                      </div>
                    ))}
                    <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 8, paddingTop: 8, borderTop: '1px dashed var(--bd)' }}>访问 → 支付转化 <b className="num" style={{ color: 'var(--tx1)' }}>{p.cvr}</b>（C 端埋点）</div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
        </div>
        </div>
      </section>
    </Shell>
  )
}