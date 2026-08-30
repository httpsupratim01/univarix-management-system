import json
from django.contrib.auth.hashers import check_password
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .auth import current_user_payload, make_token
from .models import CollegeRecord, UserAccount

ID_FIELDS = {
    'students': 'studentId',
    'faculty': 'facultyId',
    'departments': 'departmentId',
    'courses': 'courseId',
    'subjects': 'subjectId',
    'attendance': 'attendanceId',
    'timetable': 'timetableId',
    'exams': 'examId',
    'results': 'resultId',
    'fees': 'feeId',
    'assignments': 'assignmentId',
    'materials': 'materialId',
    'notices': 'noticeId',
    'events': 'eventId',
    'submissions': 'submissionId',
}
READ_ROLES = ['Admin', 'Faculty', 'Student']
WRITE_ROLES = ['Admin']
FACULTY_WRITE = ['Admin', 'Faculty']


def response(success, message, data=None, status=200):
    return JsonResponse({'success': success, 'message': message, 'data': data}, status=status)


def body(request):
    try:
        return json.loads(request.body.decode() or '{}')
    except json.JSONDecodeError:
        return {}


def require_auth(request, roles=None):
    user = current_user_payload(request)
    if not user:
        return None, response(False, 'Unauthorized request', None, 401)
    if roles and user.get('role') not in roles:
        return None, response(False, 'Forbidden for this role', None, 403)
    return user, None


def id_field(module):
    return ID_FIELDS.get(module, 'id')


def write_roles_for(module):
    if module in ['attendance', 'assignments', 'materials', 'results', 'exams', 'notices']:
        return FACULTY_WRITE
    if module == 'students':
        return ['Admin', 'Student']
    return WRITE_ROLES


def list_module(module, params=None):
    qs = CollegeRecord.objects.filter(module=module).order_by('record_id')
    rows = [record.as_dict() for record in qs]
    params = params or {}
    for key, value in params.items():
        if value in ['', None] or key in ['id', '_']:
            continue
        rows = [row for row in rows if str(value).lower() in str(row.get(key, '')).lower()]
    return rows


@csrf_exempt
def login_view(request):
    if request.method == 'OPTIONS':
        return response(True, 'OK')
    if request.method != 'POST':
        return response(False, 'Method not allowed', None, 405)
    data = body(request)
    username = (data.get('email') or data.get('username') or '').strip().lower()
    password = data.get('password') or ''
    role = data.get('role') or ''
    try:
        user = UserAccount.objects.get(username=username, role=role, status='Active')
    except UserAccount.DoesNotExist:
        return response(False, 'Invalid credentials', None, 401)
    if not check_password(password, user.password_hash):
        return response(False, 'Invalid credentials', None, 401)
    return response(True, 'Login successful', {'user': user.as_dict(), 'token': make_token(user)})


@csrf_exempt
def logout_view(request):
    return response(True, 'Logout successful')


@csrf_exempt
def profile_view(request):
    user_payload, error = require_auth(request)
    if error:
        return error
    try:
        user = UserAccount.objects.get(code=user_payload['id'])
    except UserAccount.DoesNotExist:
        return response(False, 'Profile not found', None, 404)
    return response(True, 'Profile fetched successfully', user.as_dict())


@csrf_exempt
def dashboard_view(request):
    _, error = require_auth(request, READ_ROLES)
    if error:
        return error
    students = list_module('students')
    faculty = list_module('faculty')
    departments = list_module('departments')
    courses = list_module('courses')
    subjects = list_module('subjects')
    attendance = list_module('attendance')
    exams = list_module('exams')
    fees = list_module('fees')
    present = len([row for row in attendance if row.get('status') == 'Present'])
    pending_fees = sum(float(row.get('dueAmount') or 0) for row in fees)
    stats = {
        'totalStudents': len(students),
        'totalFaculty': len(faculty),
        'totalDepartments': len(departments),
        'totalCourses': len(courses),
        'totalSubjects': len(subjects),
        'todaysAttendance': round((present / len(attendance)) * 100) if attendance else 0,
        'pendingFees': pending_fees,
        'upcomingExams': len(exams),
    }
    charts = {
        'enrollment': [{'month': m, 'students': v} for m, v in [('Apr', 18), ('May', 24), ('Jun', 32), ('Jul', 46), ('Aug', len(students))]],
        'departments': [{'name': dept.get('departmentCode'), 'students': len([s for s in students if s.get('department') == dept.get('departmentCode')])} for dept in departments],
        'fees': [{'name': 'Collected', 'value': sum(float(f.get('paidAmount') or 0) for f in fees)}, {'name': 'Pending', 'value': pending_fees}],
        'grades': [{'grade': 'A+', 'count': 3}, {'grade': 'A', 'count': 8}, {'grade': 'B+', 'count': 6}, {'grade': 'B', 'count': 4}],
    }
    activity = ['New Student Registered', 'Fee Payment Received', 'Exam Result Published', 'New Notice Published']
    return response(True, 'Dashboard fetched successfully', {'stats': stats, 'charts': charts, 'activity': activity})


@csrf_exempt
def collection_view(request, module, action='read'):
    if module == 'reports':
        return report_view(request, action)
    if module not in ID_FIELDS:
        return response(False, 'Unknown module', None, 404)
    method = request.method
    roles = READ_ROLES if method == 'GET' else write_roles_for(module)
    _, error = require_auth(request, roles)
    if error:
        return error
    field = id_field(module)
    record_id = request.GET.get('id')
    if method == 'GET':
        return response(True, f'{module.title()} fetched successfully', list_module(module, request.GET))
    if method == 'POST':
        data = body(request)
        if not data.get(field):
            prefix = module[:3].upper()
            data[field] = f'{prefix}{CollegeRecord.objects.filter(module=module).count() + 1001}'
        CollegeRecord.objects.update_or_create(module=module, record_id=data[field], defaults={'data': data})
        return response(True, f'{module.title()} added successfully', data, 201)
    if method == 'PUT':
        if not record_id:
            return response(False, 'Missing record id', None, 422)
        data = body(request)
        data[field] = record_id
        updated = CollegeRecord.objects.filter(module=module, record_id=record_id).update(data=data)
        if not updated:
            return response(False, f'{module.title()} record not found', None, 404)
        return response(True, f'{module.title()} updated successfully', data)
    if method == 'DELETE':
        if not record_id:
            return response(False, 'Missing record id', None, 422)
        deleted, _ = CollegeRecord.objects.filter(module=module, record_id=record_id).delete()
        if not deleted:
            return response(False, f'{module.title()} record not found', None, 404)
        return response(True, f'{module.title()} deleted successfully')
    return response(False, 'Method not allowed', None, 405)


@csrf_exempt
def report_view(request, name):
    _, error = require_auth(request, ['Admin', 'Faculty'])
    if error:
        return error
    if name == 'students':
        students = list_module('students')
        by_department = {}
        by_semester = {}
        for student in students:
            by_department[student.get('department')] = by_department.get(student.get('department'), 0) + 1
            by_semester[str(student.get('semester'))] = by_semester.get(str(student.get('semester')), 0) + 1
        return response(True, 'Student report fetched successfully', {'total': len(students), 'byDepartment': by_department, 'bySemester': by_semester})
    if name == 'attendance':
        rows = list_module('attendance')
        present = len([row for row in rows if row.get('status') == 'Present'])
        return response(True, 'Attendance report fetched successfully', {'totalClasses': len(rows), 'present': present, 'absent': len(rows) - present, 'percentage': round((present / len(rows)) * 100, 2) if rows else 0})
    if name == 'results':
        rows = list_module('results')
        passed = len([row for row in rows if row.get('resultStatus') == 'Pass'])
        grades = {}
        for row in rows:
            grades[row.get('grade')] = grades.get(row.get('grade'), 0) + 1
        return response(True, 'Result report fetched successfully', {'total': len(rows), 'passPercentage': round((passed / len(rows)) * 100, 2) if rows else 0, 'grades': grades})
    if name == 'fees':
        rows = list_module('fees')
        total = sum(float(row.get('totalAmount') or 0) for row in rows)
        collected = sum(float(row.get('paidAmount') or 0) for row in rows)
        return response(True, 'Fee report fetched successfully', {'totalFees': total, 'collectedFees': collected, 'pendingFees': total - collected})
    return response(False, 'Unknown report', None, 404)
