import { useEffect, useState, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Chapters from "./pages/Chapters";
import Memories from "./pages/Memories";
import ChapterDetails from "./pages/ChapterDetails";

import MainLayout from "./components/layout/MainLayout";
import ScrollToTop from "./components/layout/ScrollToTop";
import { verifySession } from "./utils/auth";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const [status, setStatus] = useState<
    "checking" | "authenticated" | "unauthenticated"
  >("checking");

  useEffect(() => {
    const checkSession = async () => {
      const authenticated = await verifySession();

      setStatus(authenticated ? "authenticated" : "unauthenticated");
    };

    checkSession();
  }, []);

  if (status === "checking") return null;

  if (status === "unauthenticated") {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="chapters" element={<Chapters />} />
          <Route path="chapters/:chapterId" element={<ChapterDetails />} />
          <Route path="memories" element={<Memories />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
