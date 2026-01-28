from django.db import migrations

def create_odds(apps, schema_editor):
    Odd = apps.get_model("odd", "Odd")
    data = [
        {"number": 1, "title_fr": "Pas de pauvreté", "color": "#E5243B"},
        {"number": 2, "title_fr": "Faim zéro", "color": "#DDA63A"},
        {"number": 3, "title_fr": "Bonne santé et bien-être", "color": "#4C9F38"},
        {"number": 4, "title_fr": "Éducation de qualité", "color": "#C5192D"},
        {"number": 5, "title_fr": "Égalité entre les sexes", "color": "#FF3A21"},
        {"number": 6, "title_fr": "Eau propre et assainissement", "color": "#26BDE2"},
        {"number": 7, "title_fr": "Énergie propre et d’un coût abordable", "color": "#FCC30B"},
        {"number": 8, "title_fr": "Travail décent et croissance économique", "color": "#A21942"},
        {"number": 9, "title_fr": "Industrie, innovation et infrastructure", "color": "#FD6925"},
        {"number": 10, "title_fr": "Inégalités réduites", "color": "#DD1367"},
        {"number": 11, "title_fr": "Villes et communautés durables", "color": "#FD9D24"},
        {"number": 12, "title_fr": "Consommation et production responsables", "color": "#BF8B2E"},
        {"number": 13, "title_fr": "Mesures relatives à la lutte contre les changements climatiques", "color": "#3F7E44"},
        {"number": 14, "title_fr": "Vie aquatique", "color": "#0A97D9"},
        {"number": 15, "title_fr": "Vie terrestre", "color": "#56C02B"},
        {"number": 16, "title_fr": "Paix, justice et institutions efficaces", "color": "#00689D"},
        {"number": 17, "title_fr": "Partenariats pour la réalisation des objectifs", "color": "#19486A"},
    ]
    for item in data:
        Odd.objects.update_or_create(number=item["number"], defaults=item)

def create_superuser(apps, schema_editor):
    from django.contrib.auth import get_user_model
    User = get_user_model()
    if not User.objects.filter(email="admin@example.com").exists():
        User.objects.create_superuser(
            email="admin@example.com",
            password="StrongPassword123",
            first_name="Admin",
            last_name="User"
        )

class Migration(migrations.Migration):

    dependencies = [
        ('odd', '0001_initial'),  # replace with your last migration
    ]

    operations = [
        migrations.RunPython(create_odds),
        migrations.RunPython(create_superuser),
    ]
