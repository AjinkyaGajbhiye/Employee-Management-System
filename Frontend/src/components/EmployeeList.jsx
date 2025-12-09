import React from 'react';
import EmployeeCard from "./EmployeeCard.jsx";


export default function EmployeeList({ employees, onEdit, onDelete }) {
  if (!employees || employees.length === 0) return <div className="empty">No employees yet.</div>;
  return (
    <div className="list">
      {employees.map(emp => (
        <EmployeeCard key={emp._id} emp={emp} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
