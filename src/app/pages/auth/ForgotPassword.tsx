import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/app/providers/AuthProvider';

const ForgotPassword = () => {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await resetPassword(email);
    setStatus('Password reset email sent.');
  };

  return (
    <div className="mx-auto mt-24 w-full max-w-md rounded bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Forgot Password</h1>
      {status && <p className="mb-3 rounded bg-green-100 p-2 text-sm text-green-700">{status}</p>}
      <form className="space-y-3" onSubmit={handleSubmit}>
        <input className="w-full rounded border p-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button className="w-full rounded bg-slate-900 p-2 text-white" type="submit">Send Reset Link</button>
      </form>
      <p className="mt-4 text-sm"><Link to="/login" className="text-blue-600">Back to login</Link></p>
    </div>
  );
};

export default ForgotPassword;
