import { useState } from 'react';

const EMPTY = { name: '', age: '', gender: '', department: '', salary: '' };

export default function EmployeeForm({ employee, onSave, onCancel }) {
  const [form, setForm] = useState(employee ?? EMPTY);
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    const ok = await onSave(form);
    setSaving(false);
    if (ok && !employee) setForm(EMPTY);
  }

  return (
    <section>
      <h2>{employee ? `Edit Employee #${employee.id}` : 'Add Employee'}</h2>
      <form onSubmit={submit}>
        <label>Employee ID
          <input value={employee?.id ?? 'Automatic'} disabled />
        </label>
        <label>Employee Name
          <input name="name" value={form.name} onChange={change} maxLength="100" required />
        </label>
        <label>Age
          <input name="age" type="number" min="18" max="100" value={form.age} onChange={change} required />
        </label>
        <label>Gender
          <select name="gender" value={form.gender} onChange={change} required>
            <option value="">Select</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
        </label>
        <label>Department
          <input name="department" value={form.department} onChange={change} maxLength="100" required />
        </label>
        <label>Salary
          <input name="salary" type="number" min="0" max="99999999.99" step="0.01" value={form.salary} onChange={change} required />
        </label>
        <div className="actions">
          <button className="primary" disabled={saving}>{employee ? 'Update' : 'Add Employee'}</button>
          {employee && <button type="button" onClick={onCancel}>Cancel</button>}
        </div>
      </form>
    </section>
  );
}
