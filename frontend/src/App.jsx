import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './AuthContext.jsx';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Welcome from './pages/Welcome.jsx';

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <p className="center">Loading…</p>;

  return (
    <main>
      <h1 className="title">Fieldnotes</h1>
      <Routes>
        <Route path="/signup" element={user ? <Navigate to="/welcome" /> : <Signup />} />
        <Route path="/login" element={user ? <Navigate to="/welcome" /> : <Login />} />
        <Route path="/welcome" element={user ? <Welcome /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={user ? '/welcome' : '/signup'} />} />
      </Routes>
    </main>
  );
}
