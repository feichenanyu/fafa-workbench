import { useState, Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import Faq from '../components/Faq';
import { useToast } from '../components/Toast';
import { UP_MAPS, UP_WHYS, UP_DIFFS, UP_FAQS, UP_MIG_ITEMS, UP_MIG_META } from '../data/demo';
import ASSETS from '../data/assets';

const DIFF_TONE = { same: 'pill-muted', chg: 'pill-brand', nw: '', tbd: 'pill-warn' };
const diffStyle = { nw: { background: '#C2410C', color: '#fff' } };

const WhyCard = ({ p }) => (
  <div className="card" style={{ padding: '14px 16px', borderRadius: 14 }}>
    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand)' }}>{p.no}</div>
    <div style={{ fontSize: 14, fontWeight: 600, margin: '4px 0 6px' }}>{p.t}</div>
    <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.7 }}>{p.d}</div>
  </div>
);

export default function StoreUpgrade() {
  const flash = useToast();
  const navigate = useNavigate();
  const [upgraded, setUpgraded] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  const notUpgraded = !upgraded && !migrating;
  const startMigration = () => { if (!migrating) { setMigrating(true); setUpgraded(false); setLastQuery(''); } };
  const finishMigration = () => { setMigrating(false); setUpgraded(true); };
  const queryProgress = () => {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    setLastQuery('今天 ' + hh + ':' + mm);
    flash('已查询，仍在迁移中');
  };

  const crumb = upgraded ? '店铺 › 我的店铺 › 升级说明' : (migrating ? '店铺 › 我的店铺 › 迁移进度' : '店铺 › 我的店铺');
  const title = upgraded ? '您拥有自己的专属店铺啦～' : (migrating ? '商品数据迁移中' : '我的店铺');
  const desc = upgraded ? '你的商品库，现在是一家店了。商品、价格、已上架的商城关系都没有变，不需要你做任何操作。' : (migrating ? '商品正在从「商品库」迁入「店铺 › 我的店铺」，预计需要数小时，迁移完成前不能进入店铺。' : '升级后即可上传和管理自有商品，与卖家侧使用同一套商品管理。');

  return (
    <Shell defaultMod="store">
      <header className="page-head" style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="crumb">{crumb}</div>
          <h1 className="page-title" style={{ fontSize: 20 }}>{title}</h1>
          <div className="page-desc" style={{ fontSize: 12, marginTop: 4 }}>{desc}</div>
        </div>
        <div style={{ flex: 'none', marginLeft: 'auto', display: 'flex', gap: 8 }}>
          {notUpgraded && <button className="btn-ai" onClick={startMigration}>立即升级</button>}
          {migrating && <span className="chip" style={{ height: 34, padding: '0 14px', borderRadius: 10, fontSize: 13, background: 'var(--brand-a08)', color: 'var(--brand)', fontWeight: 600, display: 'inline-flex', alignItems: 'center' }}>迁移中</span>}
          {upgraded && <button className="btn-ai" onClick={() => navigate('/store/mine')}>进入我的店铺 →</button>}
        </div>
      </header>

      {notUpgraded && (
        <section className="card" style={{ padding: '32px 28px', marginBottom: 16, textAlign: 'center' }}>
          <img src={ASSETS['logo-mark.svg']} alt="" style={{ display: 'block', margin: '0 auto 16px', width: 46, height: 38 }} />
          <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 600 }}>把商品库升级为「我的店铺」</h2>
          <div style={{ maxWidth: 520, margin: '0 auto 24px', fontSize: 14, color: 'var(--tx2)', lineHeight: 1.8 }}>原来的「商品库 / 商品发布 / 商品导入」统一升级为一间你自己的店。商品、价格、已上架的商城关系都不变，升级后即可开始管理商品。</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, maxWidth: 720, margin: '0 auto 24px', textAlign: 'left' }}>
            {UP_WHYS.map((p) => <WhyCard key={p.no} p={p} />)}
          </div>
          <button className="btn-ai lg" style={{ padding: '0 30px' }} onClick={startMigration}>立即升级</button>
        </section>
      )}

      {migrating && (
        <section className="card" style={{ padding: 28, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 20 }}>
            <img src={ASSETS['logo-mark.svg']} alt="" style={{ width: 38, height: 31, flex: 'none', marginTop: 4 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 18, fontWeight: 600 }}>正在把商品迁入「我的店铺」</div>
              <div style={{ fontSize: 13, color: 'var(--tx2)', marginTop: 4, lineHeight: 1.7 }}>商品数据迁移预计需要数小时，迁移完成后会通知你。你可以离开本页，稍后再回来查询进度。</div>
            </div>
            <button className="btn-ghost" style={{ flex: 'none' }} onClick={queryProgress}>查询进度</button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderRadius: 12, background: 'var(--warnbg)', marginBottom: 18 }}>
            <span className="pill" style={{ background: 'var(--warn)', color: '#fff' }}>迁移中</span>
            <span style={{ fontSize: 13, color: 'var(--tx1)' }}>预计需要数小时，迁移期间不影响你使用平台其他功能</span>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--tx3)' }}>最近查询：{lastQuery || '尚未查询'}</span>
          </div>

          <div style={{ fontWeight: 600, marginBottom: 10 }}>本次迁移内容</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
            {UP_MIG_ITEMS.map((s) => (
              <div key={s.n} style={{ padding: '12px 14px', borderRadius: 12, border: '1px solid var(--line-1)', background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  {s.n}
                </div>
                <div style={{ fontSize: 12, color: 'var(--tx2)', marginTop: 5 }}>{s.d}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10, marginTop: 18, padding: '14px 16px', borderRadius: 12, background: 'var(--chip)' }}>
            {UP_MIG_META.map((m) => (
              <div key={m[0]}><div style={{ fontSize: 11, color: 'var(--tx3)' }}>{m[0]}</div><div className="num" style={{ fontSize: 13, fontWeight: 600, marginTop: 3 }}>{m[1]}</div></div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 14 }}>
            <span style={{ fontSize: 12, color: 'var(--tx3)' }}>演示：迁移按小时计，可点「模拟迁移完成」直接查看完成后的页面</span>
            <button className="btn-ghost" onClick={finishMigration}>模拟迁移完成</button>
          </div>
        </section>
      )}

      {upgraded && (
        <>
          <div className="card" role="status" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', marginBottom: 14, borderRadius: 14 }}>
            <span className="pill pill-info">迁移完成</span>
            <span style={{ flex: 1, fontSize: 14, color: 'var(--tx2)' }}>11-30 02:10 自动迁入 <b className="num" style={{ color: 'var(--tx1)' }}>128</b> 件自有商品；其中 <b className="num" style={{ color: 'var(--warn)' }}>96</b> 件还没有成本价，补填后可在经营分析看毛利。旧入口保留到 12-31，点开会跳转到新页面。</span>
            <button className="btn-ghost" style={{ flex: 'none' }} onClick={() => navigate('/store/mine')}>去补成本价</button>
          </div>

          <section className="card" style={{ padding: '18px 20px', marginBottom: 16 }}>
            <div style={{ fontWeight: 600, marginBottom: 12 }}>入口去哪了</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1.3fr)', gap: '10px 12px', alignItems: 'center' }}>
              {UP_MAPS.map((m, i) => (
                <Fragment key={i}>
                  <div className="mapbox"><b style={{ color: 'var(--tx3)', textDecoration: m.old === '—' ? 'none' : 'line-through' }}>{m.old}</b><span>{m.oldSub}</span></div>
                  <span style={{ color: 'var(--tx3)', fontSize: 18 }}>→</span>
                  <div className="mapbox on"><b style={{ display: 'flex', alignItems: 'center', gap: 6 }}>{m.now}{m.isNew && <span className="tag tag-new">新</span>}</b><span>{m.nowSub}</span></div>
                </Fragment>
              ))}
            </div>
          </section>

          <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 12, marginBottom: 16 }}>
            {UP_WHYS.map((w) => <WhyCard key={w.no} p={w} />)}
          </section>

          <section className="card" style={{ padding: '6px 14px 10px', marginBottom: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, .9fr) minmax(0, 1.2fr) minmax(0, 2fr) 72px', gap: 12, padding: '10px 8px', fontSize: 12, color: 'var(--tx3)', borderBottom: '1px solid var(--line-1)' }}><span>项目</span><span>升级前</span><span>升级后</span><span /></div>
            {UP_DIFFS.map((d) => (
              <div key={d.k} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, .9fr) minmax(0, 1.2fr) minmax(0, 2fr) 72px', gap: 12, alignItems: 'center', padding: '10px 8px', borderBottom: '1px solid var(--line-1)', fontSize: 13 }}>
                <b>{d.k}</b><span style={{ color: 'var(--tx2)' }}>{d.a}</span><span>{d.b}</span>
                <span className={'pill ' + DIFF_TONE[d.tone]} style={diffStyle[d.tone]}>{d.tag}</span>
              </div>
            ))}
          </section>

          <Faq items={UP_FAQS} />
        </>
      )}
    </Shell>
  );
}