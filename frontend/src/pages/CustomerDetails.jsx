import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api/client';
import Toast from '../components/Toast';

function AddressForm({ onSubmit, initial = {}, submitLabel = 'Add Address' }) {
  const [f, setF] = useState({
    address_line: initial.address_line || '',
    city: initial.city || '',
    state: initial.state || '',
    pincode: initial.pincode || ''
  });

  const validate = () => {
    if (!f.address_line.trim() || !f.city.trim() || !f.state.trim() || !f.pincode.trim()) return 'All fields are required.';
    return null;
  };

  const handle = () => {
    const err = validate();
    if (err) return alert(err);
    onSubmit(f);
    setF({ address_line: '', city: '', state: '', pincode: '' });
  };

  return (
    <div className="form-grid">
      <div><label>Address Line</label><input value={f.address_line} onChange={e => setF(prev => ({ ...prev, address_line: e.target.value }))} /></div>
      <div><label>City</label><input value={f.city} onChange={e => setF(prev => ({ ...prev, city: e.target.value }))} /></div>
      <div><label>State</label><input value={f.state} onChange={e => setF(prev => ({ ...prev, state: e.target.value }))} /></div>
      <div><label>Pin Code</label><input value={f.pincode} onChange={e => setF(prev => ({ ...prev, pincode: e.target.value }))} /></div>
      <div className="form-actions">
        <button className="btn btn-success" onClick={handle}>{submitLabel}</button>
      </div>
    </div>
  );
}

export default function CustomerDetails() {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [toast, setToast] = useState('');

  const load = async () => {
    const data = await api.getCustomer(id);
    setCustomer(data.customer);
    setAddresses(data.addresses);
  };

  useEffect(() => { load(); }, [id]);

  const addAddress = async (payload) => {
    await api.addAddress(id, payload);
    setToast('Address added successfully.');
    await load();
  };

  const updateAddress = async (addressId, payload) => {
    await api.updateAddress(addressId, payload);
    setToast('Address updated successfully.');
    await load();
  };

  const deleteAddress = async (addressId) => {
    const ok = confirm('Delete this address?');
    if (!ok) return;
    await api.deleteAddress(addressId);
    setToast('Address deleted successfully.');
    await load();
  };

  if (!customer) return <div className="container"><div className="card">Loading...</div></div>;

  const addressLabel = addresses.length > 1 ? 'Multiple Addresses' : (addresses.length === 1 ? 'Only One Address' : 'No Addresses');

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h3>Customer Details</h3>
          <div className="row">
            <Link to="/" className="btn">Back</Link>
            <Link to={`/customers/${id}/edit`} className="btn btn-primary">Edit Customer</Link>
          </div>
        </div>

        <div className="row">
          <div className="col">
            <div className="section-title">Info</div>
            <p><strong>Name:</strong> {customer.first_name} {customer.last_name}</p>
            <p><strong>Phone:</strong> {customer.phone}</p>
            <p><strong>City:</strong> {customer.city}</p>
            <p><strong>State:</strong> {customer.state}</p>
            <p><strong>Pin Code:</strong> {customer.pincode}</p>
          </div>

          <div className="col">
            <div className="section-title">Add Address</div>
            <AddressForm onSubmit={addAddress} submitLabel="Add Address" />
          </div>
        </div>

        <div className="spacer"></div>
        <div className="section-title">Addresses <span className="badge">{addressLabel}</span></div>

        {addresses.length === 0 && <div className="subtitle">This customer has no addresses yet.</div>}

        {addresses.map(addr => (
          <div className="card" key={addr.id} style={{ marginTop: 10 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <p><strong>Address Line:</strong> {addr.address_line}</p>
                <p><strong>City:</strong> {addr.city}</p>
                <p><strong>State:</strong> {addr.state}</p>
                <p><strong>Pin Code:</strong> {addr.pincode}</p>
              </div>
              <div>
                <button className="btn btn-danger" onClick={() => deleteAddress(addr.id)}>Delete</button>
              </div>
            </div>
            <div className="section-title">Edit Address</div>
            <AddressForm
              initial={addr}
              submitLabel="Update Address"
              onSubmit={(payload) => updateAddress(addr.id, payload)}
            />
          </div>
        ))}
      </div>
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}