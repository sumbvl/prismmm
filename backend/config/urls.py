from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from django.views.generic import TemplateView

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("music.urls")),
    path("", TemplateView.as_view(template_name="music/home.html"), name="home"),
    path("liked/", TemplateView.as_view(template_name="music/liked.html"), name="liked"),
    path("login/", TemplateView.as_view(template_name="music/login.html"), name="login_page"),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT,
    )
