"""Idempotent game catalog seeder for GM Store.

Adds curated gaming categories, 14 game accounts/keys, cover image records,
and Fernet-encrypted stock items while preserving existing historical orders.
"""
from datetime import datetime, timedelta, timezone
from app import create_app
from extensions import db
from models import Category, Product, ProductImage, StockItem
from utils.security import encrypt_payload


CATEGORIES = [
    {"name": "PUBG Mobile", "slug": "pubg-mobile"},
    {"name": "FPS & Tactical", "slug": "fps-tactical"},
    {"name": "MOBA & Mobile", "slug": "moba-mobile"},
    {"name": "Action & RPG", "slug": "action-rpg"},
    {"name": "Steam & PC Keys", "slug": "steam-pc-keys"},
    {"name": "Sports & Racing", "slug": "sports-racing"},
]

TEST_PRODUCT_SLUGS = {
    "test-active-game",
    "test-coming-soon-game",
    "tx-test-product",
    "final-test-product",
}

TEST_CATEGORY_SLUGS = {
    "verification-cat",
    "final-test-category",
}


def _now_utc():
    return datetime.now(timezone.utc).replace(tzinfo=None)


GAMES = [
    {
        "title": "Valorant Radiant Account (AP/SEA)",
        "slug": "valorant-radiant-account-sea",
        "category_slug": "fps-tactical",
        "product_type": "account",
        "price": 34.99,
        "compare_at_price": 49.99,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 68,
        "rating_avg": 4.92,
        "rating_count": 14,
        "image_url": "/uploads/game_valorant.png",
        "description": (
            "Full-access Valorant AP/SEA account ready for ranked play.\n\n"
            "• Unlocked agents + Reaver Vandal & Oni Phantom skins\n"
            "• Clean match history, zero bans or chat restrictions\n"
            "• Full Riot ID & original email changeable immediately"
        ),
        "rules": (
            "1. Change the Riot account password and link your own email immediately after delivery.\n"
            "2. Do not use third-party scripts or cheats — bans after login are not covered.\n"
            "3. Record a continuous screen video on first login for warranty eligibility."
        ),
        "stock": [
            "val_sea_01@gmmail.io:ValSea!8821",
            "val_sea_02@gmmail.io:ValSea!9044",
            "val_sea_03@gmmail.io:ValSea!3319",
            "val_sea_04@gmmail.io:ValSea!7752",
            "val_sea_05@gmmail.io:ValSea!6120",
        ],
    },
    {
        "title": "Counter-Strike 2 Prime Status Key (Global)",
        "slug": "cs2-prime-status-key-global",
        "category_slug": "fps-tactical",
        "product_type": "game_key",
        "price": 13.49,
        "compare_at_price": 14.99,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 112,
        "rating_avg": 4.95,
        "rating_count": 22,
        "image_url": "/uploads/game_cs2.png",
        "description": (
            "Official Steam digital activation key for Counter-Strike 2 Prime Status Upgrade.\n\n"
            "• Region-free Global Steam activation\n"
            "• Unlocks Premier mode, Prime matchmaking & weekly Care Packages\n"
            "• Instant key reveal upon payment confirmation"
        ),
        "rules": None,
        "stock": [
            "CS2P-9K4M-7X2Q-88PL",
            "CS2P-3N7V-5R9W-41ZT",
            "CS2P-6B2C-8M4J-92KD",
            "CS2P-4H8L-2Y6F-75VN",
            "CS2P-7W3Q-9P1X-64RM",
            "CS2P-5D9G-4T7K-38BC",
        ],
    },
    {
        "title": "Black Myth: Wukong (Steam Key Global)",
        "slug": "black-myth-wukong-steam-key",
        "category_slug": "action-rpg",
        "product_type": "game_key",
        "price": 44.99,
        "compare_at_price": 59.99,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 84,
        "rating_avg": 4.90,
        "rating_count": 18,
        "image_url": "/uploads/game_wukong.png",
        "description": (
            "Embark on the Journey to the West in Black Myth: Wukong for PC (Steam).\n\n"
            "• Global Steam CD-Key (no VPN required)\n"
            "• Full base game with cloud saves and achievements\n"
            "• Instant delivery straight to your Order Vault"
        ),
        "rules": None,
        "stock": [
            "BMWK-8821-49XA-77PQ",
            "BMWK-3194-72ZC-55LM",
            "BMWK-6402-18VR-90KT",
            "BMWK-7719-53BN-24WX",
            "BMWK-5028-96DF-11GY",
        ],
    },
    {
        "title": "Elden Ring: Shadow of the Erdtree Edition",
        "slug": "elden-ring-shadow-erdtree-steam-key",
        "category_slug": "action-rpg",
        "product_type": "game_key",
        "price": 54.99,
        "compare_at_price": 79.99,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 61,
        "rating_avg": 4.88,
        "rating_count": 11,
        "image_url": "/uploads/game_elden.png",
        "description": (
            "Includes Elden Ring base game + Shadow of the Erdtree expansion on Steam.\n\n"
            "• Official Global Steam activation key\n"
            "• Winner of Game of the Year + massive Land of Shadow DLC\n"
            "• Verified digital inventory with instant key delivery"
        ),
        "rules": None,
        "stock": [
            "ERSE-4419-8820-PLKM",
            "ERSE-7392-1104-ZXCV",
            "ERSE-5821-6643-QWER",
            "ERSE-9012-3478-ASDF",
        ],
    },
    {
        "title": "Genshin Impact AR55 Raiden + Furina (Asia)",
        "slug": "genshin-impact-ar55-raiden-furina-asia",
        "category_slug": "action-rpg",
        "product_type": "account",
        "price": 29.99,
        "compare_at_price": 45.00,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "5–15 mins",
        "sold_count": 37,
        "rating_avg": 4.85,
        "rating_count": 9,
        "image_url": "/uploads/game_genshin.png",
        "description": (
            "High-value Asia Server Genshin Impact account at Adventure Rank 55.\n\n"
            "• Guaranteed 5★ Raiden Shogun + Furina + 5★ Signature Weapon\n"
            "• 4,500+ Primogems & 25+ Fragile Resin ready for upcoming banners\n"
            "• Unset birthday & clean deadlink-free HoYoverse login"
        ),
        "rules": (
            "1. Bind your personal email and enable 2FA in HoYoverse Account Center right after login.\n"
            "2. Avoid rapid IP switching across regions during the first 24 hours.\n"
            "3. Screen-record first sign-in for instant replacement coverage."
        ),
        "stock": [
            "genshin_asia01@gmmail.io:Raiden#5501",
            "genshin_asia02@gmmail.io:Furina#5502",
            "genshin_asia03@gmmail.io:Teyvat#5503",
            "genshin_asia04@gmmail.io:Archon#5504",
        ],
    },
    {
        "title": "Mobile Legends Mythic Glory 120+ Skins",
        "slug": "mobile-legends-mythic-glory-120-skins",
        "category_slug": "moba-mobile",
        "product_type": "account",
        "price": 39.99,
        "compare_at_price": 59.00,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "5–15 mins",
        "sold_count": 53,
        "rating_avg": 4.87,
        "rating_count": 12,
        "image_url": "/uploads/game_mlbb.png",
        "description": (
            "Tournament-ready Mobile Legends: Bang Bang account with Max Emblems.\n\n"
            "• 120+ Skins including Collector, Luckybox & Starlight exclusives\n"
            "• All Emblems Lv.60 + 95+ Heroes unlocked\n"
            "• Clean Moonton bind transferable directly to your email"
        ),
        "rules": (
            "1. Unbind previous device authorizations in Moonton Security Center immediately.\n"
            "2. Link your recovery email and secondary verification.\n"
            "3. Contact Live Support if you need OTP assistance during Moonton email swap."
        ),
        "stock": [
            "mlbb_glory01@gmmail.io:Mythic#9910",
            "mlbb_glory02@gmmail.io:Mythic#9920",
            "mlbb_glory03@gmmail.io:Mythic#9930",
            "mlbb_glory04@gmmail.io:Mythic#9940",
        ],
    },
    {
        "title": "Minecraft Java & Bedrock Edition (Global Key)",
        "slug": "minecraft-java-bedrock-global-key",
        "category_slug": "steam-pc-keys",
        "product_type": "game_key",
        "price": 19.99,
        "compare_at_price": 29.99,
        "status": "active",
        "is_available": True,
        "is_featured": True,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 145,
        "rating_avg": 4.96,
        "rating_count": 31,
        "image_url": "/uploads/game_minecraft.png",
        "description": (
            "Official Microsoft Store redemption key for both Minecraft Java & Bedrock on PC.\n\n"
            "• Redeem directly on your own Microsoft account\n"
            "• Full access to Hypixel, Realms, mods, and cross-play\n"
            "• Lifetime license with zero subscription fees"
        ),
        "rules": None,
        "stock": [
            "MCJB-7K2P-9M4R-5Q8T-2W6X",
            "MCJB-3V8N-4L6J-9R2C-7H5P",
            "MCJB-9B4F-2X7M-6T3K-8D1Z",
            "MCJB-5W9Q-8C2V-4P6N-3J7L",
            "MCJB-2M6R-7H9T-5K4B-9X8W",
            "MCJB-6P3K-5N8L-2W7V-4C9M",
        ],
    },
    {
        "title": "Cyberpunk 2077: Ultimate Edition (PC Key)",
        "slug": "cyberpunk-2077-ultimate-edition-key",
        "category_slug": "steam-pc-keys",
        "product_type": "game_key",
        "price": 32.99,
        "compare_at_price": 59.99,
        "status": "active",
        "is_available": True,
        "is_featured": False,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 41,
        "rating_avg": 4.82,
        "rating_count": 8,
        "image_url": "/uploads/game_cyberpunk.png",
        "description": (
            "Complete Night City bundle: Cyberpunk 2077 + Phantom Liberty expansion.\n\n"
            "• Global GOG / Steam digital activation key\n"
            "• Includes Update 2.2 enhancements & all Dogtown story content\n"
            "• Instant delivery upon checkout"
        ),
        "rules": None,
        "stock": [
            "CP77-ULTI-9102-NCITY",
            "CP77-ULTI-4829-PHNTM",
            "CP77-ULTI-7731-EDGER",
            "CP77-ULTI-2294-JOHNY",
        ],
    },
    {
        "title": "EA Sports FC 25 Ultimate Edition (PC Key)",
        "slug": "ea-sports-fc-25-ultimate-pc-key",
        "category_slug": "sports-racing",
        "product_type": "game_key",
        "price": 42.99,
        "compare_at_price": 69.99,
        "status": "active",
        "is_available": True,
        "is_featured": False,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 29,
        "rating_avg": 4.75,
        "rating_count": 6,
        "image_url": "/uploads/game_fc25.png",
        "description": (
            "EA Sports FC 25 Ultimate Edition for EA App / PC.\n\n"
            "• Includes 4,600 FC Points + Ultimate Team Rush rewards\n"
            "• Global PC activation key\n"
            "• Instant automated fulfillment"
        ),
        "rules": None,
        "stock": [
            "FC25-ULTM-8392-GOAL-1102",
            "FC25-ULTM-6471-RUSH-3394",
            "FC25-ULTM-9204-CLUB-5518",
            "FC25-ULTM-1583-TEAM-7742",
        ],
    },
    {
        "title": "GTA V Premium Online Edition (Rockstar Account)",
        "slug": "gta-v-premium-online-rockstar-account",
        "category_slug": "action-rpg",
        "product_type": "account",
        "price": 11.99,
        "compare_at_price": 24.99,
        "status": "active",
        "is_available": True,
        "is_featured": False,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 93,
        "rating_avg": 4.80,
        "rating_count": 16,
        "image_url": "/uploads/game_gtav.png",
        "description": (
            "Full Rockstar Games Launcher account with GTA V Premium Edition & Criminal Enterprise Starter Pack.\n\n"
            "• $1,000,000 GTA Online bonus cash + properties & vehicles\n"
            "• FiveM RP ready — clean Social Club profile\n"
            "• Email & password fully changeable"
        ),
        "rules": (
            "1. Update both the Rockstar Social Club email and password right after login.\n"
            "2. Suitable for GTA Online and FiveM roleplay servers.\n"
            "3. Warranty covers login validity at time of delivery."
        ),
        "stock": [
            "gtav_rp01@gmmail.io:LosSantos!11",
            "gtav_rp02@gmmail.io:LosSantos!22",
            "gtav_rp03@gmmail.io:LosSantos!33",
            "gtav_rp04@gmmail.io:LosSantos!44",
            "gtav_rp05@gmmail.io:LosSantos!55",
        ],
    },
    {
        "title": "Forza Horizon 5 Premium Edition (Steam Key)",
        "slug": "forza-horizon-5-premium-steam-key",
        "category_slug": "sports-racing",
        "product_type": "game_key",
        "price": 27.99,
        "compare_at_price": 49.99,
        "status": "active",
        "is_available": True,
        "is_featured": False,
        "delivery_time": "Instant Auto-Delivery",
        "sold_count": 24,
        "rating_avg": 4.84,
        "rating_count": 7,
        "image_url": "/uploads/game_forza.png",
        "description": (
            "Forza Horizon 5 Premium Edition for Steam including Hot Wheels & Rally Adventure DLCs.\n\n"
            "• Car Pass, VIP Membership & Welcome Pack included\n"
            "• Global Steam key with full multiplayer convoy support\n"
            "• Instant digital delivery"
        ),
        "rules": None,
        "stock": [
            "FH5P-9921-DRFT-4482",
            "FH5P-3318-APEX-7710",
            "FH5P-5504-TURB-8829",
            "FH5P-6190-RACE-2241",
        ],
    },
    {
        "title": "Grand Theft Auto VI (Pre-Order Key)",
        "slug": "grand-theft-auto-vi-preorder",
        "category_slug": "action-rpg",
        "product_type": "game_key",
        "price": 69.99,
        "compare_at_price": None,
        "status": "coming_soon",
        "is_available": True,
        "is_featured": False,
        "release_date": _now_utc() + timedelta(days=45),
        "delivery_time": "Release Day Delivery",
        "sold_count": 0,
        "rating_avg": 0.0,
        "rating_count": 0,
        "image_url": "/uploads/game_gtavi.png",
        "description": (
            "Reserve your Grand Theft Auto VI digital launch key and get notified the moment keys unlock.\n\n"
            "• Leonida & Vice City next-gen edition\n"
            "• Priority pre-order alert sent straight to your email\n"
            "• Zero upfront charge for waitlist pre-orders"
        ),
        "rules": None,
        "stock": [],
    },
    {
        "title": "Monster Hunter Wilds Deluxe Edition (Steam Key)",
        "slug": "monster-hunter-wilds-deluxe-preorder",
        "category_slug": "action-rpg",
        "product_type": "game_key",
        "price": 59.99,
        "compare_at_price": 69.99,
        "status": "coming_soon",
        "is_available": True,
        "is_featured": False,
        "release_date": _now_utc() + timedelta(days=20),
        "delivery_time": "Release Day Delivery",
        "sold_count": 0,
        "rating_avg": 0.0,
        "rating_count": 0,
        "image_url": "/uploads/game_mhwilds.png",
        "description": (
            "Pre-order notification slot for Monster Hunter Wilds Deluxe Edition on Steam.\n\n"
            "• Includes Deluxe Pack layered armor & gestures\n"
            "• Global Steam activation key\n"
            "• Get instant email notification when stock goes live"
        ),
        "rules": None,
        "stock": [],
    },
    {
        "title": "PUBG Mobile Conqueror S12 Collectors Account",
        "slug": "pubg-mobile-conqueror-s12-collectors",
        "category_slug": "pubg-mobile",
        "product_type": "account",
        "price": 89.99,
        "compare_at_price": 120.00,
        "status": "active",
        "is_available": False,
        "is_featured": False,
        "delivery_time": "Manual Verification",
        "sold_count": 18,
        "rating_avg": 5.00,
        "rating_count": 5,
        "image_url": "/uploads/game_pubg_conqueror.png",
        "description": (
            "Ultra-rare legacy Conqueror Season 12 PUBG Mobile collector account.\n\n"
            "• Maxed Glacier M416 Lv.7 + Fool M416 + 15 Mythic Outfits\n"
            "• Conqueror frame, rare titles & clean single-link bind\n"
            "• Currently sold out — check back or message Live Support for sourcing"
        ),
        "rules": (
            "1. Rare collector account — verified via Live Support before handoff.\n"
            "2. Original recovery link transferred cleanly during guided session."
        ),
        "stock": [],
    },
]


def seed():
    app = create_app()
    with app.app_context():
        # 1. Archive old test placeholder products without touching historical order FKs
        for p in Product.query.filter(Product.slug.in_(TEST_PRODUCT_SLUGS)).all():
            p.status = "archived"
            p.is_featured = False
            p.category_id = None

        # 2. Ensure core gaming categories exist
        cat_map = {}
        for c_data in CATEGORIES:
            cat = Category.query.filter_by(slug=c_data["slug"]).first()
            if not cat:
                cat = Category(name=c_data["name"], slug=c_data["slug"])
                db.session.add(cat)
                db.session.flush()
            cat_map[c_data["slug"]] = cat

        # 3. Assign existing PUBG Starter Account (#1) to PUBG Mobile category
        pubg_starter = Product.query.filter_by(slug="pubg-starter-account").first()
        if pubg_starter:
            pubg_starter.category_id = cat_map["pubg-mobile"].id
            if not pubg_starter.delivery_time:
                pubg_starter.delivery_time = "Instant Auto-Delivery"
            if not pubg_starter.description:
                pubg_starter.description = (
                    "Verified PUBG Mobile starter account with clean login credentials.\n\n"
                    "• Ready for instant ranked matches\n"
                    "• Instant encrypted delivery upon Bakong KHQR or Wallet checkout"
                )

        # 4. Remove obsolete test categories if unused
        for tc in Category.query.filter(Category.slug.in_(TEST_CATEGORY_SLUGS)).all():
            if Product.query.filter_by(category_id=tc.id).count() == 0:
                db.session.delete(tc)

        # 5. Upsert curated games
        created_count = 0
        updated_count = 0
        for g in GAMES:
            cat = cat_map[g["category_slug"]]
            prod = Product.query.filter_by(slug=g["slug"]).first()
            if not prod:
                prod = Product(
                    title=g["title"],
                    slug=g["slug"],
                    description=g["description"],
                    product_type=g["product_type"],
                    category_id=cat.id,
                    price=g["price"],
                    compare_at_price=g["compare_at_price"],
                    currency="USD",
                    status=g["status"],
                    is_available=g["is_available"],
                    release_date=g.get("release_date"),
                    is_featured=g["is_featured"],
                    delivery_time=g["delivery_time"],
                    rules=g["rules"],
                    sold_count=g["sold_count"],
                    rating_avg=g["rating_avg"],
                    rating_count=g["rating_count"],
                )
                db.session.add(prod)
                db.session.flush()
                created_count += 1
            else:
                prod.title = g["title"]
                prod.description = g["description"]
                prod.product_type = g["product_type"]
                prod.category_id = cat.id
                prod.price = g["price"]
                prod.compare_at_price = g["compare_at_price"]
                prod.status = g["status"]
                prod.is_available = g["is_available"]
                prod.release_date = g.get("release_date")
                prod.is_featured = g["is_featured"]
                prod.delivery_time = g["delivery_time"]
                prod.rules = g["rules"]
                updated_count += 1

            # Ensure cover image exists
            if not ProductImage.query.filter_by(product_id=prod.id, url=g["image_url"]).first():
                db.session.add(
                    ProductImage(
                        product_id=prod.id,
                        url=g["image_url"],
                        sort_order=0,
                        is_primary=True,
                    )
                )

            # Seed encrypted stock only if currently empty
            if g["stock"] and prod.available_stock == 0:
                for raw in g["stock"]:
                    db.session.add(
                        StockItem(
                            product_id=prod.id,
                            secret_payload=encrypt_payload(raw),
                            status="available",
                        )
                    )

        db.session.commit()
        print(f"Seed complete: {created_count} created, {updated_count} updated.")
        print(f"Total active/coming_soon products: {Product.query.filter(Product.deleted_at.is_(None), Product.status != 'archived').count()}")


if __name__ == "__main__":
    seed()
