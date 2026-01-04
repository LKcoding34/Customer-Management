import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import Toast from '../components/Toast';

export default function CreateCustomer() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    first_name: '', last_name: '', phone: '',
    city: '', state: '', pincode: ''
  });
  const [toast, setToast] = useState('');

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }));

  const validate = () => {
    const req = ['first_name', 'last_name', 'phone', 'city', 'state', 'pincode'];
    for (const r of req) if (!String(form[r]).trim()) return `${r.replace('_', ' ')} is required.`;
    if (String(form.phone).trim().length < 10 || String(form.phone).trim().length > 15)
      return 'Phone number must be 10-15 digits.';
    return null;
  };

  const submit = async () => {
    const err = validate();
    if (err) return setToast(err);
    await api.createCustomer(form);
    setToast('Customer created successfully.');
    setTimeout(() => nav('/'), 900);
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Create Customer</h3>
        <div className="form-grid">
          <div><label>First Name</label><input value={form.first_name} onChange={e => update('first_name', e.target.value)} /></div>
          <div><label>Last Name</label><input value={form.last_name} onChange={e => update('last_name', e.target.value)} /></div>
          <div><label>Phone Number</label><input value={form.phone} onChange={e => update('phone', e.target.value)} /></div>
          <div><label>City</label><input value={form.city} onChange={e => update('city', e.target.value)} /></div>
          <div><label>State</label><input value={form.state} onChange={e => update('state', e.target.value)} /></div>
          <div><label>Pin Code</label><input value={form.pincode} onChange={e => update('pincode', e.target.value)} /></div>
        </div>
        <div className="form-actions">
          <button className="btn btn-primary" onClick={submit}>Save</button>
          <button className="btn" onClick={() => nav('/')}>Cancel</button>
        </div>
      </div>
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}