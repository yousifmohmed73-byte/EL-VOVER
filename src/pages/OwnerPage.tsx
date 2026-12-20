import { useEffect, useState } from "react";
import { collection, getDocs, doc, getDoc, setDoc } from "firebase/firestore";
import { db, OWNER_UID } from "../config/firebase";
import { useAuth } from "../state/AuthContext";
import { ShieldCheck, Users, FileText, Save } from "lucide-react";

export default function OwnerPage() {
  const { firebaseUser,isOwner } = useAuth();
  const [users,setUsers] = useState(0);
  const [projects,setProjects] = useState(0);
  const [siteName,setSiteName] = useState("ELVORA");
  const [announcement,setAnnouncement] = useState("");
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  useEffect(()=>{
    getDocs(collection(db,"users")).then(s=>setUsers(s.size)).catch(console.error);
    getDocs(collection(db,"researchProjects")).then(s=>setProjects(s.size)).catch(console.error);
    getDoc(doc(db,"siteSettings","general")).then(s=>{if(s.exists()){setSiteName(s.data().siteName||"ELVORA");setAnnouncement(s.data().announcement||"");}}).catch(console.error);
  },[]);
  const save = async()=>{setBusy(true);setMessage("");try{await setDoc(doc(db,"siteSettings","general"),{siteName,announcement,updatedAt:new Date().toISOString(),updatedBy:firebaseUser?.uid},{merge:true});setMessage("تم حفظ الإعدادات.");}catch(e){console.error(e);setMessage("تعذر الحفظ. راجع قواعد Firestore.");}finally{setBusy(false);}};
  if(!isOwner) return <div className="empty-card"><ShieldCheck/><h2>غير مصرح بالدخول</h2><p>هذه الصفحة مخصصة لحساب المالك المعتمد فقط.</p></div>;
  return <div><div className="page-title"><span className="eyebrow">إدارة ELVORA</span><h1>لوحة المالك</h1><p>نظرة عامة وإعدادات أساسية للمنصة.</p></div><div className="stats-grid"><div className="stat-card"><div className="stat-icon cyan"><Users/></div><span>الحسابات</span><strong>{users}</strong></div><div className="stat-card"><div className="stat-icon purple"><FileText/></div><span>المشروعات</span><strong>{projects}</strong></div><div className="stat-card"><div className="stat-icon gold"><ShieldCheck/></div><span>معرّف المالك</span><strong className="uid-state">معتمد</strong><small>{OWNER_UID}</small></div></div><section className="editor-card form-stack owner-settings"><h2>إعدادات عامة</h2><label>اسم المنصة<input value={siteName} onChange={e=>setSiteName(e.target.value)}/></label><label>إعلان أو رسالة للطلاب<textarea rows={3} value={announcement} onChange={e=>setAnnouncement(e.target.value)} placeholder="اتركه فارغًا إذا لا يوجد إعلان"/></label><button className="primary-btn" onClick={save} disabled={busy}><Save size={17}/>{busy?"جارٍ الحفظ...":"حفظ الإعدادات"}</button>{message&&<p className="success-text">{message}</p>}</section></div>;
}