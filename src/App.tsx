import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { GuestOnly, RequireWorkspace } from './components/workspace/RequireWorkspace'
import { WorkspaceLayout } from './components/workspace/WorkspaceLayout'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { PricingPage } from './pages/PricingPage'
import { ServicesPage } from './pages/ServicesPage'
import { SignupPage } from './pages/SignupPage'
import { DashboardPage } from './pages/workspace/DashboardPage'
import { MenuPage } from './pages/workspace/MenuPage'
import { OrdersPage } from './pages/workspace/OrdersPage'
import { SettingsPage } from './pages/workspace/SettingsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Route>
        <Route element={<RequireWorkspace />}>
          <Route element={<WorkspaceLayout />}>
            <Route path="/workspace" element={<DashboardPage />} />
            <Route path="/workspace/orders" element={<OrdersPage />} />
            <Route path="/workspace/menu" element={<MenuPage />} />
            <Route path="/workspace/settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
