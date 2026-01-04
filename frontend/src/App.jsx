import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import CustomerList from './pages/CustomerList.jsx';
import CreateCustomer from './pages/CreateCustomer.jsx';
import CustomerDetails from './pages/CustomerDetails.jsx';
import EditCustomer from './pages/EditCustomer.jsx';

export default function App() {
  return (
    <div>
      <div className="container">
        <Header />
      </div>
      <Routes>
        <Route path="/" element={<CustomerList />} />
        <Route path="/create" element={<CreateCustomer />} />
        <Route path="/customers/:id" element={<CustomerDetails />} />
        <Route path="/customers/:id/edit" element={<EditCustomer />} />
      </Routes>
    </div>
  );
}