import json
from pathlib import Path
from django.contrib.auth.hashers import make_password
from django.core.management.base import BaseCommand
from college_api.models import CollegeRecord, UserAccount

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
DEMO_PASSWORDS = {
    'Admin': 'Supratim@123',
    'Faculty': 'Tanuja@123',
    'Student': 'Deep@123',
}

class Command(BaseCommand):
    help = 'Seed Django database from the old PHP JSON demo store.'

    def handle(self, *args, **options):
        root = Path(__file__).resolve().parents[4]
        store_path = root / 'api' / 'data' / 'store.json'
        store = json.loads(store_path.read_text())
        UserAccount.objects.all().delete()
        CollegeRecord.objects.all().delete()
        for user in store.get('users', []):
            linked_code = user.get('studentId') or user.get('facultyId') or ''
            UserAccount.objects.create(
                code=user.get('id'),
                name=user.get('name'),
                username=user.get('email'),
                password_hash=make_password(DEMO_PASSWORDS.get(user.get('role'), 'Password@123')),
                role=user.get('role'),
                status=user.get('status', 'Active'),
                linked_code=linked_code,
            )
        total = 0
        for module, field in ID_FIELDS.items():
            for row in store.get(module, []):
                record_id = row.get(field)
                if not record_id:
                    continue
                CollegeRecord.objects.create(module=module, record_id=record_id, data=row)
                total += 1
        self.stdout.write(self.style.SUCCESS(f'Seeded {UserAccount.objects.count()} users and {total} records.'))
