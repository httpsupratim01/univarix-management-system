from django.db import models

class UserAccount(models.Model):
    code = models.CharField(max_length=40, unique=True)
    name = models.CharField(max_length=120)
    username = models.CharField(max_length=120, unique=True)
    password_hash = models.CharField(max_length=255)
    role = models.CharField(max_length=30)
    status = models.CharField(max_length=30, default='Active')
    linked_code = models.CharField(max_length=40, blank=True, default='')

    def as_dict(self):
        data = {'id': self.code, 'name': self.name, 'email': self.username, 'role': self.role, 'status': self.status}
        if self.role == 'Student':
            data['studentId'] = self.linked_code
        if self.role == 'Faculty':
            data['facultyId'] = self.linked_code
        return data

class CollegeRecord(models.Model):
    module = models.CharField(max_length=60, db_index=True)
    record_id = models.CharField(max_length=80, db_index=True)
    data = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ('module', 'record_id')

    def as_dict(self):
        return dict(self.data)
