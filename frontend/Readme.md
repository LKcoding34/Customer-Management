 **README.md** file 
---

```markdown
# Customer Management Application

A full‑stack CRUD application built with **React (Vite + React Router)**, **Node.js + Express**, and **SQLite**.  
It demonstrates customer management with multiple addresses, search & filter, and smooth navigation.

---

## 👩‍💻 Author
**Lakshmi Kalyani Naraga**

---

## 🚀 Tech Stack
- **Frontend:** React JS, React Router, Vite
- **Backend:** Node.js, Express.js
- **Database:** SQLite (with foreign key constraints)
- **Hosting:**  
  - Frontend → Vercel / Netlify  
  - Backend → Render

---

## ✨ Features Implemented
### Customer Management
- Create a new customer (First Name, Last Name, Phone, City, State, Pin Code)
- Client‑side validation (required fields, phone length)
- View all customers with pagination
- View customer details
- Edit customer info (First Name, Last Name, Phone)
- Delete customer with confirmation

### Address Management
- Add multiple addresses per customer
- View all addresses linked to a customer
- Edit address details
- Delete address
- Clear indication of single vs multiple addresses

### Search & Filter
- Search customers by City, State, or Pin Code
- Clear/reset filters to reload full list

### Navigation
- React Router for smooth page transitions
- Pages: Customer List, Create Customer, Customer Details, Edit Customer
- Pagination for customer list

### UI/UX
- Responsive layout with neat alignment
- Clean CSS styling
- Toast notifications for success messages

---

## 📂 Folder Structure
```
customer-management/
├─ backend/
│  ├─ src/
│  │  ├─ db.js
│  │  ├─ server.js
│  │  └─ routes/
│  │     ├─ customers.js
│  │     └─ addresses.js
│  ├─ .env
│  └─ package.json
└─ frontend/
   ├─ src/
   │  ├─ api/client.js
   │  ├─ components/
   │  ├─ pages/
   │  ├─ App.jsx
   │  └─ main.jsx
   ├─ .env
   ├─ vite.config.js
   └─ package.json
```

---

## ⚙️ Steps to Run Locally

### Backend
```bash
cd backend
npm install
# configure .env
PORT=8080
DATABASE_FILE=database.sqlite
ALLOWED_ORIGIN=http://localhost:5173
npm run dev
```

Backend runs at: `http://localhost:8080/api`

### Frontend
```bash
cd frontend
npm install
# configure .env
VITE_API_BASE=http://localhost:8080/api
npm run dev
```

Frontend runs at: `http://localhost:5173`


---


## ✅ Notes
- Clean, modular code with proper folder structure
- SQLite schema uses foreign keys for customer–address relationship
- Responsive design with neat alignment
- Fast API responses and smooth navigation
```

