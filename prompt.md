━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROMPT LOVABLE — KALETA
L'univers derrière le masque · Lomé, Togo
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Crée une application React complète, production-ready, sans backend ni Supabase, pour le restaurant KALETA à Lomé, Togo. Ce n'est pas un site de restaurant classique. C'est un univers digital immersif, cinématique et émotionnel, construit autour du concept du masque africain, du storytelling du fondateur, et d'une esthétique premium africaine contemporaine. Chaque composant, chaque couleur, chaque animation doit servir cette vision. Le visiteur ne "navigue" pas — il découvre. Il déroule un mystère.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— VISION GLOBALE —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Le visiteur arrive sur le site et quelque chose se passe. Pas un chargement. Une révélation. Le fond est d'un vert si profond qu'il ressemble à la nuit dans un jardin tropical de Lomé — vivant, organique, mystérieux. Un masque apparaît lentement, comme s'il émergeait de l'obscurité, et les mots "Derrière le masque…" se révèlent lettre par lettre, en Cormorant Garamond italic, couleur ivoire sur ce fond de nuit verte. Le visiteur scroll, et le masque s'ouvre symboliquement — comme une porte vers un monde qu'il n'a pas encore vu. Ce monde, c'est Kaleta. Le rêve d'un homme qui croyait en quelque chose. Les doutes. La passion. La nuit où tout a commencé. Et maintenant, cette table qui l'attend, sous les lumières chaudes de Lomé, avec des grillades dont la fumée monte doucement et des cocktails ambrés qui brillent comme du bronze africain. Le site doit faire ressentir tout ça — le mystère, la chaleur, l'élégance, l'authenticité — avant même que le visiteur ait vu un seul plat.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— ARCHITECTURE GLOBALE — MÊME PROJET REACT, MÊME CODEBASE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PAGES DE L'APPLICATION

━ PUBLIC (navigation principale) ━
  /           → Home      : hero immersif, storytelling scroll, best sellers, galerie, réservation
  /histoire   → Histoire  : "Derrière le masque" — storytelling de Chic Grossiste
  /menu       → Menu      : catalogue premium avec panier et commande WhatsApp
  /galerie    → Galerie   : immersion visuelle totale
  /contact    → Contact   : adresse, horaires, WhatsApp, carte, réseaux

━ ACCÈS RESTREINT (aucun lien dans la navigation publique) ━
  /admin      → Dashboard admin : protégé par mot de passe hardcodé
  /menu/scan  → Menu sur place  : identique à /menu + modal numéro de table bloquant + suivi commande
  /cuisine    → Interface brigade : KDS Kanban protégé par mot de passe

NAVIGATION PUBLIQUE :
  Mobile  : bottom navigation bar fixe (Home | Menu | Histoire | Contact)
            Icônes lucide-react : Home | UtensilsCrossed | BookOpen | MapPin
            Fond #17211B, bordure top 1px solid #B07A3A20, item actif couleur #B07A3A
  Desktop : top navbar horizontale sticky, fond transparent → #17211BF0 au scroll
            Logo "KALETA" à gauche en Cormorant Garamond 28px tracking 0.15em
            Liens centrés, hover bronze #B07A3A, transition 300ms ease
            Bouton "Réserver" à droite : bordure 1px solid #B07A3A, hover fond #B07A3A

NE PAS créer de lien vers /admin, /menu/scan, ou /cuisine dans la navigation.
Ces pages sont accessibles uniquement via URL directe.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— DIRECTION ESTHÉTIQUE —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

NOM DE LA DIRECTION : "Afro Luxury Ritual — Lomé nocturne"

CE QUE LE SITE N'EST PAS :
→ Pas un site africain "traditionnel chargé" avec surcharge de motifs wax multicolores
→ Pas un restaurant générique noir/gold au design vu et revu
→ Pas un fast-food africain coloré et bruyant visuellement

CE QUE LE SITE EST :
→ Un film documentaire premium sur la naissance d'un rêve à Lomé
→ Une galerie d'art contemporaine africaine qui sert à manger
→ Un rituel sensoriel — l'expérience Kaleta commence avant d'arriver

CARACTÈRE GÉNÉRAL :
Fond sombre dominant. Grille éditorial asymétrique pour les sections storytelling, modulaire pour le menu. Dense et respirant à la fois — les grands blancs (ivoire) sont utilisés comme pause narrative, comme un souffle. Très animé mais jamais agité — chaque animation a une intention. Pas de border-radius excessif. Formes géométriques douces (12–16px) ou franches (4px). Motifs masque à 3-5% d'opacité en overlays de texture sur les sections hero.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— PALETTE COULEUR OFFICIELLE —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Vert cérémonial profond   | Nuit verte de Lomé, vivante et mystérieuse   | #17211B | Fond principal, hero, sections storytelling. 70% de l'interface.
Vert palmier fumé         | Profondeur, relief, présence organique        | #314236 | Cards, hover fonds, dégradés de profondeur, header nav au scroll
Bronze africain antique   | Or qui a vécu, métal chaud et historique      | #B07A3A | ACCENT PRINCIPAL — uniquement sur CTA, prix, éléments actifs, bordures signature, icônes highlight. Maximum 20% de l'interface.
Argile brûlée             | Terre togolaise, chaleur humaine               | #8A4B35 | Accents secondaires, micro-interactions hover, CTA secondaires, séparateurs narratifs
Ivoire sable              | Lumière douce, respiration, élégance froide    | #D8C9AF | Tous les textes sur fond sombre, fonds de sections claires, contraste principal
Cuivre profond            | Moment de force visuelle rare                  | #6E3428 | À utiliser UNIQUEMENT pour 2-3 moments visuels forts dans tout le site — jamais en fond général

CSS Variables à déclarer dans :root :
--color-bg-primary: #17211B;
--color-bg-secondary: #314236;
--color-accent: #B07A3A;
--color-accent-earth: #8A4B35;
--color-text-primary: #D8C9AF;
--color-copper: #6E3428;
--color-white: #FFFFFF;

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— TYPOGRAPHIE —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Google Fonts à importer : Cormorant Garamond (400, 400italic, 600, 700) + Manrope (300, 400, 500, 600, 700)

CORMORANT GARAMOND — Titres, noms, moments d'émotion
Justification : raffinement classique africain-européen, évoque l'héritage et la profondeur narrative
  - Logo "KALETA"       : 32px / 700 / tracking 0.25em / uppercase / couleur #D8C9AF
  - Hero titre          : 72–96px mobile 48px / 600 italic / tracking 0.05em / couleur #D8C9AF
  - Titres de section   : 48px mobile 32px / 600 / tracking 0.08em / couleur #D8C9AF
  - Noms des plats      : 20px / 600 / tracking 0.03em / couleur #D8C9AF
  - Citations émotionnelles : 28px / 400 italic / tracking 0.02em / couleur #B07A3A
  - Numéro de table (cuisine) : 28px / 700 / couleur #D8C9AF

MANROPE — Textes courants, descriptions, UI
Justification : moderne, lisible, premium sans être froid — le contrepoint contemporain au Cormorant
  - Corps de texte      : 16px / 400 / line-height 1.75 / couleur #D8C9AF opacity 0.85
  - Descriptions plats  : 13px / 400 / line-height 1.6 / couleur #D8C9AF opacity 0.7 / max 2 lignes
  - Prix                : 18px / 700 / couleur #B07A3A
  - Labels catégories   : 11px / 600 / tracking 0.12em / uppercase / couleur #D8C9AF opacity 0.6
  - Boutons             : 13px / 600 / tracking 0.08em / uppercase
  - Sous-titres nav     : 12px / 500 / tracking 0.1em / uppercase

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— ICÔNES —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

RÈGLE ABSOLUE : zéro emoji dans toute l'interface. Jamais. Nulle part. Aucune exception.
Toute représentation visuelle passe par des icônes vectorielles lucide-react.
Stroke width global : 1.5 (élégance premium)

Mapping obligatoire :
- Nav Home         : Home (20px)
- Nav Menu         : UtensilsCrossed (20px)
- Nav Histoire     : BookOpen (20px)
- Nav Contact      : MapPin (20px)
- Panier FAB       : ShoppingCart (24px)
- Ajouter plat     : Plus (20px)
- Retirer plat     : Minus (20px)
- Supprimer        : Trash2 (18px)
- WhatsApp CTA     : MessageCircle (20px, couleur #25D366)
- Adresse          : MapPin (18px)
- Horaires         : Clock (18px)
- Téléphone        : Phone (18px)
- Instagram        : Instagram (18px)
- TikTok           : Video (18px)  [lucide n'a pas TikTok — utiliser Video]
- Réservation      : CalendarDays (18px)
- Table modal      : Hash (40px, couleur #B07A3A)
- Suivi pending    : Clock (24px)
- Suivi preparing  : ChefHat (24px) ou Flame (24px)
- Suivi ready      : BellRing (24px)
- Suivi served     : CheckCircle (24px)
- Admin logout     : LogOut (18px)
- Admin save       : Save (18px)
- Admin edit       : Pencil (16px)
- Admin delete     : Trash2 (16px)
- Admin export     : Copy (16px)
- Cuisine logout   : LogOut (18px)
- Cuisine archive  : Archive (18px)
- Cuisine pending  : Clock (20px)
- Cuisine flame    : Flame (20px)
- Cuisine bell     : BellRing (20px)
- Cuisine check    : CheckCircle (20px)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— ÉCRAN DE CHARGEMENT —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Fond #17211B plein écran.
Centre : texte "KALETA" en Cormorant Garamond 48px tracking 0.25em couleur #D8C9AF.
Dessous : une ligne horizontale fine #B07A3A qui se remplit de gauche à droite en 1200ms ease-in-out.
Disparition : fade-out opacity 0 en 400ms, puis unmount.
Aucun spinner générique. Aucun logo d'application standard. Seulement le mot. La ligne. Le mystère.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— VOLET 1 : SITE VITRINE PUBLIC —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

═══════════════════════════════════════════
PAGE ACCUEIL ( / )
═══════════════════════════════════════════

SECTION 1 — HERO IMMERSIVE
  Hauteur : 100vh. Fond #17211B.
  Image de fond (Unsplash query précise) : "african restaurant dark ambiance warm candlelight grill smoke lomé"
  Overlay : dégradé #17211B 60% → transparent 0% de bas en haut + overlay couleur #17211B opacity 0.55 global
  Texture masque : motif SVG répété à 4% opacity, disposition diagonale fine

  Animation d'entrée (séquence, déclenché au load) :
    1. Fondu image de fond : opacity 0 → 1, durée 1800ms, ease-out, delay 200ms
    2. Texte ligne 1 "Derrière le masque…" : reveal lettre par lettre via clip-path width 0→100%, durée 1200ms, ease-out, delay 800ms, Cormorant Garamond 28px italic #B07A3A
    3. Texte ligne 2 "KALETA" : translateY +40px → 0 + opacity 0→1, durée 900ms, ease-out, delay 2200ms, Cormorant Garamond 80px/700 #D8C9AF
    4. Texte ligne 3 "Restaurant · Lomé, Togo" : opacity 0→1, durée 600ms, delay 3000ms, Manrope 14px tracking 0.12em uppercase #D8C9AF opacity 0.6
    5. Boutons CTA : translateY +20px → 0 + opacity 0→1, durée 600ms, delay 3400ms

  CTA groupe (horizontal, centré) :
    → Bouton "Explorer le menu" : fond #B07A3A, Manrope 13px/600 uppercase tracking 0.08em, padding 16px 40px, border-radius 4px, hover fond #8A4B35 transition 300ms
    → Bouton "Notre histoire" : bordure 1px solid #D8C9AF40, même taille, fond transparent, hover fond #D8C9AF10

  Scroll indicator : icône ChevronDown (lucide-react) centré bas, animation translateY 0→8px→0 loop 1.8s ease-in-out, couleur #B07A3A opacity 0.7

  Au scroll vers le bas : parallax sur l'image de fond à 40% vitesse (background-attachment fixed ou transform JS)

---

SECTION 2 — SCROLL STORYTELLING "DERRIÈRE LE MASQUE"
Cette section est le cœur émotionnel du site. Elle se déroule comme un documentaire.
Elle est divisée en 5 chapitres. Chaque chapitre révèle progressivement l'histoire de Kaleta.

CHAPITRES — COMPORTEMENT SCROLL :
Chaque chapitre s'active quand il entre dans le viewport à 20% (IntersectionObserver threshold 0.2).
Animation d'entrée par chapitre : translateY 60px → 0 + opacity 0→1, durée 800ms, cubic-bezier(0.25, 0.46, 0.45, 0.94).
Ligne décorative gauche : 2px solid #B07A3A, hauteur 48px, apparaît en scaleY 0→1 en 400ms avant le texte.

  CHAPITRE 1 — "Le rêve"
  Layout : texte gauche (55%), image droite (45%) clip diagonal droit
  Texte : Citation en Playfair Display Italic (si disponible) sinon Cormorant italic :
    "Tout le monde me disait que c'était impossible. Je savais que c'était nécessaire."
  Sous-texte : Manrope 16px, histoire du fondateur Chic Grossiste, l'idée qui germait,
    la vision d'un restaurant qui célèbre l'Afrique sans clichés. [PERSONNALISER AVEC L'HISTOIRE RÉELLE]
  Image : ambiance intime, lumière chaude, Unsplash query : "african entrepreneur vision dark warm light"

  CHAPITRE 2 — "Le masque"
  Layout : centré, fond #314236, texte au centre avec ornement masque gauche/droite à 8% opacity
  Grande citation en Cormorant Garamond italic 40px couleur #B07A3A :
    "« Kaleta signifie masque. Et derrière chaque masque, se cache une histoire vraie. »"
  Texte : signification du nom, symbolique culturelle du masque dans la tradition togolaise et éwé,
    pourquoi ce choix, ce que le masque représente pour le restaurant.
  Séparateur décoratif : ligne fine 1px #B07A3A width 80px centré, margin 32px auto

  CHAPITRE 3 — "La naissance"
  Layout : image pleine largeur (hauteur 60vh), texte overlay centré bas
  Image : Unsplash query : "restaurant opening night lomé africa celebration warm"
  Overlay : dégradé bas #17211B opaque → transparent sur 40% hauteur
  Texte overlay : "Lomé, [date d'inauguration]. Kaleta ouvre ses portes." [À CONFIRMER]
  Sous-texte : description de la soirée d'inauguration, l'émotion, la foule, les lumières, l'ambiance

  CHAPITRE 4 — "Les saveurs"
  Layout : grille 3 colonnes, chaque colonne révèle un plat signature avec description émotionnelle
  Cards : fond #1E2B22, padding 24px, border-radius 12px, bordure top 2px solid #B07A3A
  Animation entrée : stagger 150ms entre chaque card
  Chaque card :
    - Nom du plat en Cormorant Garamond 22px
    - Description sensorielle 2 lignes Manrope 14px
    - Pas de prix ici — l'émotion d'abord

  CHAPITRE 5 — "L'invitation"
  Layout : pleine largeur, fond dégradé #17211B → #6E3428 → #17211B horizontal
  Texte centré : "Une table vous attend" en Cormorant Garamond 56px italic
  Sous-texte : "Chaque soir, Kaleta vous ouvre ses portes." Manrope 16px
  CTA : "Réserver ma table" → scroll vers section réservation

---

SECTION 3 — LES INCONTOURNABLES (Best Sellers)
  Titre de section : "Nos signature" en Cormorant Garamond 40px
  Layout : scroll horizontal snapping sur mobile, grille 4 colonnes sur desktop

  MenuItemCard signature :
    - Image : ratio 4:3, border-radius 12px, filter contrast(1.1) saturate(0.85) — rendu cinématique
    - Nom : Cormorant Garamond 20px/600 #D8C9AF
    - Description : Manrope 13px 2 lignes max #D8C9AF opacity 0.7
    - Prix : Manrope 18px/700 #B07A3A + "FCFA"
    - Badge "Populaire" si applicable : fond #B07A3A, Manrope 10px/600 uppercase, border-radius 4px
    - Bouton "+" : 36x36px, rond, fond #B07A3A, icône Plus 18px blanc, hover scale 1.1 transition 200ms
    - Hover card : translateY -4px + box-shadow 0 12px 40px #B07A3A15, transition 350ms ease

  Données lues depuis getRestaurantData().items filtrées sur popular:true et available:true

---

SECTION 4 — GALERIE IMMERSIVE
  Titre : "L'univers Kaleta"
  Layout : masonry asymétrique — pas une grille carrée. Colonnes de hauteurs variées.
  Sur desktop : 4 colonnes. Sur mobile : 2 colonnes.
  Images : filter identique à toute l'interface — contrast(1.08) saturate(0.8) — cohérence cinématique
  Hover sur chaque image : zoom scale 1.05, overlay #17211B opacity 0.3, transition 400ms ease
  Unsplash queries :
    - "african grill restaurant dark ambiance"
    - "african food photography dark moody warm"
    - "restaurant night ambiance lomé africa couples"
    - "traditional african mask art bronze dark"
    - "cocktails bar africa bronze gold dark"
    - "chef grill africa restaurant flames"

---

SECTION 5 — EXPÉRIENCE KALETA (3 piliers)
  Layout : 3 colonnes égales sur desktop, stack vertical sur mobile
  Fond : #314236

  Pilier 1 — "La Cuisine" : icône UtensilsCrossed 32px #B07A3A + titre + texte court
  Pilier 2 — "L'Ambiance" : icône Sparkles 32px #B07A3A + titre + texte court
  Pilier 3 — "Le Service" : icône Star 32px #B07A3A + titre + texte court

  Animation entrée : stagger 200ms, translateY 40px → 0

---

SECTION 6 — RÉSERVATION RAPIDE
  Fond : dégradé #17211B → #1E2B22
  Titre : "Réservez votre table" Cormorant Garamond 40px
  Formulaire inline (pas de 

 HTML — utiliser divs + onClick handlers) :

  Champs :
    - Date : input type date, style custom fond #314236, bordure 1px solid #B07A3A40
    - Heure : select custom (19h00, 19h30, 20h00, 20h30, 21h00, 21h30, 22h00)
    - Nombre de personnes : select (1-2 | 3-4 | 5-6 | 7+)
    - Occasion : select (Dîner romantique | Anniversaire | Famille | Business | Autre)
    - Nom : input text
    - Téléphone/WhatsApp : input tel

  Action CTA : ouvre WhatsApp avec message pré-formaté :
    `Réservation KALETA — [Date] à [Heure] — [N personnes] — Occasion : [Occasion] — Nom : [Nom] — Tél : [Tél]`
    window.open(`https://wa.me/[WHATSAPP À CONFIRMER]?text=${encodeURIComponent(message)}`, '_blank')

  Bouton : "Confirmer via WhatsApp" — fond #25D366, icône MessageCircle blanc, Manrope 13px/600 uppercase

---

SECTION 7 — TÉMOIGNAGES
  Titre : "Ce qu'ils disent" Cormorant Garamond 36px italic
  Layout : carousel scroll horizontal sur mobile, 3 cartes visibles sur desktop
  Card témoignage :
    - Fond #1E2B22, padding 28px, border-radius 12px, bordure gauche 3px solid #B07A3A
    - Étoiles : 5 icônes Star 14px fill #B07A3A
    - Citation : Manrope 15px italic #D8C9AF
    - Nom + info : Manrope 12px/600 uppercase tracking 0.08em #D8C9AF opacity 0.5
  [CONTENU À REMPLIR avec vrais témoignages]

---

FOOTER
  Fond : #0D1410 (plus sombre que le reste)
  Disposition 3 colonnes desktop, stack mobile :
    Colonne 1 : Logo "KALETA" Cormorant 28px + tagline "Derrière le masque, une expérience." + adresse (MapPin 16px) + horaires (Clock 16px) [À CONFIRMER]
    Colonne 2 : Navigation rapide (liens vers /menu, /histoire, /galerie, /contact) — Manrope 14px, hover #B07A3A
    Colonne 3 : Réseaux sociaux — icônes lucide-react 20px, hover #B07A3A transition 300ms + WhatsApp (MessageCircle #25D366)

  Animation entrée footer : opacity 0→1 durée 600ms au scroll
  Ligne de copyright : Manrope 11px #D8C9AF opacity 0.35, texte centré
  Séparateur décoratif : ligne fine 1px #B07A3A40 full width

═══════════════════════════════════════════
PAGE HISTOIRE ( /histoire ) — "Derrière le masque"
═══════════════════════════════════════════

Cette page est émotionnelle. Pas un "À propos" classique.
C'est un documentaire textuel et visuel.

Hero : fond #17211B, image cinématique, titre "Derrière le masque" Cormorant 64px italic
Sous-titre : "L'histoire de Kaleta" Manrope 14px uppercase tracking 0.12em

Timeline narrative (scroll vertical) :
  - Chaque étape : ligne de temps gauche (1px solid #B07A3A), date à gauche, texte à droite
  - Animation : entrée depuis la gauche translateX -30px → 0, opacity 0→1, durée 700ms
  - 6 à 8 étapes narratives depuis le rêve initial jusqu'à l'inauguration
  [CONTENU À PERSONNALISER avec vraie histoire de Chic Grossiste]

Section galerie immersive : 6 photos en grille asymétrique — derrière les scènes, l'équipe, le lieu

Citation finale : Cormorant Garamond 36px italic couleur #B07A3A, centré :
  "Kaleta n'est pas né d'une idée. Il est né d'une conviction."

CTA bas de page : "Vivez l'expérience" → /menu

═══════════════════════════════════════════
PAGE MENU ( /menu ) — VOLET 1 PUBLIC
═══════════════════════════════════════════

Composant : 

Hero mini : hauteur 40vh, image cinématique de plat, overlay #17211B 60%, titre "Le menu" Cormorant 56px

CategoryNav (sticky top 0 ou top navbar height) :
  - Scroll horizontal, pills fond #314236, border-radius 24px
  - Catégorie active : fond #B07A3A, texte #17211B
  - Clic → scroll fluide vers section
  - Catégories : Grillades | Spécialités | Poissons | Accompagnements | Boissons | Cocktails | Desserts
  - Données lues depuis getRestaurantData().categories

Grille plats : 2 colonnes mobile (< 640px), 3 colonnes desktop (≥ 1024px)
Fond inter-sections : titre de catégorie Cormorant Garamond 32px #D8C9AF + séparateur 1px #B07A3A20

MenuItemCard (voir specs composant partagé ci-dessous)
CartFab + CartDrawer (voir specs composant partagé ci-dessous)

Message WhatsApp (mode public, sans table) :
  `Commande KALETA :\n${items}\n\nTotal : ${total} FCFA\n\nNom : [nom si saisi]`
  window.open(`https://wa.me/[WHATSAPP À CONFIRMER]?text=${encodeURIComponent(message)}`, '_blank')

═══════════════════════════════════════════
PAGE GALERIE ( /galerie )
═══════════════════════════════════════════

Expérience immersive totale. Pas une grille classique.

Layout : masonry en 3 colonnes desktop, 2 mobile. Hauteurs variées (50% images portrait, 50% paysage).
Chaque image occupe toute sa cellule, object-fit cover.
Hover : overlay #17211B opacity 0.25, icône ZoomIn 24px centré fade-in, scale image 1.04, transition 400ms.
Clic : lightbox plein écran — fond #17211B opacity 0.97, image centrée, icône X (lucide) haut droite pour fermer.

Filtre de catégorie (top de la galerie) :
  Pills : Tous | Ambiance | Plats | Équipe | Événements
  Même style que CategoryNav

═══════════════════════════════════════════
PAGE CONTACT ( /contact )
═══════════════════════════════════════════

Deux colonnes desktop (infos à gauche, carte à droite), stack mobile.

Infos :
  - Logo + tagline
  - Adresse : MapPin 20px + texte [À CONFIRMER]
  - Horaires : Clock 20px + tableau jours/heures [À CONFIRMER]
  - Téléphone/WhatsApp : Phone 20px + MessageCircle 20px #25D366
  - Instagram : Instagram 20px → lien profil
  - TikTok : Video 20px → lien profil

Carte : iframe Google Maps avec style CSS sombre (filter invert(90%) hue-rotate(180deg)) ou image statique de la carte

CTA WhatsApp : bouton plein largeur fond #25D366 "Nous écrire sur WhatsApp"

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— COMPOSANTS PARTAGÉS : MENU (/menu et /menu/scan) —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

COMPOSANT : 
  /menu      → 
  /menu/scan → 
Props déterminant le comportement : affichage du bloc suivi commande, enregistrement commande localStorage, message WhatsApp avec ou sans numéro de table.

MENUITEMCARD :
  - Image : ratio 4:3, border-radius 12px, filter contrast(1.08) saturate(0.85)
  - Fond card : #1E2B22, border-radius 14px, overflow hidden
  - Nom : Cormorant Garamond 20px/600 #D8C9AF
  - Description : Manrope 13px/400 2 lignes max, line-height 1.6, #D8C9AF opacity 0.7
  - Prix : Manrope 18px/700 #B07A3A + " FCFA"
  - Badge épicé (optionnel) : fond #8A4B35, icône Flame 10px, texte "Épicé" Manrope 10px
  - Badge populaire : fond #B07A3A, Manrope 10px/600 uppercase "Populaire"
  - Bouton "+" : 36x36, rond, fond #B07A3A, Plus 18px blanc, hover scale 1.1 200ms spring
  - Si item dans panier : row [Minus 20px | count Cormorant 18px | Plus 20px], fond #314236 border-radius 20px
  - Hover card : translateY -4px + box-shadow 0 16px 40px rgba(176,122,58,0.12), transition 350ms ease
  - Plat indisponible : filter grayscale(0.8) opacity 0.5, badge "Indisponible" fond #333

CARTFAB :
  - Position : fixed bottom-right, bottom 80px (au-dessus bottom nav mobile) + 16px, right 16px
  - 56x56px, fond #B07A3A, border-radius 28px, icône ShoppingCart 24px blanc
  - Box-shadow : 0 8px 24px rgba(176,122,58,0.35)
  - Badge count : position absolute top -6px right -6px, 20x20px, fond #8A4B35, Manrope 11px/700, couleur blanc
  - Animation badge : scale 1 → 1.4 → 1, durée 300ms spring, à chaque changement de count
  - Visible uniquement si panier non vide (opacity 0 → 1 + scale 0.8 → 1, 300ms)

CARTDRAWER :
  - Mobile : bottom sheet, translateY 100% → 0, durée 380ms cubic-bezier(0.32,0.72,0,1)
  - Desktop : drawer droit 420px, translateX 100% → 0, même durée
  - Fond : #1E2B22
  - Overlay : fond #17211B opacity 0.7, clic ferme le drawer
  - Header : "Ma commande" Cormorant 24px + count + icône X haut droite
  - Item row : image 60x60 border-radius 8px + nom + prix unitaire + [Minus | count | Plus] + Trash2
  - Note optionnelle : textarea fond #314236, placeholder "Instruction particulière…" Manrope 14px
  - Sous-total : Manrope 16px/600 #D8C9AF + montant #B07A3A
  - Bouton WhatsApp : fond #25D366, MessageCircle blanc, Manrope 13px/600, pleine largeur, padding 16px
  - État vide : ShoppingCart 56px opacity 0.2 centré + "Votre panier est vide" Manrope 14px
  - Panier persisté : localStorage["kaleta_cart"]

GETRESTAURANTDATA() — Fonction partagée lecture/écriture :
  Lire depuis localStorage["kaleta_restaurant_data"] avec fallback sur DEFAULT_DATA
  DEFAULT_DATA à définir :
  ```javascript
  const DEFAULT_DATA = {
    name: "KALETA",
    tagline: "Derrière le masque, une expérience.",
    whatsapp: "[À CONFIRMER]",
    address: "Lomé, Togo [À CONFIRMER]",
    hours: { [À CONFIRMER] },
    instagram: "[À CONFIRMER]",
    tiktok: "[À CONFIRMER]",
    categories: ["Grillades","Spécialités","Poissons","Accompagnements","Boissons","Cocktails","Desserts"],
    items: [
      { id:1, name:"Poulet braisé Kaleta", category:"Grillades", description:"Marinade secrète, braise lente, fumée visible", price:4500, available:true, popular:true, spicy:false, image:"[URL Unsplash]" },
      { id:2, name:"Côtes de porc grillées", category:"Grillades", description:"Fondantes, sauce piquante maison", price:5500, available:true, popular:true, spicy:true, image:"[URL]" },
      { id:3, name:"Poisson braisé entier", category:"Poissons", description:"Tilapia ou capitaine du jour, accompagnements", price:6000, available:true, popular:false, spicy:false, image:"[URL]" },
      { id:4, name:"Cocktail Masque", category:"Cocktails", description:"Signature Kaleta, bronze et épices", price:2500, available:true, popular:true, spicy:false, image:"[URL]" },
      { id:5, name:"Frites maison", category:"Accompagnements", description:"Croustillantes, sel rose", price:1500, available:true, popular:false, spicy:false, image:"[URL]" },
      { id:6, name:"Jus de gingembre frais", category:"Boissons", description:"Maison, piquant naturel", price:1200, available:true, popular:true, spicy:false, image:"[URL]" }
    ]
  }
  ```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— VOLET 2 : DASHBOARD ADMIN ( /admin ) —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const ADMIN_PASSWORD = "kaleta2025" // ⚠️ À CHANGER ABSOLUMENT AVANT MISE EN LIGNE

ÉCRAN LOGIN (si non authentifié) :
  Fond #F8F9FA, centré vertical/horizontal
  Logo "KALETA" Cormorant 32px couleur #17211B
  Sous-titre "Administration" Manrope 12px uppercase tracking
  Input password : style minimal, bordure bottom 2px solid #17211B, fond transparent
  Bouton "Accéder" : fond #17211B, couleur blanc, Manrope 13px/600
  Erreur : Manrope 13px couleur rouge, "Mot de passe incorrect"

DASHBOARD (si authentifié) :
  Fond #F8F9FA. Style outil professionnel neutre — distinct du site public.
  Mobile-first : le restaurateur gère depuis son téléphone.

  Top bar : hauteur 52px, fond blanc, ombre 0 1px 4px rgba(0,0,0,0.08)
    Logo "KALETA ADMIN" Manrope 14px/700 #17211B + bouton LogOut haut droite

  Tabs navigation (4 onglets) : Menu | Catégories | Paramètres | Export
  Tabs : Manrope 13px/600, tab active : bordure bottom 2px solid #17211B

  ONGLET 1 — MENU (défaut)
    Liste de tous les plats groupés par catégorie
    Header catégorie : Manrope 12px/700 uppercase tracking #666
    Item row : image 48x48 border-radius 6px + nom + prix + toggle disponible/indisponible
    Toggle : fond #25D366 si disponible, #CCC si non. Icône Eye / EyeOff (lucide)
    Boutons : Pencil (modifier, #17211B) + Trash2 (supprimer, rouge #DC2626)
    Bouton "Ajouter un plat" : fond #17211B, Plus 16px blanc, Manrope 13px/600
    Formulaire plat (modal centré) : nom, description, prix, catégorie (select), image URL, spicy (toggle), popular (toggle)
    Bouton Save : fond #17211B, icône Save, pleine largeur

  ONGLET 2 — CATÉGORIES
    Liste ordonnée avec boutons flèche ChevronUp/ChevronDown
    Inline edit : clic sur nom → input éditable
    Bouton "Ajouter" + bouton Trash2 (avec confirmation window.confirm)

  ONGLET 3 — PARAMÈTRES
    Champs : Nom restaurant, Tagline, Numéro WhatsApp, Adresse, Horaires, Instagram URL, TikTok URL
    Bouton "Sauvegarder" : icône Save (lucide), fond #17211B

  ONGLET 4 — EXPORT/CONFIG
    Info explicative : "Les modifications sont sauvegardées localement dans ce navigateur uniquement."
    Bouton "Copier la configuration JSON" → clipboard (icône Copy lucide)
    Bouton "Réinitialiser aux données par défaut" → window.confirm avant exécution (icône RotateCcw lucide)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— VOLET 3 : MENU SUR PLACE ( /menu/scan ) —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Composant : 

TABLEMODAL (bloquant, non-dismissable) :
  Au chargement : lire localStorage["tableNumber"]
  Si vide → afficher le modal immédiatement. Aucune interaction avant validation.
  Modal fond #17211B, padding 40px, border-radius 16px, ombre 0 24px 64px rgba(0,0,0,0.6)
  Icône Hash (lucide, 48px, couleur #B07A3A) centré
  Titre : "Votre numéro de table ?" Cormorant Garamond 28px #D8C9AF
  Sous-titre : "Entrez le numéro indiqué sur votre table" Manrope 14px #D8C9AF opacity 0.6
  Input : grand (height 56px), centré, fond #314236, bordure 1px solid #B07A3A40, Cormorant 24px centré, placeholder "ex : 12"
  Bouton "Confirmer" : fond #B07A3A pleine largeur, height 52px, Manrope 13px/600 uppercase
  RÈGLES STRICTES :
    - Pas de croix de fermeture
    - Overlay non-cliquable
    - Pas de touche Escape
    - Saisie UNIQUEMENT manuelle — NE PAS lire de paramètre ?table= dans l'URL
    - Validation uniquement si input non vide

  Stocker : localStorage["tableNumber"] = valeur saisie
  Déverrouiller le menu → modal disparaît (opacity 0 + scale 0.95, 300ms ease-in)

ENREGISTREMENT DE LA COMMANDE (au clic WhatsApp, mode scan) :
```javascript
function handleScanOrder(cartItems, note, tableNumber) {
  const order = {
    id: "order_" + Date.now(),
    tableNumber: localStorage.getItem("tableNumber") || "?",
    items: cartItems.map(i => ({
      name: i.name, qty: i.qty,
      unitPrice: i.price, price: i.price * i.qty
    })),
    note: note || "",
    total: cartItems.reduce((s, i) => s + i.price * i.qty, 0),
    status: "pending",
    timestamp: Date.now(),
    statusUpdatedAt: Date.now()
  }
  const orders = JSON.parse(localStorage.getItem("kaleta_orders") || "[]")
  orders.push(order)
  localStorage.setItem("kaleta_orders", JSON.stringify(orders))
  localStorage.setItem("kaleta_last_order_id", order.id)
  // → continuer avec l'envoi WhatsApp
}
```

Message WhatsApp mode scan :
  `Commande KALETA — Table ${tableNumber} :\n${items.map(i => `${i.qty}x ${i.name}`).join('\n')}\n\nTotal : ${total} FCFA${note ? '\n\nNote : ' + note : ''}`

BLOC SUIVI COMMANDE (affiché SOUS la CategoryNav, visible uniquement si kaleta_last_order_id existe) :
  Polling toutes les 3 secondes + window.addEventListener("storage")
  Fond : #1E2B22, border-radius 12px, padding 16px, margin 16px

  | Status     | Icône lucide-react | Texte                              | Couleur icône |
  |------------|--------------------|------------------------------------|---------------|
  | pending    | Clock 24px         | "En attente de la cuisine…"        | #D8C9AF 50%   |
  | preparing  | ChefHat 24px       | "En préparation — patience !"      | #B07A3A       |
  | ready      | BellRing 24px      | "Votre commande est prête !"       | #25D366       |
  | served     | CheckCircle 24px   | "Commande servie · Bon appétit !"  | #25D366       |

  Animation statut "ready" : box-shadow pulse 0 0 0 0px #25D36640 → 0 0 0 12px transparent, 1.5s infinite
  Bouton "Nouvelle commande" (statut served uniquement) :
    → localStorage.removeItem("kaleta_last_order_id")
    → localStorage.removeItem("tableNumber")
    → Recharge le modal numéro de table

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— VOLET 4 : INTERFACE BRIGADE ( /cuisine ) —
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

const CUISINE_PASSWORD = "cuisine2025" // ⚠️ À CHANGER AVANT MISE EN LIGNE

Protection : si localStorage["cuisineAuth"] !== "true" → login screen
Login : fond #17211B, champ password centré, bouton fond #B07A3A
Logout : localStorage.removeItem("cuisineAuth")

Aucun lien vers /cuisine dans la navigation publique ni dans /admin.

NOTIFICATION SONORE (Web Audio API) :
```javascript
function playOrderBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain); gain.connect(ctx.destination)
    osc.type = "sine"
    osc.frequency.setValueAtTime(880, ctx.currentTime)
    osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4)
    osc.start(ctx.currentTime); osc.stop(ctx.currentTime + 0.4)
  } catch {}
}
// Double bip à chaque nouvelle commande :
// playOrderBeep(); setTimeout(playOrderBeep, 250)
```

Détection nouvelles commandes (polling 3s + storage event) :
```javascript
let knownIds = JSON.parse(localStorage.getItem("kaleta_orders") || "[]").map(o => o.id)
const checkNewOrders = () => {
  const current = JSON.parse(localStorage.getItem("kaleta_orders") || "[]")
  const newOnes = current.filter(o => !knownIds.includes(o.id))
  if (newOnes.length > 0) {
    playOrderBeep(); setTimeout(playOrderBeep, 250)
    newOnes.forEach(o => showToast(`Table ${o.tableNumber} · ${o.items.length} article(s)`))
    knownIds = current.map(o => o.id)
  }
}
```

TOPBAR CUISINE (fixe, 56px) :
  Fond #1A1208, bordure bottom 1px solid #B07A3A30
  Gauche : "CUISINE" Manrope 12px/700 tracking 0.15em uppercase #D8C9AF
  Centre : heure temps réel HH:MM Cormorant Garamond 22px #B07A3A (update chaque seconde)
  Droite : badge commandes actives (pending + preparing) + bouton Archive (icône Archive) + bouton LogOut

KANBAN 4 COLONNES :
  Desktop : 4 colonnes égales, séparateur 1px solid #B07A3A20, hauteur 100vh - 56px, scroll vertical par colonne
  Tablet : 2 colonnes visibles, EN ATTENTE + EN PRÉPARATION en premier plan

  | Colonne        | Icône lucide     | Header couleur |
  |----------------|------------------|----------------|
  | EN ATTENTE     | Clock 20px       | #C9A84C        |
  | EN PRÉPARATION | Flame 20px       | #E8883A        |
  | PRÊT           | BellRing 20px    | #25D366        |
  | SERVI          | CheckCircle 20px | #555           |

  Badge count dans chaque header (nombre de cards actives)
  Colonne SERVI : 10 dernières commandes max

ORDERCARD :
  Fond : #1A1208, border-radius 10px, padding 16px, margin-bottom 8px
  Bordure gauche : 3px solid [couleur statut]
  Animation entrée nouvelle card : slideIn depuis le haut 300ms spring + flash fond #B07A3A20 → transparent 600ms

  En-tête card :
    - "Table X" Cormorant Garamond 24px/700 #D8C9AF + heure relative Manrope 12px #D8C9AF opacity 0.5
    - Indicateur durée : < 10min → neutre | 10-20min → #B07A3A ← attention | > 20min → #DC2626 ← urgence

  Corps :
    - Liste articles : "2× Poulet braisé Kaleta" Manrope 14px #D8C9AF — sans les prix
    - Note cuisine (si non vide) : fond #314236, icône AlertCircle 14px #B07A3A, texte italic Manrope 13px

  Bouton action (pleine largeur, height 44px) :

  | Status actuel | Label                | Couleur fond        |
  |---------------|----------------------|---------------------|
  | pending       | "Prendre en charge"  | #B07A3A             |
  | preparing     | "Commande prête"     | #25D366             |
  | ready         | "Marquer servie"     | #314236             |
  | served        | (aucun bouton)       | Card opacity 0.5    |

UPDATEORDERSTATUS :
```javascript
function updateOrderStatus(orderId, newStatus) {
  const orders = JSON.parse(localStorage.getItem("kaleta_orders") || "[]")
  const idx = orders.findIndex(o => o.id === orderId)
  if (idx !== -1) {
    orders[idx].status = newStatus
    orders[idx].statusUpdatedAt = Date.now()
    localStorage.setItem("kaleta_orders", JSON.stringify(orders))
  }
}
```

TOAST NOTIFICATIONS :
  Position : top-right, stack max 3, z-index 9999
  Auto-dismiss : 5s
  Contenu : "Nouvelle commande · Table X" + count articles
  Fond : #1E2B22, bordure left 3px solid #B07A3A, padding 12px 16px, border-radius 8px
  Entrée : slide depuis la droite translateX 120% → 0, 300ms ease-out
  Sortie : translateX 120% + opacity 0, 200ms ease-in

ARCHIVAGE :
```javascript
function archiveServed() {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000
  const orders = JSON.parse(localStorage.getItem("kaleta_orders") || "[]")
  const filtered = orders.filter(o => !(o.status === "served" && o.statusUpdatedAt < cutoff))
  localStorage.setItem("kaleta_orders", JSON.stringify(filtered))
}
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— CLÉS LOCALSTORAGE — RÉFÉRENTIEL COMPLET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Clé                        | Écrit par          | Lu par                       | Contenu                          |
|----------------------------|--------------------|------------------------------|----------------------------------|
| kaleta_restaurant_data     | /admin             | toutes pages publiques       | Config restaurant + menu complet |
| kaleta_cart                | /menu, /menu/scan  | /menu, /menu/scan            | Panier en cours                  |
| kaleta_orders              | /menu/scan         | /cuisine, /menu/scan         | Tableau JSON des commandes       |
| kaleta_last_order_id       | /menu/scan         | /menu/scan                   | ID dernière commande             |
| tableNumber                | /menu/scan         | /menu/scan, /cuisine         | Numéro de table saisi            |
| adminAuth                  | /admin             | /admin                       | "true" si authentifié admin      |
| cuisineAuth                | /cuisine           | /cuisine                     | "true" si authentifié cuisine    |

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— ANIMATIONS SYSTÈME — CATALOGUE COMPLET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

SCROLL REVEALS (IntersectionObserver) :
  Seuil : 0.2 (20% visible déclenche)
  Entrée standard : translateY 48px → 0 + opacity 0→1, durée 720ms, cubic-bezier(0.25,0.46,0.45,0.94)
  Stagger entre enfants : 120ms par élément
  Ne jouer qu'une fois (unobserve après première animation)

TRANSITIONS ENTRE PAGES :
  Sortie : opacity 1→0, durée 200ms ease-in
  Entrée : opacity 0→1, durée 300ms ease-out, delay 50ms

HOVER BOUTONS BRONZE :
  Fond : transition background-color 280ms ease
  Scale : 1 → 0.97 (press feedback), transition 100ms ease

HOVER CARDS PLAT :
  translateY -4px, box-shadow 0 16px 40px rgba(176,122,58,0.12)
  Transition : 350ms cubic-bezier(0.34,1.56,0.64,1) — léger overshoot spring

BOTTOM SHEET CARTDRAWER :
  Entrée : translateY 100% → 0, durée 380ms cubic-bezier(0.32,0.72,0,1)
  Overlay : opacity 0→0.7, durée 350ms ease
  Sortie : translateY 0 → 100%, durée 300ms ease-in

BADGE PANIER :
  Changement de count : scale 1 → 1.4 → 1, durée 300ms cubic-bezier(0.34,1.56,0.64,1)

TABLEMODAL SCAN :
  Entrée : opacity 0→1 + scale 0.92→1, durée 300ms ease-out
  Validation réussie : opacity 1→0 + scale 1→0.95, durée 300ms ease-in

ORDERCARD CUISINE (nouvelle commande) :
  Entrée : translateY -20px → 0 + opacity 0→1, durée 400ms cubic-bezier(0.34,1.56,0.64,1)
  Flash fond : background #B07A3A30 → transparent, durée 600ms ease-out

INTERDIT absolument :
  - Bounce excessif (elasticity > 0.3 visuellement)
  - Animations de fond (particules, orbes flottants)
  - Transitions sans durée définie
  - Effets génériques @keyframes de librairie non stylisés

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
— TRAITEMENT IMAGES — COHÉRENCE CINÉMATIQUE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CSS global uniforme pour toutes les images du site :
  filter: contrast(1.08) saturate(0.82) brightness(0.96)

Objectif : rendu cinématique cohérent — lumières chaudes conservées, saturation légèrement abaissée pour ne pas "crier", contraste légèrement amplifié pour la profondeur.

Overlays directionnels sur sections hero :
  linear-gradient(to top, #17211B 0%, #17211B60 40%, transparent 70%)
  linear-gradient(to right, #17211BCC 0%, transparent 60%) — pour texte latéral

Format clips :
  Rectangles droits (border-radius 12-16px) pour cards menu
  Clips diagonaux (clip-path: polygon) pour images de storytelling
  Pleine largeur sans arrondi pour les sections cinématiques hero

Queries Unsplash précises par usage :
  Hero home        : "african restaurant dark moody candlelight dinner lomé"
  Storytelling     : "african entrepreneur passion vision dark warm portrait"
  Menu grillades   : "african grilled meat dark background smoke restaurant"
  Menu poissons    : "grilled fish dark background warm light africa restaurant"
  Cocktails        : "cocktail dark bar bronze africa night"
  Galerie ambiance : "africa restaurant night couples dining warm ambient"
  Galerie cuisine  : "chef cooking grill africa fire kitchen professional"
  Histoire         : "africa building construction dream passion warm bokeh"