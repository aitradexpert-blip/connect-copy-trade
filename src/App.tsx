import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { AuthProvider, useAuth } from "@/hooks/useAuth";
import { ThemeProvider } from "next-themes";
import { MentorProvider, useMentor } from "@/contexts/MentorContext";
import Index from "./pages/Index";
import TradingIdeas from "./pages/TradingIdeas";
import CopyTrading from "./pages/CopyTradingNew";
import AIAutoTrading from "./pages/AIAutoTrading";
import TradingAccounts from "./pages/TradingAccounts";
import Subscription from "./pages/Subscription";
import Pricing from "./pages/Pricing";
import Admin from "./pages/Admin";
import AdminPanel from "./pages/AdminPanel";
import DerivCallback from "./pages/DerivCallback";
import { useAdminCheck } from "@/hooks/useAdminCheck";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Charts from "./pages/Charts";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Analytics from "./pages/Analytics";
import CryptoWallet from "./pages/CryptoWallet";
import CreditUsage from "./pages/CreditUsage";
import KhumoIntroModal from "./components/KhumoIntroModal";
import { captureReferral } from "./lib/referral";
import Notifications from "./pages/Notifications";
import ApiDocs from "./pages/ApiDocs";
import Journal from "./pages/Journal";
import TrainingCenter from "./pages/TrainingCenter";
import MentorCenter from "./pages/MentorCenter";
import MentorReferral from "./pages/MentorReferral";
import MentorClientDashboard from "./pages/MentorClientDashboard";
import MentorHub from "./pages/MentorHub";
import Affiliates from "./pages/Affiliates";
import InvestorPitch from "./pages/InvestorPitch";
import About from "./pages/About";
import ResetPassword from "./pages/ResetPassword";
import Install from "./pages/Install";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import LegalPage from "./pages/LegalPage";
import { useSubscription } from "@/hooks/useSubscription";

// Don't refetch everything when the user switches back from another app.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false, refetchOnReconnect: false, staleTime: 5 * 60 * 1000 },
  },
});

// Remember the last page so a cold restart (OS killed the minimised app) returns there.
const LAST_ROUTE_KEY = "humi-last-route";
const RouteMemory = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const restored = useRef(false);
  useEffect(() => { captureReferral(location.search, location.pathname); }, [location.search, location.pathname]);
  useEffect(() => {
    if (!restored.current) {
      restored.current = true;
      const last = localStorage.getItem(LAST_ROUTE_KEY);
      const fresh = sessionStorage.getItem("humi-session-started");
      sessionStorage.setItem("humi-session-started", "1");
      if (!fresh && last && location.pathname === "/" && last !== "/" && !last.startsWith("/auth")) {
        navigate(last, { replace: true });
        return;
      }
    }
    if (!location.pathname.startsWith("/auth")) {
      localStorage.setItem(LAST_ROUTE_KEY, location.pathname + location.search);
    }
  }, [location, navigate]);
  return null;
};

// Authenticated route — all logged-in users (including free tier)
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

// Paid-only route — requires active subscription
const PaidRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const { subscription, loading: subLoading } = useSubscription();
  if (loading || subLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (!subscription) return <Navigate to="/subscription" replace />;
  return <>{children}</>;
};

const DerivCallbackRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const location = window.location;
  const hasTokens = location.search.includes('token1') || location.search.includes('acct1') || location.hash.includes('token1') || location.hash.includes('acct1');
  if (hasTokens) return <>{children}</>;
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
};

const AdminRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdminCheck();
  if (loading || adminLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user || !isAdmin) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const MentorDashboardRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const { isMentor, loading: mentorLoading } = useMentor();
  if (loading || mentorLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (isMentor) return <Navigate to="/mentor-hub" replace />;
  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (user) return <Navigate to="/" replace />;
  return <>{children}</>;
};

// Route that redirects users based on their role
const MentorAwareHome = () => {
  const { isMentorClient, isMentor, isDefaultMentorClient, loading: mentorLoading } = useMentor();
  const { user, loading } = useAuth();
  const { tierName, loading: subLoading } = useSubscription();
  
  if (loading || mentorLoading || subLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;
  
  // Allow ?dashboard=main to bypass any redirect
  const forceMain = new URLSearchParams(window.location.search).get('dashboard') === 'main';
  if (forceMain) return <Index />;
  
  // Mentors (have a mentor profile) go to Mentor Hub
  if (isMentor || tierName === 'mentor') return <Navigate to="/mentor-hub" replace />;
  
  // Genuinely-referred clients (NOT auto-linked to default mentor) go to branded dashboard
  if (isMentorClient && !isDefaultMentorClient) return <Navigate to="/mentor-dashboard" replace />;
  
  // Direct HuMi users (incl. those auto-linked to the default mentor) stay on main dashboard
  return <Index />;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        <MentorProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <KhumoIntroModal />
            <BrowserRouter>
              <RouteMemory />
              <Routes>
                {/* Public routes */}
                <Route path="/pricing" element={<Pricing />} />
                <Route path="/pitch" element={<InvestorPitch />} />
                <Route path="/auth" element={<PublicRoute><Auth /></PublicRoute>} />
                <Route path="/ref/:slug" element={<MentorReferral />} />
                <Route path="/about" element={<About />} />
                <Route path="/api-docs" element={<ApiDocs />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/install" element={<Install />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/privacy" element={<Privacy />} />

                {/* Home - mentor clients get branded dashboard */}
                <Route path="/" element={<MentorAwareHome />} />
                
                {/* Mentor client dashboard (direct access) */}
                <Route path="/mentor-dashboard" element={<MentorDashboardRoute><MentorClientDashboard /></MentorDashboardRoute>} />
                <Route path="/affiliates" element={<ProtectedRoute><Affiliates /></ProtectedRoute>} />

                {/* Free tier accessible routes (all authenticated users) */}
                <Route path="/journal" element={<ProtectedRoute><Journal /></ProtectedRoute>} />
                <Route path="/training" element={<ProtectedRoute><TrainingCenter /></ProtectedRoute>} />
                <Route path="/charts" element={<ProtectedRoute><Charts /></ProtectedRoute>} />
                <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
                <Route path="/subscription" element={<ProtectedRoute><Subscription /></ProtectedRoute>} />
                <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

                {/* Read-only for free tier; execution is gated inside each page */}
                <Route path="/ideas" element={<ProtectedRoute><TradingIdeas /></ProtectedRoute>} />
                <Route path="/copy-trading" element={<ProtectedRoute><CopyTrading /></ProtectedRoute>} />
                <Route path="/ai-trading" element={<ProtectedRoute><AIAutoTrading /></ProtectedRoute>} />
                <Route path="/accounts" element={<PaidRoute><TradingAccounts /></PaidRoute>} />
                <Route path="/analytics" element={<PaidRoute><Analytics /></PaidRoute>} />
                <Route path="/wallet" element={<PaidRoute><CryptoWallet /></PaidRoute>} />
                <Route path="/credits" element={<PaidRoute><CreditUsage /></PaidRoute>} />
                <Route path="/mentor-center" element={<PaidRoute><MentorCenter /></PaidRoute>} />
                <Route path="/mentor-hub" element={<PaidRoute><MentorHub /></PaidRoute>} />

                {/* Admin routes */}
                <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
                <Route path="/admin-panel" element={<AdminRoute><AdminPanel /></AdminRoute>} />

                {/* Special routes */}
                <Route path="/deriv-callback" element={<DerivCallbackRoute><DerivCallback /></DerivCallbackRoute>} />
                <Route path="/legal/:page" element={<LegalPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </MentorProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
