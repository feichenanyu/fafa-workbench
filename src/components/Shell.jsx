import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MENU, RAIL_ICONS, ORGS, ORG_KEY } from '../data/demo';
import ASSETS from '../data/assets';
import { useToast } from './Toast';

const readOrg = () => {
  try {
    const id = localStorage.getItem(ORG_KEY);
    if (ORGS.some((o) => o.id === id)) return id;
  } catch { /* ignore */ }
  return ORGS[0].id;
};

const Ic = ({ paths, size = 21 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {paths.map((d, i) => <path key={i} d={d} />)}
  </svg>
);

export default function Shell({ defaultMod = 'home', spotKey = '', spotPopover = null, guide = null, onPick = null, children }) {
  const navigate = useNavigate();
  const path = useLocation().pathname;
  const flash = useToast();
  const [mod, setMod] = useState(defaultMod);
  const [pinned, setPinned] = useState(true);
  const [hoverMod, setHoverMod] = useState('');
  const [org, setOrg] = useState(readOrg);
  const [orgOpen, setOrgOpen] = useState(false);
  const [orgQuery, setOrgQuery] = useState('');

  const curOrg = ORGS.find((o) => o.id === org) || ORGS[0];
  const orgList = ORGS.filter((o) => o.name.includes(orgQuery.trim()));
  const pickOrg = (o) => {
    setOrgOpen(false); setOrgQuery('');
    if (o.id === org) return;
    setOrg(o.id);
    try { localStorage.setItem(ORG_KEY, o.id); } catch { /* ignore */ }
    flash('已切换到「' + o.name + '」');
  };
  useEffect(() => {
    if (!orgOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') { setOrgOpen(false); setOrgQuery(''); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [orgOpen]);

  const spotG = spotKey.includes('.') ? spotKey.split('.')[0] : '';
  const floatMod = !pinned && hoverMod ? hoverMod : '';
  const curMod = floatMod || spotG || mod;
  const curG = MENU.find((g) => g.id === curMod) || MENU.find((g) => g.id === 'home');
  const asPinned = pinned || !!spotG;
  const panelShow = pinned || !!floatMod || !!spotKey;

  const sections = curG.link
    ? [{ title: '常用', hasTitle: true, items: MENU[0].sections[0].items, spot: false }]
    : curG.sections
        .map((s) => ({ title: s.t || '', hasTitle: !!s.t, items: s.items, spot: spotKey === curG.id + '.' + (s.t || '') }))
        .filter((s) => s.items.length);

  const pick = (g) => {
    if (onPick) onPick(g);
    setMod(g.id); setPinned(true); setHoverMod('');
    if (g.link) navigate(g.href || '/workbench');
  };
  const enter = (g) => { if (!pinned) setHoverMod(g.id); };
  const railLeave = () => { if (hoverMod) setHoverMod(''); };
  const togglePin = () => { setPinned(!pinned); setMod(hoverMod || mod); setHoverMod(''); };

  const go = (href) => (e) => {
    e.preventDefault();
    if (href && href.startsWith('/')) navigate(href);
  };
  const linkHref = (href) => (href && href.startsWith('/') ? '#' + href : '#');

  const pinLabel = pinned ? '收起菜单' : '固定展开';

  return (
    <div className="app">
      <header className="gheader">
        <div className="brand">
          <img className="brand-logo" src={ASSETS['logo-88buys.png']} alt="88buys 采发发" />
          <span className="brand-badge">会员端</span>
        </div>
        <span className="vdiv" style={{ height: 20 }} />
        <a href="#" className="hlink muted" onClick={go('#')}>返回首页</a>
        <nav className="gactions" aria-label="全局操作">
          {guide && guide.show && (
            <span className={'guide-wrap' + (guide.spot ? ' spot' : '')}>
              <button className="hlink guide-btn" onClick={guide.onStart}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></svg>
                更新指引
                {guide.dot && <span className="guide-dot" aria-label="未看完" />}
              </button>
              {guide.spot && guide.popover}
            </span>
          )}
          <a href="#" className="hlink" onClick={go('#')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M5 21h14" /></svg>导入导出
          </a>
          <a href="#" className="hlink" onClick={go('#')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="17" rx="2" /><path d="m9 13 2 2 4-4" /></svg>审批
          </a>
          <a href="#" className="hlink" aria-label="消息，3 条未读" onClick={go('#')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>消息
            <span className="msg-badge">3</span>
          </a>
          <span className="vdiv" style={{ height: 18, margin: '0 6px' }} />
          <a href="#" className="hlink" onClick={go('#')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1" /><rect x="17" y="14" width="4" height="6" rx="1" /></svg>咨询客服
          </a>
          <a href="#" className="hlink" onClick={go('#')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" /></svg>企业控制台
          </a>
          <span className="vdiv" style={{ height: 18, margin: '0 6px' }} />
          <span className="org-wrap">
            <button className="hlink strong org-btn" aria-haspopup="listbox" aria-expanded={orgOpen} onClick={() => setOrgOpen(!orgOpen)}>
              <span className="org-ava" aria-hidden="true">{curOrg.ini}</span>
              <span className="org-name">{curOrg.short}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ transform: orgOpen ? 'rotate(180deg)' : 'none', transition: 'transform .15s ease' }}><path d="m6 9 6 6 6-6" /></svg>
            </button>
            {orgOpen && (
              <>
                <span className="org-mask" onClick={() => { setOrgOpen(false); setOrgQuery(''); }} />
                <div className="org-pop" role="dialog" aria-label="切换组织">
                  <div className="org-pop-head">切换组织</div>
                  <input className="org-search" placeholder="搜索组织名称" value={orgQuery} onChange={(e) => setOrgQuery(e.target.value)} autoFocus />
                  <div className="org-list" role="listbox" aria-label="组织列表">
                    {orgList.map((o) => (
                      <button key={o.id} className={'org-item' + (o.id === org ? ' on' : '')} role="option" aria-selected={o.id === org} onClick={() => pickOrg(o)}>
                        <span className="org-ava" aria-hidden="true">{o.ini}</span>
                        <span className="org-item-name">
                          <span>{o.name}</span>
                          <span className="org-role">{o.role}</span>
                        </span>
                        {o.id === org && <svg className="org-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>}
                      </button>
                    ))}
                    {orgList.length === 0 && <div className="org-empty">没有匹配的组织</div>}
                  </div>
                  <div className="org-pop-foot">
                    <a href="#" className="hlink" onClick={(e) => { e.preventDefault(); flash('管理组织（演示）'); }}>管理组织</a>
                    <a href="#" className="hlink" onClick={(e) => { e.preventDefault(); flash('创建组织（演示）'); }}>创建组织</a>
                  </div>
                  <div className="org-account">当前账号：三院</div>
                </div>
              </>
            )}
          </span>
        </nav>
      </header>

      <div className="body">
        <div className="railwrap" onMouseLeave={railLeave}>
          <nav className="rail" aria-label="模块">
            <div className="rail-logo"><img src={ASSETS['logo-mark.svg']} alt="88buys" /></div>
            {MENU.map((g) => {
              const on = g.id === curMod;
              const dot = g.id !== 'fav' && !g.link && (g.sections || []).some((s) => s.items.some((it) => it.isNew));
              return (
                <button key={g.id} className={'rb' + (on ? ' on' : '')} aria-pressed={on} title={g.hint ? g.name + '（' + g.hint + '）' : g.name} onClick={() => pick(g)} onMouseEnter={() => enter(g)}>
                  <span className="ric">
                    <Ic paths={RAIL_ICONS[g.id]} />
                    {dot && <span className="rdot" />}
                  </span>
                  <span className="rname">{g.name}</span>
                </button>
              );
            })}
          </nav>

          {panelShow && (
            <aside className={'panel' + (asPinned ? ' pinned' : ' floating')} aria-label="二级菜单">
              <div className="panel-head">
                <span className="panel-title">{curG.link ? '工作台' : curG.name}</span>
                {curG.hint && !curG.link && <span className="chip">{curG.hint}</span>}
                <button className="pin-btn" title={pinLabel} aria-label={pinLabel} onClick={togglePin} style={{ background: pinned ? 'var(--chip)' : 'var(--brand-a12)', color: pinned ? 'var(--tx2)' : 'var(--brand)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2" /><path d="M9.5 4v16" /></svg>
                </button>
              </div>
              {sections.map((s, si) => (
                <div key={si} className={'panel-sec' + (s.spot ? ' spot' : '')}>
                  {s.spot && spotPopover}
                  {s.hasTitle && <div className="panel-sec-title">{s.title}</div>}
                  {s.items.map((it, ii) => {
                    const on = !!it.href && it.href.startsWith('/') && (it.href === path || (it.href === '/store/upgrade' && path === '/store/mine'));
                    return (
                      <a key={ii} href={linkHref(it.href)} title={it.tip || it.n} className={'pi' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined} onClick={go(it.href)}>
                        <span className="pi-name">{it.n}</span>
                        {it.isNew && <span className="tag tag-new">新</span>}
                        {it.renamed && <span className="tag tag-chg">改</span>}
                      </a>
                    );
                  })}
                </div>
              ))}
            </aside>
          )}
        </div>

        <main className="main">{children}</main>
      </div>
    </div>
  );
}