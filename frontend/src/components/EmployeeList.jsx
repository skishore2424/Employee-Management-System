export default function EmployeeList({ employees, onEdit, onDelete }) {
  return (
    <section>
      <h2>Employees</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Department</th><th>Salary</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.age}</td>
                <td>{emp.gender}</td>
                <td>{emp.department}</td>
                <td>{Number(emp.salary).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                <td className="actions">
                  <button onClick={() => { onEdit(emp); window.scrollTo(0, 0); }}>Edit</button>
                  <button className="danger" onClick={() => onDelete(emp)}>Delete</button>
                </td>
              </tr>
            ))}
            {!employees.length && <tr><td colSpan="7">No employees yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </section>
  );
}
