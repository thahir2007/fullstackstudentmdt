import React from 'react';
import StudentCard from './StudentCard.jsx';

export default function StudentList({
  students,
  loading,
  searchQuery,
  onSearchChange,
  deptFilter,
  onDeptFilterChange,
  onEdit,
  onDelete,
  editingId,
}) {
  return (
    <div className="card-box">
      <h2>MySQL Student Directory ({students.length})</h2>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search MySQL records by name, reg no, or email..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <select value={deptFilter} onChange={(e) => onDeptFilterChange(e.target.value)}>
          <option value="ALL">All Departments</option>
          <option value="CSE (AI & ML)">CSE (AI & ML)</option>
          <option value="Computer Science (CSE)">Computer Science (CSE)</option>
          <option value="Information Technology (IT)">Information Technology (IT)</option>
          <option value="AI & Data Science">AI & Data Science</option>
          <option value="Electronics (ECE)">Electronics (ECE)</option>
        </select>
      </div>

      {loading ? (
        <div className="empty-state">Loading records from MySQL...</div>
      ) : students.length === 0 ? (
        <div className="empty-state">No student records found in the database.</div>
      ) : (
        <div className="student-list">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              isEditing={student.id === editingId}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
