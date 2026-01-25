from django.core.management.base import BaseCommand

from odd.models import ODD


ODD_DATA = [
    {
        "number": 1,
        "title_fr": "Pas de pauvreté",
        "description_fr": "Éradiquer la pauvreté sous toutes ses formes et partout dans le monde.",
        "color": "#E5243B",
    },
    {
        "number": 2,
        "title_fr": "Faim zéro",
        "description_fr": "Mettre fin à la faim, assurer la sécurité alimentaire et améliorer la nutrition.",
        "color": "#DDA63A",
    },
    {
        "number": 3,
        "title_fr": "Bonne santé et bien-être",
        "description_fr": "Permettre à tous de vivre en bonne santé et promouvoir le bien-être de tous.",
        "color": "#4C9F38",
    },
    {
        "number": 4,
        "title_fr": "Éducation de qualité",
        "description_fr": "Assurer l'accès de tous à une éducation de qualité et promouvoir les possibilités d'apprentissage.",
        "color": "#C5192D",
    },
    {
        "number": 5,
        "title_fr": "Égalité entre les sexes",
        "description_fr": "Parvenir à l'égalité des sexes et autonomiser toutes les femmes et les filles.",
        "color": "#FF3A21",
    },
    {
        "number": 6,
        "title_fr": "Eau propre et assainissement",
        "description_fr": "Garantir l'accès de tous à l'eau et à l'assainissement et assurer une gestion durable des ressources en eau.",
        "color": "#26BDE2",
    },
    {
        "number": 7,
        "title_fr": "Énergie propre et d'un coût abordable",
        "description_fr": "Garantir l'accès de tous à des services énergétiques fiables, durables et modernes à un coût abordable.",
        "color": "#FCC30B",
    },
    {
        "number": 8,
        "title_fr": "Travail décent et croissance économique",
        "description_fr": "Promouvoir une croissance économique soutenue, partagée et durable, le plein emploi productif et un travail décent pour tous.",
        "color": "#A21942",
    },
    {
        "number": 9,
        "title_fr": "Industrie, innovation et infrastructure",
        "description_fr": "Bâtir une infrastructure résiliente, promouvoir une industrialisation durable et encourager l'innovation.",
        "color": "#0353A4",
    },
    {
        "number": 10,
        "title_fr": "Inégalités réduites",
        "description_fr": "Réduire les inégalités au sein des pays et d'un pays à l'autre.",
        "color": "#DD1367",
    },
    {
        "number": 11,
        "title_fr": "Villes et communautés durables",
        "description_fr": "Rendre les villes et les établissements humains inclusifs, sûrs, résilients et durables.",
        "color": "#FD6925",
    },
    {
        "number": 12,
        "title_fr": "Consommation et production responsables",
        "description_fr": "Établir des modes de consommation et de production durables.",
        "color": "#0A97D9",
    },
    {
        "number": 13,
        "title_fr": "Lutte contre les changements climatiques",
        "description_fr": "Prendre d'urgence des mesures pour lutter contre les changements climatiques et leurs répercussions.",
        "color": "#56C02B",
    },
    {
        "number": 14,
        "title_fr": "Vie aquatique",
        "description_fr": "Conserver et exploiter de manière durable les océans, les mers et les ressources marines.",
        "color": "#00689D",
    },
    {
        "number": 15,
        "title_fr": "Vie terrestre",
        "description_fr": "Préserver et restaurer les écosystèmes terrestres et lutter contre la désertification.",
        "color": "#7EBC43",
    },
    {
        "number": 16,
        "title_fr": "Paix, justice et institutions efficaces",
        "description_fr": "Promouvoir l'avènement de sociétés pacifiques et inclusives, l'accès à la justice pour tous et la mise en place d'institutions efficaces.",
        "color": "#00689D",
    },
    {
        "number": 17,
        "title_fr": "Partenariats pour la réalisation des objectifs",
        "description_fr": "Revitaliser le partenariat mondial pour le développement durable.",
        "color": "#19486A",
    },
]


class Command(BaseCommand):
    help = "Seed the database with the 17 ODD (SDG) entries. Uses update_or_create so it's safe to re-run."

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0
        for item in ODD_DATA:
            defaults = {
                "title_fr": item["title_fr"],
                "description_fr": item["description_fr"],
                "color": item["color"],
                "is_active": True,
                "mission_count": 0,
            }
            obj, created = ODD.objects.update_or_create(number=item["number"], defaults=defaults)
            if created:
                created_count += 1
                self.stdout.write(self.style.SUCCESS(f"Created ODD {obj.number}: {obj.title_fr}"))
            else:
                updated_count += 1
                self.stdout.write(self.style.WARNING(f"Updated ODD {obj.number}: {obj.title_fr}"))

        self.stdout.write(self.style.NOTICE(f"Seeding complete: {created_count} created, {updated_count} updated."))
