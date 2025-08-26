import { Link, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";

export default function Layout() {
  const { user, logout } = useAuthStore();  // zustand에서 상태와 logout 함수 가져오기
  const navigate = useNavigate();

  // 로그아웃 버튼 눌렀을 때 동작
  const handleLogout = () => {
    logout();           // zustand 상태 초기화 + 토큰 삭제
    navigate("/login"); // 로그인 화면으로 이동
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", flexDirection: "row" }}>
      {/* 왼쪽 네비게이션 */}
      <aside style={{ width: "200px", background: "#f0f0f0", padding: "1rem" }}>
        <h3>메뉴</h3>
        <nav style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Link to="/login">로그인</Link>
          <Link to="/user">사용자 페이지</Link>
          <Link to="/admin">관리자 페이지</Link>

          {/* 로그인 상태일 때만 로그아웃 버튼 표시 */}
          {user && (
            <button onClick={handleLogout} style={{ marginTop: "1rem" }}>
              로그아웃
            </button>
          )}
        </nav>
      </aside>

      {/* 메인 컨텐츠 */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ flex: 1, padding: "1rem" }}>
          <Outlet />
        </div>

        {/* 하단 콘솔 */}
        <footer
          style={{
            background: "#222",
            color: "#0f0",
            padding: "1rem",
            fontSize: "14px",
            minHeight: "150px",
            overflowY: "auto",
            fontFamily: "monospace",
          }}
        >
          <div>=== 상태 콘솔 ===</div>
          <pre style={{ whiteSpace: "pre-wrap" }}>
{JSON.stringify(
  { user: user, token: user ? localStorage.getItem("accessToken") : null },
  null,
  2
)}
          </pre>
        </footer>
      </main>
    </div>
  );
}
