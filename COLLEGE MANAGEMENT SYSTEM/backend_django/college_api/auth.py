import base64
import hashlib
import hmac
import json
import time
from django.conf import settings


def make_token(user):
    payload = {
        'id': user.code,
        'email': user.username,
        'role': user.role,
        'name': user.name,
        'exp': int(time.time()) + 86400,
    }
    encoded = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode()
    sig = hmac.new(settings.SECRET_KEY.encode(), encoded.encode(), hashlib.sha256).hexdigest()
    return f'{encoded}.{sig}'


def current_user_payload(request):
    header = request.headers.get('Authorization', '')
    if not header.startswith('Bearer '):
        return None
    try:
        encoded, sig = header[7:].split('.', 1)
        expected = hmac.new(settings.SECRET_KEY.encode(), encoded.encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(expected, sig):
            return None
        payload = json.loads(base64.urlsafe_b64decode(encoded.encode()).decode())
        if payload.get('exp', 0) < int(time.time()):
            return None
        return payload
    except Exception:
        return None
