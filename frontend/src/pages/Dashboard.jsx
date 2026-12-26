import { useEffect, useState } from 'react';
import { api, today, formatDate } from '../api.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([api('/employees'), api(`/attendance?date=${today()}`)])
      .then(([employees, records]) => {
        const count = (s) => records.filter((r) => r.status === s).length;
        setStats({
          'Total employees': employees.length,
          Present: count('Present'),
          Absent: count('Absent'),
          'On leave': count('Leave'),
          'Not marked': Math.max(employees.length - records.length, 0),
        });
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="message error">{error}</p>;
  if (!stats) return <p>Loading...</p>;

  return (
    <section>
      <h2>Today ({formatDate(today())})</h2>
      <div className="cards">
        {Object.entries(stats).map(([label, value]) => (
          <div className="card" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
