import React from 'react';

export default function EmployeeCard({ emp, onEdit, onDelete }) {
  return (
    <div className="card employee-card">
      <div className="left">
        <div className="name">{emp.name}</div>
        <div className="role">{emp.role}</div>
        <div className="email">{emp.email}</div>
      </div>
      <div className="right">
        <div className="salary">${Number(emp.salary).toLocaleString()}</div>
        <div className="actions">
          <button onClick={() => onEdit(emp)}>Edit</button>
          <button className="danger" onClick={() => onDelete(emp._id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
