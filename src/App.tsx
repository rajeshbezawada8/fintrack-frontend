import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "./features/auth/pages/LoginPage";
import RegisterPage from "./features/auth/pages/RegisterPage";

import DashboardPage from "./features/dashboard/pages/DashboardPage";
import PortfolioPage from "./features/portfolio/pages/PortfolioPage";
import TransactionsPage from "./features/transactions/pages/TransactionsPage";
import WatchlistPage from "./features/watchlist/pages/WatchlistPage";
import AnalyticsPage from "./features/analytics/pages/AnalyticsPage";

import MainLayout from "./components/layout/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <DashboardPage />
            </MainLayout>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/portfolio"
          element={
            <MainLayout>
              <PortfolioPage />
            </MainLayout>
          }
        />

        <Route
          path="/transactions"
          element={
            <MainLayout>
              <TransactionsPage />
            </MainLayout>
          }
        />

        <Route
          path="/watchlist"
          element={
            <MainLayout>
              <WatchlistPage />
            </MainLayout>
          }
        />

        <Route path="/analytics" element={<AnalyticsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;