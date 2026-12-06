import os
import json
import re
from datetime import datetime

base_dir = os.path.dirname(os.path.abspath(__file__))
public_dir = os.path.join(base_dir, "public")
fr_posts_path = os.path.join(base_dir, "src", "data", "blog_posts.json")
en_posts_path = os.path.join(base_dir, "src", "data", "blog_posts.en.json")

with open(fr_posts_path, "r", encoding="utf-8") as f:
    posts_fr = json.load(f)

with open(en_posts_path, "r", encoding="utf-8") as f:
    posts_en = json.load(f)

from tools.fix_english_blog_slugs import SLUG_MAP

en_slugs = {p["slug"] for p in posts_en}

# Static and Core Routes: (fr_route, en_route, priority, changefreq)
STATIC_ROUTES = [
    ("", "", "1.0", "daily"),
    ("destinations", "destinations", "0.9", "weekly"),
    ("destinations/bardia", "destinations/bardia", "0.9", "weekly"),
    ("destinations/chitwan", "destinations/chitwan", "0.9", "weekly"),
    ("destinations/shuklaphanta", "destinations/shuklaphanta", "0.9", "weekly"),
    ("destinations/annapurna", "destinations/annapurna", "0.8", "weekly"),
    ("destinations/katmandou", "destinations/katmandou", "0.8", "weekly"),
    ("safari-nepal", "safari-nepal", "0.95", "weekly"),
    ("blog", "blog", "0.9", "daily"),
    ("a-propos", "about", "0.7", "monthly"),
    ("conservation", "conservation", "0.9", "monthly"),
    ("contact", "contact", "0.8", "monthly"),
    ("mentions-legales", "legal-mentions", "0.4", "yearly"),
]

today = datetime.now().strftime("%Y-%m-%d")

xml_entries = []

# 1. Static Routes (FR & EN with exact hreflang alternates)
for fr_route, en_route, priority, changefreq in STATIC_ROUTES:
    fr_path = f"/{fr_route}/" if fr_route else "/"
    en_path = f"/en/{en_route}/" if en_route else "/en/"
    
    fr_url = f"https://junglenepal.com{fr_path}"
    en_url = f"https://junglenepal.com{en_path}"
    
    # FR URL entry
    xml_entries.append(f"""  <url>
    <loc>{fr_url}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{changefreq}</changefreq>
    <priority>{priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")
    
    # EN URL entry
    xml_entries.append(f"""  <url>
    <loc>{en_url}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{changefreq}</changefreq>
    <priority>{priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")

TOUR_MAPPING = {
    "safari-pied-bardia": "bardia-walking-safari",
    "safari-jeep-bardia": "bardia-jeep-safari",
    "safari-pied-chitwan": "chitwan-walking-safari",
    "safari-jeep-chitwan": "chitwan-jeep-safari",
    "rafting-safari-bardia": "bardia-rafting-safari",
    "safari-chitwan-3-jours": "chitwan-3-days-safari-post-trek",
    "pokhara-chitwan-safari-transfert-katmandou": "pokhara-to-chitwan-safari-transfer-kathmandu",
    "bardia-explorateur": "bardia-tiger-safari-5-days",
    "jungle-extreme": "nepal-wildlife-safari-15-days",
    "bardia-nuit-sauvage": "bardia-bivouac-camping-safari",
    "chitwan-culture": "chitwan-safari-cultural-tour",
    "chitwan-bardia-complete": "chitwan-bardia-combined-safari",
    "nepal-sauvage": "wild-nepal-safari-annapurna-trek",
    "bardia-babai-camping": "babai-valley-wild-camping-safari",
    "babai-special": "babai-valley-tiger-tracking-5-days",
    "rafting-safari": "karnali-rafting-and-wildlife-safari",
    "panthere-des-neiges": "snow-leopard-expedition-nepal",
    "rara-lake-bardia": "rara-lake-bardia-expedition",
    "nepal-immersion-totale": "nepal-wildlife-culture-immersion",
    "carnet-de-voyage": "nepal-sketching-travel-journal-tour",
    "immersion-spirituelle": "himalaya-spiritual-immersion-tour",
    "dashain-immersion-culturelle": "dashain-festival-tharu-cultural-tour",
    "tiji-mustang": "tiji-festival-upper-mustang-trek"
}

# 2. Tours and Activities Routes (FR & EN with strict international SEO slugs)
for fr_slug, en_slug in TOUR_MAPPING.items():
    fr_url = f"https://junglenepal.com/tours/{fr_slug}/"
    en_url = f"https://junglenepal.com/en/tours/{en_slug}/"
    
    # Higher priority for 1-day activities and key flagship tours
    priority = "0.9" if fr_slug in ["safari-pied-bardia", "safari-jeep-bardia", "safari-pied-chitwan", "bardia-explorateur", "chitwan-culture"] else "0.85"
    
    xml_entries.append(f"""  <url>
    <loc>{fr_url}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>{priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")
    
    xml_entries.append(f"""  <url>
    <loc>{en_url}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>{priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")

# 3. Blog Articles (All 60 FR and All 60 EN with bidirectional hreflang)
for p in posts_fr:
    slug = p["slug"]
    en_slug = SLUG_MAP.get(slug, slug)
    date = p.get("date", today)
    fr_url = f"https://junglenepal.com/blog/{slug}/"
    en_url = f"https://junglenepal.com/en/blog/{en_slug}/"
    
    xml_entries.append(f"""  <url>
    <loc>{fr_url}</loc>
    <lastmod>{date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")
    
    xml_entries.append(f"""  <url>
    <loc>{en_url}</loc>
    <lastmod>{date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
    <xhtml:link rel="alternate" hreflang="fr" href="{fr_url}"/>
    <xhtml:link rel="alternate" hreflang="en" href="{en_url}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="{fr_url}"/>
  </url>""")

sitemap_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
{"\n".join(xml_entries)}
</urlset>
"""

sitemap_path = os.path.join(public_dir, "sitemap.xml")
with open(sitemap_path, "w", encoding="utf-8") as f:
    f.write(sitemap_xml)

print(f"Generated complete sitemap.xml with {len(xml_entries)} URLs across FR & EN!")

# Also generate sitemap_index.xml pointing to sitemap.xml
sitemap_index = f"""<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://junglenepal.com/sitemap.xml</loc>
    <lastmod>{today}</lastmod>
  </sitemap>
</sitemapindex>
"""
with open(os.path.join(public_dir, "sitemap_index.xml"), "w", encoding="utf-8") as f:
    f.write(sitemap_index)

print("Generated sitemap_index.xml!")
