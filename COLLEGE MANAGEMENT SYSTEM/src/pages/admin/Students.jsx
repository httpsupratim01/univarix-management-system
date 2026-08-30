import { useEffect, useMemo, useState } from 'react';
import { Camera, GraduationCap, Plus, Save, Trash2 } from 'lucide-react';
import DataTable from '../../components/DataTable';
import Loading from '../../components/Loading';
import Modal from '../../components/Modal';
import { createRecord, deleteRecord, listRecords, updateRecord } from '../../services/api';
import { idFieldFor, titleCase } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const columns = ['studentId', 'fullName', 'email', 'phone', 'department', 'course', 'semester', 'year', 'status'];
const fields = ['studentId', 'fullName', 'email', 'phone', 'dateOfBirth', 'gender', 'address', 'department', 'course', 'semester', 'year', 'admissionDate', 'guardianName', 'guardianPhone', 'bloodGroup', 'status'];

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Students() {
  const { setNotice } = useAuth();
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);
  const empty = useMemo(() => Object.fromEntries([...fields, 'profilePhoto'].map((field) => [field, ''])), []);

  async function load() {
    const { data } = await listRecords('students');
    setRows(data.data);
  }

  useEffect(() => { load(); }, []);
  if (!rows) return <Loading />;

  const activeStudents = rows.filter((student) => student.status === 'Active').length;
  const departments = new Set(rows.map((student) => student.department)).size;
  const withPhoto = rows.filter((student) => student.profilePhoto).length;

  async function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice('Please select an image file');
      return;
    }
    const image = await readFileAsDataUrl(file);
    setEditing((current) => ({ ...current, profilePhoto: image }));
  }

  async function save(e) {
    e.preventDefault();
    const idField = idFieldFor('students');
    if (editing[idField]) await updateRecord('students', editing[idField], editing);
    else await createRecord('students', editing);
    setEditing(null);
    setNotice('Student saved successfully');
    load();
  }

  async function remove(row) {
    if (!confirm('Delete this student record?')) return;
    await deleteRecord('students', row[idFieldFor('students')]);
    setNotice('Student deleted successfully');
    load();
  }

  return (
    <section className="page students-page">
      <header className="page-head row-head">
        <div>
          <span className="page-eyebrow"><GraduationCap size={17} /> Student management</span>
          <h1>Students</h1>
          <p>Manage student records, academic details, guardian information, and profile photos.</p>
        </div>
        <button className="primary compact" onClick={() => setEditing(empty)}><Plus size={17} /> Add Student</button>
      </header>

      <div className="student-summary-grid">
        <div><strong>{rows.length}</strong><span>Total Students</span></div>
        <div><strong>{activeStudents}</strong><span>Active Students</span></div>
        <div><strong>{departments}</strong><span>Departments</span></div>
        <div><strong>{withPhoto}</strong><span>Profile Photos</span></div>
      </div>

      <DataTable rows={rows} columns={columns} onEdit={setEditing} onDelete={remove} />

      {editing && (
        <Modal title={(editing[idFieldFor('students')] ? 'Edit' : 'Add') + ' Student'} onClose={() => setEditing(null)}>
          <form className="student-admin-form" onSubmit={save}>
            <aside className="profile-photo-card compact-photo-card">
              <div className="profile-photo-preview small-preview">
                {editing.profilePhoto ? <img src={editing.profilePhoto} alt={editing.fullName || 'Student'} /> : <span>{editing.fullName?.slice(0, 1) || 'S'}</span>}
              </div>
              <label className="photo-upload"><Camera size={17} /> Add / Change Photo<input type="file" accept="image/*" onChange={uploadPhoto} /></label>
              {editing.profilePhoto && <button type="button" className="soft-danger" onClick={() => setEditing({ ...editing, profilePhoto: '' })}><Trash2 size={17} /> Delete Photo</button>}
            </aside>
            <div className="form-grid student-fields-grid">
              {fields.map((field) => (
                <label key={field}>{titleCase(field)}<input value={editing[field] ?? ''} onChange={(e) => setEditing({ ...editing, [field]: e.target.value })} /></label>
              ))}
              <button className="primary"><Save size={17} /> Save Student</button>
            </div>
          </form>
        </Modal>
      )}
    </section>
  );
}
