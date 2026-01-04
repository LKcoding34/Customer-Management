import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const { pathname } = useLocation();
  return (
    <div className="header">
      <div>
        <h2>Customer Management</h2>
        <div className="subtitle">Clean CRUD with Customers and Multiple Addresses</div>
      </div>
      <div className="row">
        <Link to="/" className={`btn ${pathname === '/' ? 'btn-primary' : ''}`}>Customer List</Link>
        <Link to="/create" className={`btn ${pathname === '/create' ? 'btn-primary' : ''}`}>Create Customer</Link>
      </div>
    </div>
  );
}