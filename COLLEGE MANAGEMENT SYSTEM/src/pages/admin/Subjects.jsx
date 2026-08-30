import { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Plus, Save } from 'lucide-react';
import DataTable from '../../components/DataTable';
import Loading from '../../components/Loading';
import Modal from '../../components/Modal';
import { createRecord, deleteRecord, listRecords, updateRecord } from '../../services/api';
import { idFieldFor, titleCase } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const columns = ['subjectId', 'subjectName', 'subjectCode', 'department', 'course', 'semester', 'credits', 'faculty', 'status'];
const departmentLabels = {
  CSE: 'CSE Core',
  'CSE-AI': 'CSE AI',
  'CSE-DS': 'CSE Data Science',
  EE: 'Electrical',
  ME: 'Mechanical',
  CE: 'Civil',
  PHD: 'Doctorate',
};

export default function Subjects() {
  const { setNotice } = useAuth();
  const [rows, setRows] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [editing, setEditing] = useState(null);
  const empty = useMemo(() => Object.fromEntries(columns.map((col) => [col, ''])), []);

  async function load() {
    const { data } = await listRecords('subjects');
    setRows(data.data);
  }

  useEffect(() => { load(); }, []);

  const departmentCounts = useMemo(() => {
    if (!rows) return {};
    return rows.reduce((acc, subject) => {
      acc[subject.department] = (acc[subject.department] || 0) + 1;
      return acc;
    }, {});
  }, [rows]);

  const departments = useMemo(() => {
    const preferred = ['CSE', 'CSE-AI', 'CSE-DS', 'EE', 'ME', 'CE', 'PHD'];
    const present = Object.keys(departmentCounts);
    return preferred.filter((dept) => present.includes(dept)).concat(present.filter((dept) => !preferred.includes(dept)).sort());
  }, [departmentCounts]);

  const filteredRows = useMemo(() => {
    if (!rows) return [];
    return selectedDepartment === 'All' ? rows : rows.filter((subject) => subject.department === selectedDepartment);
  }, [rows, selectedDepartment]);

  if (!rows) return <Loading />;

  async function save(e) {
    e.preventDefault();
    const idField = idFieldFor('subjects');
    if (editing[idField]) await updateRecord('subjects', editing[idField], editing);
    else await createRecord('subjects', editing);
    setEditing(null);
    setNotice('Subject saved successfully');
    load();
  }

  async function remove(row) {
    if (!confirm('Delete this subject record?')) return;
    await deleteRecord('subjects', row[idFieldFor('subjects')]);
    setNotice('Subject deleted successfully');
    load();
  }

  return (
    <section className="page subjects-page">
      <header className="page-head row-head subjects-head">
        <div>
          <span className="page-eyebrow"><BookOpenCheck size={17} /> Department subject catalog</span>
          <h1>Subjects</h1>
          <p>Select a department to view its semester-wise subjects, faculty assignment, credits, and status.</p>
        </div>
        <button className="primary compact" onClick={() => setEditing({ ...empty, department: selectedDepartment === 'All' ? '' : selectedDepartment })}><Plus size={17} /> Add Subject</button>
      </header>

      <div className="subject-filter-panel">
        <div className="subject-filter-top">
          <div>
            <strong>Choose Department</strong>
            <span>{filteredRows.length} subjects showing from {selectedDepartment === 'All' ? 'all departments' : (departmentLabels[selectedDepartment] || selectedDepartment)}</span>
          </div>
          <select className="department-select" value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
            <option value="All">All Departments</option>
            {departments.map((dept) => <option key={dept} value={dept}>{departmentLabels[dept] || dept}</option>)}
          </select>
        </div>
        <div className="department-bar">
          <button className={selectedDepartment === 'All' ? 'active' : ''} onClick={() => setSelectedDepartment('All')}>All <span>{rows.length}</span></button>
          {departments.map((dept) => (
            <button key={dept} className={selectedDepartment === dept ? 'active' : ''} onClick={() => setSelectedDepartment(dept)}>
              {departmentLabels[dept] || dept} <span>{departmentCounts[dept]}</span>
            </button>
          ))}
        </div>
      </div>

      <DataTable rows={filteredRows} columns={columns} onEdit={setEditing} onDelete={remove} />

      {editing && (
        <Modal title={(editing[idFieldFor('subjects')] ? 'Edit' : 'Add') + ' Subject'} onClose={() => setEditing(null)}>
          <form className="form-grid" onSubmit={save}>
            {columns.map((col) => (
              <label key={col}>{titleCase(col)}<input value={editing[col] ?? ''} onChange={(e) => setEditing({ ...editing, [col]: e.target.value })} /></label>
            ))}
            <button className="primary"><Save size={17} /> Save Subject</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
