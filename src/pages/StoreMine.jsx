import { useState, useEffect } from 'react'
import Shell from '../components/Shell'
import { useToast } from '../components/Toast'
import { MINE_SHOP, MINE_PRODUCTS, MINE_ADD_METHODS, IMG } from '../data/demo'

const money = (v) => (v ? '¥' + Number(v).toFixed(2) : '—')
const GRID = 'minmax(0,2.6fr) .9fr .9fr .9fr minmax(0,1.1fr) minmax(0,1.2fr) .7fr .9fr'
const PTABS = [['on', '已上架'], ['off', '已下架'], ['draft', '草稿']]

export default function StoreMine() {
  const flash = useToast()
  const [tab, setTab] = useState('on')
  const [view, setView] = useState('list')
  const [add, setAdd] = useState(false)
  const [q, setQ] = useState('')

  useEffect(() => {
    if (!add) return undefined
    const onKey = (e) => { if (e.key === 'Escape') setAdd(false) }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [add])

  const count = (t) => MINE_PRODUCTS.filter((p) => p.tab === t).length
  const shopKpis = [['在售商品', count('on')], ['草稿', count('draft')], ['已铺商城', 5], ['近 30 天订单', 238]]
  const kw = q.trim().toLowerCase()
  const list = MINE_PRODUCTS.filter(
    (p) => p.tab === tab && (!kw || p.name.toLowerCase().includes(kw) || p.code.toLowerCase().includes(kw))
  )

  const noMallText = (p) => (p.tab === 'draft' ? '补齐信息后上架' : p.tab === 'off' ? '已下架' : '还未上架到商城')
  const act1 = (p) => (p.tab === 'draft' ? '继续编辑' : '编辑')
  const act2 = (p) => (p.tab === 'on' ? '上架到商城' : p.tab === 'off' ? '重新上架' : '删除')

  const pickMethod = (m) => {
    setAdd(false)
    flash(`进入「${m.t}」（复用卖家侧新建商品页面）`)
  }

  return (
    <Shell defaultMod="store">
      <header className="page-head" style={{ alignItems: 'flex-end' }}>
        <div>
          <div className="crumb">店铺 › 我的店铺</div>
          <h1 className="page-title">我的店铺</h1>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button
            className="btn-ghost"
            title="即将开放"
            onClick={() => flash('一键供给其他会员（V3.4）：自营店商品导入专供店，需完成企业认证')}
          >
            供给其他会员 <span className="chip" style={{ background: 'var(--solid)', lineHeight: '20px', padding: '0 6px' }}>即将开放</span>
          </button>
          <button className="btn-ai" onClick={() => setAdd(true)}>+ 添加商品</button>
        </div>
      </header>

      {/* 店铺信息 */}
      <section className="card" style={{ padding: '18px 20px', marginBottom: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
        <span style={{ width: 56, height: 56, flex: 'none', borderRadius: 14, background: 'linear-gradient(135deg, var(--brand), var(--brand-deep))', color: '#fff', fontSize: 22, fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>飞</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <b style={{ fontSize: 18 }}>{MINE_SHOP.name}</b>
            <span className="pill pill-success">{MINE_SHOP.status}</span>
            <span className="chip">{MINE_SHOP.badge}</span>
          </div>
          <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 6 }}>{MINE_SHOP.desc}</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: 22, textAlign: 'right' }}>
          {shopKpis.map(([l, v]) => (
            <div key={l}>
              <div style={{ fontSize: 12, color: 'var(--tx3)' }}>{l}</div>
              <div className="num" style={{ fontSize: 20, fontWeight: 700 }}>{v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 商品管理 */}
      <section className="card" style={{ padding: '14px 16px 10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
          <b style={{ fontSize: 16 }}>商品管理</b>
          <div className="pill-tabs" role="tablist">
            {PTABS.map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} className={'pill-tab' + (tab === k ? ' on' : '')} onClick={() => setTab(k)}>
                {label} {count(k)}
              </button>
            ))}
          </div>
          <label style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, height: 32, padding: '0 10px', borderRadius: 8, border: '1px solid var(--bd)', background: 'var(--solid)', color: 'var(--tx3)', width: 240 }}>
            <span>⌕</span>
            <input
              aria-label="搜索商品"
              placeholder="商品名称 / 货号 / SKU 编码"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              style={{ flex: 1, minWidth: 0, border: 0, outline: 'none', background: 'transparent', fontSize: 14, fontFamily: 'inherit', color: 'var(--tx1)' }}
            />
          </label>
          <button className="btn-ghost" style={{ height: 32 }} onClick={() => flash('筛选（复用卖家侧商品管理）')}>筛选</button>
          <div className="vtoggle" role="group" aria-label="商品展示方式">
            <button className={view === 'list' ? 'on' : ''} aria-pressed={view === 'list'} title="列表视图" onClick={() => setView('list')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="2" y="3" width="2.2" height="2.2" rx=".7" /><rect x="6" y="3.35" width="8" height="1.5" rx=".75" /><rect x="2" y="6.9" width="2.2" height="2.2" rx=".7" /><rect x="6" y="7.25" width="8" height="1.5" rx=".75" /><rect x="2" y="10.8" width="2.2" height="2.2" rx=".7" /><rect x="6" y="11.15" width="8" height="1.5" rx=".75" /></svg>
            </button>
            <button className={view === 'grid' ? 'on' : ''} aria-pressed={view === 'grid'} title="卡片视图" onClick={() => setView('grid')}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="5.2" height="5.2" rx="1.4" /><rect x="8.8" y="2" width="5.2" height="5.2" rx="1.4" /><rect x="2" y="8.8" width="5.2" height="5.2" rx="1.4" /><rect x="8.8" y="8.8" width="5.2" height="5.2" rx="1.4" /></svg>
            </button>
          </div>
        </div>

        {list.length === 0 && (
          <div className="empty">
            没有匹配的商品
            {kw && <button className="btn-ghost btn-sm" onClick={() => setQ('')}>清空搜索</button>}
          </div>
        )}

        {view === 'list' && list.length > 0 && (
        <div className="hscroll">
        <div style={{ minWidth: 1080 }}>
        <div style={{ display: 'grid', gridTemplateColumns: GRID, gap: 12, padding: '10px 8px', fontSize: 12, color: 'var(--tx3)', borderBottom: '1px solid var(--bd)' }}>
          <span>商品信息</span>
          <span style={{ textAlign: 'right' }}>成本价</span>
          <span style={{ textAlign: 'right' }}>市场价</span>
          <span style={{ textAlign: 'right' }}>建议售价</span>
          <span>库存 / 交期</span>
          <span>已铺商城</span>
          <span style={{ textAlign: 'right' }}>近 30 天订单</span>
          <span style={{ textAlign: 'right' }}>操作</span>
        </div>

        {list.map((p) => (
          <div key={p.code} className="grow" style={{ display: 'grid', gridTemplateColumns: GRID, gap: 12, alignItems: 'center', padding: '16px 8px', borderBottom: '1px solid var(--line-1)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
              <img src={IMG(p.img)} alt={p.name} style={{ width: 96, height: 96, flex: 'none', borderRadius: 10, objectFit: 'cover', border: '1px solid var(--bd)' }} />
              <span style={{ minWidth: 0 }}>
                <b style={{ display: 'block', fontSize: 15, fontWeight: 600, lineHeight: 1.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</b>
                <span style={{ display: 'block', fontSize: 12, color: 'var(--tx3)', marginTop: 4 }}>{p.code} · {p.specs}</span>
                {p.src && <span className="chip" style={{ lineHeight: '20px', marginTop: 6, display: 'inline-block' }}>{p.src}</span>}
              </span>
            </span>
            <span className="num" style={{ textAlign: 'right' }}>{money(p.cost)}</span>
            <span className="num" style={{ textAlign: 'right', color: 'var(--tx2)' }}>{money(p.market)}</span>
            <span className="num" style={{ textAlign: 'right', fontWeight: 600 }}>{money(p.sale)}</span>
            <span style={{ fontSize: 12 }}>
              <span style={{ display: 'block' }}>{p.stock}</span>
              <span style={{ display: 'block', color: 'var(--tx3)' }}>{p.lead}</span>
            </span>
            <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, minWidth: 0 }}>
              {p.malls.length > 0
                ? p.malls.map((m) => <span key={m} className="chip" style={{ lineHeight: '22px', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m}</span>)
                : <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{noMallText(p)}</span>}
            </span>
            <span className="num" style={{ textAlign: 'right', fontWeight: 600 }}>{p.orders}</span>
            <span style={{ textAlign: 'right', fontSize: 13, display: 'flex', gap: 14, justifyContent: 'flex-end' }}>
              <a href="#" onClick={(e) => { e.preventDefault(); flash(`进入「${act1(p)}」（复用卖家侧商品管理）`) }}>{act1(p)}</a>
              <a href="#" onClick={(e) => { e.preventDefault(); flash(`「${act2(p)}」（复用卖家侧商品管理）`) }}>{act2(p)}</a>
            </span>
          </div>
        ))}
        </div>
        </div>
        )}

        {view === 'grid' && list.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 12, padding: '4px 0 8px' }}>
          {list.map((p) => (
            <div key={p.code} className="card lift" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: 'none' }}>
              <div style={{ position: 'relative', aspectRatio: '1 / 1', background: 'var(--fill-1)' }}>
                <img src={IMG(p.img)} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                {p.src && <span className="chip" style={{ position: 'absolute', left: 8, top: 8, lineHeight: '20px', fontSize: 11, background: 'rgba(255,255,255,.92)' }}>{p.src}</span>}
              </div>
              <div style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
                <b style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.45, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: 40 }}>{p.name}</b>
                <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{p.code} · {p.specs}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <b className="num" style={{ fontSize: 20, fontWeight: 700, color: 'var(--brand)' }}>{money(p.sale)}</b>
                  <span style={{ fontSize: 11, color: 'var(--tx3)' }}>建议售价</span>
                  {p.market > 0 && <span className="num" style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--tx3)', textDecoration: 'line-through' }}>{money(p.market)}</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--tx2)' }}>成本 <span className="num">{money(p.cost)}</span> · {p.stock}</div>
                <div style={{ fontSize: 12, color: 'var(--tx3)' }}>{p.lead}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, minHeight: 22 }}>
                  {p.malls.length > 0
                    ? p.malls.slice(0, 2).map((m) => <span key={m} className="chip" style={{ lineHeight: '20px', fontSize: 11, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m}</span>)
                    : <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{noMallText(p)}</span>}
                  {p.malls.length > 2 && <span className="chip" style={{ lineHeight: '20px', fontSize: 11 }}>+{p.malls.length - 2}</span>}
                </div>
                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10, paddingTop: 10, borderTop: '1px solid var(--line-1)' }}>
                  <span style={{ fontSize: 12, color: 'var(--tx3)' }}>近 30 天 <b className="num" style={{ color: 'var(--tx1)' }}>{p.orders}</b> 单</span>
                  <span style={{ marginLeft: 'auto', display: 'flex', gap: 10, fontSize: 12 }}>
                    <a href="#" onClick={(e) => { e.preventDefault(); flash(`进入「${act1(p)}」（复用卖家侧商品管理）`) }}>{act1(p)}</a>
                    <a href="#" onClick={(e) => { e.preventDefault(); flash(`「${act2(p)}」（复用卖家侧商品管理）`) }}>{act2(p)}</a>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 8px 2px', fontSize: 12, color: 'var(--tx3)', flexWrap: 'wrap' }}>
          <span>批量操作：</span>
          <a href="#" onClick={(e) => { e.preventDefault(); flash('批量改价（复用卖家侧）') }}>批量改价</a>
          <a href="#" onClick={(e) => { e.preventDefault(); flash('批量上下架（复用卖家侧）') }}>批量上下架</a>
          <a href="#" onClick={(e) => { e.preventDefault(); flash('批量上架到商城（复用卖家侧）') }}>批量上架到商城</a>
          <span style={{ marginLeft: 'auto' }}>共 {list.length} 条</span>
        </div>
      </section>

      {/* 添加商品 */}
      {add && (
        <>
          <div className="mask" onClick={() => setAdd(false)} />
          <div className="modal-wrap" onClick={() => setAdd(false)}>
            <div className="modal w720" role="dialog" aria-label="添加商品" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <span className="modal-title" style={{ fontSize: 18 }}>添加商品</span>
                <button onClick={() => setAdd(false)} aria-label="关闭" style={{ marginLeft: 'auto', width: 30, height: 30, border: 0, borderRadius: 8, background: 'var(--chip)', cursor: 'pointer', fontSize: 16, color: 'var(--tx2)' }}>×</button>
              </div>
              <div className="modal-body">
                <div style={{ fontSize: 12, color: 'var(--tx2)', marginBottom: 16 }}>和卖家侧是同一套商品管理：商品资料两店共用，以后一键供给其他会员时不用重新录入</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 12 }}>
                  {MINE_ADD_METHODS.map((m) => (
                    <button key={m.t} className="lift" onClick={() => pickMethod(m)} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', textAlign: 'left', padding: 16, borderRadius: 14, border: '1px solid var(--bd)', background: 'var(--solid)', fontFamily: 'inherit', color: 'var(--tx1)', cursor: 'pointer' }}>
                      <span style={{ width: 40, height: 40, flex: 'none', borderRadius: 12, background: 'var(--brand-a12)', color: 'var(--brand)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{m.icon}</span>
                      <span>
                        <b style={{ display: 'block', fontSize: 15 }}>{m.t}</b>
                        <span style={{ display: 'block', fontSize: 12, color: 'var(--tx2)', lineHeight: 1.6, marginTop: 4 }}>{m.d}</span>
                        <span style={{ display: 'block', fontSize: 12, color: 'var(--brand)', marginTop: 6 }}>{m.fit}</span>
                      </span>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 14, padding: '10px 12px', borderRadius: 12, background: 'var(--chip)', fontSize: 12, color: 'var(--tx2)', lineHeight: 1.7 }}>
                  必填：主图、商品名称、三级分类、品牌、规格与<b style={{ color: 'var(--tx1)' }}>成本价（采购成本）</b>、市场价、库存、交付方式。成本价只自己可见，用于经营分析算毛利。
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </Shell>
  )
}