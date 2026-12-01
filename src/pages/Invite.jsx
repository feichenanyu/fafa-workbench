import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Shell from '../components/Shell'
import Faq from '../components/Faq'
import { useToast } from '../components/Toast'
import ASSETS from '../data/assets'

const ORG = '杭州飞象福利科技'
const DEF_MSG = '老张，咱们年货节的米油礼盒还是走你这边，开个专供店以后报价直接在系统里确认，不用再对表格了。'
const QR = [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0]
const FAQS = [
  { q: '供应商要花钱吗？', a: '开店和报价不收费。订单服务费的规则以卖家入驻协议为准（待确认）。' },
  { q: '供应商会不会被平台其他会员看到？', a: '不会。专供店只对你可见，供应商不需要申请平台供货资质，也不参与平台货盘。' },
  { q: '手机号邀请和链接邀请有什么区别？', a: '手机号邀请是定向的：发短信给一个人，14 天有效，专供店铺列表里马上出现一张「合作建立中」卡片。链接 / 海报是通用的：谁拿到都能打开，90 天有效，供应商注册或登录后才出现卡片。' },
  { q: '没登录时，邀请函怎么知道我是不是已入驻商家？', a: '不知道，也不猜。供应商打开链接先看到完整邀请函，点「接受邀请」时才验证手机号；系统拿验证过的手机号去卖家库匹配：匹配到走「合作申请」，匹配不到走注册开店。定向短信在发出时已按手机号查过卖家库，所以短信文案可以提前区分。' },
  { q: '供应商已经在给我供货了，为什么还要开店？', a: '现在的报价、改价、发货信息散在微信和表格里。开店后供应商每一次报价和变更都要经你确认，双方都能查到已确认的条件；年货节这种批量上新尤其省事。' }
]
const POINTS = [
  { n: '01', t: '上新不用逐个重发', d: '商品资料更新并发布后，客户打开店铺就能看到新商品。' },
  { n: '02', t: '一个客户一份供价', d: '同一份商品资料，给每个客户单独维护代发价；客户只看到给他的。' },
  { n: '03', t: '老客户直接找到你', d: '确认合作后进入客户的「专供店铺」列表，选品、上架、代发都有固定入口。' }
]

export default function Invite() {
  const flash = useToast()
  const nav = useNavigate()
  const [way, setWay] = useState('phone')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const [sent, setSent] = useState(null)
  const [withContact, setWithContact] = useState(true)
  const [pvPhone, setPvPhone] = useState('')
  const [pvCode, setPvCode] = useState('')
  const [pvCodeSent, setPvCodeSent] = useState(false)
  const [pvStage, setPvStage] = useState('view')
  const [pvMode, setPvMode] = useState(null)
  const [pvErr, setPvErr] = useState('')

  const isPhone = way === 'phone'
  const auto = /^1\d{10}$/.test(phone) ? (Number(phone.slice(-1)) % 2 === 0 ? 'exist' : 'new') : null
  const hint = auto === 'exist' ? '该手机号已是平台卖家，将邀请进入其卖家后台「合作申请」' : auto === 'new' ? '该手机号还不是平台卖家，将发送入驻邀请' : ''
  const linkVal = 'https://s.88buys.com/i/7kQ2Xw' + (withContact ? '?c=1' : '')

  const ways = [
    { id: 'phone', t: '手机号定向邀请', d: '发短信给供应商负责人，14 天有效，列表里马上出现「合作建立中」' },
    { id: 'link', t: '链接 / 海报通用邀请', d: '复制链接或下载海报，一次发给多家供应商，90 天有效' }
  ]
  const pvAccepted = pvStage === 'done'
  const pvIsNew = pvMode === 'new'
  const steps = [
    { k: '1', t: !pvAccepted ? '查看邀请函，接受邀请' : pvIsNew ? '注册并完成企业认证' : '登录卖家后台', d: !pvAccepted ? '先看完邀请函内容，点「接受邀请」验证手机号；系统按卖家库匹配结果进入对应流程。' : pvIsNew ? '用手机号注册，上传营业执照完成认证；认证通过后自动开通专供店。' : '在「客户关系 › 合作邀请 › 合作申请」里找到这条邀请，状态「待我报价」。', who: '供应商', me: false },
    { k: '2', t: '选商品、填代发价、设有效期', d: '从他的商品里选给你供的货，填含税一件代发价和合作有效期，提交。', who: '供应商', me: false },
    { k: '3', t: '你审核价格和主图', d: '在「专供店铺」里逐件确认。通过的进入资源广场；驳回会把原因告诉供应商。', who: '你', me: true },
    { k: '4', t: '上架、代发、看数据', d: '把商品上架到福利商城或直接代发下单；在店铺详情看已铺商城和订单。', who: '你', me: true }
  ]

  const onPhone = (e) => { setPhone(e.target.value.replace(/\D/g, '')); setErr(''); setSent(null) }
  const send = () => {
    if (!/^1\d{10}$/.test(phone)) { setErr('请输入 11 位手机号'); return }
    const masked = phone.slice(0, 3) + '****' + phone.slice(7)
    const ex = auto === 'exist'
    setErr('')
    setSent({ title: ex ? '已通知卖家，等待确认' : '已发送入驻邀请', text: ex ? '手机号 ' + masked + ' 已是平台卖家。已发短信并进入其后台「合作申请」；卖家接受并报价后变成正式专供店。' : '手机号 ' + masked + ' 还不是平台卖家。已发送入驻短信，卖家完成注册、认证并开专供店后自动建立专供关系。' })
  }

  const pvFrom = isPhone ? '短信链接打开的页面' : '扫码 / 链接打开的页面'
  const pvShowContact = isPhone || withContact
  const pvWay = isPhone ? '定向邀请 · 短信' : '通用链接 / 海报'
  const pvExp = isPhone ? '剩 14 天' : '剩 90 天'
  const pvMasked = /^1\d{10}$/.test(pvPhone) ? pvPhone.slice(0, 3) + '****' + pvPhone.slice(7) : ''
  const pvLogin = pvAccepted && !pvIsNew ? '登录卖家后台' : '已有账号？登录'
  const pvCta = pvAccepted ? (pvIsNew ? '注册并开通专供店 →' : '去「合作申请」接受合作 →') : '接受邀请 →'
  const pvCtaSub = pvAccepted ? (pvIsNew ? '约 5 分钟：注册 → 企业认证 → 选商品报价；不需要先申请平台供货' : '邀请已进入你的「客户关系 › 合作邀请 › 合作申请」') : '看完邀请函后，验证手机号即可接受'
  const msgShow = msg || DEF_MSG

  const ctaClick = () => {
    if (pvAccepted) { flash(pvIsNew ? '进入注册开店流程（演示）' : '进入卖家后台「合作申请」（演示）'); return }
    setPvStage('verify'); setPvErr('')
  }
  const loginClick = (e) => {
    e.preventDefault()
    if (pvAccepted && !pvIsNew) { flash('登录卖家后台（演示）'); return }
    setPvMode('exist'); setPvStage('done'); setPvErr('')
    flash('已登录卖家账号（演示），邀请已接受')
  }
  const sendCode = () => {
    if (!/^1\d{10}$/.test(pvPhone)) { setPvErr('请输入 11 位手机号'); return }
    setPvErr(''); setPvCodeSent(true)
    flash('验证码已发送（演示：任意 4 位数字）')
  }
  const verify = () => {
    if (!/^1\d{10}$/.test(pvPhone)) { setPvErr('请输入 11 位手机号'); return }
    if (!/^\d{4}$/.test(pvCode)) { setPvErr('请输入 4 位验证码'); return }
    const m = Number(pvPhone.slice(-1)) % 2 === 0 ? 'exist' : 'new'
    setPvErr(''); setPvMode(m); setPvStage('done')
    flash(m === 'exist' ? '邀请已接受：匹配到卖家账号，进入「合作申请」' : '邀请已接受：未匹配到卖家账号，走注册开店')
  }
  const cancelVerify = () => { setPvStage('view'); setPvCode(''); setPvCodeSent(false); setPvErr('') }
  const resetPv = () => { setPvStage('view'); setPvMode(null); setPvPhone(''); setPvCode(''); setPvCodeSent(false); setPvErr('') }

  return (
    <Shell defaultMod="store">
      <header className="page-head" style={{ alignItems: 'flex-end' }}>
        <div>
          <div className="crumb">店铺 › 邀请供应商</div>
          <h1 className="page-title">邀请供应商开专供店</h1>
          <div className="page-desc">把你现在的自有供应商请到平台上开一家只对你可见的专供店。以后报价、改价、上新都在系统里确认，不用再在微信群里对表格。</div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button className="btn-ghost" onClick={() => flash('《供应商开专供店操作手册》PDF 下载（示意）')}>⤓ 下载供应商操作手册</button>
          <button className="btn-ghost" onClick={() => nav('/store/exclusive')}>查看专供店铺 →</button>
        </div>
      </header>

      <div className="page-in" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 16, alignItems: 'start' }}>
        {/* left column */}
        <div>
          <section className="card" style={{ padding: '18px 20px', marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 10 }}>选择邀请方式</div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 4 }}>
              {ways.map((w) => (
                <button key={w.id} className={'way' + (way === w.id ? ' on' : '')} onClick={() => { setWay(w.id); setSent(null); setErr('') }}>
                  <span className="radio" />
                  <span><b>{w.t}</b><span>{w.d}</span></span>
                </button>
              ))}
            </div>

            {isPhone ? (
              <div>
                <label className="lab">供应商负责人手机号</label>
                <input className={'inp' + (err ? ' err' : '')} aria-label="供应商手机号" inputMode="numeric" maxLength={11} placeholder="请输入 11 位手机号" value={phone} onChange={onPhone} />
                {err && <div role="alert" style={{ fontSize: 12, color: 'var(--danger)', marginTop: 6 }}>{err}</div>}
                {!err && hint && <div style={{ fontSize: 12, color: 'var(--tx3)', marginTop: 6 }}>{hint}</div>}
                <label className="lab">给供应商的留言（选填，≤ 100 字）</label>
                <textarea className="inp" aria-label="留言" maxLength={100} placeholder={'例：' + DEF_MSG} value={msg} onChange={(e) => setMsg(e.target.value)} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
                  <span style={{ fontSize: 12, color: 'var(--tx3)' }}>短信发出后 14 天内有效 · 演示：尾号双数视为已入驻</span>
                  <button className="btn-ai" style={{ marginLeft: 'auto', height: 38 }} onClick={send}>发送邀请</button>
                </div>
                {sent && (
                  <div className="reveal" role="status" style={{ marginTop: 12, padding: '10px 12px', borderRadius: 12, background: 'var(--brand-a08)', color: 'var(--brand)', fontSize: 13, lineHeight: 1.6 }}>
                    <b style={{ display: 'block' }}>{sent.title}</b>
                    {sent.text} <a href="#" onClick={(e) => { e.preventDefault(); nav('/store/exclusive') }}>去专供店铺看「合作建立中」→</a>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <div style={{ marginTop: 10, padding: '10px 12px', borderRadius: 10, background: 'var(--info-a08)', color: 'var(--info)', fontSize: 12, lineHeight: 1.6 }}>链接和海报可以发给任何供应商，拿到链接的人都能打开查看邀请函；点「接受邀请」时验证手机号，系统按卖家库匹配结果分流，报价仍需你审核。链接有效期 90 天，到期可重新生成。</div>
                <label className="lab">分享链接</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className="inp" aria-label="分享链接" readOnly value={linkVal} />
                  <button className="btn-ai" style={{ height: 40, flex: 'none' }} onClick={() => flash('链接已复制，可发到供应商微信群')}>复制链接</button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 10 }}>
                  <label className="chk"><input type="checkbox" checked={withContact} onChange={() => setWithContact(!withContact)} />链接带联系人</label>
                  <span style={{ fontSize: 12, color: 'var(--tx3)' }}>勾选后供应商页面显示你的姓名和电话，方便对方直接联系</span>
                </div>
                <label className="lab">海报二维码</label>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div className="poster">
                    <div className="pt">采发发 · 专供店</div>
                    <h4>杭州飞象福利科技<br />邀请你开专供店</h4>
                    <div className="pb"><b>给自己的客户供货</b>一个客户一份供价 · 上新不用逐个重发 · 老客户直接找到你</div>
                    <div className="qr">
                      <div className="sq">{QR.map((v, i) => <i key={i} className={v ? '' : 'o'} />)}</div>
                      <span>长按识别<br />开通专供店<br /><span style={{ opacity: .8 }}>90 天内有效</span></span>
                    </div>
                  </div>
                  <div style={{ flex: 1, fontSize: 12, color: 'var(--tx2)', lineHeight: 1.7 }}>
                    <div>发到供应商微信群或打印张贴，供应商扫码后打开右侧同一个页面。</div>
                    <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <button className="btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => flash('海报图片已生成（示意）')}>⤓ 下载海报图片</button>
                      <button className="btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => flash('二维码已下载（示意）')}>⤓ 只下载二维码</button>
                      <button className="btn-ghost" style={{ justifyContent: 'flex-start' }} onClick={() => flash('已生成新链接，旧链接和海报失效')}>↻ 重新生成链接（旧链接失效）</button>
                    </div>
                    <div style={{ marginTop: 10, color: 'var(--tx3)' }}>已通过此链接建立关系：<b className="num" style={{ color: 'var(--tx1)' }}>3</b> 家 · 打开 <b className="num" style={{ color: 'var(--tx1)' }}>11</b> 次</div>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="card" style={{ padding: '18px 20px', marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 10 }}>发出后会发生什么</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {steps.map((s) => (
                <div className="step" key={s.k}><span className="k">{s.k}</span><b>{s.t}</b><span>{s.d}</span><br /><span className={'who' + (s.me ? ' me' : '')}>{s.who}</span></div>
              ))}
            </div>
          </section>

          <Faq items={FAQS} />
        </div>

        {/* right preview */}
        <section className="card" style={{ padding: '16px 18px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600 }}>供应商会看到</span>
            <span className="chip">{pvFrom}</span>
            <span className="chip" style={{ marginLeft: 'auto' }}>{pvAccepted ? (pvIsNew ? '已接受 · 未入驻卖家' : '已接受 · 已是平台卖家') : pvStage === 'verify' ? '接受中' : '未接受'}</span>
            <a href="#" style={{ marginLeft: 10, fontSize: 12, whiteSpace: 'nowrap' }} onClick={(e) => { e.preventDefault(); flash('全屏查看邀请函（示意）') }}>全屏查看邀请函 →</a>
          </div>

          <div className="pv">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingBottom: 12, borderBottom: '1px solid var(--bd)', marginBottom: 14 }}>
              <img src={ASSETS['logo-mark.svg']} alt="" style={{ width: 26, height: 21 }} />
              <b style={{ fontSize: 13 }}>采发发 · 卖家</b>
              <span style={{ fontSize: 12, color: 'var(--tx3)' }}>专供店 · 给自己的客户供货</span>
              <a href="#" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={loginClick}>{pvLogin}</a>
            </div>
            <div style={{ fontSize: 12, color: 'var(--brand)', fontWeight: 600 }}>你的客户邀请你开专供店</div>
            <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.3, margin: '4px 0 8px' }}>{ORG}<br />想和你把供货生意做长久。</div>
            <div style={{ fontSize: 13, color: 'var(--tx2)', lineHeight: 1.7, marginBottom: 12 }}>他们已经是采发发的会员，正在用这里给企业做福利商城。开一家只对他们可见的专供店，确认供哪些货、按什么价代发，以后上新、改价、对账都在一个地方。</div>

            {pvStage === 'verify' && (
              <div className="reveal" style={{ borderRadius: 12, border: '1px solid var(--brand-a12)', background: 'var(--brand-a08)', padding: '12px 14px', marginBottom: 14 }}>
                <b style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>验证手机号，接受邀请</b>
                <div style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.6, marginBottom: 10 }}>接受后系统按手机号匹配卖家库：已是平台卖家进入「合作申请」确认合作，未入驻卖家注册开店。</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input className={'inp' + (pvErr ? ' err' : '')} style={{ flex: 1 }} aria-label="验证手机号" inputMode="numeric" maxLength={11} placeholder="手机号" value={pvPhone} onChange={(e) => { setPvPhone(e.target.value.replace(/\D/g, '')); setPvErr('') }} autoFocus />
                  <button className="btn-ghost" style={{ flex: 'none', height: 40 }} onClick={sendCode}>{pvCodeSent ? '重新获取' : '获取验证码'}</button>
                </div>
                {pvCodeSent && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                    <input className="inp" style={{ flex: 1 }} aria-label="验证码" inputMode="numeric" maxLength={4} placeholder="4 位验证码" value={pvCode} onChange={(e) => { setPvCode(e.target.value.replace(/\D/g, '')); setPvErr('') }} autoFocus />
                    <button className="btn-ai" style={{ flex: 'none', height: 40 }} onClick={verify}>验证并接受</button>
                  </div>
                )}
                {pvErr && <div role="alert" style={{ fontSize: 12, color: 'var(--danger)', marginTop: 6 }}>{pvErr}</div>}
                <div style={{ display: 'flex', alignItems: 'center', marginTop: 8 }}>
                  <span style={{ fontSize: 11, color: 'var(--tx3)' }}>演示：验证码任意 4 位数字 · 尾号双数视为已入驻卖家</span>
                  <a href="#" style={{ marginLeft: 'auto', fontSize: 12 }} onClick={(e) => { e.preventDefault(); cancelVerify(); }}>返回邀请函</a>
                </div>
              </div>
            )}

            {pvAccepted ? (
              <div className="reveal" role="status" style={{ display: 'flex', alignItems: 'center', gap: 8, borderRadius: 12, background: 'var(--chip)', padding: '10px 12px', marginBottom: 14, fontSize: 12, flexWrap: 'wrap' }}>
                <span className={'pill ' + (pvIsNew ? 'pill-muted' : 'pill-brand')}>{pvIsNew ? '未入驻卖家' : '已是平台卖家'}</span>
                <span style={{ color: 'var(--tx2)' }}>已接受邀请{pvMasked ? '（' + pvMasked + '）' : ''}{pvIsNew ? '，接下来注册开店' : '，接下来去「合作申请」确认合作'}</span>
                <span style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
                  <button className="btn-ai" style={{ height: 28, fontSize: 12 }} onClick={ctaClick}>{pvCta}</button>
                  <button className="btn-ghost" style={{ height: 28, fontSize: 12 }} onClick={resetPv}>重置预览</button>
                </span>
              </div>
            ) : pvStage === 'view' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <button className="btn-ai" style={{ height: 38 }} onClick={ctaClick}>{pvCta}</button>
                <span style={{ fontSize: 12, color: 'var(--tx3)' }}>{pvCtaSub}</span>
              </div>
            )}

            <div style={{ borderRadius: 12, background: 'var(--chip)', padding: '12px 14px', marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--brand-a12)', color: 'var(--brand)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>飞</span>
                <div><b style={{ display: 'block', fontSize: 14 }}>{ORG}</b><span style={{ fontSize: 12, color: 'var(--tx2)' }}>采发发会员 · 阿里权益 · 企业已认证</span></div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '3px 12px', fontSize: 12 }}>
                {pvShowContact && <><span style={{ color: 'var(--tx3)' }}>联系人</span><span>王经理 · 138****2061</span></>}
                <span style={{ color: 'var(--tx3)' }}>邀请方式</span><span>{pvWay}</span>
                <span style={{ color: 'var(--tx3)' }}>有效期</span><span><span className="pill pill-warn">{pvExp}</span></span>
              </div>
              {isPhone && <div style={{ marginTop: 8, padding: '8px 10px', borderRadius: 8, background: 'var(--solid)', fontSize: 12, color: 'var(--tx2)' }}>对方留言：<b style={{ color: 'var(--tx1)' }}>「{msgShow}」</b></div>}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 14 }}>
              {POINTS.map((p) => (
                <div key={p.n}><div style={{ fontSize: 11, fontWeight: 700, color: 'var(--brand)' }}>{p.n}</div><b style={{ display: 'block', fontSize: 13, margin: '2px 0 3px' }}>{p.t}</b><span style={{ fontSize: 12, color: 'var(--tx2)', lineHeight: 1.6 }}>{p.d}</span></div>
              ))}
            </div>

            <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 6 }}>先说清楚的几件事</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14, fontSize: 12, color: 'var(--tx2)', lineHeight: 1.6 }}>
              <div style={{ borderRadius: 10, border: '1px solid var(--bd)', padding: '8px 10px' }}><b style={{ color: 'var(--tx1)', display: 'block' }}>专供店不是平台货盘</b>只对邀请你的客户可见；不需要申请平台供货资质。</div>
              <div style={{ borderRadius: 10, border: '1px solid var(--bd)', padding: '8px 10px' }}><b style={{ color: 'var(--tx1)', display: 'block' }}>平台只做工具和信息流</b>报价、确认、改价在系统里；付款、对账仍按现有方式，平台不经手资金。</div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 12, background: 'var(--tx1)', color: '#fff' }}>
              <div><b style={{ display: 'block', fontSize: 14 }}>{ORG} 在等你的报价</b><span style={{ fontSize: 12, color: '#B8C2C0' }}>{pvExp} · 接受后 1 个工作日内可开始供货</span></div>
              <button className="btn-ai" style={{ marginLeft: 'auto', height: 34 }} onClick={ctaClick}>{pvCta}</button>
            </div>
            <div style={{ marginTop: 10, fontSize: 12, color: 'var(--tx3)', textAlign: 'center' }}>不清楚怎么操作？<a href="#" onClick={(e) => { e.preventDefault(); flash('《供应商开专供店操作手册》PDF 下载（示意）') }}>下载供应商操作手册</a></div>
          </div>
        </section>
      </div>
    </Shell>
  )
}