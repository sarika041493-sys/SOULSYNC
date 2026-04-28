
from django.db import models
from django.contrib.auth.models import User

class UserQuery(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    query_text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

class WellnessProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)

    mood = models.CharField(max_length=50, default="neutral")
    sleep_hours = models.FloatField(default=0)
    schedule_hours = models.FloatField(default=0)
    activity_level = models.CharField(max_length=50, default="low")

    updated_at = models.DateTimeField(auto_now=True)

class WellnessLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    mood = models.CharField(max_length=20)
    sleep_hours = models.FloatField()
    activity_level = models.CharField(max_length=20)
    date = models.DateTimeField(auto_now_add=True)    


class RecommendationLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    last_shown = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.query_text
# Create your models here.
