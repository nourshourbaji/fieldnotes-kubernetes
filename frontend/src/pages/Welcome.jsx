import { useAuth } from '../AuthContext.jsx';

export default function Welcome() {
  const { user, logout } = useAuth();
  return (
    <section className="card welcome">
      <h2>Welcome, {user.name}!</h2>
      <p className="muted">You are logged in as {user.email}.</p>
      <button className="btn" onClick={logout}>Log out</button>
    </section>
  );
}
