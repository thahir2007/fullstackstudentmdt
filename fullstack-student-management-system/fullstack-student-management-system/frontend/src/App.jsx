import React, { useState, useEffect, useCallback } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('ALL');

  const fetchStudents = useCallback(async () => {
    try {
      setApiError('');
      const params = new URLSearchParams();
      if (deptFilter !== 'ALL') params.set('department', deptFilter);
      if (searchQuery.trim()) params.set('search', searchQuery.trim());

      const res = await fetch(`/api/students?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to load students.');
      setStudents(data.students);
    } catch (err) {
      setApiError(err.message || 'Cannot connect to backend API. Ensure Express & MySQL are running.');
    } finally {
      setLoading(false);
    }
  }, [deptFilter, searchQuery]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleSaveStudent = async (payload) => {
    setSaving(true);
    setApiError('');
    try {
      const url = editingStudent ? `/api/students/${editingStudent.id}` : '/api/students';
      const method = editingStudent ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Operation failed.');
        return false;
      }

      setEditingStudent(null);
      await fetchStudents();
      return true;
    } catch (err) {
      setApiError('Network error while saving student record.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteStudent = async (id) => {
    setApiError('');
    try {
      const res = await fetch(`/api/students/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data.error || 'Failed to delete student.');
        return;
      }
      if (editingStudent?.id === id) setEditingStudent(null);
      await fetchStudents();
    } catch (err) {
      setApiError('Network error while deleting student.');
    }
  };

  return (
    <div className="app-wrapper">
      <header className="topbar">
        <div>
          <h1>Full Stack Student Management System</h1>
          <p>React.js + Node.js + Express.js + MySQL &bull; End-to-End CRUD & Search</p>
        </div>
        <div className="status-group">
          <span className="db-pill">MySQL Connected</span>
          <span className="stat-pill">Records: {students.length}</span>
        </div>
      </header>

      {apiError && <div className="banner-error">{apiError}</div>}

      <main className="layout-grid">
        <StudentForm
          onSave={handleSaveStudent}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
          saving={saving}
        />

        <StudentList
          students={students}
          loading={loading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          deptFilter={deptFilter}
          onDeptFilterChange={setDeptFilter}
          onEdit={(student) => setEditingStudent(student)}
          onDelete={handleDeleteStudent}
          editingId={editingStudent?.id}
        />
      </main>
    </div>
  );
}
