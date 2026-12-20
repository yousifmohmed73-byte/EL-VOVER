import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./state/AuthContext";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import SubjectsPage from "./pages/SubjectsPage";
import OwnerPage from "./pages/OwnerPage";
import { ResearchCreate, ResearchList } from "./pages/ResearchPage";

function Protected({children}:{children:React.ReactNode}) {
  const {firebaseUser,loading}=useAuth();
  if(loading)return <div className="loading-screen"><span className="loader"/>جارٍ تجهيز مساحتك...</div>;
  return firebaseUser?<>{children}</>:<Navigate to="/" replace/>;
}
export default function App() {
  const {firebaseUser,loading}=useAuth();
  if(loading)return <div className="loading-screen"><span className="loader"/>ELVORA</div>;
  return <Routes>
    <Route path="/" element={firebaseUser?<Navigate to="/dashboard"/>:<AuthPage/>}/>
    <Route element={<Protected><Layout/></Protected>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/subjects" element={<SubjectsPage/>}/>
      <Route path="/research" element={<ResearchList/>}/>
      <Route path="/research/new" element={<ResearchCreate/>}/>
      <Route path="/owner" element={<OwnerPage/>}/>
    </Route>
    <Route path="*" element={<Navigate to={firebaseUser?"/dashboard":"/"} replace/>}/>
  </Routes>;
}
