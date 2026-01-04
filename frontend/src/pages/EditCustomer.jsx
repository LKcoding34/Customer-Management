import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Toast from '../components/Toast';

export default function EditCustomer() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ first_name: '', last_name: '', phone: '' });
  const [toast, setToast] = useState('');

  useEffect(() => {
    (async () => {
      const { customer } = await api.getCustomer(id);
      setForm({ first_name: customer.first_name, last_name: customer.last_name, phone: customer.phone });
    })();
  }, [id]);

  const validate = () => {
    if (!form.first_name.trim() || !form.last_name.trim() || !form.phone.trim()) return 'All fields are required.';
    if (String(form.phone).trim().length < 10 || String(form.phone).trim().length > 15) return 'Phone number must be 10-15 digits.';
    return null;
  };

  const submit = async () => {
    const err = validate();
    if (err) return setToast(err);
    await api.updateCustomer(id, form);
    setToast('Customer updated successfully.');
    setTimeout(() => nav(`/customers/${id}`), 900);
  };

  return (
    <div className="container">
      <div className="card">
        <h3>Edit Customer</h3>
        <div className="form-grid">
          <div><label>First Name</label><input value={form.first_name} onChange={e => setForm(prev => ({ ...prev, first_name: e.target.value }))} /></div>
          <div><label>Last Name</label><input value={form.last_name} onChange={e => setForm(prev => ({ ...prev, last_name: e.target.value }))} /></div>
          <div><label>Phone</label><input value={form.phone} onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))} /></div>
        </div>
        <div className="form-actions">
          <button className="btn btn-primary" onClick={submit}>Save</button>
          <button className="btn" onClick={() => nav(`/customers/${id}`)}>Cancel</button>
        </div>
      </div>
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}