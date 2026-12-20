import { useMemo, useState } from "react";
import { Search, BookOpen, ChevronDown } from "lucide-react";
import { subjects } from "../data/topics";

export default function SubjectsPage() {
  const [search,setSearch] = useState("");
  const [active,setActive] = useState(subjects[0].name);
  const current = subjects.find(s=>s.name===active) || subjects[0];
  const filtered = useMemo(()=>current.topics.filter(t=>t.toLowerCase().includes(search.toLowerCase())),[current,search]);
  return <div>
    <div className="page-title"><span className="eyebrow">المكتبة الدراسية</span><h1>المواد والموضوعات</h1><p>تصفح الموضوعات البحثية واختر نقطة البداية المناسبة لمشروعك.</p></div>
    <div className="subject-layout">
      <aside className="subject-tabs">{subjects.map((s,i)=><button key={s.name} className={active===s.name?"active":""} onClick={()=>{setActive(s.name);setSearch("");}}><span className="subject-number">0{i+1}</span>{s.name}<ChevronDown size={16}/></button>)}</aside>
      <section className="topics-panel"><div className="topics-head"><div><span className="eyebrow">قائمة الموضوعات</span><h2>{current.name}</h2></div><span className="count-pill">{current.topics.length} موضوع</span></div><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث داخل الموضوعات..."/></div><div className="topic-list">{filtered.map((topic,i)=><div className="topic-row" key={topic}><span>{String(i+1).padStart(2,"0")}</span><p>{topic}</p><BookOpen size={17}/></div>)}{filtered.length===0&&<p className="muted empty">لا توجد نتائج مطابقة.</p>}</div><small className="fine-print">القائمة مسجلة وفق بيانات المشروع المقدمة، ويجب مراجعتها مع النسخة الرسمية المعتمدة قبل التسليم.</small></section>
    </div>
  </div>;
}