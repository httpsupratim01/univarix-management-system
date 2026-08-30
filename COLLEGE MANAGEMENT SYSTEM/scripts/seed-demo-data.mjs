import fs from 'node:fs';
import path from 'node:path';

const storePath = path.resolve('api/data/store.json');
const store = JSON.parse(fs.readFileSync(storePath, 'utf8'));
const firstNames = ['Aarav','Aditi','Aditya','Ananya','Arjun','Avni','Diya','Ishan','Kavya','Krish','Meera','Neha','Pranav','Priya','Rahul','Riya','Rohan','Saanvi','Sahil','Tanvi','Ayan','Ira','Dev','Tara','Kabir','Nisha','Ritwik','Sneha','Yash','Zoya'];
const lastNames = ['Banerjee','Basu','Bhattacharya','Chakraborty','Das','Dutta','Ghosh','Khan','Kumar','Mitra','Mukherjee','Pal','Paul','Roy','Saha','Sen','Sharma','Singh','Verma','Gupta'];
const departments = [['CSE','B.Tech CSE Core',95000],['CSE-AI','B.Tech CSE-AI',112000],['CSE-DS','B.Tech CSE-Data Science',118000],['EE','B.Tech Electrical Engineering',76000],['ME','B.Tech Mechanical Engineering',74000],['CE','B.Tech Civil Engineering',72000],['PHD','Ph.D. Doctorate Programme',135000]];
const feeTypes = ['Tuition Fee','Semester Fee','Hostel Fee','Library Fee','Laboratory Fee','Transport Fee','Development Fee'];
const paymentMethods = ['UPI','Card','Net Banking','Cash','Cheque'];
const bloodGroups = ['A+','A-','B+','B-','AB+','O+','O-'];
const genders = ['Male','Female','Other'];
const cities = ['Kolkata','Howrah','Salt Lake','New Town','Durgapur','Siliguri'];
const students = [];
const fees = [];
for (let i = 1; i <= 200; i += 1) {
  const serial = String(1000 + i);
  const [department, course, baseFee] = departments[(i - 1) % departments.length];
  const semester = department === 'PHD' ? ((i - 1) % 6) + 1 : ((i - 1) % 8) + 1;
  const fullName = `${firstNames[(i - 1) % firstNames.length]} ${lastNames[(i * 3) % lastNames.length]}`;
  const year = 2026 - Math.floor((semester - 1) / 2);
  const totalAmount = baseFee + semester * 1500 + (i % 5) * 3500;
  const paymentPattern = i % 4;
  const paidAmount = paymentPattern === 0 ? totalAmount : paymentPattern === 1 ? 0 : Math.round(totalAmount * (paymentPattern === 2 ? 0.5 : 0.75));
  const dueAmount = totalAmount - paidAmount;
  const paymentStatus = dueAmount === 0 ? 'Paid' : paidAmount === 0 ? 'Pending' : 'Partially Paid';
  students.push({
    studentId: `STU${serial}`, fullName, email: i === 1 ? 'student@college.com' : `${fullName.toLowerCase().replaceAll(' ', '.')}${i}@tiu.edu.in`,
    phone: `98${String(70000000 + i * 137).slice(-8)}`, dateOfBirth: `${2003 + (i % 5)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
    gender: genders[i % genders.length], address: cities[i % cities.length], department, course, semester, year,
    admissionDate: `${year - 3}-08-${String((i % 20) + 1).padStart(2, '0')}`, guardianName: `${lastNames[(i + 5) % lastNames.length]} Guardian`,
    guardianPhone: `97${String(60000000 + i * 149).slice(-8)}`, bloodGroup: bloodGroups[i % bloodGroups.length], status: i % 17 === 0 ? 'Inactive' : 'Active'
  });
  fees.push({
    feeId: `FEE${serial}`, studentId: `STU${serial}`, studentName: fullName, course, semester, feeType: feeTypes[i % feeTypes.length],
    totalAmount, paidAmount, dueAmount, paymentStatus,
    paymentDate: paidAmount > 0 ? `2026-${String((i % 8) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}` : '',
    paymentMethod: paidAmount > 0 ? paymentMethods[i % paymentMethods.length] : '', transactionId: paidAmount > 0 ? `TIU-TXN-${20260000 + i}` : ''
  });
}
store.students = students;
store.fees = fees;
const subjectsByDept = (store.subjects || []).reduce((acc, subject) => {
  if (!acc[subject.department]) acc[subject.department] = [];
  acc[subject.department].push(subject);
  return acc;
}, {});
store.attendance = students.map((student, index) => {
  const subjects = subjectsByDept[student.department] || [];
  const subject = subjects[index % Math.max(subjects.length, 1)] || { subjectId: 'SUB1001', subjectName: 'General Studies' };
  return {
    attendanceId: `ATT${1001 + index}`,
    studentId: student.studentId,
    studentName: student.fullName,
    subjectId: subject.subjectId,
    subject: subject.subjectName,
    facultyId: `FAC${1001 + (index % 6)}`,
    date: `2026-08-${String(1 + (index % 28)).padStart(2, '0')}`,
    status: index % 5 === 0 ? 'Absent' : 'Present',
    course: student.course,
    semester: student.semester,
  };
});
const studentUser = store.users.find((user) => user.role === 'Student');
if (studentUser) { studentUser.name = students[0].fullName; studentUser.email = 'student@college.com'; studentUser.studentId = students[0].studentId; }
fs.writeFileSync(storePath, `${JSON.stringify(store, null, 2)}\n`);
console.log(`Seeded ${students.length} students and ${fees.length} fee records into ${storePath}`);
