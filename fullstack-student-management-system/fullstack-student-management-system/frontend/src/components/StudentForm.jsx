import React, { useState, useEffect } from 'react';

const INITIAL_FORM = {
  name: '',
  reg_no: '',
  email: '',
  department: 'CSE (AI & ML)',
  year: 'III Year',
  phone: '',
};

export default function StudentForm({ onSave, editingStudent, onCancelEdit, saving }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        reg_no: editingStudent.reg_no,
        email: editingStudent.email,
        department: editingStudent.department,
        year: editingStudent.year,
        phone: editingStudent.phone,
      });
      setErrors({});
    } else {
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  }, [editingStudent]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Full name is required (at least 2 characters).';
    }
    if (!formData.reg_no.trim()) {
      newErrors.reg_no = 'Register number is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!/^[0-9]{10}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const success = await onSave(formData);
    if (success && !editingStudent) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <div className="card-box">
      <h2>{editingStudent ? 'Update Student Record' : 'Register New Student'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Mohammed Thahir" />
          {errors.name && <div className="field-error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="reg_no">Register Number *</label>
          <input id="reg_no" name="reg_no" value={formData.reg_no} onChange={handleChange} placeholder="110124205042" />
          {errors.reg_no && <div className="field-error">{errors.reg_no}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="student@college.edu" />
          {errors.email && <div className="field-error">{errors.email}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <select id="department" name="department" value={formData.department} onChange={handleChange}>
            <option value="CSE (AI & ML)">CSE (AI & ML)</option>
            <option value="Computer Science (CSE)">Computer Science (CSE)</option>
            <option value="Information Technology (IT)">Information Technology (IT)</option>
            <option value="AI & Data Science">AI & Data Science</option>
            <option value="Electronics (ECE)">Electronics (ECE)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="year">Academic Year</label>
          <select id="year" name="year" value={formData.year} onChange={handleChange}>
            <option value="I Year">I Year</option>
            <option value="II Year">II Year</option>
            <option value="III Year">III Year</option>
            <option value="IV Year">IV Year</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="phone">Mobile Number *</label>
          <input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit mobile number" />
          {errors.phone && <div className="field-error">{errors.phone}</div>}
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : editingStudent ? 'Save Changes' : 'Register Student'}
          </button>
          {editingStudent && (
            <button type="button" className="btn btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
