import { useState } from 'react';
import Dashboard from './pages/Dashboard.jsx';
import Employees from './pages/Employees.jsx';
import Attendance from './pages/Attendance.jsx';

const PAGES = { Dashboard, Employees, Attendance };

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const Page = PAGES[page];

  return (
    <>
      <header>
        <h1>Employee Management System</h1>
        <nav>
          {Object.keys(PAGES).map((name) => (
            <button key={name} className={name === page ? 'active' : ''} onClick={() => setPage(name)}>
              {name}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <Page />
      </main>
    </>
  );
}
