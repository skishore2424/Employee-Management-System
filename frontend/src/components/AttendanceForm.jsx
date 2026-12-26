import { useState } from 'react';
import { today } from '../api.js';

export default function AttendanceForm({ employees, onMark }) {
  const [employeeId, setEmployeeId] = useState('');
  const [date, setDate] = useState(today());

  function mark(e) {
    e.preventDefault();
    const status = e.nativeEvent.submitter.value;
    onMark({ employee_id: Number(employeeId), attendance_date: date, status });
  }

  return (
    <section>
      <h2>Mark Attendance</h2>
      <form onSubmit={mark}>
        <label>Select Employee
          <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} required>
            <option value="">Select</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>{emp.name} (#{emp.id})</option>
            ))}
          </select>
        </label>
        <label>Attendance Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <div className="actions">
          <button className="present" value="Present">Mark Present</button>
          <button className="absent" value="Absent">Mark Absent</button>
          <button className="leave" value="Leave">Mark Leave</button>
        </div>
      </form>
    </section>
  );
}
