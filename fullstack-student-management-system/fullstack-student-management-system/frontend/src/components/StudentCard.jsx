import React from 'react';

export default function StudentCard({ student, isEditing, onEdit, onDelete }) {
  return (
    <div className={`student-item ${isEditing ? 'editing' : ''}`}>
      <div>
        <div className="student-header">
          <span className="student-name">{student.name}</span>
          <span className="badge-dept">{student.department}</span>
          <span className="badge-year">{student.year}</span>
        </div>
        <div className="student-meta">
          <div>
            <strong>Reg No:</strong> {student.reg_no} &bull; <strong>Phone:</strong> {student.phone}
          </div>
          <div>
            <strong>Email:</strong> {student.email}
          </div>
        </div>
      </div>

      <div className="actions">
        <button type="button" className="btn-sm btn-edit" onClick={() => onEdit(student)}>
          Edit
        </button>
        <button type="button" className="btn-sm btn-delete" onClick={() => onDelete(student.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
