from datetime import timedelta
from django.utils import timezone

COOLDOWN_DAYS = 3


def is_allowed(message, previous_logs):
    now = timezone.now()

    for log in previous_logs:
        if log.message == message:
            if now - log.last_shown < timedelta(days=COOLDOWN_DAYS):
                return False
    return True


def generate_recommendations(profile, previous_logs):

    recommendations = []

    # 🧠 STRESS CASE
    if profile.mood == "stressed":

        if is_allowed("stress_plan", previous_logs):

            recommendations.append({
                "type": "stress_plan",
                "lifestyle": "Take breaks, reduce screen time, practice deep breathing",
                "exercise": "20 min walk or light yoga",
                "diet": "Drink more water, avoid caffeine, eat fruits"
            })

    # 😴 LOW SLEEP
    if profile.sleep_hours < 6:

        if is_allowed("sleep_plan", previous_logs):

            recommendations.append({
                "type": "sleep_plan",
                "lifestyle": "Sleep at fixed time, avoid phone before bed",
                "exercise": "Light stretching before sleep",
                "diet": "Warm milk, avoid heavy dinner"
            })

    # 🏃 LOW ACTIVITY
    if profile.activity_level == "low":

        if is_allowed("activity_plan", previous_logs):

            recommendations.append({
                "type": "activity_plan",
                "lifestyle": "Take stairs, move every hour",
                "exercise": "30 min walk or cycling",
                "diet": "Protein-rich food, nuts, eggs"
            })

    # ⏰ BAD ROUTINE
    if profile.schedule_hours < 5:

        if is_allowed("routine_plan", previous_logs):

            recommendations.append({
                "type": "routine_plan",
                "lifestyle": "Plan your day night before",
                "exercise": "Morning stretching",
                "diet": "Balanced meals at fixed times"
            })

    return recommendations