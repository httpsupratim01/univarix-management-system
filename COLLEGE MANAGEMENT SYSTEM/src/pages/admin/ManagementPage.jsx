import { useEffect, useMemo, useState } from 'react';
import { Plus, Save } from 'lucide-react';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';
import Loading from '../../components/Loading';
import { createRecord, deleteRecord, listRecords, updateRecord } from '../../services/api';
import { idFieldFor, titleCase } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const schemas = {
  students: ['studentId', 'fullName', 'email', 'phone', 'department', 'course', 'semester', 'year', 'status'],
  faculty: ['facultyId', 'name', 'email', 'phone', 'department', 'designation', 'qualification', 'specialization', 'status'],
  departments: ['departmentId', 'departmentName', 'departmentCode', 'headOfDepartment', 'contactEmail', 'status'],
  courses: ['courseId', 'courseName', 'courseCode', 'department', 'duration', 'totalSemesters', 'status'],
  subjects: ['subjectId', 'subjectName', 'subjectCode', 'department', 'course', 'semester', 'credits', 'faculty', 'status'],
  attendance: ['attendanceId', 'studentId', 'studentName', 'subject', 'date', 'status', 'course', 'semester'],
  timetable: ['timetableId', 'day', 'time', 'subject', 'faculty', 'course', 'semester', 'roomNumber'],
  exams: ['examId', 'examName', 'course', 'semester', 'subject', 'examDate', 'startTime', 'endTime', 'room', 'totalMarks'],
  results: ['resultId', 'studentId', 'student', 'subject', 'internalMarks', 'theoryMarks', 'practicalMarks', 'totalMarks', 'grade', 'resultStatus'],
  fees: ['feeId', 'studentId', 'studentName', 'course', 'semester', 'feeType', 'totalAmount', 'paidAmount', 'dueAmount', 'paymentStatus'],
  assignments: ['assignmentId', 'title', 'subject', 'faculty', 'course', 'semester', 'dueDate', 'status'],
  materials: ['materialId', 'title', 'subject', 'course', 'semester', 'uploadedBy', 'file', 'uploadDate'],
  notices: ['noticeId', 'title', 'category', 'publishedBy', 'publishDate', 'expiryDate', 'status'],
  events: ['eventId', 'eventName', 'eventDate', 'startTime', 'endTime', 'venue', 'organizer', 'status'],
};

export default function ManagementPage({ module, title, canWrite = true }) {
  const { setNotice } = useAuth();
  const [rows, setRows] = useState(null);
  const [editing, setEditing] = useState(null);
  const columns = schemas[module];
  const empty = useMemo(() => Object.fromEntries(columns.map((col) => [col, ''])), [columns]);

  async function load() {
    const { data } = await listRecords(module);
    setRows(data.data);
  }
  useEffect(() => { load(); }, [module]);
  if (!rows) return <Loading />;

  async function save(e) {
    e.preventDefault();
    const idField = idFieldFor(module);
    if (editing[idField]) await updateRecord(module, editing[idField], editing);
    else await createRecord(module, editing);
    setEditing(null);
    setNotice(`${title} saved successfully`);
    load();
  }

  async function remove(row) {
    if (!confirm(`Delete ${title} record?`)) return;
    await deleteRecord(module, row[idFieldFor(module)]);
    setNotice(`${title} deleted successfully`);
    load();
  }

  return (
    <section className="page">
      <header className="page-head row-head">
        <div><h1>{title}</h1><p>Search, filter, review, and maintain {title.toLowerCase()} records.</p></div>
        {canWrite && <button className="primary compact" onClick={() => setEditing(empty)}><Plus size={17} /> Add</button>}
      </header>
      <DataTable rows={rows} columns={columns} onEdit={canWrite ? setEditing : null} onDelete={canWrite ? remove : null} />
      {editing && (
        <Modal title={`${editing[idFieldFor(module)] ? 'Edit' : 'Add'} ${title}`} onClose={() => setEditing(null)}>
          <form className="form-grid" onSubmit={save}>
            {columns.map((col) => (
              <label key={col}>{titleCase(col)}<input value={editing[col] ?? ''} onChange={(e) => setEditing({ ...editing, [col]: e.target.value })} /></label>
            ))}
            <button className="primary"><Save size={17} /> Save</button>
          </form>
        </Modal>
      )}
    </section>
  );
}
