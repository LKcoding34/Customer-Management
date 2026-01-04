import { useState, useEffect } from 'react';

export default function SearchFilter({ initial = {}, onApply, onClear }) {
  const [city, setCity] = useState(initial.city || '');
  const [state, setState] = useState(initial.state || '');
  const [pincode, setPincode] = useState(initial.pincode || '');

  useEffect(() => {
    setCity(initial.city || '');
    setState(initial.state || '');
    setPincode(initial.pincode || '');
  }, [initial]);

  return (
    <div className="card">
      <div className="section-title">Search & Filter</div>
      <div className="form-grid">
        <div>
          <label>City</label>
          <input value={city} onChange={e => setCity(e.target.value)} placeholder="City" />
        </div>
        <div>
          <label>State</label>
          <input value={state} onChange={e => setState(e.target.value)} placeholder="State" />
        </div>
        <div>
          <label>Pin Code</label>
          <input value={pincode} onChange={e => setPincode(e.target.value)} placeholder="Pin Code" />
        </div>
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" onClick={() => onApply({ city, state, pincode })}>Apply</button>
        <button className="btn" onClick={onClear}>Clear</button>
      </div>
    </div>
  );
}