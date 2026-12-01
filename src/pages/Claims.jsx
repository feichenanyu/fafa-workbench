import { useMemo, useState } from 'react'
import { ConfigProvider, Tabs, Table, Button, Input, Select, DatePicker, Tag, Drawer, Descriptions, Timeline, Empty } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import Shell from '../components/Shell'
import { useToast } from '../components/Toast'
import { antdTheme } from '../theme'
import { CLAIM_STATUS, CLAIMS_FREIGHT, CLAIMS_QUALITY } from '../data/demo'

const { RangePicker } = DatePicker
const TAG_COLOR = { success: 'success', doing: 'processing', todo: 'warning', reject: 'error' }
const STATUS_OPTS = [
  { value: '', label: '全部状态' },
  { value: 'success', label: '处理成功' },
  { value: 'doing', label: '处理中' },
  { value: 'todo', label: '待处理' },
  { value: 'reject', label: '已驳回' }
]
const EMPTY_FILTER = { range: null, orderNo: '', member: '', status: '' }

function applyFilter(rows, f) {
  const kw = f.orderNo.trim().toLowerCase()
  const mk = f.member.trim().toLowerCase()
  return rows.filter((r) => {
    if (kw && !r.orderNo.toLowerCase().includes(kw)) return false
    if (mk && !r.member.toLowerCase().includes(mk)) return false
    if (f.status && r.status !== f.status) return false
    if (f.range && f.range[0] && f.range[1]) {
      const t = dayjs(r.time)
      if (t.isBefore(f.range[0].startOf('day')) || t.isAfter(f.range[1].endOf('day'))) return false
    }
    return true
  })
}

export default function Claims() {
  const flash = useToast()
  const [tab, setTab] = useState('freight')
  const [draft, setDraft] = useState(EMPTY_FILTER)
  const [applied, setApplied] = useState(EMPTY_FILTER)
  const [detail, setDetail] = useState(null)

  const source = tab === 'freight' ? CLAIMS_FREIGHT : CLAIMS_QUALITY
  const rows = useMemo(() => applyFilter(source, applied), [source, applied])
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }))
  const search = () => setApplied(draft)
  const reset = () => { setDraft(EMPTY_FILTER); setApplied(EMPTY_FILTER) }

  const columns = [
    { title: '理赔创建时间', dataIndex: 'time', key: 'time', width: 180, render: (v) => <span className="num">{v}</span> },
    { title: '订单号', dataIndex: 'orderNo', key: 'orderNo', width: 220, render: (v) => <span className="num">{v}</span> },
    { title: '订单来源（会员）', dataIndex: 'member', key: 'member', ellipsis: true },
    { title: '理赔原因', dataIndex: 'reason', key: 'reason', width: 180 },
    {
      title: '理赔状态', dataIndex: 'status', key: 'status', width: 120,
      render: (s) => <Tag color={TAG_COLOR[s]} style={{ marginInlineEnd: 0 }}>{CLAIM_STATUS[s].label}</Tag>
    },
    {
      title: '操作', key: 'act', width: 100, fixed: 'right',
      render: (_, r) => <Button type="link" size="small" style={{ padding: 0 }} onClick={() => setDetail(r)}>查看详情</Button>
    }
  ]

  const counts = { freight: CLAIMS_FREIGHT.length, quality: CLAIMS_QUALITY.length }

  return (
    <ConfigProvider theme={antdTheme} locale={zhCN}>
    <Shell defaultMod="order">
      <header className="page-head">
        <div>
          <div className="crumb">订单 › 售后理赔 › 理赔管理</div>
          <h1 className="page-title">理赔管理</h1>
          <p className="page-desc">平台猫超代发与专供商品的运费、品质理赔申请，按订单来源会员归集，处理进度实时可查。</p>
        </div>
      </header>

      <div className="card" style={{ padding: '4px 18px 18px' }}>
        <Tabs
          activeKey={tab}
          onChange={(k) => { setTab(k); setDetail(null) }}
          items={[
            { key: 'freight', label: `运费理赔（${counts.freight}）` },
            { key: 'quality', label: `品质理赔（${counts.quality}）` }
          ]}
        />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'flex-end', padding: '4px 0 16px' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--tx2)' }}>理赔创建时间</span>
            <RangePicker value={draft.range} onChange={(v) => set('range', v)} allowClear style={{ width: 260 }} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--tx2)' }}>订单号</span>
            <Input value={draft.orderNo} onChange={(e) => set('orderNo', e.target.value)} placeholder="请输入订单号" allowClear style={{ width: 220 }} onPressEnter={search} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--tx2)' }}>会员名称</span>
            <Input value={draft.member} onChange={(e) => set('member', e.target.value)} placeholder="请输入会员名称" allowClear style={{ width: 220 }} onPressEnter={search} />
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: 13, color: 'var(--tx2)' }}>理赔状态</span>
            <Select value={draft.status} onChange={(v) => set('status', v)} options={STATUS_OPTS} style={{ width: 150 }} />
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button type="primary" icon={<SearchOutlined />} onClick={search}>查询</Button>
            <Button icon={<ReloadOutlined />} onClick={reset}>重置</Button>
          </div>
        </div>
        <Table
          rowKey="id"
          size="middle"
          columns={columns}
          dataSource={rows}
          scroll={{ x: 1000 }}
          locale={{ emptyText: <Empty description="没有符合条件的理赔记录" image={Empty.PRESENTED_IMAGE_SIMPLE} /> }}
          pagination={{ pageSize: 8, showSizeChanger: false, showTotal: (t) => `共 ${t} 条` }}
        />
      </div>

      <Drawer
        title="理赔详情"
        width={460}
        open={!!detail}
        onClose={() => setDetail(null)}
        footer={detail && detail.status === 'todo' ? (
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <Button onClick={() => flash('驳回理赔即将上线：需填写驳回原因并通知会员')}>驳回</Button>
            <Button type="primary" onClick={() => flash('处理理赔即将上线：确认后进入退款 / 补寄流程')}>处理理赔</Button>
          </div>
        ) : null}
      >
        {detail && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span className="num" style={{ fontSize: 16, fontWeight: 600 }}>{detail.id}</span>
              <Tag color={TAG_COLOR[detail.status]} style={{ marginInlineEnd: 0 }}>{CLAIM_STATUS[detail.status].label}</Tag>
            </div>
            <Descriptions column={1} size="small" bordered
              items={[
                { key: 'type', label: '理赔类型', children: tab === 'freight' ? '运费理赔' : '品质理赔' },
                { key: 'time', label: '创建时间', children: <span className="num">{detail.time}</span> },
                { key: 'order', label: '订单号', children: <span className="num">{detail.orderNo}</span> },
                { key: 'member', label: '订单来源会员', children: detail.member },
                { key: 'reason', label: '理赔原因', children: detail.reason },
                { key: 'amount', label: '理赔金额', children: <span className="num" style={{ fontWeight: 600, color: 'var(--tx1)' }}>¥{detail.amount.toFixed(2)}</span> },
                { key: 'done', label: '处理完成时间', children: detail.done ? <span className="num">{detail.done}</span> : '—' }
              ]}
            />
            {detail.rejectReason && (
              <div style={{ marginTop: 14, padding: '10px 12px', borderRadius: 10, background: 'var(--dangerbg)', color: 'var(--danger)', fontSize: 13, lineHeight: 1.7 }}>
                <b>驳回原因：</b>{detail.rejectReason}
              </div>
            )}
            <div style={{ marginTop: 20, fontWeight: 600, marginBottom: 12 }}>处理进度</div>
            <Timeline
              items={[
                { color: 'green', children: <><b>提交理赔申请</b><div style={{ fontSize: 12, color: 'var(--tx3)' }} className="num">{detail.time}</div></> },
                { color: detail.status === 'todo' ? 'gray' : 'blue', children: <><b>平台受理核验</b><div style={{ fontSize: 12, color: 'var(--tx3)' }}>{detail.status === 'todo' ? '等待受理' : '已核验订单与凭证'}</div></> },
                detail.status === 'reject'
                  ? { color: 'red', children: <><b>理赔已驳回</b><div style={{ fontSize: 12, color: 'var(--tx3)' }} className="num">{detail.done}</div></> }
                  : { color: detail.status === 'success' ? 'green' : 'blue', children: <><b>{detail.status === 'success' ? '理赔处理成功' : '退款 / 补寄处理中'}</b><div style={{ fontSize: 12, color: 'var(--tx3)' }} className="num">{detail.done || '处理中'}</div></> }
              ]}
            />
          </>
        )}
      </Drawer>
    </Shell>
    </ConfigProvider>
  )
}