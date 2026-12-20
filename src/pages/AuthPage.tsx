import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db, OWNER_UID } from "../config/firebase";

export default function AuthPage() {
  const [mode, setMode] = useState<"login"|"signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (mode === "signup") {
        const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (name.trim()) await updateProfile(result.user, { displayName: name.trim() });
        const role = result.user.uid === OWNER_UID ? "owner" : "student";
        await setDoc(doc(db, "users", result.user.uid), {
          uid: result.user.uid, name: name.trim() || "طالب", email: email.trim(), role, createdAt: serverTimestamp()
        });
      } else await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/dashboard");
    } catch (err) {
      const code = (err as {code?: string}).code || "";
      const messages: Record<string,string> = {
        "auth/invalid-credential":"البريد الإلكتروني أو كلمة المرور غير صحيحة.",
        "auth/email-already-in-use":"هذا البريد مسجل بالفعل.",
        "auth/weak-password":"كلمة المرور يجب أن تكون 6 أحرف على الأقل.",
        "auth/invalid-email":"صيغة البريد الإلكتروني غير صحيحة.",
        "auth/operation-not-allowed":"فعّل تسجيل الدخول بالبريد وكلمة المرور من Firebase Authentication."
      };
      setError(messages[code] || "تعذر إكمال العملية. راجع إعدادات Firebase وحاول مرة أخرى.");
    } finally { setBusy(false); }
  };

  return <div className="auth-screen">
    <div className="auth-art"><div className="orb orb-one"/><div className="orb orb-two"/><div className="auth-brand"><span className="brand-mark">E</span><h1>ELVORA</h1><p>ابنِ بحثك بثقة. خطوة وراء خطوة.</p></div><div className="art-note">من الفكرة إلى مشروع بحثي متكامل</div></div>
    <div className="auth-panel">
      <div className="mobile-brand">ELVORA</div>
      <span className="eyebrow">أهلاً بك في مساحتك البحثية</span>
      <h2>{mode === "login" ? "سجّل دخولك" : "أنشئ حسابك"}</h2>
      <p className="muted">ابدأ رحلتك البحثية مع أدوات منظمة تساعدك على الإنجاز.</p>
      <form onSubmit={submit} className="form-stack">
        {mode === "signup" && <label>الاسم بالكامل<input value={name} onChange={e=>setName(e.target.value)} required placeholder="اكتب اسمك"/></label>}
        <label>البريد الإلكتروني<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="name@example.com" dir="ltr"/></label>
        <label>كلمة المرور<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} placeholder="6 أحرف على الأقل"/></label>
        {error && <div className="error-box">{error}</div>}
        <button className="primary-btn full" disabled={busy}>{busy ? "جارٍ التنفيذ..." : mode === "login" ? "دخول إلى المنصة" : "إنشاء الحساب"}</button>
      </form>
      <p className="switch-auth">{mode === "login" ? "ليس لديك حساب؟" : "لديك حساب بالفعل؟"} <button onClick={()=>{setMode(mode==="login"?"signup":"login");setError("");}}>{mode === "login" ? "إنشاء حساب" : "تسجيل الدخول"}</button></p>
      <small className="fine-print">بإنشاء حسابك، أنت توافق على استخدام المنصة وفق قواعدها.</small>
    </div>
  </div>;
}
