from django.db import migrations

def create_skills(apps, schema_editor):
    Skill = apps.get_model("skills", "Skill")
    skills_data = [
        {"name": "Animation", "requires_verification": False, "icon": "🎉", "is_active": True},
        {"name": "Communication", "requires_verification": False, "icon": "📢", "is_active": True},
        {"name": "Conduite de véhicules lourds", "requires_verification": True, "icon": "🚛", "is_active": True},
        {"name": "Couture", "requires_verification": False, "icon": "🧵", "is_active": True},
        {"name": "Cuisine", "requires_verification": False, "icon": "🍳", "is_active": True},
        {"name": "Danse", "requires_verification": False, "icon": "💃", "is_active": True},
        {"name": "Design graphique", "requires_verification": False, "icon": "🎨", "is_active": True},
        {"name": "Enseignement", "requires_verification": True, "icon": "👩‍🏫", "is_active": True},
        {"name": "Gestion de foule", "requires_verification": False, "icon": "👥", "is_active": True},
        {"name": "Informatique", "requires_verification": False, "icon": "💻", "is_active": True},
        {"name": "Jardinage", "requires_verification": False, "icon": "🌱", "is_active": True},
        {"name": "Langue des signes", "requires_verification": True, "icon": "🤟", "is_active": True},
        {"name": "Marketing", "requires_verification": False, "icon": "📊", "is_active": True},
        {"name": "Menuiserie", "requires_verification": False, "icon": "🔨", "is_active": True},
        {"name": "Musique", "requires_verification": False, "icon": "🎵", "is_active": True},
        {"name": "Peinture", "requires_verification": False, "icon": "🎨", "is_active": True},
        {"name": "Photographie", "requires_verification": False, "icon": "📷", "is_active": True},
        {"name": "Plomberie", "requires_verification": False, "icon": "🔧", "is_active": True},
        {"name": "Premiers Secours", "requires_verification": True, "icon": "🚑", "is_active": True},
        {"name": "Psychologie", "requires_verification": True, "icon": "🧠", "is_active": True},
        {"name": "Soins infirmiers", "requires_verification": True, "icon": "💉", "is_active": True},
        {"name": "Sport", "requires_verification": False, "icon": "⚽", "is_active": True},
    ]

    for item in skills_data:
        Skill.objects.update_or_create(name=item["name"], defaults=item)

class Migration(migrations.Migration):

    dependencies = [
        ("skills", "0001_initial"),  # change if your last migration is different
    ]

    operations = [
        migrations.RunPython(create_skills),
    ]
