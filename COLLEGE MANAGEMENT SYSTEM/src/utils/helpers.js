export const currency = (value) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value || 0);

export const titleCase = (value) =>
  String(value || '').replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

export const idFieldFor = (module) => ({
  students: 'studentId',
  faculty: 'facultyId',
  departments: 'departmentId',
  courses: 'courseId',
  subjects: 'subjectId',
  attendance: 'attendanceId',
  timetable: 'timetableId',
  exams: 'examId',
  results: 'resultId',
  fees: 'feeId',
  assignments: 'assignmentId',
  materials: 'materialId',
  notices: 'noticeId',
  events: 'eventId',
})[module] || 'id';
