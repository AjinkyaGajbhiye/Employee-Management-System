import React, { useEffect, useState } from 'react';

export default function EmployeeForm({ onSave, initial = null, submitLabel = 'Save' }) {
  const [form, setForm] = useState({
    name: '',
    role: '',
    email: '',
    salary: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initial) {
      setForm({ name: initial.name || '', role: initial.role || '', email: initial.email || '', salary: initial.salary || '' });
    } else {
      setForm({ name: '', role: '', email: '', salary: '' });
    }
  }, [initial]);

  function validate() {
    const e = {};
    if (!form.name || form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.role || form.role.trim().length === 0) e.role = 'Role is required';
    if (!form.email || !/.+@.+\..+/.test(form.email)) e.email = 'Valid email required';
    if (form.salary === '' || isNaN(Number(form.salary)) || Number(form.salary) < 0) e.salary = 'Salary must be a positive number';
    return e;
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length === 0) {
      try {
        await onSave({ name: form.name.trim(), role: form.role.trim(), email: form.email.trim(), salary: Number(form.salary) });
        setForm({ name: '', role: '', email: '', salary: '' });
      } catch (err) {
        setErrors({ form: err.message || 'Save failed' });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card form">
      {errors.form && <div className="error">{errors.form}</div>}
      <label>Name</label>
      <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      {errors.name && <div className="error">{errors.name}</div>}

      <label>Role</label>
      <input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} />
      {errors.role && <div className="error">{errors.role}</div>}

      <label>Email</label>
      <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
      {errors.email && <div className="error">{errors.email}</div>}

      <label>Salary</label>
      <input value={form.salary} onChange={e => setForm({ ...form, salary: e.target.value })} />
      {errors.salary && <div className="error">{errors.salary}</div>}

      <div style={{ marginTop: 12 }}>
        <button type="submit">{submitLabel}</button>
      </div>
    </form>
  );
}
