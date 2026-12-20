import { Link } from "react-router-dom";
import { ArrowUpLeft, BookOpen, FilePlus2, FolderOpen, ShieldCheck, Users } from "lucide-react";
import { useAuth } from "../state/AuthContext";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/firebase";

export default function Dashboard() {
  const { profile, isOwner } = useAuth();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!profile) return;
    getDocs(query(collection(db,"researchProjects"), where("ownerUid","==",profile.uid)))
      .then(s=>setCount(s.size)).catch(console.error);
  }, [profile]);
  return <div className="dashboard-page">
    <section className="hero-card"><div className="hero-copy"><span className="eyebrow light">مساحتك البحثية</span><h1>أفكارك تستحق أن تتحول إلى إنجاز.</h1><p>نظّم فريقك، اختر موضوعك، وابنِ مشروعك البحثي على مراحل واضحة.</p><Link className="hero-link" to="/research/new">ابدأ مشروعًا جديدًا <ArrowUpLeft size={17}/></Link></div><div className="hero-symbol">E<span>✦</span></div></section>
    <div className="section-heading"><div><span className="eyebrow">نظرة عامة</span><h2>لوحة التحكم</h2></div><span className="status-pill"><i/> حسابك نشط</span></div>
    <div className="stats-grid">
      <div className="stat-card"><div className="stat-icon cyan"><FolderOpen/></div><span>مشروعاتي</span><strong>{count}</strong><small>المشروعات التي أنشأتها</small></div>
      <div className="stat-card"><div className="stat-icon purple"><BookOpen/></div><span>المواد الدراسية</span><strong>6</strong><small>مواد متاحة في المنصة</small></div>
      <div className="stat-card"><div className="stat-icon pink"><Users/></div><span>العمل الجماعي</span><strong>متاح</strong><small>نظّم مساهمات فريقك</small></div>
    </div>
    <div className="section-heading"><div><span className="eyebrow">ابدأ من هنا</span><h2>اختصارات سريعة</h2></div></div>
    <div className="quick-grid">
      <Link to="/research/new" className="quick-card"><div className="quick-icon"><FilePlus2/></div><div><b>إنشاء بحث جديد</b><small>اختر المادة والموضوع وابدأ التخطيط</small></div><ArrowUpLeft/></Link>
      <Link to="/subjects" className="quick-card"><div className="quick-icon violet"><BookOpen/></div><div><b>تصفح المواد والموضوعات</b><small>استكشف قائمة الموضوعات المتاحة</small></div><ArrowUpLeft/></Link>
      {isOwner && <Link to="/owner" className="quick-card"><div className="quick-icon gold"><ShieldCheck/></div><div><b>إدارة المنصة</b><small>إعدادات المالك والإعلانات</small></div><ArrowUpLeft/></Link>}
    </div>
  </div>;
}