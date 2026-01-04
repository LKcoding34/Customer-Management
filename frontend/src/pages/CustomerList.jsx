import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import Pagination from '../components/Pagination';
import SearchFilter from '../components/SearchFilter';
import Toast from '../components/Toast';

export default function CustomerList() {
  const [list, setList] = useState([]);
  const [toast, setToast] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filters, setFilters] = useState({});

  const fetchData = async (p = page, f = filters) => {
    const data = await api.listCustomers({ page: p, limit: 10, ...f });
    setList(data.data);
    setPages(data.pagination.pages);
    setPage(data.pagination.page);
  };

  useEffect(() => { fetchData(1, {}); }, []);

  const applyFilters = async (f) => {
    const cleaned = Object.fromEntries(Object.entries(f).filter(([_, v]) => v));
    setFilters(cleaned);
    await fetchData(1, cleaned);
  };

  const clearFilters = async () => {
    setFilters({});
    await fetchData(1, {});
  };

  const deleteCustomer = async (id) => {
    const ok = confirm('Delete this customer? This cannot be undone.');
    if (!ok) return;
    await api.deleteCustomer(id);
    setToast('Customer deleted successfully.');
    await fetchData(page, filters);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h3>Customers</h3>
          <Link to="/create" className="btn btn-primary">+ New Customer</Link>
        </div>
        <SearchFilter initial={filters} onApply={applyFilters} onClear={clearFilters} />
        <div className="spacer"></div>
        <table className="list">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>City</th>
              <th>State</th>
              <th>Pin Code</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {list.map(c => (
              <tr key={c.id}>
                <td>{c.first_name} {c.last_name}</td>
                <td>{c.phone}</td>
                <td>{c.city}</td>
                <td>{c.state}</td>
                <td>{c.pincode}</td>
                <td style={{ textAlign: 'right' }}>
                  <Link to={`/customers/${c.id}`} className="btn">Details</Link>{' '}
                  <Link to={`/customers/${c.id}/edit`} className="btn">Edit</Link>{' '}
                  <button className="btn btn-danger" onClick={() => deleteCustomer(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan="6">No customers found.</td></tr>
            )}
          </tbody>
        </table>
        <Pagination page={page} pages={pages} onChange={(p) => fetchData(p, filters)} />
      </div>
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  );
}