import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import { useToast } from '../components/Toast';
import { WB_DAYS, WB_TODOS, WB_PALLETS, WB_BIZ, WB_FSTEPS, WB_BULK_FUNNEL, WB_TOUR, IMG } from '../data/demo';

const SOON = '数据分析报表即将开放，敬请期待。现阶段可在这里查看核心指标和每日趋势。';

function TourPop({ idx, total, title, desc, isLast, onPrev, onNext, onClose, style, arrowStyle }) {
  return (
    <div className="tour-pop" role="dialog" aria-label="更新指引" style={style}>
      <span className="arrow" aria-hidden="true" style={arrowStyle} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <span className="tour-step">菜单更新 · {idx + 1} / {total}</span>
        <button className="tour-x" aria-label="关闭指引" onClick={onClose}>×</button>
      </div>
      <div className="tour-title">{title}</div>
      <div className="tour-desc">{desc}</div>
      {isLast && <a href="#" onClick={(e) => e.preventDefault()} style={{ display: 'inline-block', marginTop: 8, fontSize: 14, fontWeight: 500 }}>查看完整新旧对照 →</a>}
      <div className="tour-foot">
        <button className="tour-skip" onClick={onClose}>跳过</button>
        <button className="tour-prev" onClick={onPrev} disabled={idx === 0}>上一步</button>
        <button className="tour-next" onClick={onNext}>{isLast ? '我知道了' : '下一步'}</button>
      </div>
    </div>
  );
}

const SecIcon = ({ d }) => (
  <span className="ttl-ic"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d.map((p, i) => <path key={i} d={p} />)}</svg></span>
);

export default function Workbench() {
  const flash = useToast();
  const navigate = useNavigate();
  const [tour, setTour] = useState(() => {
    try { return sessionStorage.getItem('fafa-tour') ? -1 : 0; } catch { return 0; }
  });
  useEffect(() => { try { sessionStorage.setItem('fafa-tour', '1'); } catch { /* ignore */ } }, []);
  const [tourDone, setTourDone] = useState(false);
  const [banner, setBanner] = useState(true);
  const [biz, setBiz] = useState('mall');
  const [kpiSel, setKpiSel] = useState({});
  const [hover, setHover] = useState(-1);
  const [view, setView] = useState('chart');

  const tourOn = tour >= 0;
  const tourIdx = tourOn ? Math.min(tour, WB_TOUR.length - 1) : 0;
  const spotKey = tourOn ? WB_TOUR[tourIdx].key : '';
  const step = WB_TOUR[tourIdx];
  const isLast = tourIdx === WB_TOUR.length - 1;
  const closeTour = () => setTour(-1);
  const nextTour = () => { if (!isLast) setTour(tourIdx + 1); else { setTour(-1); setTourDone(true); } };
  const prevTour = () => { if (tourIdx > 0) setTour(tourIdx - 1); };
  const startTour = () => setTour(0);

  const popProps = { idx: tourIdx, total: WB_TOUR.length, title: step.t, desc: step.d, isLast, onPrev: prevTour, onNext: nextTour, onClose: closeTour };

  // ----- chart -----
  const set = WB_BIZ[biz];
  const selId = kpiSel[biz] || 'gmv';
  const cur = set.kpis.find((k) => k.id === selId) || set.kpis[0];
  const maxV = Math.max(...cur.series);
  const isEmpty = maxV === 0;
  const niceStep = (m) => {
    const raw = m / 4;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const c = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= raw);
    return cur.tick === String ? Math.max(1, Math.ceil(c)) : c;
  };
  const stepV = isEmpty ? 1 : niceStep(maxV);
  const top = isEmpty ? 4 : Math.ceil(maxV / stepV) * stepV;
  const tickVals = [];
  for (let v = 0; v <= top + 1e-9; v += stepV) tickVals.push(v);

  const miniFunnel = WB_FSTEPS.map((f, i) => ({
    label: f[0], value: f[1].toLocaleString('en-US') + ' 人',
    conv: i === 0 ? '' : (f[1] / WB_FSTEPS[i - 1][1] * 100).toFixed(1) + '%',
    worst: i === 2, pct: f[1] / 1286 * 100
  }));

  const guidePop = <TourPop {...popProps} style={{ top: 'calc(100% + 14px)', right: 0 }} arrowStyle={{ top: -6, right: 40 }} />;
  const panelPop = <TourPop {...popProps} style={{ left: 'calc(100% + 22px)', top: 0 }} arrowStyle={{ left: -6, top: 20 }} />;
  const todoPop = <TourPop {...popProps} style={{ top: 'calc(100% + 16px)', left: 40 }} arrowStyle={{ top: -6, left: 32 }} />;

  return (
    <Shell defaultMod="home" spotKey={spotKey} spotPopover={panelPop}
      onPick={() => { if (tourOn) closeTour(); }}
      guide={{ show: true, dot: !tourDone, spot: spotKey === 'guide', popover: guidePop, onStart: startTour }}>

      {banner && (
        <div className="card" role="status" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--brand-a08)', border: '1px solid #B5E0DA', borderRadius: 10, marginBottom: 16 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand-hover)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 8h.01" /><path d="M11 12h1v4h1" /></svg>
          <div style={{ flex: '1 1 420px', minWidth: 0, lineHeight: 1.6, color: 'var(--tx1)' }}>
            <b>代发入口已合并：</b>「猫超代发」「其他代发」合并为「订单 › 代发」，两套历史订单都在「代发订单」查看。新增平台猫超<b>售后（含上门取件）</b>和<b>理赔</b>，在「订单 › 售后理赔」处理。
          </div>
          <button className="btn-ai btn-sm" onClick={startTour}>开始指引</button>
          <a href="#" className="btn-text" style={{ fontSize: 14 }} onClick={(e) => e.preventDefault()}>完整说明</a>
          <button aria-label="关闭提示" onClick={() => setBanner(false)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 32, height: 32, border: 0, background: 'transparent', borderRadius: 6, cursor: 'pointer', color: 'var(--tx2)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
          </button>
        </div>
      )}

      {/* 待处理 */}
      <section className={'sec' + (spotKey === 'todo' ? ' spot' : '')} style={{ position: 'relative' }}>
        {spotKey === 'todo' && todoPop}
        <div className="sec-head">
          <SecIcon d={['M5 4h14v17H5z', 'M9 4V2.5h6V4', 'm9 13 2 2 4-4']} />
          <h2>待处理</h2>
          <span className="sec-sub">数字大于 0 才着色，点整格进入对应列表</span>
          <a href="#" className="sec-more" onClick={(e) => e.preventDefault()}>全部订单 →</a>
        </div>
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
          {WB_TODOS.map((t, i) => {
            const color = t.num === 0 ? '#8F959E' : (t.urgent ? '#C2410C' : 'var(--tx1)');
            return (
              <a key={i} href="#" className="lift" onClick={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', minHeight: 150, padding: '14px 16px', borderRadius: 10, color: 'var(--tx1)', border: '1px solid ' + (t.urgent ? 'var(--warn-a32)' : 'var(--line-1)'), background: t.urgent ? 'var(--warn-a08)' : '#fff' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--tx2)' }}>
                  {t.label}
                  {t.tag && <span style={{ fontSize: 12, color: 'var(--brand)', background: 'var(--brand-a08)', borderRadius: 4, padding: '0 5px', lineHeight: '18px' }}>{t.tag}</span>}
                </div>
                <div className="num" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1.2, margin: '6px 0 2px', color }}>{t.num}</div>
                <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.5 }}>{t.sub}</div>
                {t.sub2 && <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.5 }}>{t.sub2}</div>}
                <div style={{ marginTop: 'auto', paddingTop: 10, fontSize: 14, fontWeight: 500, color: 'var(--brand)' }}>去处理 →</div>
              </a>
            );
          })}
        </div>
      </section>

      {/* 平台货盘 */}
      <section className="sec">
        <div className="sec-head">
          <SecIcon d={['M21 8 12 3 3 8v8l9 5 9-5z', 'm3 8 9 5 9-5', 'M12 13v8']} />
          <h2>平台货盘</h2>
          <span className="sec-sub">运营精选货盘 · 点卡片进资源广场看明细，上架和代发都在明细页操作</span>
          <a href="#" className="sec-more" onClick={(e) => e.preventDefault()}>去资源广场选货 →</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {WB_PALLETS.map((p, i) => (
            <a key={i} href="#" className="lift" onClick={(e) => e.preventDefault()} style={{ border: '1px solid var(--line-1)', borderRadius: 10, overflow: 'hidden', display: 'flex', flexDirection: 'column', color: 'var(--tx1)', background: '#fff' }}>
              <div style={{ position: 'relative', height: 112, display: 'grid', gridTemplateColumns: '2fr 1fr', gridTemplateRows: '1fr 1fr', gap: 2, background: '#fff', overflow: 'hidden' }}>
                <img src={IMG(p.imgs[0])} alt="" style={{ gridRow: '1 / 3', width: '100%', height: '100%', objectFit: 'cover' }} />
                <img src={IMG(p.imgs[1])} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <img src={IMG(p.imgs[2])} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', left: 10, top: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {p.isNew && <span style={{ fontSize: 12, fontWeight: 600, color: '#fff', background: '#C2410C', borderRadius: 4, padding: '0 6px', lineHeight: '20px' }}>新上架</span>}
                  {p.isTopic && <span style={{ fontSize: 12, fontWeight: 600, color: '#fff', background: '#1F2329', borderRadius: 4, padding: '0 6px', lineHeight: '20px' }}>暖冬专题</span>}
                </div>
              </div>
              <div style={{ padding: '12px 14px 14px', display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                <span style={{ alignSelf: 'flex-start', fontSize: 12, color: 'var(--tx2)', background: 'var(--fill-1)', borderRadius: 4, padding: '0 6px', lineHeight: '20px' }}>{p.source}</span>
                <h3 style={{ margin: '2px 0 0', fontSize: 16, fontWeight: 600 }}>{p.name}</h3>
                <div style={{ fontSize: 14 }}>{p.meta}</div>
                <div style={{ fontSize: 12, color: 'var(--tx2)' }}>{p.note}</div>
                <span style={{ marginTop: 'auto', paddingTop: 10, fontSize: 14, fontWeight: 500, color: 'var(--brand)' }}>查看货盘明细 →</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 经营数据 */}
      <section className="sec" style={{ marginBottom: 0 }}>
        <div className="sec-head" style={{ gap: 12 }}>
          <SecIcon d={['M4 20h16', 'M7 16v-5', 'M12 16V7', 'M17 16v-8']} />
          <h2>经营数据</h2>
          <div className="pill-tabs" role="tablist" aria-label="订单类型">
            {[['mall', '商城订单'], ['drop', '代发订单'], ['bulk', '集采订单']].map((b) => (
              <button key={b[0]} role="tab" aria-selected={biz === b[0]} className={'pill-tab' + (biz === b[0] ? ' on' : '')} onClick={() => { setBiz(b[0]); setHover(-1); }}>{b[1]}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 4, fontSize: 14 }}>
            <span style={{ padding: '4px 8px', color: 'var(--tx2)' }}>昨天</span>
            <span style={{ padding: '4px 8px', color: 'var(--brand)', fontWeight: 600, background: 'var(--brand-a08)', borderRadius: 6 }}>近 7 天 · 11/16–11/22</span>
            <span style={{ padding: '4px 8px', color: 'var(--tx2)' }}>近 30 天</span>
          </div>
          <button className="btn-ghost btn-sm" style={{ marginLeft: 'auto', borderColor: 'var(--brand)', color: 'var(--brand-hover)' }} onClick={() => navigate('/biz')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 14l4-4 3 3 5-6" /></svg>经营分析
          </button>
        </div>
        <p style={{ margin: '-6px 0 12px', fontSize: 12, color: 'var(--tx2)' }}>对比上一个 7 天 · 订单实时，带「行为」标的指标来自 C 端埋点，小时级更新</p>

        <div className="kpi-grid">
          {set.kpis.map((k) => {
            const chartable = !!k.series;
            const sel = chartable && k.id === selId;
            const inner = (
              <>
                <span className="kpi-label">{k.label}{k.behav && <span className="behav-tag">行为</span>}{sel && <span style={{ fontSize: 12, color: 'var(--brand)' }}>· 图表中</span>}</span>
                <span className="kpi-val">{k.value}</span>
                <span className={'kpi-delta' + (k.delta.tone === 'up' ? ' up' : '')}>{k.delta.text}</span>
              </>
            );
            return chartable
              ? <button key={k.id} className={'kpi click lift' + (sel ? ' sel' : '')} aria-pressed={sel} onClick={() => { setKpiSel({ ...kpiSel, [biz]: k.id }); setHover(-1); }}>{inner}</button>
              : <div key={k.id} className="kpi">{inner}</div>;
          })}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 16 }}>
          {/* chart */}
          <div style={{ flex: '2 1 480px', minWidth: 0, border: '1px solid var(--line-2)', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{cur.label}</span>
              <span style={{ fontSize: 12, color: 'var(--tx2)' }}>每日 · 点上方指标卡切换</span>
              <button className="btn-ghost btn-sm" style={{ marginLeft: 'auto', height: 28, fontSize: 12 }} onClick={() => setView(view === 'chart' ? 'table' : 'chart')}>{view === 'chart' ? '查看数据表' : '查看图表'}</button>
            </div>

            {isEmpty && view === 'chart' && (
              <div className="empty" style={{ flex: 1, minHeight: 240, background: 'var(--fill-1)', borderRadius: 8 }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8F959E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 15h2" /><path d="M12 12h2" /><path d="M17 9h2" /></svg>
                <span style={{ fontSize: 14, color: 'var(--tx1)' }}>{set.empty || '近 7 天没有数据'}</span>
                <a href="#" onClick={(e) => e.preventDefault()} style={{ fontSize: 14, fontWeight: 500 }}>去资源广场选货上架 →</a>
              </div>
            )}

            {!isEmpty && view === 'chart' && (
              <div role="img" aria-label={cur.label + '，近 7 天每日趋势'} style={{ position: 'relative', flex: 1, minHeight: 240 }}>
                <div style={{ position: 'absolute', left: 0, width: 60, top: 8, bottom: 26 }}>
                  {tickVals.map((v, i) => (
                    <span key={i} className="num" style={{ position: 'absolute', right: 0, bottom: (v / top * 100) + '%', transform: 'translateY(50%)', fontSize: 12, color: 'var(--tx2)', whiteSpace: 'nowrap' }}>{cur.tick(v)}</span>
                  ))}
                </div>
                <div style={{ position: 'absolute', left: 68, right: 0, top: 8, bottom: 26 }}>
                  {tickVals.map((v, i) => (
                    <div key={i} style={{ position: 'absolute', left: 0, right: 0, bottom: (v / top * 100) + '%', borderTop: '1px solid ' + (v === 0 ? '#C9CDD4' : '#EEF0F2') }} />
                  ))}
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'stretch', gap: 8 }}>
                    {cur.series.map((v, i) => {
                      const h = v / top * 100;
                      const on = hover === i;
                      return (
                        <div key={i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(-1)} title={WB_DAYS[i] + ' ' + cur.fmt(v)} style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', alignItems: 'center', cursor: 'default' }}>
                          {on && (
                            <div style={{ position: 'absolute', bottom: 'calc(' + h + '% + 8px)', left: '50%', transform: 'translateX(-50%)', background: '#1F2329', color: '#fff', borderRadius: 6, padding: '6px 10px', fontSize: 12, whiteSpace: 'nowrap', zIndex: 2, pointerEvents: 'none' }}>
                              <span style={{ display: 'block', color: '#C9CDD4', fontSize: 12 }}>{WB_DAYS[i]}</span>
                              <span style={{ display: 'block', fontWeight: 600 }}>{cur.fmt(v)}</span>
                            </div>
                          )}
                          <div style={{ width: '46%', maxWidth: 40, minHeight: v > 0 ? 2 : 0, height: h + '%', borderRadius: '4px 4px 0 0', background: on ? 'var(--brand-deep)' : 'var(--brand)', transition: 'background .12s, height .3s ease' }} />
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div style={{ position: 'absolute', left: 68, right: 0, bottom: 0, height: 20, display: 'flex', gap: 8 }}>
                  {WB_DAYS.map((d, i) => <span key={i} style={{ flex: 1, textAlign: 'center', fontSize: 12, color: 'var(--tx2)' }}>{d}</span>)}
                </div>
              </div>
            )}

            {view === 'table' && (
              <table className="tbl">
                <thead><tr><th>日期</th><th style={{ textAlign: 'right' }}>{cur.label}</th></tr></thead>
                <tbody>
                  {cur.series.map((v, i) => <tr key={i}><td>{WB_DAYS[i]}</td><td className="num" style={{ textAlign: 'right' }}>{cur.fmt(v)}</td></tr>)}
                </tbody>
              </table>
            )}
          </div>

          {/* side panel */}
          <div style={{ flex: '1 1 280px', minWidth: 0, border: '1px solid var(--line-2)', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {biz === 'mall' && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span className="ttl-ic2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h18l-7 8.5V18l-4 2v-7.5z" /></svg></span>
                  <span style={{ fontSize: 14, fontWeight: 600 }}>交易主链路（F4）</span>
                  <span className="behav-tag">行为</span>
                  <button className="btn-text" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={() => flash(SOON)}>完整漏斗 →</button>
                </div>
                {miniFunnel.map((f, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, fontSize: 12, marginBottom: 3 }}>
                      <span style={{ color: 'var(--tx1)' }}>{f.label}</span>
                      <span className="num" style={{ marginLeft: 'auto', color: 'var(--tx1)' }}>{f.value}</span>
                      <span className="num" style={{ width: 48, textAlign: 'right', fontSize: 12, color: f.worst ? 'var(--warn)' : 'var(--tx2)', fontWeight: f.worst ? 600 : 400 }}>{f.conv}</span>
                    </div>
                    <div className="meter"><i style={{ width: f.pct + '%' }} /></div>
                  </div>
                ))}
                <div style={{ marginTop: 10, padding: '10px 12px', background: 'var(--warn-a08)', borderRadius: 8, fontSize: 12, lineHeight: 1.6, color: 'var(--tx1)' }}>
                  <b style={{ color: 'var(--warn)' }}>流失最多：浏览商详 → 加购</b>，554 人看了没加购：加购失败 171 人（地区不可售 88、缺货 62），主动离开 383 人。<br />
                  <b>下单环节流失 250 人</b>：加购后没进确认订单 185 人（多在购物车离开），确认订单后没提交 53 人，创单失败 12 人。
                  <button className="btn-text" style={{ marginTop: 2, fontSize: 12 }} onClick={() => flash(SOON)}>看流失原因 →</button>
                </div>
                <div style={{ marginTop: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <span className="ttl-ic2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M3 10h18" /><path d="M16 15h2" /></svg></span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>员工额度使用</span>
                    <button className="btn-text" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={() => flash(SOON)}>按商城看 →</button>
                  </div>
                  <div style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}><span>商城余额 <span style={{ color: 'var(--tx2)' }}>（1:1 抵现金）</span></span><span className="num">¥224,320 / ¥352,000 · 63.7%</span></div>
                    <div className="meter"><i style={{ width: '63.7%' }} /></div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}><span>商城积分 <span style={{ color: 'var(--tx2)' }}>（按站点比例折算）</span></span><span className="num">折合 ¥95,600 / ¥144,000 · 66.4%</span></div>
                    <div className="meter"><i style={{ width: '66.4%' }} /></div>
                  </div>
                </div>
              </div>
            )}

            {biz === 'drop' && (
              <div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>按渠道构成 · 订单数</div>
                  <div role="img" aria-label="平台猫超 4 单，其他代发 5 单" style={{ display: 'flex', gap: 2, height: 14, borderRadius: 4, overflow: 'hidden', marginBottom: 10 }}>
                    <div style={{ width: '44.4%', background: 'var(--brand)' }} />
                    <div style={{ width: '55.6%', background: '#5B6BD5' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--brand)' }} /><span>平台猫超</span><span className="num" style={{ marginLeft: 'auto' }}>4 单 · ¥1,486.00</span></div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ width: 10, height: 10, borderRadius: 2, background: '#5B6BD5' }} /><span>其他代发</span><span className="num" style={{ marginLeft: 'auto' }}>5 单 · ¥1,800.00</span></div>
                  </div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>售后与理赔 · 近 7 天</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--tx2)' }}>售后单（含上门取件 1）</span><span>1</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--tx2)' }}>理赔单</span><span>0</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--tx2)' }}>售后代运营处理中</span><span>2</span></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--tx2)' }}>平均发货时长</span><span>18.5 小时</span></div>
                </div>
                <a href="#/order/claims" style={{ display: 'inline-block', marginTop: 10, fontSize: 14 }} onClick={(e) => { e.preventDefault(); navigate('/order/claims'); }}>去售后理赔 →</a>
              </div>
            )}

            {biz === 'bulk' && (
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 12 }}>报价进度 · 近 7 天</div>
                {WB_BULK_FUNNEL.map((f, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 4 }}><span style={{ color: 'var(--tx2)' }}>{f[0]}</span><span className="num">{f[1]} 张</span></div>
                    <div className="meter" style={{ height: 10 }}><i style={{ width: (f[1] / 3 * 100) + '%' }} /></div>
                  </div>
                ))}
                <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--tx2)' }}>2 张报价已确认未下单，可在集采报价里跟进。</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}