from django.urls import path
from college_api import views

urlpatterns = [
    path('auth/login/', views.login_view),
    path('auth/logout/', views.logout_view),
    path('auth/profile/', views.profile_view),
    path('dashboard/', views.dashboard_view),
    path('<str:module>/', views.collection_view),
    path('<str:module>/<str:action>/', views.collection_view),
    path('reports/<str:name>/', views.report_view),
]
