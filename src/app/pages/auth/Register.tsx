import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError('');
    try {
      await register(email, password, fullName);
      navigate('/dashboard');
    } catch {
      setError('Could not register this account.');
    }
  };

  return (
    <div className="mx-auto mt-24 w-full max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Register</h1>
      {error && <p className="mb-3 rounded bg-red-100 p-2 text-sm text-red-600">{error}</p>}
      <form className="space-y-3" onSubmit={handleSubmit}>
        <input className="w-full rounded border p-2" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        <input className="w-full rounded border p-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded border p-2" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button className="w-full rounded bg-slate-900 p-2 text-white" type="submit">Create Account</button>
      </form>
      <p className="mt-4 text-sm">Already registered? <Link to="/login" className="text-blue-600">Login</Link></p>
    </div>
  );
};

export default Register;
