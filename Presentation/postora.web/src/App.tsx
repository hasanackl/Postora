import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/layout/ScrollToTop'
import PublicLayout from './components/layout/PublicLayout'
import UserLayout from './components/layout/UserLayout'
import AdminLayout from './components/layout/AdminLayout'
import PermissionRoute from './components/routes/PermissionRoute'
import HomePage from './pages/public/HomePage'
import ListingsPage from './pages/public/ListingsPage'
import ListingDetailPage from './pages/public/ListingDetailPage'
import SellerPage from './pages/public/SellerPage'
import LoginPage from './pages/public/LoginPage'
import RegisterPage from './pages/public/RegisterPage'
import UnauthorizedPage from './pages/public/UnauthorizedPage'
import NotFoundPage from './pages/public/NotFoundPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import FavoritesPage from './pages/user/FavoritesPage'
import DashboardPage from './pages/user/DashboardPage'
import NewListingPage from './pages/user/NewListingPage'
import MyListingsPage from './pages/user/MyListingsPage'
import EditListingPage from './pages/user/EditListingPage'
import OrdersPage from './pages/user/OrdersPage'
import NotificationsPage from './pages/user/NotificationsPage'
import ProfilePage from './pages/user/ProfilePage'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminListingsPage from './pages/admin/AdminListingsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import AdminOrdersPage from './pages/admin/AdminOrdersPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'
import AdminAuditLogPage from './pages/admin/AdminAuditLogPage'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'
import MessagesPage from './pages/user/MessagesPage'
import ConversationPage from './pages/user/ConversationPage'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/listings" element={<ListingsPage />} />
          <Route path="/listings/:id" element={<ListingDetailPage />} />
          <Route path="/sellers/:id" element={<SellerPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          <Route element={<PermissionRoute permission="userPanel:access" />}>
            <Route element={<UserLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route element={<PermissionRoute permission="listing:create" />}>
                <Route path="/my-listings/new" element={<NewListingPage />} />
                <Route path="/my-listings/:id/edit" element={<EditListingPage />} />
              </Route>
              <Route path="/my-listings" element={<MyListingsPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/messages/:listingId/:buyerId" element={<ConversationPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>
          </Route>

          <Route element={<PermissionRoute permission="adminPanel:access" loginPath="/admin/login" />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route element={<PermissionRoute permission="listing:moderate" />}>
                <Route path="/admin/listings" element={<AdminListingsPage />} />
              </Route>
              <Route element={<PermissionRoute permission="user:manage" />}>
                <Route path="/admin/users" element={<AdminUsersPage />} />
              </Route>
              <Route element={<PermissionRoute permission="order:manage" />}>
                <Route path="/admin/orders" element={<AdminOrdersPage />} />
              </Route>
              <Route element={<PermissionRoute permission="report:view" />}>
                <Route path="/admin/reports" element={<AdminReportsPage />} />
              </Route>
              <Route path="/admin/audit-log" element={<AdminAuditLogPage />} />
              <Route element={<PermissionRoute permission="settings:manage" />}>
                <Route path="/admin/settings" element={<AdminSettingsPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App