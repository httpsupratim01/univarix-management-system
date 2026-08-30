import { useEffect, useMemo, useState } from 'react';
import { Camera, Save, Trash2, UserRound } from 'lucide-react';
import Loading from '../../components/Loading';
import { useAuth } from '../../context/AuthContext';
import { listRecords, updateRecord } from '../../services/api';
import { titleCase } from '../../utils/helpers';

const editableFields = ['fullName', 'email', 'phone', 'dateOfBirth', 'gender', 'address', 'guardianName', 'guardianPhone', 'bloodGroup'];
const academicFields = ['studentId', 'department', 'course', 'semester', 'year', 'admissionDate', 'status'];

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function Profile() {
  const { user, setNotice } = useAuth();
  const [student, setStudent] = useState(null);
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    listRecords('students').then((res) => {
      const matchedStudent = res.data.data.find((record) => record.studentId === user?.studentId);
      const selected = matchedStudent || res.data.data[0];
      setStudent(selected);
      setForm(selected);
    });
  }, [user?.studentId]);

  const completion = useMemo(() => {
    if (!form) return 0;
    const filled = editableFields.filter((field) => String(form[field] || '').trim()).length + (form.profilePhoto ? 1 : 0);
    return Math.round((filled / (editableFields.length + 1)) * 100);
  }, [form]);

  if (!student || !form) return <Loading />;

  async function uploadPhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice('Please select an image file');
      return;
    }
    const image = await readFileAsDataUrl(file);
    setForm((current) => ({ ...current, profilePhoto: image }));
  }

  async function saveProfile(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateRecord('students', form.studentId, form);
      setStudent(form);
      setNotice('Profile updated successfully');
    } finally {
      setSaving(false);
    }
  }

  function removePhoto() {
    setForm((current) => ({ ...current, profilePhoto: '' }));
    setNotice('Profile picture removed. Click Save Profile to keep this change.');
  }

  return (
    <section className="page student-profile-page">
      <header className="page-head profile-hero-head">
        <div>
          <span className="page-eyebrow"><UserRound size={17} /> Student self service</span>
          <h1>My Profile</h1>
          <p>Edit your personal details and manage your profile picture. Academic fields are shown for reference.</p>
        </div>
        <div className="profile-completion"><strong>{completion}%</strong><span>Profile complete</span></div>
      </header>

      <form className="student-profile-layout" onSubmit={saveProfile}>
        <aside className="profile-photo-card">
          <div className="profile-photo-preview">
            {form.profilePhoto ? <img src={form.profilePhoto} alt={form.fullName} /> : <span>{form.fullName?.slice(0, 1)}</span>}
          </div>
          <h2>{form.fullName}</h2>
          <p>{form.studentId} · {form.department} · Semester {form.semester}</p>
          <div className="photo-actions">
            <label className="photo-upload"><Camera size={17} /> Add / Change Photo<input type="file" accept="image/*" onChange={uploadPhoto} /></label>
            {form.profilePhoto && <button type="button" className="soft-danger" onClick={removePhoto}><Trash2 size={17} /> Delete Photo</button>}
          </div>
        </aside>

        <section className="profile-edit-card">
          <div className="section-title"><h2>Editable Information</h2><span>Student can update these details</span></div>
          <div className="form-grid profile-form-grid">
            {editableFields.map((field) => (
              <label key={field}>{titleCase(field)}<input value={form[field] ?? ''} onChange={(e) => setForm({ ...form, [field]: e.target.value })} /></label>
            ))}
          </div>
          <div className="section-title academic-title"><h2>Academic Information</h2><span>Managed by Admin</span></div>
          <div className="academic-grid">
            {academicFields.map((field) => <p key={field}><span>{titleCase(field)}</span><strong>{String(form[field] ?? '-')}</strong></p>)}
          </div>
          <button className="primary profile-save" disabled={saving}><Save size={17} /> {saving ? 'Saving...' : 'Save Profile'}</button>
        </section>
      </form>
    </section>
  );
}
