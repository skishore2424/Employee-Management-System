import { useEffect, useState } from 'react';
import { api } from '../api.js';
import EmployeeForm from '../components/EmployeeForm.jsx';
import EmployeeList from '../components/EmployeeList.jsx';

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState(null);

  const showError = (e) => setMessage({ type: 'error', text: e.message });
  const load = () => api('/employees').then(setEmployees).catch(showError);

  useEffect(() => { load(); }, []);

  // Returns true on success so the form knows it can reset
  async function save(data) {
    try {
      const res = editing
        ? await api(`/employees/${editing.id}`, 'PUT', data)
        : await api('/employees', 'POST', data);
      setMessage({ type: 'success', text: editing ? res.message : `${res.message} with ID ${res.id}` });
      setEditing(null);
      await load();
      return true;
    } catch (e) {
      showError(e);
      return false;
    }
  }

  async function remove(emp) {
    if (!window.confirm(`Delete ${emp.name}? Their attendance records will also be deleted.`)) return;
    try {
      const res = await api(`/employees/${emp.id}`, 'DELETE');
      if (editing?.id === emp.id) setEditing(null);
      setMessage({ type: 'success', text: res.message });
      await load();
    } catch (e) {
      showError(e);
    }
  }

  return (
    <>
      {message && <p className={`message ${message.type}`}>{message.text}</p>}
      <EmployeeForm key={editing?.id ?? 'new'} employee={editing} onSave={save} onCancel={() => setEditing(null)} />
      <EmployeeList employees={employees} onEdit={setEditing} onDelete={remove} />
    </>
  );
}
