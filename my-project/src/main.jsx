import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Homepage from "./pages/Homepage";
import WritePage from "./pages/WritePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PostDetailPage from "./pages/PostDetailPage.jsx";
import EditPage from "./pages/EditPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
// 라우터 세팅
const router = createBrowserRouter([
  {
    path: "/", // 기본 주소 route 설정
    element: <App></App>,
    children: [
      // <App> 컴포넌트 안의 특정 위치에 보여줄 자식 페이지들
      { path: "/", element: <Homepage /> },
      { path: "/write", element: <WritePage /> },
      { path: "/login", element: <LoginPage /> },
      { path: "/signup", element: <SignupPage /> },
      { path: "/post/:id", element: <PostDetailPage /> },
      { path: "/edit/:id", element: <EditPage /> },
      { path: "/profile", element: <ProfilePage /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
