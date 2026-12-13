from django.core.management.base import BaseCommand
from wearly_app.models import Outfit


OUTFITS_DATA = [
    {
        "name": "Royal Ivory Silk Sherwani",
        "category": "Sherwani",
        "occasion": "Wedding",
        "price": 2499,
        "rating": 4.9,
        "sizes": ["S", "M", "L", "XL"],
        "image_url": "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=80",
        "description": "Hand-embroidered ivory raw silk sherwani paired with a tailored churidar and matching stole for grand wedding ceremonies.",
    },
    {
        "name": "Crimson Zari Banarasi Saree",
        "category": "Saree",
        "occasion": "Wedding",
        "price": 1899,
        "rating": 4.8,
        "sizes": ["S", "M", "L"],
        "image_url": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=80",
        "description": "Traditional crimson Banarasi silk saree woven with intricate gold zari borders and a matching unstitched blouse piece.",
    },
    {
        "name": "Midnight Velvet Tuxedo Set",
        "category": "Tuxedo",
        "occasion": "Formal",
        "price": 2199,
        "rating": 4.9,
        "sizes": ["M", "L", "XL"],
        "image_url": "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
        "description": "Slim-fit midnight black tuxedo with satin shawl lapels, tailored trousers, and a classic silk bow tie.",
    },
    {
        "name": "Emerald Sequined Cocktail Gown",
        "category": "Gown",
        "occasion": "Party",
        "price": 1999,
        "rating": 4.7,
        "sizes": ["S", "M", "L"],
        "image_url": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80",
        "description": "Floor-length emerald evening gown featuring subtle hand-placed sequins and a flattering draped silhouette.",
    },
    {
        "name": "Gold Tissue Kasavu Kurta Set",
        "category": "Kurta Set",
        "occasion": "Festival",
        "price": 1199,
        "rating": 4.6,
        "sizes": ["S", "M", "L", "XL"],
        "image_url": "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
        "description": "Lightweight gold-accented festive kurta set crafted for Onam, Eid, and Diwali celebrations.",
    },
    {
        "name": "Pastel Rose Mirror-Work Lehenga",
        "category": "Lehenga",
        "occasion": "Wedding",
        "price": 2799,
        "rating": 4.9,
        "sizes": ["S", "M", "L"],
        "image_url": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80",
        "description": "Pastel rose georgette lehenga detailed with delicate mirror embroidery and a lightweight net dupatta.",
    },
    {
        "name": "Charcoal Double-Breasted Blazer",
        "category": "Blazer",
        "occasion": "Formal",
        "price": 1599,
        "rating": 4.7,
        "sizes": ["M", "L", "XL"],
        "image_url": "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=900&q=80",
        "description": "Structured charcoal wool-blend blazer tailored for receptions, corporate galas, and formal dinners.",
    },
    {
        "name": "Noir Satin Slip Party Dress",
        "category": "Dress",
        "occasion": "Party",
        "price": 1499,
        "rating": 4.6,
        "sizes": ["S", "M", "L"],
        "image_url": "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=80",
        "description": "Minimalist black satin evening dress with a sleek bias cut designed for cocktail nights and milestone parties.",
    },
    {
        "name": "Saffron Silk Anarkali Suit",
        "category": "Anarkali",
        "occasion": "Festival",
        "price": 1699,
        "rating": 4.8,
        "sizes": ["S", "M", "L", "XL"],
        "image_url": "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=900&q=80",
        "description": "Flowing saffron silk-blend Anarkali with subtle gota patti trim and a sheer organza dupatta.",
    },
]


class Command(BaseCommand):
    help = "Seeds the database with initial WEARLY outfits"

    def handle(self, *args, **options):
        created_count = 0
        updated_count = 0

        for item in OUTFITS_DATA:
            _, created = Outfit.objects.update_or_create(
                name=item["name"],
                defaults={
                    "category": item["category"],
                    "occasion": item["occasion"],
                    "price": item["price"],
                    "rating": item["rating"],
                    "sizes": item["sizes"],
                    "image_url": item["image_url"],
                    "description": item["description"],
                },
            )
            if created:
                created_count += 1
            else:
                updated_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Done! Created {created_count} outfits, updated {updated_count} outfits."
            )
        )