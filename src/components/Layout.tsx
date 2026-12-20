import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { BookOpen, LayoutDashboard, LogOut, Shield, Sparkles } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";
import { useAuth } from "../state/AuthContext";

export default function Layout() {
  const { profile, isOwner } = useAuth();
  const navigate = useNavigate();
  const logout = async () => { await signOut(auth); navigate("/"); };
  return <div className="app-shell">
    <aside className="sidebar">
      <Link to="/dashboard" className="brand"><span className="brand-mark">E</span><span>ELVORA<small>SMART RESEARCH</small></span></Link>
      <div className="side-label">القائمة الرئيسية</div>
      <NavLink to="/dashboard"><LayoutDashboard size={18}/> لوحة التحكم</NavLink>
      <NavLink to="/subjects"><BookOpen size={18}/> المواد والموضوعات</NavLink>
      {isOwner && <NavLink to="/owner"><Shield size={18}/> لوحة المالك</NavLink>}
      <div className="sidebar-bottom">
        <div className="user-mini"><div className="avatar">{(profile?.name || "ط").slice(0,1)}</div><div><b>{profile?.name || "مستخدم"}</b><small>{isOwner ? "المالك" : "طالب"}</small></div></div>
        <button className="nav-button" onClick={logout}><LogOut size={17}/> تسجيل الخروج</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div><span className="eyebrow">منصة الأبحاث الذكية</span><b>مرحبًا، {profile?.name || "بك"} 👋</b></div><div className="top-chip"><Sparkles size={15}/> مساحة إنجازك تبدأ هنا</div></header>
      <div className="page-content"><Outlet/></div>
    </main>
  </div>;
}
