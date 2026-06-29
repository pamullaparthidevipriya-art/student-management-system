import React, { useState } from 'react';
import './App.css';

export default function App() {
  // --- STATE MANAGEMENT ---
  const [students, setStudents] = useState([
    { rollNo: '101', name: 'Alice Smith', marks: 85 },
    { rollNo: '102', name: 'Bob Jones', marks: 92 },
  ]);
  
  const [formData, setFormData] = useState({ rollNo: '', name: '', marks: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  // --- DERIVED METRICS (Dashboard Logic) ---
  const totalStudents = students.length;
  
  const avgMarks = totalStudents 
    ? (students.reduce((sum, s) => sum + Number(s.marks), 0) / totalStudents).toFixed(1) 
    : 0;

  const highestScorer = totalStudents 
    ? students.reduce((max, s) => Number(s.marks) > Number(max.marks) ? s : max, students[0])
    : null;

  // --- EVENT HANDLERS ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddStudent = (e) => {
    e.preventDefault();
    const { rollNo, name, marks } = formData;

    // Validation
    if (!rollNo.trim() || !name.trim() || !marks.trim()) {
      setError('All fields are required!');
      return;
    }
    if (students.some(s => s.rollNo === rollNo.trim())) {
      setError('A student with this Roll Number already exists!');
      return;
    }
    if (isNaN(marks) || marks < 0 || marks > 100) {
      setError('Marks must be a number between 0 and 100.');
      return;
    }

    // Success - Update State
    setStudents([...students, { rollNo: rollNo.trim(), name: name.trim(), marks: Number(marks) }]);
    setFormData({ rollNo: '', name: '', marks: '' }); // Clear fields
    setError('');
  };

  const handleDeleteStudent = (rollNo) => {
    if (window.confirm(`Are you sure you want to delete Roll No: ${rollNo}?`)) {
      setStudents(students.filter((student) => student.rollNo !== rollNo));
    }
  };

  // --- FILTER LOGIC (Live Search) ---
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.rollNo.includes(searchQuery)
  );

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <h1>🎓 Student Management System</h1>
      </header>

      {/* Analytics Dashboard */}
      <div className="dashboard-container">
        <div className="card total-card">
          <h3>Total Students</h3>
          <p className="metric">{totalStudents}</p>
        </div>
        <div className="card avg-card">
          <h3>Average Marks</h3>
          <p className="metric">{avgMarks}%</p>
        </div>
        <div className="card top-card">
          <h3>Top Performer</h3>
          <p className="metric">
            {highestScorer ? `${highestScorer.name} (${highestScorer.marks})` : 'N/A'}
          </p>
        </div>
      </div>

      {/* Interactive Live Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Search students by name or roll number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-bar"
        />
      </div>

      {/* Main Panel Split */}
      <div className="main-layout">
        
        {/* Left Side: Form Input */}
        <div className="form-panel">
          <form onSubmit={handleAddStudent} className="student-form">
            <h3>Add New Student</h3>
            {error && <p className="error-message">{error}</p>}
            
            <input 
              type="text" 
              name="rollNo" 
              placeholder="Roll Number" 
              value={formData.rollNo} 
              onChange={handleInputChange} 
              className="form-input" 
            />
            <input 
              type="text" 
              name="name" 
              placeholder="Student Name" 
              value={formData.name} 
              onChange={handleInputChange} 
              className="form-input" 
            />
            <input 
              type="number" 
              name="marks" 
              placeholder="Marks (0-100)" 
              value={formData.marks} 
              onChange={handleInputChange} 
              className="form-input" 
            />
            
            <button type="submit" className="submit-btn">Add Student</button>
          </form>
        </div>

        {/* Right Side: Data Records */}
        <div className="list-panel">
          <h3>Student Records</h3>
          {filteredStudents.length === 0 ? (
            <p className="no-records">No matching student records found.</p>
          ) : (
            <table className="student-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Name</th>
                  <th>Marks</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.rollNo}>
                    <td>{student.rollNo}</td>
                    <td>{student.name}</td>
                    <td>{student.marks}</td>
                    <td>
                      <button 
                        onClick={() => handleDeleteStudent(student.rollNo)} 
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}