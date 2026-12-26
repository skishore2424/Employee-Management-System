import { useEffect, useState } from 'react';
import { api, formatDate } from '../api.js';
import AttendanceForm from '../components/AttendanceForm.jsx';

export default function Attendance() {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);
  const [editing, setEditing] = useState(null);
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState(null);

  const showError = (e) => setMessage({ type: 'error', text: e.message });
  const load = () => api('/attendance').then(setRecords).catch(showError);

  useEffect(() => {
    api('/employees').then(setEmployees).catch(showError);
    load();
  }, []);

  async function send(path, method, body) {
    try {
      const res = await api(path, method, body);
      setMessage({ type: 'success', text: res.message });
      setEditing(null);
      await load();
    } catch (e) {
      showError(e);
    }
  }

  const visible = filter ? records.filter((r) => r.attendance_date === filter) : records;

  return (
    <>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
      <AttendanceForm employees={employees} onMark={(data) => send('/attendance', 'POST', data)} />

      <section>
        <h2>Attendance Records</h2>
        <label className="filter">Filter by date
          <input type="date" value={filter} onChange={(e) => setFilter(e.target.value)} />
        </label>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {visible.map((r) =>
                editing?.id === r.id ? (
                  <tr key={r.id}>
                    <td>{r.employee_name}</td>
                    <td>
                      <input type="date" aria-label="Date" value={editing.attendance_date}
                        onChange={(e) => setEditing({ ...editing, attendance_date: e.target.value })} />
                    </td>
                    <td>
                      <select aria-label="Status" value={editing.status}
                        onChange={(e) => setEditing({ ...editing, status: e.target.value })}>
                        <option>Present</option>
                        <option>Absent</option>
                        <option>Leave</option>
                      </select>
                    </td>
                    <td className="actions">
                      <button className="primary" onClick={() => send(`/attendance/${r.id}`, 'PUT', editing)}>Save</button>
                      <button onClick={() => setEditing(null)}>Cancel</button>
                    </td>
                  </tr>
                ) : (
                  <tr key={r.id}>
                    <td>{r.employee_name}</td>
                    <td>{formatDate(r.attendance_date)}</td>
                    <td><span className={`badge ${r.status.toLowerCase()}`}>{r.status}</span></td>
                    <td><button onClick={() => setEditing(r)}>Edit</button></td>
                  </tr>
                )
              )}
              {!visible.length && <tr><td colSpan="4">No records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
