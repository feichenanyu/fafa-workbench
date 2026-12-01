import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import { antdTheme } from './theme'
import { ToastProvider } from './components/Toast'
import Workbench from './pages/Workbench'
import StoreUpgrade from './pages/StoreUpgrade'
import StoreMine from './pages/StoreMine'
import StoreExclusive from './pages/StoreExclusive'
import Invite from './pages/Invite'
import Biz from './pages/Biz'
import Claims from './pages/Claims'

export default function App() {
  return (
    <ConfigProvider theme={antdTheme} locale={zhCN}>
      <ToastProvider>
        <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Routes>
            <Route path="/" element={<Navigate to="/workbench" replace />} />
            <Route path="/workbench" element={<Workbench />} />
            <Route path="/store/upgrade" element={<StoreUpgrade />} />
            <Route path="/store/mine" element={<StoreMine />} />
            <Route path="/store/exclusive" element={<StoreExclusive />} />
            <Route path="/store/invite" element={<Invite />} />
            <Route path="/biz" element={<Biz />} />
            <Route path="/order/claims" element={<Claims />} />
            <Route path="*" element={<Navigate to="/workbench" replace />} />
          </Routes>
        </HashRouter>
      </ToastProvider>
    </ConfigProvider>
  )
}