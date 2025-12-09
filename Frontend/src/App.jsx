import React, { useEffect, useState } from 'react';
import { fetchEmployees, createEmployee, updateEmployee, deleteEmployee } from './api';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';


export default function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(payload) {
    const saved = await createEmployee(payload);
    setEmployees(prev => [saved, ...prev]);
    return saved;
  }

  async function handleUpdate(id, payload) {
    const updated = await updateEmployee(id, payload);
    setEmployees(prev => prev.map(e => (e._id === updated._id ? updated : e)));
    setEditing(null);
    return updated;
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this employee?')) return;
    await deleteEmployee(id);
    setEmployees(prev => prev.filter(e => e._id !== id));
  }

  async function handleSave(payload) {
    if (editing) {
      return handleUpdate(editing._id, payload);
    } else {
      return handleCreate(payload);
    }
  }

  return (
    <div className="container">
      <header><h1>Employee Management</h1></header>

      <main>
        <section className="left-col">
          <h2>{editing ? 'Edit Employee' : 'Add Employee'}</h2>
          <EmployeeForm
            key={editing ? editing._id : 'new'}
            initial={editing ? editing : undefined}
            submitLabel={editing ? 'Update' : 'Save'}
            onSave={handleSave}
          />
        </section>

        <section className="right-col">
          <h2>Employees</h2>
          {loading && <div>Loading...</div>}
          {error && <div className="error">{error}</div>}
          <EmployeeList employees={employees} onEdit={(e) => setEditing(e)} onDelete={handleDelete} />
        </section>
      </main>

      <footer><small>Built with MERN</small></footer>
    </div>
  );
}
