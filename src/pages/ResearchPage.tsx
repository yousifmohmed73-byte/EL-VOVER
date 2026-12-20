import { useEffect, useState } from "react";
import { addDoc, collection, getDocs, orderBy, query, where } from "firebase/firestore";
import { db } from "../config/firebase";
import { useAuth } from "../state/AuthContext";
import { subjects } from "../data/topics";
import type { ResearchProject } from "../types";
import { Link } from "react-router-dom";
import { FileText, Plus } from "lucide-react";

export function ResearchList() {
  const { profile } = useAuth();
  const [items,setItems] = useState<ResearchProject[]>([]);
  useEffect(()=>{ if(!profile)return; getDocs(query(collection(db,"researchProjects"),where("ownerUid","==",profile.uid),orderBy("updatedAt","desc"))).then(s=>setItems(s.docs.map(d=>({id:d.id,...d.data()} as ResearchProject)))).catch(console.error); },[profile]);
  return <div><div className="page-title row-title"><div><span className="eyebrow">مساحة العمل</span><h1>مشروعاتي البحثية</h1></div><Link className="primary-btn" to="/research/new"><Plus size={17}/> بحث جديد</Link></div><div className="project-list">{items.map(p=><article className="project-card" key={p.id}><div className="quick-icon"><FileText/></div><div><b>{p.title}</b><p>{p.subject} · {p.topic}</p><small>{p.status==="submitted"?"تم التسليم":p.status==="in_progress"?"قيد العمل":"مسودة"}</small></div></article>)}{items.length===0&&<div className="empty-card"><FileText size={30}/><h3>لسه مفيش مشروعات</h3><p>ابدأ أول مشروع بحثي من خلال الزر بالأعلى.</p><Link to="/research/new" className="text-link">إنشاء مشروعك الأول</Link></div>}</div></div>;
}

export function ResearchCreate() {
  const { profile } = useAuth();
  const [subject,setSubject] = useState(subjects[0].name);
  const [topic,setTopic] = useState(subjects[0].topics[0]);
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [stage,setStage] = useState("الصف الثاني الثانوي");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  const navigate = (window as Window & {__navigate?: (path:string)=>void}).__navigate;
  const current = subjects.find(s=>s.name===subject) || subjects[0];
  const save = async (e:React.FormEvent) => {
    e.preventDefault(); if(!profile)return; setBusy(true);setError("");
    try {
      await addDoc(collection(db,"researchProjects"),{
        title:title.trim(),subject,topic,stage,description:description.trim(),
        ownerUid:profile.uid,memberUids:[profile.uid],status:"draft",
        createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()
      });
      window.location.href="/research";
    } catch(err) { console.error(err);setError("تعذر حفظ المشروع. تأكد من نشر قواعد Firestore."); }
    finally {setBusy(false);}
  };
  return <div><div className="page-title"><span className="eyebrow">مشروع جديد</span><h1>أنشئ بحثك الأول</h1><p>ابدأ بتحديد بيانات المشروع، ويمكنك تطويره وإضافة فريقك لاحقًا.</p></div><form className="editor-card form-stack" onSubmit={save}>
    <label>عنوان المشروع<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="اكتب عنوانًا واضحًا للبحث"/></label>
    <div className="two-fields"><label>المادة<select value={subject} onChange={e=>{const s=subjects.find(x=>x.name===e.target.value)||subjects[0];setSubject(s.name);setTopic(s.topics[0]);}}>{subjects.map(s=><option key={s.name}>{s.name}</option>)}</select></label><label>الصف الدراسي<select value={stage} onChange={e=>setStage(e.target.value)}><option>الصف الثاني الثانوي</option><option>البكالوريا المصرية</option></select></label></div>
    <label>الموضوع البحثي<select value={topic} onChange={e=>setTopic(e.target.value)}>{current.topics.map(t=><option key={t}>{t}</option>)}</select></label>
    <label>وصف مبدئي للبحث<textarea rows={4} value={description} onChange={e=>setDescription(e.target.value)} placeholder="اكتب الفكرة أو المشكلة التي تريد دراستها..."/></label>
    {error&&<div className="error-box">{error}</div>}
    <div className="form-actions"><button className="primary-btn" disabled={busy}>{busy?"جارٍ الحفظ...":"حفظ المشروع"}</button><button type="button" className="ghost-btn" onClick={()=>window.history.back()}>إلغاء</button></div>
  </form></div>;
}