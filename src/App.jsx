import { BrowserRouter, Routes, Route } from 'react-router'
import { CartProvider } from './context/CartProvider.jsx'

import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import RoleRoute from './components/RoleRoute.jsx'
import AuthProvider from './context/AuthProvider.jsx'

import HomePage from './pages/HomePage.jsx'
import VendorPage from './pages/VendorPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import CartPage from './pages/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import SeedPage from './pages/SeedPage.jsx'

import BecomeVendorPage from './pages/BecomeVendorPage.jsx'
import DashboardPage from './pages/Dashboard.jsx'
import AdminPage from './pages/AdminPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route
                index
                element={<HomePage />}
              />

              <Route
                path="vendor/:id"
                element={<VendorPage />}
              />

              <Route
                path="login"
                element={<LoginPage />}
              />

              <Route
                path="register"
                element={<RegisterPage />}
              />

              {/* Logged-in users */}
              <Route element={<ProtectedRoute />}>
                <Route
                  path="cart"
                  element={<CartPage />}
                />

                <Route
                  path="orders"
                  element={<OrdersPage />}
                />

                <Route
                  path="become-vendor"
                  element={<BecomeVendorPage />}
                />
              </Route>

              {/* Vendor only */}
              <Route
                element={
                  <RoleRoute
                    roles={['vendor']}
                  />
                }
              >
                <Route
                  path="dashboard"
                  element={<DashboardPage />}
                />
              </Route>

              {/* Admin only */}
              <Route
                element={
                  <RoleRoute
                    roles={['admin']}
                  />
                }
              >
                <Route
                  path="admin"
                  element={<AdminPage />}
                />
              </Route>

              {/* Seed page only for admin in development */}
              {import.meta.env.DEV && (
                <Route
                  element={
                    <RoleRoute
                      roles={['admin']}
                    />
                  }
                >
                  <Route
                    path="seed"
                    element={<SeedPage />}
                  />
                </Route>
              )}

              <Route
                path="*"
                element={<NotFoundPage />}
              />
            </Route>
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App