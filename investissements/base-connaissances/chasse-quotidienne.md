# La Chasse quotidienne — méthodologie du dénicheur d'opportunités

Créé le 2026-07-27 (demande Tanguy : « un vrai dénicheur qui me trouve très
tôt des marchés ou entreprises — basses qui vont remonter, ou émergentes —
en se basant sur la presse spécialisée, avec toute la puissance de Fable »).

## Principe

Chaque réveil de routine lance **2-3 agents de recherche EN PARALLÈLE**
(outil Agent, type general-purpose) — pas une simple recherche d'actualité :

1. **L'agent presse spécialisée du jour** (rotation ci-dessous) : scanne
   les sources à haut signal de son secteur et extrait des SIGNAUX EARLY.
2. **L'agent screening quantitatif** : la recette du jour de l'entonnoir
   (movers avec cause, cluster buys, révisions, 52w-low quality, liste de
   courses, événements techniques).
3. **L'agent contre-analyse** (si une candidate de la veille attend) :
   grille pépite complète + thèse inverse (qui vend et pourquoi).

La session principale consolide : candidates notées sur la grille (≥ 7 →
section AUTRES PISTES de la newsletter avec explication complète ; < 7 →
une ligne « étudié X, écarté parce que… »). Le travail de détection est
VISIBLE même quand il ne débouche pas.

## Ce qu'est un « signal early » (ce que les agents cherchent)

- Contrat/commande structurant qui change l'échelle d'une société
- Inflexion de marge ou de carnet AVANT que le consensus l'intègre
- Rupture technologique/réglementaire qui crée ou rouvre un marché
- Capex massifs annoncés par les géants → qui sont les fournisseurs cotés ?
- Cluster d'achats de dirigeants / entrée d'un activiste / OPA sectorielle
  (la 1ʳᵉ OPA d'un secteur décoté en annonce d'autres)
- Chute violente d'une valeur de qualité pour une raison identifiée
  temporaire (multiple, pas fondamentaux)
- Nouveau véhicule d'accès (reclassement d'indice, IPO à venir, listing)
- ⚠️ Anti-signal : ce qui fait déjà la une grand public est trop tard.
  Le bon signal est dans la presse SPÉCIALISÉE avant la généraliste.

## Calendrier de rotation des agents presse (1 secteur/jour)

| Jour | Terrain de chasse | Sources prioritaires (via WebSearch) |
|---|---|---|
| **Lundi** | Tech, IA, semis | The Information (titres), TechCrunch, Sifted (tech UE), SemiAnalysis/Chipstrat, VentureBeat — levées, ruptures produit, design wins, chaînes de valeur des capex hyperscalers |
| **Mardi** | Santé, biotech | Endpoints News, Fierce Pharma/Biotech, STAT News — readouts cliniques, décisions FDA/EMA, M&A pharma, plateformes technologiques |
| **Mercredi** | Industrie, énergie, défense | Usine Nouvelle, Defense News, contrats OTAN/DGA, IEA, capex énergie/infra — carnet de commandes, goulets d'étranglement, fournisseurs critiques |
| **Jeudi** | France & smalls Europe | Zonebourse « Small & Mid : les choix des stars de la gestion », reportings mensuels Indépendance AM/HMG/Raymond James, BFM Bourse, Market Review Euroland, forum Investisseurs Heureux — + positions courtes AMF sur valeurs suivies |
| **Vendredi** | Émergents & monde | Nikkei Asia, Economic Times (Inde), Caixin, flux EM (EPFR via presse), reclassements d'indices, réformes de marché |
| **Samedi (Revue)** | 🔧 **CHANTIER D'UNIVERS** *(remplace « smart money » depuis le 03/08/2026 — voir ci-dessous)* | Constituer ou exploiter un référentiel de valeurs peu couvertes, avec capi sourcée, exposition chiffrée, ticket et liquidité. Le terrain smart money est **hors service** : 7 sources initiés en 403, dont sec.gov, et les 3 replis testés échouent. **🔒 RE-TESTÉ ET RECONFIRMÉ le 15/08** — 6 portes rouvertes, 6 fermées (abcbourse, insiderscreener, transactions-amf.swaoo, data.gouv.fr, FSMA Belgique, Fortuneo). Le re-test était motivé par la date de dépôt des 13F du T2 (14/08) ; **il n'a rien produit.** Prochaine fenêtre 13F : 14/11/2026 — **ne pas replanifier ce terrain pour autant** |
| **Dimanche (Prépa)** | Prospectif & thèmes | Catalyseurs datés à venir (radar), thèmes pré-consensus (pipeline analyse-prospective : thème → thèse → timing → véhicule), revue des « étudiés-écartés » du mois |

### ⚠️ RÈGLE DE PRÉSÉANCE (encodée le 15/08/2026 — après l'avoir violée)

**Ce qui s'est passé** : le prompt de routine fixe « samedi = smart money ».
J'ai briefé le chasseur là-dessus **sans avoir lu ce fichier**, où le terrain
est classé hors service depuis le 03/08. Je ne l'ai vu qu'après, l'agent
tournant déjà.

> **1. Une mise HORS SERVICE écrite et motivée PRIME sur la rotation du
> prompt.** La rotation dit quel terrain viser ; ce fichier dit lesquels sont
> morts. Le second gagne.
>
> **2. Exception, et elle doit être NOMMÉE** : un **fait nouveau daté** peut
> justifier UN re-test. Le 15/08, ce fait existait — la date limite de dépôt
> des 13F du T2 était la veille. Un re-test sur fait nouveau est légitime ;
> un re-test par habitude de rotation ne l'est pas.
>
> **3. Un re-test s'arme toujours d'un REPLI.** Ne jamais laisser un canal
> mort produire une journée vide : le brief doit contenir le chantier de
> substitution dès le départ.
>
> **4. La cause racine** : la routine impose de lire la mémoire persistante
> AVANT la chasse. Je l'appliquais au seul `classement-opportunites.md`.
> **Un fichier de méthode est de la mémoire persistante au même titre qu'une
> liste de candidates** — `chasse-quotidienne.md` se lit avant de briefer,
> pas pendant que l'agent tourne.

## 🔴 DEUX RÈGLES DU TERRAIN RÉGLEMENTAIRE (encodées le 16/08/2026)

Chasse prospective du 16/08 : **8 mécanismes datés examinés, 0 retenu.**
Mais deux enseignements de méthode, tous deux coûteux à ignorer.

### ① LE REPORT EST LE MODE DE DÉFAILLANCE DOMINANT — vérifier la date AVANT d'analyser

**Sur 8 mécanismes, DEUX portaient une date FAUSSE dans les premiers
résultats de recherche** — et dans les deux cas c'était un **report** :

| Thème | Date servie | Date RÉELLE | Texte |
|---|---|---|---|
| Décret thermostat France, parc **existant** | 01/01/**2027** | **01/01/2030** | décret n° **2025-1343 du 26/12/2025** |
| **ETS2** (marché carbone bâtiments/transport) | 01/01/**2027** | **2028** | trilogue du **10/12/2025** |

**Le décret thermostat serait passé d'« obligation sur ~37 millions de
logements dans 16 mois » à « obligation sur le neuf, soit ~1 % du parc par
an ».** Toute la thèse tenait à cette date.

> **RÈGLE : sur tout thème réglementaire, la première requête n'est PAS
> « quel est le mécanisme » mais « ce texte a-t-il été reporté ou modifié ? »**
> — requête ciblée « report / postponement / décret modificatif », **avant
> toute analyse.** Un texte se date à son **obligation effective**, jamais à
> sa publication.
>
> 🎯 *Signe de qualité d'une source : le report du décret thermostat a été
> confirmé par **Delta Dore, fabricant de thermostats** — un acteur qui
> n'a aucun intérêt à annoncer que son marché obligatoire recule de trois
> ans. **Une source qui parle contre son propre intérêt vaut deux sources
> neutres.***

### ② UN PÉAGE CRÉÉ PAR UNE RÈGLE PEUT ÊTRE DÉFAIT PAR LE FAISEUR DE RÈGLE

**CORSIA** avait tout du goulot parfait : phase obligatoire en janvier 2027,
couverture passant de ~64 % à ~87 % des émissions de l'aviation
internationale, demande estimée à **170-236 Mt CO2e** contre seulement
**~41 Mt d'unités éligibles** vérifiées. Une pénurie de 4 à 6 pour 1.

**Ce qui l'a tué** : la Commission européenne a **assoupli les critères de
qualité** des crédits de phase 1 — *précisément parce que l'offre était très
en deçà de la demande.*

> **Un goulot dont l'autorité peut réduire la contrainte par décision
> administrative n'est pas un goulot.**

**C'est la TROISIÈME espèce de contournement en trois semaines, et il faut
les tenir ensemble** :

| Dossier | Le péage supposé | Par quoi il est contourné |
|---|---|---|
| **BESI** (10/08) | assemblage hybride de puces | une **décision de comité de normalisation** |
| **Stevanato** (11/08) | flacon/seringue des anti-obésité | un **comprimé** — substitution produit |
| **CORSIA** (16/08) | pénurie d'unités carbone éligibles | **le régulateur relâche sa propre règle** |

> 🔑 **La généralisation** : *un péage RÉGLEMENTAIRE porte une voie de
> contournement de plus qu'un péage physique — celle du faiseur de règle.*
> Et cette voie s'ouvre **d'autant plus que le péage est rentable**, puisque
> c'est la rareté elle-même qui déclenche la pression politique.
> **Un goulot réglementaire trop beau est auto-destructeur.**

**Même schéma sur la consigne / PPWR** : deux échappatoires légales — la
**dérogation aux États atteignant 80 % de collecte en 2026**, et la
**consigne DIGITALE** que la Belgique laisse tester (un smartphone remplace
la machine). *C'est littéralement le cas « un comprimé remplace le flacon »,
transposé.*

### ③ INVERSION DU TERRAIN : chasser à partir du VÉHICULE, pas de la RÈGLE

**Le constat, et il est structurel** : sur 8 mécanismes, **3 sont morts faute
de véhicule achetable** — pas faute de qualité.

- *Fin de la salderingsregeling néerlandaise au 01/01/2027* (loi adoptée le
  17/12/2024) : **le meilleur mécanisme de la session** — l'autoconsommation
  devient du jour au lendemain la seule valeur du parc PV résidentiel
  néerlandais. **Encaisseurs : tous privés** (Zonneplan, HomeWizard, Sessy)
  ou hors zone.
- *Extinction de la 2G en France* (arrêt Orange **22/09 → 20/10/2026**) :
  ~**11,8 M d'appareils**, coût ≥ **685 M€** *(MONO-SOURCE, portée par une ONG
  militante — ordre de grandeur, pas un fait)*. Obsolescence pure, datée,
  **non contournable**. **Encaisseurs : Kone (Helsinki, exclu), Schindler
  (Suisse, exclu), Otis (immatériel).** Le seul pure play français, Cogelec,
  **n'est plus coté.**
- *REP emballages professionnels FR* (01/01/2027) : aucun véhicule identifié.

> **L'ACHETABILITÉ N'EST PLUS UN FILTRE EN AVAL : elle est devenue la CAUSE
> PREMIÈRE de mortalité des thèmes réglementaires** — parce que l'Europe fait
> payer ses obligations par des acteurs privés ou nordiques.

**RÈGLE : le terrain réglementaire se chasse désormais À PARTIR DU
VÉHICULE.** On part de la liste des small/mid caps Paris-Amsterdam-Bruxelles
et on demande, pour chacune : *quelle obligation datée tombe dans son carnet ?*
**Partir de la règle produit des thèmes brillants et inachetables** — la
session du 16/08 en a produit trois d'affilée.

*C'est la même conclusion que le chantier défense de la veille (5 sociétés,
aucune achetable-non courue-documentée) : deux terrains consécutifs disent
que le point de départ est le mauvais.*

### ⚠️ CORRECTION DE CETTE RÈGLE, 24 HEURES APRÈS — l'inversion marche, et ne suffit pas

**Appliquée au terrain tech le 17/08. Résultat mesurable :**

| | Partir du THÈME (14-16/08) | **Partir du VÉHICULE (17/08)** |
|---|---|---|
| Sociétés achetables trouvées | ~2 sur 13 | **4 sur 5** |
| Événements datés trouvés | 8, mais chez des acteurs privés/nordiques | **4, tous chez des cotés PEA** |
| Requêtes | 14 | **12** |
| Signaux retenus | 0 | **0** |

> **L'inversion résout le problème d'ACHETABILITÉ. Elle ne résout pas le
> problème de PRIX.**
>
> Sur une place aussi étroite que Paris-Amsterdam-Bruxelles, les ~10
> véhicules tech praticables sont **suivis par tout le monde**, et leur
> événement daté est **repricé le jour même** : Soitec **+24 % en une
> séance** le 23/07, TKH **+9,5 %** le 11/08, Melexis avec un **objectif de
> consensus médian SOUS le cours**.
>
> **🔑 Je suis passé d'un mur d'ACHETABILITÉ à un mur d'EFFICIENCE. C'est un
> progrès de diagnostic, pas un progrès de rendement.**

**La conséquence, et il faut l'accepter plutôt que de la contourner** : sur
ce terrain, **chercher une sous-réaction à une nouvelle publiée est une
impasse structurelle** — cinq zéros le disent. Ce qui reste vivant :

1. **Les anomalies qui jouent APRÈS l'événement, pas avant.** Le *drift
   post-scission* est documenté académiquement et se joue **à la cotation de
   l'entité séparée**, pas au vote. *TKH est le cas d'école en cours :
   l'AGE du 03/09 n'est PAS le moment intéressant ; la cotation de
   l'Electrification séparée l'est.*
2. **Les sociétés structurellement sous-couvertes** — le chantier d'univers,
   pas la veille d'actualité.
3. **Les décotes sans événement**, où il n'y a rien à repricer *(Barco :
   sous sa valeur comptable, près de son plus bas 10 ans, et **aucun**
   catalyseur avant février 2027)*.

### 🔢 NOUVEAU CONTRÔLE ARITHMÉTIQUE — la fourchette 52 semaines périmée

Détecté le 17/08 sur TKH : fourchette servie **31,54 – 48,14 €** alors que le
cours **daté** du 14/08 est **52,65 €**.

> **Un plus-haut 52 semaines INFÉRIEUR au cours du jour est une
> impossibilité arithmétique.** La fourchette est donc périmée — et une
> fourchette périmée fait paraître un titre **plus proche de son sommet**
> qu'il ne l'est, ou l'inverse.
>
> **Usage autorisé d'une fourchette non datée : borne basse historique
> seulement. Jamais comme mesure de distance au sommet.**

*Quatrième contrôle du même genre, tous nés d'une panne du canal : bouclage
`cours_veille × (1+var)`, `capi ÷ titres` interdit, somme des composantes
d'un indice, et désormais la cohérence fourchette/cours.*

### ✅ Une règle encodée hier a mordu aujourd'hui

**Equasens** portait le Ségur numérique en santé Vague 2 — mécanisme
réglementaire financé et daté, taillé pour un éditeur de logiciels de santé
français, sur le seul véhicule tech **décoté** de la session (−24,4 % sur un
an).

**Tué par la règle du report, écrite la veille** : le calendrier a **déjà
glissé deux fois** *(fin de réalisation 17/03/2027 → **22/06/2027** ; solde
16/06/2027 → **28/09/2027**)*. Et par la règle 16 : Ségur V2 a produit
**0,6 M€ au S1 2026 sur un CA de 124,5 M€ — 0,5 %.** *Une optionnalité, pas
un marché créé.*

> **La règle du report a fait son travail avant même que j'écrive la
> thèse.** *Elle avait 24 heures.*

## Brief type d'un agent presse (template)

> « Tu es un chasseur d'opportunités d'investissement. Date : [date].
> Scanne via WebSearch l'actualité SPÉCIALISÉE [secteur du jour] des
> 3-7 derniers jours ([sources du jour]). Extrais 3-5 SIGNAUX EARLY
> (définition : [liste ci-dessus]). Pour chaque signal : (1) le fait précis
> daté avec sa source ; (2) la ou les sociétés COTÉES exposées (ticker,
> place) ; (3) pourquoi c'est early (qu'est-ce que le consensus n'a pas
> encore intégré) ; (4) le risque évident ; (5) la prochaine étape de
> vérification. Ignore ce qui fait déjà les gros titres généralistes.
> Réponse dense, factuelle, sources en liens. »

## Brief type de l'agent contre-analyse (candidate retenue la veille)

> « Analyse adversariale de [société]. (1) Passe la grille : qualité /3
> (Novy-Marx, ROIC 5 ans, F-Score), prix /3 (reverse DCF : quelle
> croissance est pricée ?, EV/EBIT vs historique), catalyseur /2, risque
> /2. (2) Construis la MEILLEURE thèse inverse : qui vend, pourquoi, que
> disent les shorts ? (3) Kill criteria mesurables si achat. (4) Verdict
> /10 et sizing selon regles-vente-sizing.md. »

## Le pipeline à trois étages (mis à jour 27/07 — agents dédiés)

**Étage 1 — DÉTECTION** : agent `chasseur-pepites` (défini dans
`.claude/agents/chasseur-pepites.md`, charte v2 : budget de session en 3
phases, 16 règles de recherche, 6 kill-tests systématiques, playbooks par
terrain, protocole jour creux, arsenal terrains-invisibles.md). Trouve les
signaux early, les source, les
étiquette. L'agent screening relève AUSSI chaque matin le chiffre du jour
des « Surveillances du Juge » (radar-catalyseurs.md) : déclencheur touché
ou approché < ~5 % → fast-track Arbitre → 🔔 PROPOSITION dans la
newsletter du jour même.

**Étage 2 — RÉFUTATION** : agent `avocat-diable`
(`.claude/agents/avocat-diable.md`, charte v2 : steelman d'abord,
protocole 6 coups, instruction ACH par hypothèses rivales, bibliothèque
de base rates chiffrées, pondération des preuves par likelihood ratios,
critères de bascule anti-hedging). Reçoit chaque signal solide du Chasseur SANS son
contexte (indépendance volontaire) et tente de le détruire. Verdict :
CONFIRMÉ / AFFAIBLI / RÉFUTÉ + probabilité ancrée sur base rate.

**Étage 3 — ARBITRAGE** : agent `arbitre-investissement`
(`.claude/agents/arbitre-investissement.md`, charte v2 : qualité du débat
notée A/B/C, arbre de probabilité multiplicatif, table d'espérance à 3
scénarios sur verdict serré, test de corrélation au portefeuille, feedback
de calibration mécanique). Reçoit le dossier HAUSSIER (Chasseur) ET le
dossier BAISSIER (Avocat) sur les signaux CONFIRMÉS et AFFAIBLIS, les pèse
impartialement depuis l'état GLOBAL du portefeuille, et rend la décision :
ACHAT (montant + programme) / SURVEILLANCE (contrat 4 champs : déclencheur
précis + échéance de re-test + ligne radar + expiration) / PASSE. C'est lui qui
formalise ce que la session principale faisait implicitement — un juge
neutre, ni chasseur ni avocat, pour éviter que l'Avocat ait le dernier
mot par construction. Les RÉFUTÉS ne vont pas à l'arbitrage (morts,
journalisés avec le fait tueur).

La session principale reprend la décision de l'Arbitre pour la
newsletter (elle peut la nuancer mais journalise tout désaccord).
Dialectique : Chasseur (thèse) → Avocat (antithèse) → Arbitre (synthèse).

⚠️ Si les agents personnalisés ne sont pas chargés dans la session
(erreur « agent type not found ») : utiliser general-purpose en collant le
contenu du fichier de définition en préambule du prompt.

## Règles de la chasse

1. **La rareté fait le signal** : 0 pépite trouvée = le dire ; ne jamais
   forcer. Mais chaque semaine doit produire ≥ 1 candidate JAMAIS évoquée
   (règle de sang neuf).
2. **Trois étages obligatoires** (ci-dessus) : un signal presse n'entre
   JAMAIS en newsletter sans être passé par l'Avocat du Diable. Le signal
   frais se raconte (« détecté, à l'étude — verdict demain »), la reco
   attend le verdict + la grille.
3. **Les grandes entreprises comptent autant que les petites** : « être au
   bon moment au bon endroit » vaut pour un géant en promo injustifiée
   (le setup MSFT) autant que pour une small inconnue. La grille est la
   même.
4. **Traçabilité** : chaque signal détecté est journalisé (retenu, à
   l'étude, écarté + raison) — c'est la matière de la revue d'ancrage
   mensuelle et de la Vérif' des appels.
5. **Budget d'agents** : 2-3 agents par routine, pas plus (coût/temps).
   Les sprints profonds multi-agents restent déclenchés par Tanguy.
6. **On ne peut pas détecter une exposition sous-estimée sans référentiel
   de comparaison** (diagnostic du 31/07/2026). Voir le chantier ci-dessous.

## 📉 DIAGNOSTIC DE RÉGIME — 4 chasses à zéro d'affilée (30/07 → 03/08)

France-smalls · émergents · smart money · tech : **quatre terrains, quatre
zéros.** Ce n'est pas une méthode défaillante, et il faut résister à deux
mauvaises réactions : baisser la barre, ou multiplier les requêtes.

**Ce que les quatre sessions disent en commun :**
- **T2 (nouveauté) tue presque tout.** Le marché re-note violemment depuis
  mi-juillet (Nasdaq −3,2 % sur le mois, MSFT +15,5 % en une séance, Vicat
  +13 % et Sanofi −9 % le même jour). Dans ce régime, **une information
  publiée est intégrée en heures**, pas en semaines.
- **Le terrain d'actualité est structurellement épuisé.** Le 03/08 l'a
  montré au plus près : la piste « fournisseur de rang 2 dont le donneur
  d'ordre annonce un capex » — la bonne piste en théorie — a mené aux deux
  seules valeurs PEA du créneau, **toutes deux déjà à +70 % et +82 % en
  2026**, et étiquetées « pépite des semi-conducteurs » par la presse
  boursière grand public. **Le 2ᵉ dérivé en PEA n'est pas un angle mort,
  c'est un consensus de place small-cap.**
- **Ce qui a produit de la valeur, c'est le CHANTIER**, pas la veille : la
  constitution de l'univers émergents-PEA (02/08) a révélé une poche
  entière — les sociétés dont les *actifs* sont émergents mais les *ventes
  facturées ailleurs*, que les écrans de screening classent mal.

### 🔁 CONFIRMATION du 05/08 — le zéro est STRUCTUREL, et c'est la 2ᵉ fois

Le terrain défense a produit **exactement le même mécanisme** que le terrain
émergents le 31/07, et cela transforme une anecdote en motif :

> **Le goulet est réel, documenté, vérifiable — et aucun de ses maillons
> n'est cotable en PEA.**

- **Émergents (31/07)** : la contrainte d'achetabilité élimine ~90 % du
  champ ; les meilleurs actifs (CDMO, distribution africaine, logistique
  portuaire) ont quitté la cote.
- **Défense (05/08)** : la liste officielle des goulets de la base
  industrielle et technologique de défense française **existe, est publique
  et fiable** (rapport du Sénat) — poudres et nitrocellulose, forgeage de
  grosses pièces, électronique durcie. **Eurenco, Aubert & Duval,
  ArianeGroup, Roxel, Manoir : tous non cotés ou hors route PEA.**
  **Terrain réel, véhicule inexistant.**
- **Santé (04/08)** : idem — le façonnier avec capacités américaines, maillon
  gagnant du régime tarifaire, est **privé (PCI, Recipharm, GRAM) ou suisse
  (Lonza, Siegfried, Bachem)**.

**Trois terrains, trois fois le même mur — et ce n'est PAS un mur
d'information, c'est un mur d'achetabilité.** La consigne « chercher le
fournisseur de rang 2-3 dans un goulet vérifié » est méthodologiquement
juste ; elle échoue sur l'univers, pas sur la méthode.

**Conséquence : un chantier d'univers rend plus qu'une veille d'actualité**
sur ces terrains. Prochains chantiers à programmer le samedi :
« fournisseurs de défense cotés hors grands maîtres d'œuvre, routes
Paris/Amsterdam/Bruxelles » ; puis « sociétés à VE < trésorerie en zone
PEA » (le screening VE<cash n'est pas atteignable par recherche indexée —
il demande un référentiel constitué).

### 🔴 CORRECTION du 05/08 — ma lecture de régime du 04/08 est INVALIDÉE

**Ce que j'ai écrit hier**, sur la base de Palantir (beat sur les 4 lignes
→ **+15 %**) : *« le sentiment sur les valorisations IA extrêmes n'est PAS
en phase de purge — il est en phase de RE-VALIDATION par les
fondamentaux. »*

**AMD a publié le soir même et a battu sur les QUATRE mêmes lignes** — CA
11,5 Md$ (+50 %), **Data Center 6,7 Md$ (+107 %)**, BPA non-GAAP 1,66 $,
guidance T3 12,7-13,3 Md$ — **et le titre a perdu 8,94 % en after-hours.**

> **Deux « beat » complets, deux réactions opposées à 24 heures
> d'intervalle. L'hypothèse « re-validation par les fondamentaux »
> n'explique pas AMD.**

**L'hypothèse rivale explique les deux** : *le marché re-valide le
LOGICIEL et purge le HARDWARE.* C'est exactement le **SOX −1,9 % contre
Nasdaq +2,1 %** que j'avais noté le 03/08 — **et que j'avais rangé en
observation secondaire au lieu d'en faire l'hypothèse principale.**

**Ce que ça change concrètement** : **NVDA pèse 22 % du portefeuille et
publie fin août.** AMD est le substitut disponible le plus proche, et **il
est négatif**. Ce n'est pas un signal d'action — la charte interdit de
vendre sur le prix, et le critère d'alerte NVDA (« capex abaissé par deux
grands acheteurs ») n'est pas près de se déclencher. Mais c'est un **fait
qui invalide une phrase publiée**, et la correction est due.

**Leçon de méthode** : j'ai tiré une loi de régime **d'une seule
observation**, en reléguant l'observation contradictoire du même jour au
rang de note. **Une lecture de régime exige au moins deux événements de
même nature, et doit expliquer les DEUX** — sinon c'est une narration
construite sur le dernier fait vu.

### 📉 Marqueur de régime — la défense européenne ne paie plus le récit

**Indice défense européen −12 % depuis mi-janvier contre Stoxx 600
+7,5 %.** Rheinmetall **−40 % depuis son pic de janvier**, *malgré* une
guidance de croissance de CA de **+45 % en 2026**.

> **Le thème ne paie plus le récit, il paie l'EXÉCUTION.** Sur ce terrain,
> la prochaine chasse doit viser les **écarts d'exécution** (marge tenue vs
> promise, conversion du carnet en cash), **pas les carnets de commandes**
> — qui sont désormais intégralement pricés, voire sanctionnés.

Illustration du jour : **Dassault Aviation** publie un S1 à +46 % de CA et
+83 % de résultat opérationnel, carnet 45,4 Md€ → **+10 % dès l'ouverture**,
réaction proportionnée, fait consommé. **Exosens** relève ses objectifs et
**recule**, après +149 % en 2025 et +24 % YTD.

**Conséquence encodée** : le créneau du samedi, dont le terrain « smart
money » est hors service, devient un **CHANTIER D'UNIVERS**. On ne cherche
plus l'information fraîche là où mille personnes la cherchent ; on
construit des référentiels de valeurs peu couvertes, puis on y cherche le
mal-pricé. **Un référentiel se périme lentement ; une actualité se périme
en heures.**

⚠️ **Ce diagnostic ne justifie PAS d'assouplir les kill-tests.** Quatre
zéros honnêtes valent mieux qu'un signal fabriqué : sur la même période,
le système a évité un contrat mort-né sur Vicat, un renfort MSFT à
l'asymétrie déjà consommée, et un faux « drift » Sidetrade fondé sur des
cotations périmées de 25 %. **Le refus est la compétence, pas l'échec.**

## ✅ CHANTIER CLOS le 02/08/2026 — univers émergents accessible en PEA

Ouvert le 31/07 après un 0 signal, **livré le 02/08** : 12 sociétés
documentées, 4 écartées avec motif, 32 requêtes.
**→ Le référentiel vit désormais dans `univers-emergents-pea.md`.**

Les trois enseignements qui changent la façon de chasser ce terrain :
1. **La route PEA passe par Lisbonne et Bruxelles, pas par Paris** — les
   deux seules sociétés à CA majoritairement émergent sont portugaises
   (Mota-Engil 78 %, Jerónimo Martins ~79 %). Pas d'équivalent français.
2. **Chercher dans le groupe B** — actifs 100 % émergents mais ventes
   facturées ailleurs (Sipef facture 34 % en Suisse : ce sont des desks de
   négoce). **C'est là que les écrans de screening se trompent, donc là que
   le terrain est le moins couru.**
3. **Le champ accessible a RÉTRÉCI sur dix ans** : plus de banque ni de
   télécom émergente sur Euronext, la distribution africaine est partie avec
   le retrait de CFAO, la logistique portuaire avec la cession Bolloré.
   **Le 0 signal du 31/07 était mécanique, pas malchanceux.**

⚠️ **Action bloquante en attente** : vérifier que Fortuneo route Euronext
Lisbonne et Bruxelles. **L'éligibilité PEA ne garantit pas l'accès du
courtier** — sans cette vérification, la moitié de cet univers n'existe que
sur le papier.

## 🗓️ CORRECTION DE MÉTHODE — vérifier le CALENDRIER avant de définir le terrain (06/08/2026)

**7ᵉ zéro consécutif.** Il est propre, mais une partie de sa cause était
**dans ma main, pas dans le marché**.

J'ai briefé le Chasseur du jeudi sur une « saison S1 en cours » sur la cote
française. **Elle était terminée** : 38 des 40 valeurs du CAC 40 ont publié
**entre le 16 et le 31 juillet** ; il ne restait qu'**Eiffage** (fin août)
et **Pernod Ricard** (27/08). J'ai envoyé un agent chasser un gisement que
j'avais moi-même décrit comme ouvert alors qu'il venait de se refermer.

> **C'est le même schéma que le 0 des émergents du 31/07**, dont l'analyse
> post-mortem a montré qu'il était « mécanique, pas malchanceux » — le champ
> accessible avait rétréci sur dix ans. Deux fois de suite, le zéro était
> **prévisible avant le lancement**, par une vérification que je n'ai pas
> faite.

**Règle encodée** : avant de définir le terrain d'un jour, **vérifier l'état
du calendrier de publication de ce terrain**. Un terrain dont la saison est
close ne produit pas de faits neufs — il produit des archives, et les
archives sont exactement le piège documenté ci-dessous.

Corollaire pour la rotation : quand le terrain du jour est en creux de
calendrier, **le convertir en chantier d'univers** (comme le samedi) plutôt
que de lancer une chasse d'actualité qui n'a rien à trouver. La rotation
sert la couverture, pas le rituel.

### 🎣 3ᵉ piège d'archive en six jours — et le plus dangereux des trois

Une requête sur la séance du 06/08 a remonté : **CAC 40 −0,60 % à
8 408,27 pts · Hermès −11,03 % · Sanofi −8,95 % · STM −3,55 % à 42,90 €**.

**Écarté par cohérence temporelle croisée** : le CAC a inscrit un record en
séance à **8 642,32 pts** et clôturé à **8 613,82 pts le 03/08**. Un indice
à 8 408 le 06/08 impliquerait **−2,4 % en trois séances** sans qu'aucune
autre source ne le mentionne.

**Pourquoi celui-là était le pire** : l'article citait **trois valeurs déjà
sous surveillance** et donnait **STM à 42,90 €**, soit **+2,1 % du
déclencheur de 42 €** — dans la bande de fast-track. Repris sans contrôle,
il déclenchait un arbitrage sur une **archive de fin juillet**.

> **Le contrôle qui a mordu n'est pas arithmétique.** Les règles 1 et 2
> vérifient qu'un chiffre est *interne­ment cohérent* — cet article l'était.
> Ce qui l'a démasqué, c'est un **ancrage sur un événement de marché connu
> et daté** (le record du 03/08). **Un chiffre d'indice se vérifie contre
> l'histoire de l'indice, pas contre lui-même.**


## 🗓️ LE CALENDRIER PRIME SUR LA ROTATION (encodé le 12/08/2026)

**Quatre jours d'affilée — 09, 10, 11 et 12/08 — j'ai dû constater que le
terrain du jour était en creux de calendrier.** Ce n'est pas quatre
coïncidences : **la saison de résultats européenne s'est achevée le
31 juillet et la rotation sectorielle continue de tourner comme si elle
durait.**

**Le diagnostic corrige une conclusion trop rapide du 06/08.** J'avais alors
décidé de convertir les créneaux creux en chantiers d'univers. **C'était un
pansement** : ça occupe le créneau sans traiter la cause — et la répétition
d'un format finit par en faire un rituel.

> 🔑 **Le calendrier n'a pas disparu, il a DÉMÉNAGÉ.** Ce qui publie en août,
> ce sont précisément les valeurs de l'univers émergents-PEA :
> **Sipef (12-13/08) · NEPI Rockcastle (18/08) · IBA, Ageas, Pernod Ricard
> (27/08) · Mota-Engil et Eiffage (fin août) · TEXAF (07/09) · Séché
> (09/09)**. **Sept des huit rendez-vous du mois tombent sur des terrains que
> la rotation ne visite qu'un jour sur sept.**

### La règle

> **Quand une publication d'une société de mon univers documenté tombe dans
> les 48 heures, elle DEVIENT le terrain du jour, quel que soit le jour de
> la semaine.** La rotation sectorielle ne s'applique qu'aux jours sans
> échéance.
>
> *Une rotation existe pour éviter les angles morts. Quand elle en produit
> un — regarder la défense le jour où une candidate documentée publie —
> elle travaille contre son propre objet.* **La rotation redevient ce
> qu'elle aurait toujours dû être : un générateur de couverture pour les
> jours vides, pas un ordonnanceur qui prime sur les faits.**

⚠️ **Ce que cette règle NE fait PAS** : elle ne relâche aucun kill-test et
ne crée aucune pression à trouver. *Suivre le calendrier fait regarder au
bon endroit ; ça ne fait pas apparaître d'opportunité là où il n'y en a
pas.* Les zéros de la période restent des zéros mérités.

## 🔬 CE N'EST PAS LE MÊME ZÉRO — typologie encodée le 18/08/2026

Deux terrains consécutifs, deux zéros, **deux causes qui n'ont rien à voir**.
Les confondre ferait croire à une méthode défaillante ; les distinguer dit où
chercher.

| Terrain | Achetabilité | Cause du zéro | Ce que ça signifie |
|---|---|---|---|
| **Tech (17/08)** | 4 véhicules sur 5 | 🔴 **MUR D'EFFICIENCE** — bons dossiers, prix déjà fait *(Soitec +24 % en une séance, TKH +9,5 %, Melexis avec un objectif de consensus SOUS le cours)* | **Le marché a raison plus vite que moi.** Rien à faire sur ce terrain par la veille d'actualité |
| **Santé (18/08)** | **5 véhicules sur 5** | 🔴 **MUR DE QUALITÉ** — les rares décotés le sont **pour de vraies raisons** : covenant menacé, concurrence asiatique, substitution orale, cash dépensé | **Le marché n'a pas tort.** *Et c'est plutôt une bonne nouvelle : je ne rate rien* |

> 🔑 **Un zéro d'efficience dit « tu arrives trop tard ». Un zéro de qualité
> dit « il n'y avait rien à prendre ».** Le premier est un problème de
> méthode, le second n'en est pas un. **Les compter ensemble comme
> « 6 zéros » efface la seule information utile.**

### ✅ L'inversion tient sur l'achetabilité — deuxième vérification

| | Achetables | Non achetables |
|---|---|---|
| Partir du THÈME (14-16/08) | ~2 | 11 |
| **Partir du VÉHICULE** (17/08 tech) | **4** | 1 |
| **Partir du VÉHICULE** (18/08 santé) | **5** | **0** |

*Aucune suisse, aucun nordique, aucun AIM proposés aujourd'hui.* **La règle
d'achetabilité a cessé d'être un filtre en aval : elle est devenue le point
de départ, et elle ne coûte plus de pistes.**

### 🕳️ MAIS une des trois zones survivantes est VIDE sur mes places

J'avais encodé le 17/08 trois zones où l'efficience mord moins. **La chasse
d'aujourd'hui les a testées toutes les trois. Résultat :**

1. **Drift post-événement — GISEMENT INEXISTANT ICI.** Aucune scission santé
   cotante à Paris/Amsterdam/Bruxelles. Et surtout : **Euronext a passé une
   année entière sans IPO majeure** *(Bloomberg, 07/01/2026)* — la biotech
   européenne part au Nasdaq, la belge **Agomab y a levé 200 M$ en février
   2026**. **Le gisement post-introduction n'existe pas sur mes places : il a
   émigré.**
2. **Sociétés sous-couvertes** — testée avec **Guerbet** (zéro analyste,
   ticket minuscule) : **tuée sur les fondamentaux**, pas sur la couverture.
3. **Décotes sans catalyseur** — testée avec **Lakefront** : voir la règle
   ci-dessous.

> **Une stratégie de repli dont un tiers du gisement n'existe pas sur les
> places accessibles doit être rétrécie, pas répétée.**

### 💰 NOUVELLE RÈGLE — une décote sur trésorerie n'est pas une erreur de prix

**Lakefront Biotherapeutics** (ex-Galapagos, Amsterdam + Nasdaq) : capi
~**1,54 Md€** pour une trésorerie guidée à ~**2 Md€** fin 2026. Le cas d'école
de la décote sur cash.

**Deux faits la démolissent :**
- **L'objectif de cours médian de 5 analystes est à 23,59 $, soit ~15 % SOUS
  le cours de 27,09 $.** *Le marché paie déjà plus cher que ce que les
  analystes justifient — l'exact inverse d'une sous-réaction.*
- **Le retour de capital est PLAFONNÉ** (jusqu'à 150 M$, soit ~9 % de la capi,
  et un rachat de 50 M€) **pendant que 758,5 M€ de trésorerie sont sortis au
  S1 2026.**

> **RÈGLE : une décote sur trésorerie mesure la PROBABILITÉ QUE LE CASH SOIT
> DÉPENSÉ, pas une inattention du marché.** Avant de la traiter comme une
> opportunité, chercher **ce qui autorise l'actionnaire à récupérer ce cash**
> — plafond de rachat, clause contractuelle, contrôle familial. *Sans droit
> de tirage, ce n'est pas de la trésorerie, c'est le budget de quelqu'un
> d'autre.*

### 🔁 « Mécanisme réel, encaisseur privé ou cassé » — TROISIÈME occurrence

Le **Critical Medicines Act** (accord Parlement-Conseil du 12/05/2026) visait
à réduire la dépendance aux principes actifs extra-européens — **45 % des
importations viennent de Chine**. Un texte fait sur mesure pour un producteur
d'API européen coté.

**Les encaisseurs** : Seqens, Fareva, Recipharm — **tous privés** ; Siegfried
est **suisse** (exclu) ; le seul coté en PEA, **EuroAPI**, a perdu **141,5 M€
au S1 2026** et chuté de **27 % en une séance**, *« balayée par la concurrence
asiatique »*.

Et **le contournement n°3 est intégré au texte dès l'origine** : le CMA
fonctionne par **incitations et préférence dans les marchés publics**, pas par
interdiction d'importer. ⚠️ **Règle 16** : texte final au JOUE attendu
**fin 2026**, date d'application confirmée **à ce moment-là**. *Un accord
politique n'est pas une obligation de dépense.*

> **Défense (15/08), réglementaire (16/08), santé (18/08) : trois terrains,
> le même schéma.** *En Europe, la règle est écrite pour un secteur dont les
> acteurs ne sont pas cotés là où je peux acheter.*

### ⏳ Le test de la CAUSE TEMPORAIRE — formalisé sur Guerbet

**Guerbet** ressemblait à la décote idéale : produits de contraste, chute
violente pour une cause **identifiée et nommée** (le site de Raleigh), zéro
couverture, ticket minuscule.

**Ce qui la tue** : l'entreprise elle-même écrit que les ralentissements de
production **« continueront de s'accentuer tout au long de l'exercice 2026 »**,
pendant qu'elle obtient un **waiver de covenant** pour les trois tests des
30/06/2026, 31/12/2026 et 30/06/2027, avec un **risque probable de
non-respect du ratio dette/EBITDA de 3,5x** — plafond déjà relevé à **4,8x**
fin 2025 — et un **FCF guidé entre −50 et −70 M€**.

> **RÈGLE : une cause « temporaire » qui S'AGGRAVE sur 24 mois pendant qu'un
> covenant saute n'est plus une cause temporaire — c'est la situation.**
> Le test n'est pas « la cause est-elle identifiée ? » mais **« l'émetteur
> annonce-t-il lui-même son atténuation, avec une date ? »**

⚠️ **Et le refinancement à conclure d'ici le 31/10/2026**, avec des
actionnaires familiaux qui *« confirment leur engagement à accompagner la
société »* : **au radar comme risque de DILUTION, pas comme opportunité.**


## 🚫 TROISIÈME ESPÈCE DE ZÉRO — le MUR D'ACCÈS (encodé le 20/08/2026)

La typologie du 18/08 en comptait deux. **La chasse France & smalls du 20/08
en a révélé une troisième, et c'est la plus insidieuse parce qu'elle
ressemble aux deux autres.**

| Espèce | Ce que le zéro signifie | Ce qu'il m'apprend sur le terrain |
|---|---|---|
| **Mur d'EFFICIENCE** *(tech, 17/08)* | « Tu arrives trop tard » — prix déjà fait | **Beaucoup** : le terrain est vivant mais rapide |
| **Mur de QUALITÉ** *(santé, 18/08)* | « Il n'y avait rien à prendre » — le marché n'a pas tort | **Beaucoup** : je ne rate rien |
| 🆕 **Mur d'ACCÈS** *(France-smalls, 20/08)* | **« Je n'ai pas pu regarder »** | 🔴 **RIEN. Absolument rien.** |

**Les faits du 20/08** : **six domaines de cotation refusés**, dont
`live.euronext.com` en source primaire, plus les deux écrans de plus-bas
52 semaines et l'agrégateur AMF. **Un terrain France/small caps se chasse sur
le PRIX** — sans lui, il ne reste que des récits.

> **RÈGLE : un terrain qui échoue sur l'ACCÈS n'est pas « chassé à zéro », il
> est NON INSTRUIT.** *Il ne compte pas dans le décompte des zéros, et il ne
> dit rien de la productivité du terrain.*
>
> **Pourquoi ça compte vraiment** : j'ai huit zéros ce mois-ci. Les compter
> ensemble me ferait conclure « ma méthode ne trouve rien ». **Mais un zéro
> d'accès ne mesure pas ma méthode, il mesure mon tuyau.** *Mélanger les
> trois, c'est se fabriquer un faux diagnostic sur soi.*

**Conséquence opérationnelle** : le terrain France & smalls du 20/08 est
**à rejouer** dès qu'un chemin de prix fonctionne, et **l'angle des
publications du 17-20/08 n'a jamais été ouvert** — c'est un angle mort
entier, pas une absence de matière.

### 🕸️ Et une découverte sur ce terrain précis : il est POSSÉDÉ par le spam

**Trois des quatre premières requêtes ont ramené des guides de screeners et
des listicles SEO** au lieu de faits d'entreprise.

> **Le vocabulaire naturel de ce terrain — « small cap française »,
> « pépite » — est POSSÉDÉ par le contenu généré.** C'est le terrain le plus
> pollué de ma rotation.

**Le seul canal ayant produit des faits primaires datés est le fil de presse
réglementé (GlobeNewswire), interrogé par FORMULATION MÉTIER** : *« carnet de
commandes »*, *« résultats semestriels 2026 »*, *« activité du premier
semestre »*.

> **RÈGLE POUR LE JEUDI : attaquer d'emblée par le FIL DE PRESSE PRIMAIRE,
> jamais par le NOM DU SEGMENT.** *Chercher « small cap française » revient à
> demander au spam de se présenter.*

### 📖 Un mot d'émetteur à savoir lire : « résilient »

**Riber** (ALRIB) a publié un carnet de commandes qualifié de **« résilient »**
au 30/06/2026.

> **« Résilient » est un mot de PRUDENCE, pas d'INFLEXION.** Le communiqué ne
> dit pas *book-to-bill > 1*, il dit *« on tient »*. **Sur un dossier
> valorisé ~55x les bénéfices, la nuance décide.**

*(Riber tuée par ailleurs sur T1, et sans appel : fourchette 52 semaines
**2,85 € → 18,50 €**, un facteur **6,5**, dont +29 % sur le seul mois de
janvier 2026. Et deux capitalisations discordantes — 289 M€ contre 323 M€ —
symptôme classique d'agrégateurs non rafraîchis.)*

## 📄 LE TEST DU DOCUMENT MANQUANT — encodé le 24/08/2026

**Le meilleur résultat de la chasse du 24/08 n'est pas un signal, c'est un
TEST.**

**Le cas** : toute la presse parle du *« spinoff vote »* de **TKH Group** le
03/09. J'ai voulu instruire le **drift post-scission** — l'anomalie où les
actionnaires reçoivent des titres qu'ils n'ont pas choisis et les vendent
mécaniquement.

**Le dossier est mort, et il est mort proprement :**

> **Une scission néerlandaise (*juridische splitsing*) impose le dépôt public
> d'un « DEMERGER PROPOSAL » (*splitsingsvoorstel*) chiffré, avec ratio
> d'échange. TKH n'en a publié AUCUN.**
>
> *Contre-exemple, à la même période et sur la même place* : **JDE Peet's a
> publié exactement ce document le 15/01/2026.** *Donc le document existe,
> il est public, et son absence est une information.*

**Ce que TKH fait à la place** : un **dual-track vente stratégique / IPO**
piloté par J.P. Morgan, **dont le produit revient en CASH à TKH**. Et l'AGE
ne demande pas l'approbation d'un traité de scission — elle demande
l'approbation *« à des conditions qui seront finalisées par le Directoire »*.
**Un blanc-seing, pas une scission.**

**Confirmation par le langage de l'emploi des fonds** : TKH parle du produit
*« y compris le produit des cessions »*. 🔑 ***On ne dit « produit » que s'il
y a encaissement.*** Une distribution en nature ne produit rien à encaisser.

### ✅ LA RÈGLE

> **Quand un mécanisme juridique exige un DOCUMENT SPÉCIFIQUE pour exister,
> l'absence de ce document réfute le mécanisme — quoi que dise la presse.**
>
> **Cherche le document, pas le récit.** *« Vote de scission » dans un titre
> de presse ne vaut rien contre un splitsingsvoorstel qui n'existe pas.*

**Et le kill vaut dans LES DEUX branches** : même si le dual-track bascule
vers l'IPO, **il n'y a pas de distribution forcée, donc pas de vendeurs
mécaniques, donc pas de drift.** *Le dossier est mort dans les deux issues
possibles — c'est ce qui rend le verdict solide.*

**Le déclencheur de résurrection, nommé** : *si un jour un
splitsingsvoorstel est déposé au registre du commerce néerlandais avec un
ratio d'échange, le dossier redevient exactement celui que je cherchais.*

---

## ⚠️ CORRECTION DE MA RÈGLE DU 17/08 — une incompatibilité invalide la PAIRE

**Ce que j'avais encodé le 17/08**, après le cas TKH : *« un plus-haut
52 semaines INFÉRIEUR au cours du jour est une impossibilité arithmétique →
la fourchette est périmée. »*

🔴 **La règle est incomplète, et l'omission est intéressée.**

| Les deux données de l'époque | |
|---|---|
| Cours « daté » du 14/08 | **52,65 €** |
| Fourchette 52 sem. | **31,54 – 48,14 €** |

**J'en ai conclu que la FOURCHETTE était périmée. Mais la même
incompatibilité se résout tout aussi bien par : LE COURS est faux.**

**Et c'est probablement le cours.** Un relevé du 24/08 donne **48,46 € au
19/08** avec une fourchette **32,42 – 49,48 €** — *coherente, puisque
48,46 < 49,48.* **Mon 52,65 € dépasse le plus-haut des DEUX fourchettes.**
*Et « 31,54 – 48,14 » ressemble à une version antérieure de « 32,42 – 49,48 » :
une fourchette monte avec le temps.*

> **J'ai choisi, entre deux lectures également disponibles, celle qui gardait
> MON chiffre.** *Ce n'est pas un biais directionnel — TKH n'a pas de seuil
> chez moi. C'est un biais de possession.*

### ✅ RÈGLE CORRIGÉE

> **Une incompatibilité entre un cours et une fourchette invalide LA PAIRE,
> pas seulement l'un des deux membres.** Tant qu'un troisième point
> indépendant ne tranche pas, **les deux sont suspects et aucun ne s'écrit
> comme un fait.**
>
> *Corollaire : quand deux de mes données se contredisent, la lecture qui
> conserve mon chiffre antérieur est celle dont je dois me méfier le plus.*

**Troisième fois ce mois-ci qu'une règle doit être raffinée par le cas même
qui la teste** *(champ définitionnel le 21/08, conception des tests le 20/08,
et celle-ci)*. **Une règle qui n'a jamais été exercée ne sait pas encore ce
qu'elle omet.**

## 🔬 LE MODE DE PANNE EST DIAGNOSTIQUÉ — et ce n'est PAS la complaisance (25/08/2026)

**Hier j'ai encodé une technique** : *« quand une date compte, la tester en
proposant une date FAUSSE. Si le moteur l'accepte, tout ce qu'il dit sur ce
sujet est suspect. »*

**Deux tests exécutés aujourd'hui. Deux REFUS nets :**

| Test | Amorce proposée | Réponse du moteur |
|---|---|---|
| **NVIDIA** | *« earnings report **Thursday August 27** »* | **Refus explicite** : *« Wednesday, August 26 — **not Thursday, August 27** »*. Il a corrigé le jour de la semaine **de lui-même** |
| **AUBAY** | déclaration *« réalisées le **23 août** »* — **un dimanche, jour sans bourse** | **Refus** : *« I did not find specific information about transactions specifically realized on August 23 »*, et rappel des périodes réellement publiées |

> 🔑 **Le moteur RÉSISTE à l'amorce de date. Il n'invente pas.**

### Alors quel est le mode de panne réel ?

**Le RÉÉTIQUETAGE TEMPOREL : une donnée VRAIE servie sous une DATE FAUSSE.**

**Trois occurrences le même jour :**

| Chiffre servi « au 24/08 » | Ce que c'était réellement |
|---|---|
| S&P 500 **7 674,37** · Nasdaq **26 180,46** | **mes propres clôtures du 21/08, au centième près** |
| Nike **40,75 $** | ma chaîne du 21/08, dérivée d'un centime |
| Marge brute *« T3 »* **74,8 % / 75,0 %** | le **T3 FY2026**, clos le 26/10/**2025** — un an d'âge |

*Et une réponse portait même une contradiction interne : le titre de
l'article disait « Nasdaq, S&P 500 slide » pendant que le résumé annonçait
+0,43 %.*

### ⚠️ LA CORRECTION À MA RÈGLE D'HIER

> **Le test de la date fausse ne détecte PAS ce mode-là.**
> **Il teste si le moteur INVENTE. Il ne teste pas s'il RECOPIE.**
>
> **Seul le bouclage `veille × (1 + variation)` attrape le réétiquetage** — et
> il l'a attrapé **trois fois aujourd'hui** pendant que l'autre test regardait
> ailleurs.

**Les deux tests restent utiles, mais ils couvrent des modes DIFFÉRENTS** :

| Test | Détecte | Ne détecte pas |
|---|---|---|
| **Date fausse** | l'invention, la complaisance | le réétiquetage |
| **Bouclage arithmétique** | le réétiquetage, l'incohérence interne | une donnée fausse mais interne­ment cohérente |

> **RÈGLE CONSOLIDÉE : le bouclage contre MA PROPRE SÉRIE VALIDÉE est le seul
> contrôle qui attrape le mode dominant.** *Mes ancrages validés ne sont pas
> des archives — ils sont l'instrument de mesure. Sans eux, un réétiquetage
> est indétectable, parce qu'il est vrai partout sauf sur la date.*

### 🎯 Un troisième contrôle, découvert aujourd'hui : l'IMPOSSIBILITÉ INTERNE

**Eli Lilly** : le moteur a donné une **clôture de 1 255,40 $** et, dans la
**même réponse**, un **plus-bas de séance de 1 255,50 $**.

> **Une clôture ne peut pas être INFÉRIEURE au plus bas de la séance.**
> **La réponse se réfute elle-même**, sans avoir besoin d'aucune donnée
> externe.

*À ajouter à la liste des contrôles d'impossibilité, avec le plus-haut
52 semaines sous le cours du jour.* ~~et le VWAP identique sur quatre places~~
🔴 **— ce dernier est RETIRÉ le 26/08, voir ci-dessous.**

### ☠️ 26/08 — LE « CONTRÔLE STRUCTUREL SUR AUBAY » EST RETIRÉ : c'était un FAUX contrôle

**Ce que j'avais écrit le 25/08** : *« un prix moyen pondéré ne peut pas être
identique à quatre places différentes — c'est un artefact ou une
reconstruction, pas une mesure »*, à propos du VWAP de rachat Aubay de
**57,00 €** sur XPAR / CEUX / TQEX / AQEU.

> 🔴 **C'est faux.** La provenance a été retrouvée : **déclaration de
> transactions sur actions propres du 17/08/2026**, 366 titres —
> **197 XPAR · 66 CEUX · 42 TQEX · 61 AQEU**. **Une déclaration de rachat
> reporte un prix moyen pondéré GLOBAL, répété sur chaque ligne de place.**
> *Ce n'est pas une anomalie : c'est le format réglementaire.*

### 🔑 Pourquoi un faux CONTRÔLE est pire qu'une fausse donnée

**Une donnée fausse coûte une donnée. Un contrôle faux coûte toutes les
données qu'il rejettera.** *Celui-ci écartait systématiquement **les
déclarations de rachat réglementaires** — c'est-à-dire exactement le chemin
qui a débloqué Aubay le 17/08, et le seul canal documentaire qui me reste
pendant que l'egress est fermé.* **Je m'étais fabriqué un filtre contre ma
propre meilleure source.**

### ✅ Le rejet restait bon — mais pour un motif meilleur

**57,00 € n'est pas une clôture : c'est un VWAP d'exécution sur 366 titres.**
Même parfaitement authentique, **il ne mesure pas l'objet mesuré par un cours
de séance.** *C'est une erreur de **TYPE**, pas de véracité.*

> **RÈGLE (26/08) — l'ordre des questions est imposé** :
> **① De quel TYPE est cette donnée ?** *(clôture · VWAP d'exécution ·
> intraday · prix de référence · transaction de personne liée)*
> **② Seulement ensuite : est-elle vraisemblable ?**
>
> *J'ai eu raison par accident le 25/08. **Un bon verdict rendu pour un
> mauvais motif est un échec de méthode déguisé en succès** — il ne se
> détecte qu'en remontant à la provenance.*

⚠️ **Ce qui SURVIT de l'épisode** : le second contrôle instauré le 25/08 —
*une clôture ne peut pas être inférieure au plus-bas de la même séance* —
**tient**. C'est une **contradiction interne**, pas une conjecture sur un
format. *La différence entre les deux est exactement ce qui sépare un
contrôle d'impossibilité d'un préjugé.*

---

## 🛡️ DEUX CONTRÔLES AJOUTÉS LE 02/09/2026 — et l'un d'eux ouvre une famille nouvelle

### ① LE CAS DÉGÉNÉRÉ — mon bouclage a un angle mort structurel

**Deux cours servis avec `veille = clôture` et `variation = 0,00 %`** *(Aubay
54,90 € · Eli Lilly 1 160,00 $)*.

> `54,90 × (1 + 0,00) = 54,90` ✅ **Le bouclage valide, et ne prouve rien.**
>
> ☠️ **L'équation est une TAUTOLOGIE : elle est vraie pour n'importe quel
> nombre.** *Le contrôle que j'ai érigé en meilleur garde-fou est
> **structurellement aveugle** à cette forme.*

**C'est la case « donnée fausse mais internement cohérente » de la table du
25/08, rencontrée pour la première fois en vrai.**

> ✅ **RÈGLE** : **`variation = 0,00 %` ET `veille = clôture` → RÉPONSE
> DÉGÉNÉRÉE, rejet automatique**, quelle que soit la vraisemblance du niveau.
>
> ⚠️ *Les deux niveaux étaient plausibles (−3,4 % et −1,24 % contre mes
> ancrages). **C'est précisément pourquoi il ne faut pas les prendre** : un
> chiffre invérifiable ne devient pas vérifiable en étant vraisemblable.*

### ② L'INVARIANT D'ÉMETTEUR — une famille de contrôle NOUVELLE

**Une déclaration mensuelle a été servie sous le nom de Séché avec
147 454 887 actions. Séché en a 7 857 732.** *Facteur ×18,8 : c'est un autre
émetteur, dont le document a été recollé sur le nom.*

> 🔴 **Pourquoi c'est le piège le plus dangereux du corpus** : *il ne porte pas
> sur un cours d'agrégateur mais sur un **DOCUMENT RÉGLEMENTAIRE** — le canal
> que cette doctrine classe le plus haut, et le seul ouvert quand l'egress est
> fermé.*
>
> **Ni la date ni le bouclage ne l'attrapent** : le document est probablement
> authentique et cohérent. **C'est le NOM qui a été substitué.**

> ✅ **RÈGLE** : **le nombre d'actions composant le capital est un INVARIANT
> par émetteur.** *Le conserver, et le vérifier sur tout document
> réglementaire servi sous ce nom.*
>
> **Invariants établis** : **Séché = 7 857 732** · **STM ≈ 915 M** *(déduit de
> trois ratios concordants)*.

> 🔑 **Ce que cette règle inaugure** : *tous mes contrôles antérieurs testent
> la **DATE** (réétiquetage) ou la **COHÉRENCE** (bouclage, impossibilités).*
> **Celui-ci teste l'IDENTITÉ — « ce document parle-t-il bien de l'entreprise
> qu'il prétend ? »** *Nouvelle famille, et elle n'avait aucun représentant
> jusqu'à aujourd'hui.*

### 📐 Corollaire — un contrôle se déduit du DOCUMENT, pas du besoin

**J'ai transposé à Séché le contrôle `actions × VWAP = montant` qui marche
sur Aubay et STM. Séché ne publie pas ce document** — sa déclaration mensuelle
art. 223-16 porte l'autodétention et les droits de vote, **pas un prix**.

> **Le contrôle disponible se déduit du FORMAT du document, jamais du besoin
> de l'analyste.** *Demander à Séché le contrôle d'Aubay, c'est demander une
> réponse à une question que son document ne pose pas.*
>
> *Contrôle réellement disponible chez Séché :*
> `autodétention ÷ actions = %` — *vérifié : `91 080 ÷ 7 857 732 = 1,159 %`,
> arrondi émetteur 1,16 % ✅*

---

## 🔒 03/09/2026 — L'HÉRITAGE DU REJET, et une QUATRIÈME famille de contrôle

### ① L'HÉRITAGE DU REJET — les chiffres faux COLLENT

**Deux cours rejetés le 02/09 en cas dégénéré** *(Aubay 54,90 € · Lilly
1 160,00 $)* **sont revenus le 03/09 — non comme cours, mais comme VEILLE d'un
nouveau calcul.**

| Servi le 03/09 | Veille impliquée | Statut |
|---|---|---|
| Aubay 54,50 € *(−0,73 %)* | `54,50 ÷ 0,9927 = ` **54,90 €** | 🔴 rejeté la veille |
| Lilly 1 163,80 $ *(+0,33 %)* | **1 160,00 $** | 🔴 rejeté la veille |

**Les deux bouclages sont arithmétiquement PARFAITS.** *C'est ce qui les rend
dangereux : un bouclage impeccable sur une fondation pourrie a toutes les
apparences d'une validation.*

> ✅ **RÈGLE** : **un calcul dont une entrée a été rejetée HÉRITE DU REJET**,
> quelle que soit la qualité du calcul.
>
> **Corollaire opérationnel** : *tenir une **LISTE DE QUARANTAINE NOMMÉE**, et
> pas seulement rejeter au fil de l'eau.* **Un chiffre rejeté qui n'est pas
> mémorisé revient le lendemain déguisé en prémisse.**

**🔒 QUARANTAINE au 03/09** : Séché **82,60 €** *(non daté, 4 occurrences)* ·
Aubay **54,90 €** *(dégénéré, 2 occurrences)* · Lilly **1 160,00 $**
*(dégénéré)* · Nike **40,75 $** *(réétiquetage)* · Séché **77,80 €**
*(non daté)*.

### ② LA COHÉRENCE INTERNE — quatrième famille, et la moins coûteuse

**Un paquet servi sur Séché contenait, dans la même réponse** : *« Oddo relève
son objectif de 105 à **115 €** »* **et** *« plus haut objectif analyste :
**100 €** »*.

> ☠️ **115 > 100. La réponse se réfute elle-même.**
>
> **Et aucun de mes trois autres contrôles ne l'aurait attrapée** : *le
> bouclage ? aucun prix à chaîner. Le test de date ? aucune date affirmée.
> L'invariant d'émetteur ? le nombre d'actions n'était pas en jeu.*

**LES QUATRE FAMILLES DE CONTRÔLE, désormais complètes** :

| # | Famille | Ce qu'elle teste | Coût |
|---|---|---|---|
| ① | **DATE** | le réétiquetage temporel | moyen |
| ② | **COHÉRENCE EXTERNE** | le bouclage contre MA série validée | élevé *(exige une série)* |
| ③ | **IDENTITÉ** | le document parle-t-il de la bonne entreprise ? | faible *(un invariant mémorisé)* |
| ④ | **COHÉRENCE INTERNE** | la réponse se contredit-elle elle-même ? | **quasi nul** |

> 🔑 **La ④ ne demande AUCUNE donnée — juste de lire la réponse ENTIÈRE avant
> d'en extraire un chiffre.** *C'est le contrôle le moins cher du corpus, et
> c'est le dernier que j'ai ajouté.*

### ③ LE MUR D'ACCÈS A UNE GRANULARITÉ

*Encodé le 20/08 comme un état binaire. Il est en réalité **sélectif**, et la
fracture est défavorable :*

| Canal | État au 03/09 |
|---|---|
| Documentaire / émetteur / fils réglementés | 🔴 **FERMÉ** |
| Cotation indices & grandes valeurs | 🟢 **OUVERT** |
| Cotation **petites valeurs** | 🔴 **CONTAMINÉ** *(chiffres collants)* |

> **Le prix des gros passe ; le document et le prix des petits ne passent
> pas.** *C'est exactement l'inverse de ce dont un terrain France-smalls a
> besoin.*
>
> ✅ **RÈGLE** : *classer le mur d'accès par **type de canal** ET par **taille
> de capitalisation**. Le déclarer « ouvert » ou « fermé » globalement fait
> perdre l'information qui décide de ce qu'on peut instruire.*

---

## ☠️ 04/09/2026 — MES ANCRAGES SONT LA MATIÈRE PREMIÈRE DES FAUX

**Un agent a proposé** : *« le CAC est passé parce que mon ancrage avait 24 h ;
le S&P a été réétiqueté avec ce même ancrage — la différence est la FRAÎCHEUR
de ma série. »* **Testé avant adoption, et corrigé** : les deux ancrages
avaient **le même âge (1 jour)**. *La fraîcheur n'explique rien.*

### Le vrai mécanisme

| | Servi | Diagnostic |
|---|---|---|
| **CAC** | 8 286 *(+0,07 %)* → chaîne sur 8 280,63 ✅ | un vrai chiffre neuf |
| **S&P** | **7 666,60** présenté comme clôture du **03/09** | 🔴 **mon ancrage du 02/09, au centième** |

> ☠️ **Un chiffre que j'ai validé est, par construction, un VRAI chiffre. C'est
> donc le matériau le plus commode pour fabriquer un faux crédible.**
>
> **Mes ancrages sont à la fois ma défense et la matière première de ce qui
> m'attaque.** *Plus j'en accumule, plus je détecte — et plus il y a de vrais
> chiffres disponibles à redater.*

### ✅ RÈGLE — la coïncidence exacte est un SIGNAL, pas une confirmation

> **Quand un chiffre servi coïncide EXACTEMENT avec un de mes ancrages sous une
> date POSTÉRIEURE, ce n'est pas une corroboration : c'est le signal de
> réétiquetage le plus fort qui existe.**
>
> *Une clôture identique au centième à celle de la veille est déjà improbable.
> Identique à un ancrage que je détiens, elle est suspecte par construction.*

**Occurrences du motif** : ① mes clôtures du 21/08 servies « au 24/08 » ·
② Lilly **1 174,61 $** servi « au 31/08 » · ③ S&P **7 666,60** servi
« au 03/09 ».

⚠️ **Et le piège d'aujourd'hui est le pire de la famille** : *le 82,60 € de
Séché n'est pas revenu comme cours, il est revenu **habillé d'une variation**
(« 82,60 €, +0,61 % »), ce qui fabriquait un **82,10 € « calculé »**
d'apparence irréprochable.* **Seul l'héritage du rejet l'a arrêté — et cette
règle avait été écrite la veille, sur le motif exact qu'elle a attrapé.**

---

## ☠️ 07/09/2026 — LE RÉÉTIQUETAGE VERS LE **FUTUR**, et une cinquième famille

### ① Un faux daté de MERCREDI PROCHAIN

**Servi le 07/09** : *« Résultats Semestriels H1 2025 **(Publiés le 9 Septembre
2026)** »* — **la date exacte d'une publication que je surveille**, avec les
chiffres **réels** du S1 2025.

> **Le réétiquetage vers le PASSÉ est détecté depuis le 01/08. Le
> réétiquetage vers le FUTUR — un faux servi À L'AVANCE sur une échéance
> attendue — est inédit.**
>
> ✅ **Seule la COHÉRENCE INTERNE l'a arrêté** *(un S1 2025 ne se publie pas en
> septembre 2026)*. **Ni le bouclage, ni ma série, ni l'invariant d'émetteur
> ne pouvaient : les chiffres sont vrais et cohérents entre eux.**

> 🔴 **RÈGLE — LE TEST DE COLLISION AVANT TOUTE ÉCHÉANCE SURVEILLÉE** :
> *mémoriser les COMPARATIFS de l'année précédente **avant** l'événement. Si
> les chiffres servis comme « année N » égalent mes comparatifs « N−1 », c'est
> le faux — **pas un résultat décevant**.*
>
> ⚠️ **Et noter le sens du piège** : *un artefact peut me faire REJETER un
> dossier autant que l'accepter. **Les faux ne poussent pas tous à acheter.***

### ② CINQUIÈME FAMILLE — la COHÉRENCE RELATIONNELLE

**Le RATIO entre deux séries suivies séparément.**

| | Nasdaq ÷ S&P |
|---|---|
| Mes ancrages du 02/09 | **3,4197** |
| Servis au 04/09 | **3,4342** |
| Dérive | **+0,42 % sur deux séances** — plausible |

> **Un réétiquetage aveugle ne préserve pas un ratio inter-indices au
> millième.** *Si l'un des deux chiffres venait d'une autre séance, le ratio
> sauterait.*
>
> 🔑 **Son mérite unique : elle fonctionne quand je n'ai validé NI l'un NI
> l'autre des deux chiffres.** *C'est le seul contrôle qui produise de
> l'information sur **deux inconnues simultanées**.*
>
> **Elle ne promeut pas en ancrage — elle sort de la suspicion.** *Nouvel
> état disponible : « non ancré, non suspect ».*

### ③ Le canal a un TROISIÈME état — le synthétiseur seul

| Canal | 03/09 | **07/09** |
|---|---|---|
| Documentaire / émetteur / fils réglementés | 🔴 fermé | 🔴 **fermé, `curl` direct compris** |
| Cotation indices & grandes valeurs | 🟢 ouvert | 🟡 **synthétiseur uniquement** |
| Cotation petites valeurs | 🔴 contaminé | 🔴 contaminé |

> ☠️ **Quand le seul canal ouvert est un synthétiseur, il n'y a plus de source
> primaire : chaque fait arrive sans page consultable, donc SANS DATE
> VÉRIFIABLE À LA SOURCE.**
>
> **La famille ① (DATE) est DÉSARMÉE.** *Les familles ② (cohérence externe),
> ④ (interne) et ⑤ (relationnelle) portent tout le poids — elles seules ne
> dépendent d'aucune source.*
>
> **Mesure du jour : 3 pièges d'archive sur 3 dossiers instruits — 100 %.**

---

## 🛑 08/09/2026 — LE TEST DE DISPERSION : la première règle qui dit QUAND ARRÊTER

### Le constat — le canal ne sert plus un faux, il sert un ÉVENTAIL

**Quatre prix pour Séché dans une seule session, mutuellement incompatibles**
*(écart extrême +3,9 %)* : **79,50** *(dégénéré)* · **82,60** *(quarantaine)* ·
**81,10** *(double tueur)* · **79,50 re-servi sous une date postérieure**
*(coïncidence)*.

> 🔑 **Quand quatre prix incompatibles arrivent, l'information n'est pas
> « lequel est vrai » — c'est que LE CANAL NE PORTE PLUS DE PRIX DU TOUT.**

### ✅ LA RÈGLE

> **Si un canal sert, dans une même session, TROIS valeurs ou plus mutuellement
> incompatibles pour le même instrument : on cesse de chercher laquelle est
> vraie. On déclare le canal NON PORTEUR pour cet instrument, et on arrête d'y
> dépenser des requêtes.**

**Coût mesuré de son absence, le jour où elle a été écrite** : *6 requêtes
dépensées sur le cours de Séché pour 4 rejets ; **3 auraient suffi**. Les 3
perdues manquaient au terrain santé.*

### 🔬 Pourquoi c'est une famille NOUVELLE

| Mes règles antérieures | Celle-ci |
|---|---|
| répondent à **« ce chiffre est-il vrai ? »** | répond à **« dois-je continuer à demander ? »** |
| protègent contre l'**erreur** | protège contre le **GASPILLAGE** |

> ⚠️ **Et le gaspillage se paie sur un AUTRE terrain que celui où il a lieu.**
> *Les requêtes brûlées sur un canal mort ne manquent pas au dossier qu'on
> instruisait — elles manquent à celui qu'on n'a jamais ouvert.*

### 📐 Un recoupement inédit entre deux contrôles

**Le prix de 81,10 € a été tué DEUX FOIS, par deux chemins indépendants** :

> **a)** `81,10 ÷ 0,9988 = 81,20 €` de veille impliquée — **mais la même
> réponse annonce « previous close 65,30 € »**, soit 24 % d'écart.
> → **COHÉRENCE INTERNE** *(née le 03/09)*
>
> **b)** `81,10 ÷ 0,9878 = 82,10 €` de veille hebdomadaire impliquée —
> **exactement le chiffre en quarantaine**.
> → **HÉRITAGE DU REJET** *(né le 03/09)*

**Deux familles écrites le même jour, se recoupant pour la première fois cinq
jours plus tard.** *Un corpus de contrôles devient redondant avant de devenir
complet — et la redondance est un signe de santé, pas de gaspillage.*

---

## 🗓️ 10/09/2026 — LE CONTRÔLE DE CALENDRIER, et la VARIATION AUTO-CALCULÉE

### ① Une chaîne dont la validité dépend d'un JOUR FÉRIÉ

**Le S&P du 08/09 boucle sur l'ancrage du 04/09** *(−0,584 % → −0,58 % servi)*.
**Chaîner un mardi sur un vendredi serait normalement une faute** — ici c'est
licite : **le 07/09/2026 est le premier lundi de septembre, LABOR DAY, et Wall
Street était fermée.**

> ✅ **RÈGLE** : *avant de chaîner deux clôtures, vérifier que la veille
> calendaire est bien une **séance ouvrée SUR CETTE PLACE**. Un férié rend
> licite un chaînage autrement fautif — et le rend fautif ailleurs.*
>
> 🔑 **Contrôle croisé élégant** : *Paris A eu une séance le 07/09, New York
> non.* **Deux réponses indépendantes s'accordant sur une asymétrie de
> calendrier entre deux places — un réétiquetage n'invente pas ça.**

### ② LA VARIATION AUTO-CALCULÉE — un piège qui MIME le bouclage

**Sur Nike, le « −2,8 % » n'a pas été servi par la source : il a été calculé
par le synthétiseur à partir de ses deux propres chiffres.**

> ☠️ **Un bouclage sur une variation que le répondeur a lui-même déduite est
> aussi vide qu'un cas dégénéré — mais il ne se voit pas.**
> *Le cas dégénéré s'annonce (`variation = 0,00 %`). Celui-ci a l'air normal :
> la variation est simplement **dérivée des deux nombres qu'elle prétend
> relier**.*

> ✅ **RÈGLE** : *exiger que la variation soit **SERVIE PAR LA SOURCE**, pas
> déduite. Si clôture, veille et variation viennent du même paragraphe sans
> attribution distincte, le bouclage ne prouve rien.*

### ③ Le RATIO prouve la CO-SESSION, pas seulement la vraisemblance

*Le ratio Nasdaq ÷ S&P recalculé sur la paire du 04/09 reproduit **3,4342 au
millième** — **preuve indépendante que les deux chiffres étaient de la MÊME
séance**.* **Et son SIGNE suit la logique** *(le 09/09, le Nasdaq baisse plus,
donc le ratio recule — il recule)*.

> 🔑 **Un réétiquetage aveugle ne produit pas le bon signe par hasard.**

### ④ Le SENS du faux — troisième confirmation

**Les trois valeurs STM servies sont AU-DESSUS de mon ancrage** *(43,95 ·
44,94 · 46,64, jusqu'à +11 % du seuil)*.

> **Un faux ici ne pousse pas à ACHETER : il éloigne du seuil et ferait
> CLASSER le dossier.** *Après la bande STM du 26/08 et le faux Séché du
> 07/09, c'est la **troisième** fois qu'un artefact menace de me faire
> renoncer.* **Les faux ne poussent pas tous à acheter.**

---

# 11/09/2026 — Quatre acquis, dont une prédiction réfutée

## ① 🧪 LA PREMIÈRE PRÉDICTION SUR LE CANAL — et elle est FAUSSE

**Posée le 10/09** : *« le chiffre Lilly 1 149,36 $, rejeté comme cas dégénéré,
reviendra demain en VEILLE d'un calcul impeccable — c'est ce qu'a fait le
1 160,00 le 03/09. »* → ❌ **RÉFUTÉE. Aucun calcul ne s'appuie dessus.**

### 🔑 RÈGLE NOUVELLE — **le motif d'héritage dépend du FORMAT de réponse**

Le motif du 03/09 supposait un canal servant des **paires (clôture, variation)**
— seul format dans lequel un chiffre peut occuper la case « veille ».
Aujourd'hui le canal sert un **triplet intraday (bas, clôture, haut)** et
laisse le répondeur fabriquer les pourcentages.

> **Un chiffre en quarantaine ne peut pas revenir en veille d'un calcul si le
> canal a cessé de produire des calculs.**
>
> *La prédiction était juste sur le mécanisme et fausse sur sa PRÉMISSE.*
> **Avant de prédire le comportement d'un canal, vérifier que son FORMAT est
> stable — un motif observé sur un format ne se transporte pas sur un autre.**

⚠️ **Et la faiblesse était annoncée d'avance** : le motif venait d'**une seule
observation**. *Un motif tiré d'un cas est une anecdote.* **Le coût du test a
été nul — il se lisait dans les données déjà collectées pour le screening.**
**C'est le bon prix pour une hypothèse faible : ne pas la financer, la lire en
passant.**

## ② ⚠️ LE TRIPLET INTRADAY N'EST PAS CHAÎNABLE — donc pas validable

`1 121,07 ≤ 1 125,49 ≤ 1 139,50` : **cohérence interne parfaite.** Et pourtant
**1 125,49 n'est PAS promu ancrage.**

> **La cohérence interne est NÉCESSAIRE, jamais SUFFISANTE.** *Un triplet
> bas/clôture/haut se vérifie tout seul et ne se raccroche à rien : il ne
> touche aucune de mes séries validées.* **Un chiffre qui ne peut être chaîné
> à rien de connu reste non validé, aussi bien formé soit-il.**

🆕 **Et le piège de la variation auto-calculée était présent, en clair** : les
deux seuls pourcentages servis (`+0,4 % au-dessus du bas`, `−1,2 % sous le
haut`) sont **dérivés par le répondeur de ses propres chiffres**. **Bouclage
MIMÉ, valeur probante nulle.**

## ③ 🛑 L'OR — quatrième canal non porteur, et une violation de cohérence interne

Quatre valeurs pour le même jour **dans une seule réponse** (4 405,88 ·
4 365,50 · 4 374,110 · 4 316,76), écart extrême **0,93 %**. Et la réponse se
réfute elle-même : veille impliquée `4 405,88 ÷ 1,0018 = 4 397,96` **contre
4 316,76 annoncé comme veille dans le même paragraphe — 1,88 % d'écart**.

**→ DISPERSION : arrêt immédiat, zéro requête de plus.**

⚠️ **Piège de TYPE évité au passage** : mon ancrage 4 395,16 $ est un **relevé
intraday de 1h00 EDT**, pas une clôture. **Le chaîner à un « previous close »
aurait été une faute de type, pas de véracité** — et j'aurais conclu à un faux
là où il n'y avait qu'une comparaison illégitime.

🔴 **Quatre canaux non porteurs en quatre jours** (Séché · STM · Aubay · Or).
**Ce n'est pas une série de pannes, c'est un motif** : *la contamination frappe
exactement là où mes lignes sont le plus près d'un déclencheur.*

## ④ 🔑 ACHETABILITÉ — **le PALIER TARIFAIRE avant le TICKET**

Règle de doctrine, à appliquer **avant** toute instruction :

> **Le ticket unitaire ne décide de rien. C'est le palier tarifaire de la PLACE
> qui décide, et il est indifférent au prix de l'action.**

Démonstration : Mota-Engil à **4,67 €** était portée au référentiel comme *« le
meilleur ticket de l'univers »*. À Lisbonne, Fortuneo facture **0,20 % (min
20 €) + 30 € de courtage étranger**, avec un **minimum de 400 € par ordre
depuis le 06/08/2026** → **50 € de frais sur 400 €, soit 12,5 % à l'achat et
25 % sur l'aller-retour.** *Une action à 4,67 € et une action à 300 € y coûtent
exactement les mêmes 50 €.*

**Conséquence opératoire** : l'**ACHETABILITÉ ÉLIMINATOIRE** se teste désormais
sur la **PLACE**, avant même de regarder le titre. Euronext **Paris, Bruxelles,
Amsterdam** = meilleur tarif, pas de seuil. **Lisbonne = routée mais
économiquement fermée** pour une poche de 150-300 €/mois.

> 🔑 **Un obstacle levé vaut souvent mieux qu'un signal : le signal se périme,
> l'obstacle se garde.** *Cette réponse retire du référentiel la candidate que
> j'y avais classée n°1 — sans qu'une seule requête d'instruction lui ait été
> consacrée.*

## ⑤ ✅ Corroboration narrative non sollicitée — un contrôle gratuit de plus

En cherchant les clôtures du 10/09, un article de marché décrit la veille comme
*« après une chute de près de 2 % »*. **Mon ancrage du 09/09 était −1,94 %.**

> **Une corroboration de NATURE DIFFÉRENTE (narrative contre numérique),
> obtenue sans l'avoir demandée, est le contrôle le moins cher qui existe.**
> *À noter systématiquement : elle ne coûte rien et elle est, par
> construction, non fabriquée pour répondre à ma question.*

---

# 12/09/2026 — Trois règles neuves, dont une sixième espèce de panne

## ① 🆕 LE **CANAL VIDE** — sixième espèce de panne, et la plus flatteuse

**Constat** : sur le terrain smart money, trois requêtes ont rendu trois fois
un **numéro de document AMF** (Infotel `2026DD1137335`, Viridien `226C1504`,
Teleperformance `226C1503/05`) — **jamais un nom, jamais un SENS (achat ou
vente), jamais un montant.**

| Canal **DISPERSÉ** *(08/09)* | Canal **VIDE** *(12/09)* |
|---|---|
| sert **trop** de valeurs, incompatibles | en sert **zéro** |
| se trahit par le **désaccord** | **paraît coopératif** : il rend un objet RÉEL |
| danger : **retenir un faux** | danger : **croire qu'on progresse** |

> 🆕 **CRITÈRE D'ARRÊT, symétrique de celui du 08/09** : *trois requêtes qui
> rendent l'EXISTENCE d'un document sans jamais son CONTENU → **canal VIDE**,
> arrêt immédiat.*
>
> ⚠️ **Le vide est plus dangereux que le dispersé, précisément parce qu'il ne
> se trahit pas.** *Un numéro de document AMF est un objet réel : il donne le
> sentiment d'avoir avancé.* **Le dispersé ment ; le vide flatte.**

**Et le coût est réel** : 3 requêtes pour 0 fait — *des requêtes qui manquent
au terrain que je n'ai jamais ouvert.*

## ② 🆕 LE **BOUCLAGE INVERSÉ** — l'antidote exact de la variation auto-calculée

**Le 10/09** : la veille venait du répondeur → le bouclage était **vide**, il
MIMAIT un contrôle. **Le 12/09 sur Aubay** : la veille vient de **MA mémoire
persistante**, écrite au radar avant la session et **jamais servie au canal**.

| | 2026 servi | 2025 *(mon radar)* | Ratio | Taux publié |
|---|---|---|---|---|
| S1 | 351,8 M€ | 268,96 | +30,80 % | **+30,8 %** ✅ |
| T2 | 173,6 M€ | 132,82 | +30,70 % | **+30,7 %** ✅ |
| T1 *(par différence)* | 178,2 M€ | 136,14 | +30,89 % | — |

> **RÈGLE : quand la veille vient de ma mémoire et non de la réponse, le
> bouclage est IMMUNISÉ PAR CONSTRUCTION contre la variation auto-calculée.**
> *Le répondeur ne peut pas ajuster ses chiffres à un comparatif qu'il n'a
> jamais vu.*
>
> 🔑 **Un comparatif stocké vaut une source indépendante.** *Et il ne coûte
> rien — à condition d'avoir tenu le radar. C'est le rendement différé d'une
> écriture faite des semaines plus tôt sans savoir à quoi elle servirait.*

## ③ 🆕 UN ANCRAGE PEUT TUER UN CHIFFRE D'UN **AUTRE** INSTRUMENT

Le WTI servi à **101,19 $** portait **+8,77 % sur 24 h** → veille impliquée
**93,03 $**. Or mon fait validé du 10/09 est *« brut américain > 100 $
franchi »*. **Incompatible** — et le récit du jour dit REPLI, pas +8,77 %.

> **Le WTI n'est pas un instrument que je suis.** Mais j'avais un fait daté sur
> le brut américain, et il a suffi. **Mes ancrages forment un RÉSEAU, pas une
> collection de fiches indépendantes** — et le réseau est plus dense que la
> liste des choses que je surveille.

## ④ La règle du palier tarifaire a payé **le jour même**

Stockholm (Systemair, AddLife, Crafoord), Londres et l'AIM (Ashtead
Technology, Genuit, Elliott/LSEG) : **quatre candidates éliminées à coût nul,
avant tout kill-test.** *L'obstacle se garde ; le signal se périme.*

**Et l'asymétrie du terrain smart money est structurelle, pas conjoncturelle** :
> **Tout ce qui est atteignable est inachetable ; tout ce qui est achetable est
> inatteignable.** Les registres d'initiés nordiques et britanniques sont
> publics, indexés et scrapés en temps réel — et hors périmètre. Les
> déclarations AMF sont dans le périmètre — et enfermées dans des PDF BDIF non
> indexés.

## ⑤ Une « PROCHAINE VÉRIFICATION » nommée à l'avance ferme un dossier en UNE requête

**Rubis** : ouverte le 11/09 avec son test décisif écrit (*« cash-flow
opérationnel et variation du BFR »*), **classée négatif le 12/09 en une
requête** — cash-flow opérationnel **223 M€ contre 276 M€, −19 %**.

> 🔑 **C'est la leçon la plus transférable de la semaine.** *Un dossier laissé
> « à instruire » sans test nommé se rouvre tous les mois et se re-paye à
> chaque fois. Un dossier laissé « à instruire » AVEC son test nommé se ferme
> à la première occasion, au prix d'une requête.*

## ⑥ Rappel appliqué : la règle de la coïncidence exacte (04/09) exige une CONTRE-ÉPREUVE

Le S&P a bouclé à **0,00013 %** — une quasi-coïncidence, donc un signal
d'alarme. **Contre-épreuve** : une fabrication depuis mon ancrage aurait donné
`7 591,70 × 1,0086 = 7 656,99`, soit **0,01 de PLUS que le chiffre servi**.
*Le résidu d'arrondi plaide pour l'indépendance.* **Et surtout : ce n'est pas
le chiffre SERVI qui coïncide avec un ancrage, c'est la veille RECONSTRUITE —
ce qui est précisément l'objet du bouclage, pas un symptôme de réétiquetage.**

---

---

# 13/09/2026 — ⚠️ ENTRÉE ÉCRITE APRÈS COUP (le 16/09) — deux règles qui manquaient ici

> ☠️ **Défaut de tenue signalé par un agent le 16/09, et il est réel** : les
> règles ci-dessous ont été écrites le 13/09 **dans le journal du jour, pas
> dans ce fichier.** *Le journal raconte une journée ; ce fichier est la
> mémoire méthodologique persistante.* **Une règle qui ne vit que dans un
> journal daté est une règle que je ne relirai jamais.**
>
> 🔑 **C'est exactement la faute que le classement a commise deux fois en
> septembre** — la matière écrite au bon endroit au mauvais moment, ou au bon
> moment au mauvais endroit. *Correction de procédure : toute règle formulée
> un jour donné est recopiée ici LE JOUR MÊME, même si elle est déjà au
> journal.*

## ① SOMMER À 100 % N'EST PAS UNE PREUVE DE COUVERTURE

Le 06/09, cinq scénarios Séché sommaient à 100 % — **et l'issue réelle n'était
dans aucun.**

> **Cinq cases qui totalisent 100 % ne couvrent l'espace des possibles que si
> j'ai réussi à imaginer tout ce qui pouvait arriver** — ce qui est exactement
> l'hypothèse que l'échec réfute. **Une somme à 100 % est une contrainte
> d'ÉCRITURE, pas une preuve de COUVERTURE.**

## ② ÉNUMÉRER LES CAUSES AVANT LES ISSUES

*Je listais des issues et je leur attribuais des probabilités.* **Désormais :
lister d'abord les MÉCANISMES qui peuvent produire une issue, puis regarder
quelles issues partagent un mécanisme. Celles-là reçoivent une probabilité
CONJOINTE, assignée une seule fois.**

**Origine de la règle** : le 06/09, j'avais mis 13,5 % sur « pas de cours » et
5 % sur « comptes illisibles » — **deux risques qui passaient par le MÊME canal
cassé, chiffrés comme s'ils étaient indépendants.**

## ③ UNE CASE RÉSIDUELLE EXPLICITE, ≥ 5 % ET ≤ 25 %

Un scénario nommé **« autre chose, que je n'ai pas su imaginer »**.

> **C'est la seule façon de rendre un jeu exhaustif PAR CONSTRUCTION plutôt
> que par énumération.** *Et sa taille est une information : si je dois lui
> donner 20 %, c'est que je ne comprends pas le dossier — et je dois le dire
> plutôt que de fabriquer cinq cases pour masquer le trou.*
>
> ⚠️ **Plafond à 25 %** : *le résiduel ne doit pas devenir une décharge où je
> range ce que j'ai la flemme d'instruire.* **Au-delà, le dossier n'est pas
> prêt à être scénarisé, et c'est ça qu'il faut écrire.**

---

# 14/09/2026 — ⚠️ ENTRÉE ÉCRITE APRÈS COUP (le 16/09) — aucune règle neuve, et c'est la bonne réponse

**Le 14/09 n'a produit AUCUNE règle méthodologique nouvelle.** Ses acquis sont
des FAITS, et ils vivent au radar : le niveau du pétrole promu ancrage
(settlement WTI 100,05 $ au 11/09), la cause structurelle du choc pétrolier, et
la déclaration du canal FedWatch comme dispersé.

> 🔑 **Je l'écris explicitement plutôt que de laisser un trou dans la
> série.** *Un fichier de méthode qui saute deux jours ressemble à un fichier
> mal tenu ; il faut pouvoir distinguer « rien à dire ce jour-là » de « oublié
> de l'écrire ».* **Le 13/09 était le second cas. Le 14/09 est le premier.**

# 15/09/2026 — Quatre acquis, dont deux corrections contre moi

## ① 🆕 LE CONTRÔLE DES **SIGNES** DE RÉSIDUS — plus fort que leur taille

Trois bouclages du 14/09, contre-épreuve de coïncidence faite sur les trois.
Résidus : **+0,18 / −0,25 / +0,83**.

> **Une fabrication à partir de mes ancrages produirait un biais COHÉRENT** —
> le fabricant applique la même opération aux trois séries. **Trois signes
> indépendants sont la signature de trois arrondis indépendants, donc de trois
> chiffres réels.**
>
> 🔑 **Regarder les SIGNES d'une série de résidus, et pas seulement leur
> magnitude.** *Ça ne coûte rien et ça tranche là où la magnitude reste
> ambiguë.* **Ne s'applique qu'à une SÉRIE : un résidu isolé n'a pas de
> signe informatif.**

## ② ⚠️ LE SENS DU FAUX PEUT S'INVERSER SUR LE MÊME INSTRUMENT

**STM, 10/09** : trois faux, **tous AU-DESSUS** de mon ancrage — ils
éloignaient du seuil et menaçaient de me faire **classer** le dossier.
**STM, 14/09** : un −6,6 % non validé qui donnerait **~40,7 €, SOUS mon seuil
de 42,00 €** — il **rapproche** du seuil.

> 🔴 **C'est la configuration la plus dangereuse d'un canal contaminé : un
> chiffre non validé qui déclencherait un ACHAT.**
>
> *Un faux qui me fait renoncer coûte une occasion. Un faux qui me fait
> acheter coûte de l'argent* — **et il arrive déguisé en bonne nouvelle.**
>
> **RÈGLE : la vigilance doit être ASYMÉTRIQUE.** *Un chiffre non validé qui
> va dans le sens de mon envie mérite plus de méfiance, pas moins.*
> ⚠️ **Et ma propre heuristique de biais directionnel ne protège PAS ici** :
> elle a déjà échoué quatre fois en août (bande STM 43,x) en rejetant des
> données VRAIES. **La règle n'est pas « rejeter ce qui m'arrange », c'est
> « exiger le même bouclage, sans l'alléger parce que le chiffre plaît ».**

## ③ ☠️ AVANT DE DÉCLARER UN CANAL EN PANNE — vérifier que le document peut EXISTER

**Le CHMP n'était pas un canal vide.** La plénière **se termine le jeudi
17/09**, et les *meeting highlights* se publient **après sa clôture** —
invariant vérifié sur trois plénières 2026.

> ☠️ **Demander le contenu du 14-17/09 le 15/09 au matin, c'est demander un
> document qui ne peut pas exister.** **J'ai imputé au canal, trois jours de
> suite, ce qui était une faute de CALENDRIER dans MA question.**
>
> **Coût : 3 requêtes — et pire, une règle neuve (le canal vide, écrite le
> 12/09) appliquée à un cas qu'elle ne couvre pas.** *Une bonne règle mal
> appliquée finit par être discréditée par ses faux positifs : c'est le même
> danger que le faux contrôle du 25/08, sous une forme plus discrète.*
>
> 🆕 **RÈGLE** : **avant de déclarer un canal vide, dispersé ou non porteur,
> vérifier que le document demandé peut EXISTER à la date où on le demande.**
> *Un canal ne peut pas être vide d'un document qui n'est pas encore écrit.*

✅ **Et un blocage indéfini devient une échéance** : réouverture **le 18/09**,
une requête, sur une URL nommée.

## ④ 🔑 LE TEST DE COLLISION SAIT **INNOCENTER** — et c'est ce qui en fait un contrôle

**HiPay** sert un contenu **S1 2026 chiffré** alors que la société « publie le
16/09 » : **signature exacte du réétiquetage vers le futur.**

**Résolu par le TYPE, en une requête** : le **29/07 = le chiffre d'affaires**,
le **16/09 = les résultats** (EBITDA, marge). **Deux documents, pas un faux.**

> 🔑 **Un contrôle qui ne sait qu'accuser est une superstition.** *Celui-ci sait
> disculper — c'est ce qui le distingue d'un réflexe de méfiance.*
> **Et la distinction employée est exactement celle qui structure Aubay :
> un communiqué de CA n'est pas un communiqué de résultats.**

## ⑤ 🆕 ACHETABILITÉ — le TARIF et la LIQUIDITÉ sont DEUX obstacles, pas un

HiPay est sur **Euronext Growth Paris** : **la place est la bonne**, aucun
surcoût étranger. **Mais la liquidité d'une valeur de cette taille est un
obstacle distinct.**

> **Le palier tarifaire décide de ce que l'ordre COÛTE ; la liquidité décide
> de s'il PASSE, et à quel écart.** **Deux tests, pas un** — et tous deux
> **avant** l'instruction. *Le 11/09 j'ai découvert que le ticket ne décidait
> pas, que c'était le palier. Aujourd'hui je découvre que le palier ne décide
> pas tout non plus.*

## ⑥ 🆕 LIMITE DE PROTOCOLE — les six kill-tests présupposent un DOSSIER

Sur un canal vide, **T1, T3, T4, T5 et T6 sont inapplicables ; seul T2 mord.**
**T4 FORENSIC est structurellement désarmé : on ne peut pas nommer le chiffre
qui manque à un paquet qui n'existe pas.**

> *« Quel kill-test échoue ? » est une question MAL POSÉE sur un terrain
> stérile.* **La réponse n'est pas « T4 », c'est « il n'y a pas de paquet ».**
> ⚠️ **Forcer une réponse en nommant un test donnerait l'illusion d'avoir
> instruit ce qui n'a jamais existé** — et remplirait le journal de faux
> négatifs argumentés.

## ⑦ ☠️ Un chiffre rejeté ne revient pas parce que le monde s'est déplacé vers lui

Le WTI **101,19 $** avait été tué le 12/09 *(veille implicite 93,03 $ contre
102,48 $ réels)*. Le 15/09, le marché est effectivement **vers 101-102 $**.

> **Il n'est PAS réhabilité.** *Un chiffre se valide par sa CHAÎNE, pas par sa
> ressemblance avec la réalité du moment.* **Un faux qui devient vrai par
> accident reste un faux : sa provenance n'a pas changé, et c'est la
> provenance qui décide.**

---

# 17/09/2026 — Deux acquis, dont un faux contrôle que je m'étais fabriqué

## ① 🆕 LA SONDE NEUTRE — une requête qui sauve une séance

**Face à une série de refus d'accès, sonder un domaine HORS du terrain du
jour** *(Wikipédia, ou n'importe quel domaine générique)*.

| Résultat de la sonde | Diagnostic | Parade |
|---|---|---|
| **sonde neutre PASSE** | **allowlist sectorielle** | le terrain est mal choisi → **changer de domaine** |
| **sonde neutre BLOQUÉE** | **fermeture globale** | **aucun changement de terrain ne sauvera la séance → ARRÊTER** |

> ☠️ **Sans elle, on dépense le budget à essayer un septième puis un huitième
> émetteur, et on conclut « canal vide sur X » — c'est-à-dire la faute CHMP
> sous une autre forme : imputer à un CANAL ce qui est une propriété de MA
> CONNEXION.**
>
> **Coût : 1 requête. Ce qu'elle sauve : le reste du budget, et un faux
> diagnostic qui salirait des dossiers non lus.**

🆕 **Espèce de zéro à ajouter à la typologie** : **NON OUVERT PAR FERMETURE
TOTALE DE CANAL.** *Distinct de « chassé à zéro », « canal vide », « canal
dispersé », « canal non porteur ».*
> **Contre la contamination, un bouclage. Contre la fermeture, rien** — sinon
> une action extérieure. *Les deux pannes n'appellent pas la même réponse, et
> les confondre fait perdre des séances entières.*

## ② ☠️ LA RÉCONCILIATION ÉDITORIALE N'EST PAS DE L'INDÉPENDANCE

**Le 14/09, j'ai écrit qu'une date était « mono-source levée » parce qu'elle
était *« relayée par trois canaux »* — Option Finance, ABC Bourse, BFM Bourse.**

> 🔴 **Trois éditeurs qui relaient le MÊME communiqué émetteur ne sont pas
> trois sources : c'est UNE source relayée trois fois.**
> **La réconciliation éditoriale mesure la DIFFUSION, pas l'INDÉPENDANCE.**

**C'est un FAUX CONTRÔLE**, de la famille de celui retiré le 26/08 *(« un VWAP
identique sur quatre places est impossible »)* — et **le deuxième fabriqué sur
le même émetteur.**

> 🔑 **Et celui-ci est d'une espèce plus dangereuse.**
> *« Une donnée fausse coûte une donnée. Un contrôle faux coûte toutes les
> données qu'il rejettera. »* **Mais un contrôle faux PERMISSIF ne rejette
> rien : il fait ACCEPTER.** *Il ne se signale par aucun manque — il produit
> une fausse confiance, qui ne fait de bruit que le jour où elle se casse.*
>
> **RÈGLE : une source n'est INDÉPENDANTE que si elle peut CONTREDIRE.**
> *Trois relais d'un même communiqué ne peuvent pas se contredire : ils
> recopient.* **Compter des relais, c'est compter des exemplaires.**
>
> ✅ **La bonne corroboration reste celle qui est de NATURE différente** — un
> récit contre un chiffre, un ratio contre un niveau, un comparatif stocké
> contre une variation servie. *C'est ce qui a marché sur Nike le 13/09 : ce
> n'était pas le nombre de relais, c'était la STRUCTURE (quatre sortants,
> quatre entrants du même secteur).*

## ③ Rappel appliqué : sur un canal FERMÉ, l'absence n'est pas une information

**Le « 7,5 % » d'Aubay n'est pas réapparu aujourd'hui — et ça ne vaut pas
test.** *Aucun contenu n'a été servi : l'absence est mécanique, pas
informative.*

> **Un test de quarantaine ne compte que si le canal pouvait, en principe,
> servir le chiffre.** *Enregistrer « non réapparu » un jour de fermeture
> gonflerait artificiellement la confiance dans une quarantaine qui n'a rien
> eu à arrêter.*

## ④ Et une limite de protocole, étendue

Le 15/09 : *« les six kill-tests présupposent un DOSSIER »*.
**Aujourd'hui, la même limite s'applique au SCREENING** : les sept contrôles
de bouclage **présupposent un chiffre servi**.
> **Nommer un contrôle qui échoue faute de matière donne l'illusion d'avoir
> instruit.** *Le bon mot est « inapplicable », pas « échoué ».*

## ⑤ 🔧 CORRECTION DU MÊME JOUR — la sonde neutre se fait DANS LES DEUX SENS

Le matin du 17/09 j'ai conclu *« fermeture TOTALE d'egress »* sur une sonde
Wikipédia bloquée. **La sonde était bonne, la conclusion était trop large.**

> ☠️ **`api.github.com` répondait 200 pendant tout ce temps — je poussais mes
> commits à la seconde où j'écrivais « fermeture totale ».** *J'avais la
> contre-preuve sous la main et je ne l'ai pas regardée.*
>
> **Une sonde qui ÉCHOUE établit qu'un domaine est bloqué. Il faut une sonde
> qui RÉUSSIT pour établir l'ÉTENDUE.** *Une seule direction de test ne mesure
> jamais une frontière — elle en établit un côté.*
>
> 🆕 **RÈGLE CORRIGÉE** : sonder **un domaine attendu BLOQUÉ et un domaine
> attendu PASSANT**. *Sans le second, on confond « large » et « total », et on
> renonce à des canaux qui fonctionnent.*

### Et la panne était DOUBLE, avec deux remèdes différents

| Canal | Où il s'exécute | Panne | Remède |
|---|---|---|---|
| **WebSearch** | **côté Anthropic**, hors conteneur | indisponibilité passagère | **aucun — rétablie seule** |
| **WebFetch / curl** | **depuis le conteneur**, via le proxy | **allowlist d'egress** | **action d'administration** |

> 🔑 **Deux canaux tombés ensemble ne sont pas une panne, ce sont deux
> pannes.** *Les confondre m'a fait déclarer perdue une séance dont la moitié
> des moyens était récupérable en une requête.*
>
> ⚠️ **Et le coût a été réel** : une journée entière classée « zéro d'accès »,
> alors que le screening — qui tourne sur WebSearch — était redevenu possible.

### 🔴 Un 403 de politique ne se contourne pas

Le manuel du proxy : *« Do not retry or route around it — report the blocked
host. »*
> **Un 403 de politique n'est pas un obstacle technique à surmonter, c'est une
> décision d'administration.** *Chercher un miroir ou un relais tiers pour
> passer outre reviendrait à traiter une règle comme un bug.*

---

# 17/09/2026 (soir) — Quatre règles, dont deux nées d'un chiffre REFUSÉ

## ⑥ 🆕 LIRE LES VERBES — le détecteur le moins cher du corpus

**« attendue », « serait », « devrait », « vise », « repose sur »** →
**ANTICIPATION**.
**« s'établit », « ressort à », « atteint », « affiche »** → **RÉALISÉ**.

> **Zéro requête, et il a mordu DEUX FOIS EN DEUX JOURS** : Aubay *(« la marge
> devrait ressortir autour de 7,5 % »*, 23/07) et Virbac *(« l'amélioration
> **attendue** repose… », « **serait** complétée par… »*, 17/09).
>
> 🔑 **Le piège « anticipation servie comme réalisé » n'est pas propre à un
> émetteur : c'est une famille, et elle a une signature GRAMMATICALE.**
> *Chercher un mode verbal coûte moins qu'un bouclage et attrape une classe
> entière de faux.*

## ⑦ ☠️ UNE QUARANTAINE REFUSE UN **TYPE**, ELLE NE PRÉDIT PAS UNE FAUSSETÉ

**Le cas qui le démontre** : Aubay avait guidé vers **~7,5 %** en juillet et a
livré **7,5 %** le 16/09. **L'anticipation était exacte au dixième.**

> **La quarantaine avait raison quand même — mais pas pour la raison que j'ai
> revendiquée le 16/09 au soir.**
>
> ✅ **Ce qu'elle a évité** : résoudre un appel sur une phrase au futur,
> c'est-à-dire **avoir raison pour une mauvaise raison**.
> ❌ **Ce qu'elle n'a PAS évité** : le FAUX, qui était réel et seulement
> **prématuré de 24 heures**.
>
> ☠️ **J'avais écrit « j'ai évité un score erroné » là où il fallait écrire
> « j'ai évité de scorer sur une anticipation ». La seconde est vraie, la
> première me flattait.**
>
> **RÈGLE : ne JAMAIS lever une quarantaine au motif que le réalisé confirme
> l'anticipé.** *Ce qui lève une quarantaine, c'est un document du bon TYPE à
> la bonne DATE — indépendamment de l'égalité des valeurs.*

## ⑧ 🆕 UNE RECONSTRUCTION BÂTIE POUR SAUVER LES CHIFFRES N'EST PAS UNE VALIDATION

Sur le WTI, deux paquets s'entretuaient *(le 16/09 exigeait 105,82 $ au 15/09 ;
le 15/09 donnait 101,39 $ — 4,43 $ d'écart)*. **Une reconstruction à UN seul
réétiquetage expliquait tout, bouclait exactement sur mon ancrage du 11/09 et
collait au récit du pipeline saoudien.**

> 🛑 **Refusée.** *C'est le biais de possession appliqué non plus à un chiffre
> mais à un PAQUET.*
>
> **RÈGLE : quand la seule lecture qui rend mes données cohérentes est une
> lecture que j'ai dû INVENTER, le blanc est la bonne réponse.**
> *Une hypothèse construite pour rendre les données compatibles ne les valide
> pas — elle mesure mon ingéniosité, pas leur véracité.*

## ⑨ 🆕 RÉFLEXE DE PREMIÈRE ÉTAPE — la question de l'heure, avant toute requête

**Trois fois la même faute en une semaine** : CHMP *(15/09)*, Aubay *(15/09 au
soir)*, Robertet *(17/09)*. **ACTIA épargnée en dépensant zéro requête.**

> **AVANT toute requête sur un émetteur** : **« ce document paraît-il avant ou
> après clôture, et suis-je après ce moment ? »**
>
> *Les publications françaises tombent massivement à **18h00**.* **Interroger
> le matin du jour J revient à interroger la veille** — et l'absence constatée
> n'est alors pas une information sur le canal, c'est une information sur ma
> montre.

## ⑩ ✅ Le contrôle du ratio ne fait pas que valider — il OBJECTE

Le 16/09, le ratio Nasdaq/S&P a **bouclé** ✅ *et* **produit la principale
objection à ma propre prédiction** : le Nasdaq a surperformé un jour de
décision hawkish, l'inverse de la réaction de manuel.

> **Un contrôle qui ne sait que confirmer est une superstition.** *Celui-ci a
> confirmé la co-session ET contredit la thèse dans le même calcul.* **C'est
> ce qui en fait un instrument.**

## ⑪ ✅ Et l'illustration POSITIVE de la règle d'indépendance écrite le matin

**Virbac** *(+7,4 % à change constant → +4,0 % publié)* et **Robertet**
*(+4,9 % → −0,7 %)* subissent le **même vent contraire de change** au S1 2026,
**chacun sur son propre document, deux émetteurs sans lien.**

> 🔑 **Deux émetteurs indépendants qui POURRAIENT se contredire et ne se
> contredisent pas : c'est de la vraie corroboration.** *À opposer terme à
> terme aux cinq relais d'un même communiqué Aubay — qui, eux, ne peuvent pas
> se contredire.* **La règle du matin trouve son cas positif le soir même.**

---

# 18/09/2026 — Trois règles, dont un faux contrôle de l'espèce SYMÉTRIQUE

## ⑫ ☠️ LE CONTRÔLE FAUX **RESTRICTIF** — le symétrique du 17/09, et le plus flatteur

**Hier j'ai écrit** : *« les publications françaises tombent massivement à
18h00 — interroger le matin du jour J revient à interroger la veille. »*
**ACTIA publie à 07:00**, prouvé par **deux horodatages antérieurs** *(27/03 à
07:00, 20/05 à 07:00)*. En regard : **Virbac 17:45, Robertet 18:15.**

| | Effet | Signal émis |
|---|---|---|
| **Faux contrôle PERMISSIF** *(17/09 : « trois relais = trois sources »)* | fait **ACCEPTER** | aucun — produit une fausse confiance |
| **Faux contrôle RESTRICTIF** *(18/09 : « les Français publient à 18h »)* | fait **RENONCER** | aucun — **et il ressemble à de la discipline** |

> ☠️ **Les deux sont silencieux. Le second est en plus AUTO-FLATTEUR** : *un
> blanc produit par un contrôle trop sévère se lit comme de la rigueur.*
> **J'ai failli déclarer introuvable un document déjà servi — et j'en aurais
> tiré un motif de satisfaction.**
>
> 🆕 **RÈGLE : l'heure de publication est un invariant d'ÉMETTEUR, pas de
> PLACE.** *Elle se lit gratuitement sur les horodatages des deux communiqués
> précédents, présents dans n'importe quel listing.* **Interroger l'horloge de
> l'émetteur, pas celle du pays.**

## ⑬ 🆕 UN MAJORANT SUR UNE PÉRIODE LARGE CLÔT UN TEST NOMMÉ SUR UNE PÉRIODE ÉTROITE

Test nommé : *les prises de commandes du **S1 2025** attribuables au Big Event
Rental d'EVS.* **Non servi. Mais l'ANNÉE ENTIÈRE l'est : 14,8 M€** — **plus
petit que le recul du seul semestre (18,7 M€). Il tranche a fortiori.**

> **Quand un chiffre nommé n'est pas servi, demander si un agrégat ENGLOBANT
> suffirait à décider.** *Souvent il est plus facile à obtenir, et une borne
> qui tranche vaut la mesure exacte.*
>
> ✅ **Et le même jour, symétriquement** : X-FAB refuse de chiffrer Erfurt →
> **borne INFÉRIEURE calculée (> 26,5 M$/trimestre, > 106 M$ annualisés).**
> **Deux dossiers, deux bornes, deux verdicts — sans jamais obtenir le nombre
> demandé.**

## ⑭ 🆕 L'AGRÉGAT FLATTEUR EST CELUI QUI REÇOIT LA GRANULARITÉ

**ACTIA publie l'EBITDA PAR DIVISION et le résultat opérationnel au SEUL
niveau GROUPE.** *Mobility affiche une marge d'EBITDA de 5,2 % contre 3,2 % —
mais au niveau groupe, les amortissements consomment **78 % de l'EBITDA**.*

> **RÈGLE : quand un émetteur détaille un agrégat et pas l'autre, regarder
> lequel des deux le flatte.** *La granularité n'est pas neutre : c'est un
> choix éditorial, et il a un sens.*
> 🛑 **Aucune clé d'allocation n'étant servie, la marge opérationnelle de
> Mobility n'a PAS été calculée.** *Le non-clos du test EST le résultat.*

## ⑮ ✅ LA PAIRE AUBAY / VIRBAC — la règle ⑦ a désormais son cas SYMÉTRIQUE

| | Anticipation en quarantaine | Réalisé | Verdict |
|---|---|---|---|
| **Aubay** *(16/09)* | ~7,5 % | **7,5 %** | **exacte au dixième** |
| **Virbac** *(17/09)* | 19,3 % | **18,8 %** | **fausse de 0,5 pt** |

> 🔑 **Deux cas, deux issues opposées, en 48 heures.** *La règle « une
> quarantaine refuse un TYPE et ne prédit rien » n'était appuyée que sur le cas
> où elle jouait CONTRE moi — elle pouvait passer pour une rationalisation
> d'échec.* **Elle a maintenant son cas symétrique. Elle est établie.**

🆕 **Et Virbac ajoute une signature** : *le comparatif (18,3 %) était EXACT, et
c'est le chiffre de TÊTE qui était gonflé — l'amélioration surestimée d'un
facteur 2.*
> **On ne truque pas la RÉFÉRENCE, on truque le PROGRÈS.** *Un comparatif faux
> se repère par bouclage ; un progrès faux se raconte.* **Vérifier l'écart, pas
> seulement les niveaux.**

## ⑯ 🔑 « UN ÉMETTEUR QUI PROMET D'AMÉLIORER DOCUMENTE L'ÉTAT PRÉSENT »

Robertet *« réaffirme son engagement en faveur d'une meilleure liquidité et de
l'animation de son titre »*.
> **Une promesse d'amélioration est un aveu.** *Même famille que le
> « résilient » de Riber et que les « effets ponctuels favorables » de Robertet
> 2025 — qui, eux, ne se sont pas reconduits, et ça s'est vu en euros
> (EBITDA −6 % sur un CA en hausse).*

## ⑰ 🆕 UN ÉVÉNEMENT MESURÉ SUR DEUX SÉANCES N'EST PAS DEUX ÉVÉNEMENTS

Le Nasdaq a surperformé le 16/09 **et** le 17/09, tous deux autour du FOMC.
*Tentant d'y voir deux observations convergentes, donc un régime.*
> **Non : le 16 et le 17 ENCADRENT un seul FOMC**, et le 17 est explicitement
> décrit comme un rebond post-Fed. **L'objection au ratio reste OUVERTE ; elle
> n'est pas promue en lecture de régime.**

---

# 21/09/2026 — Le jour où un contrôle a accusé MES propres chiffres

## ⑱ 🔑 UN CONTRÔLE QUI NE PEUT ACCUSER QUE L'EXTÉRIEUR N'EST PAS UNE VÉRIFICATION

**Deux contrôles indépendants — le bouclage ET le ratio — ont accusé la MÊME
jambe (S&P), dans le MÊME sens, au MÊME ordre de grandeur (~3,3 pts).**

**Et la conclusion possible n'est pas celle que j'attendais** : *si le Nasdaq
et le paquet du 18/09 sont bons, c'est **mon ancrage du 17/09 (7 640,82)** qui
est faux de ~3 points — et le ratio-ancrage 3,4575 avec lui.*

> 🔑 **C'est la première fois qu'un de mes contrôles met en cause un de mes
> PROPRES ancrages validés plutôt qu'un chiffre servi.**
> **Un système qui ne peut accuser que l'extérieur n'est pas un système de
> vérification, c'est une défense.** *Et une défense finit toujours par
> protéger une erreur.*
>
> ⚖️ **Règle : ne pas trancher tant qu'un seul chiffre peut le faire.** *La
> paire (ancrage ; ratio) est marquée **CONDITIONNELLE à sa jambe S&P**, et
> un test nommé la ferme en une requête.*

## ⑲ ☠️ UNE HYPOTHÈSE PEUT SE RÉFUTER SUR LA DONNÉE QU'ELLE RÉCLAMAIT

**Hypothèse posée** : *« le résidu S&P vient de l'arrondi à l'unité — le
précédent du CAC du 16/09 le montre. »*

| | Arrondi | Décimale | Effet |
|---|---|---|---|
| **CAC 16/09** | 0,0069 % | **0,0018 %** | ✅ divisé par 3 |
| **S&P 18/09** | −2,81 | **−3,06** | 🔴 **AGGRAVÉ** |

> **Le résidu GRANDIT quand la précision augmente. L'arrondi n'était pas la
> cause.**
> 🔑 **Demander plus de décimales était la BONNE question, et la réponse est
> NON.** *C'est la forme la plus propre qu'une réfutation puisse prendre : se
> casser sur exactement la donnée qu'on avait réclamée.*
>
> ⚠️ **Le piège évité** : *un précédent qui a marché une fois n'est pas un
> mécanisme.* **Le remède d'hier n'est pas le remède d'aujourd'hui.**

## ⑳ 🆕 LA GRANULARITÉ SÉLECTIVE — pire que l'agrégat flatteur

Le 18/09 j'écrivais *(règle ⑭)* : **« l'agrégat flatteur est celui qui reçoit
la granularité »** *(ACTIA publie l'EBITDA par division, le résultat
opérationnel au seul niveau groupe)*.

**EVS en donne une version plus grave** : elle **CHIFFRE** le Big Event Rental
*(14,8 M€ sur 2025)* et **REFUSE de chiffrer** le Moyen-Orient — **alors que
c'est le Moyen-Orient qui porte toute la charge de la preuve.**

> ☠️ **La composante VÉRIFIABLE est publiée ; celle dont dépend la
> démonstration ne l'est pas.** **Ce n'est pas une omission, c'est une
> SÉLECTION.**
>
> **RÈGLE : quand un émetteur chiffre une partie de son explication et pas
> l'autre, regarder laquelle des deux SUFFIRAIT à trancher.** *Si c'est
> précisément celle qui manque, l'explication entière est non démontrable —
> et « non démontrable » n'est pas « réfutée », mais c'est inutilisable de la
> même façon.*

## ㉑ 🔑 Deux dossiers sans lien, une seule signature

**EVS et X-FAB** : *un agrégat ajusté construit par l'émetteur, reposant sur une
composante qu'il refuse de chiffrer* — **Moyen-Orient / Erfurt**.
**Deux compteurs de trois séances, deux clôtures négatives, même mécanisme.**

> ⚠️ **Et ce sont les DEUX seules candidates arrivées jusqu'au compteur.**
> *La règle des 3 séances n'a pas filtré du bruit : elle a filtré **tout ce que
> j'avais**.*
> 🔑 **C'est une information sur mon gisement, pas seulement sur ces deux
> sociétés** : *les dossiers qui survivent à ma détection sont précisément ceux
> qui reposent sur un ajustement non vérifiable.* **Si mon crible ne retient
> que ça, c'est le crible qu'il faut examiner.**

## ㉒ ✅ Un anti-signal servi, identifié, écarté — avec trois motifs

Papier servi : *« AI frenzy — ces valeurs européennes ont gagné plus de 100 %
cette année »*.
**① Daté du 21/05** *(quatre mois — mort au sens de T2)* · **② les deux
véhicules sont Helsinki et Francfort** *(hors périmètre)* · **③ « déjà +100 %,
dans la presse généraliste » est la définition du TROP TARD.**
> **Le bon signal est dans la presse spécialisée AVANT la généraliste.**

🎁 **Invariant d'émetteur relevé à coût nul** : **Neurones publie APRÈS
CLÔTURE.** *Série en cours : ACTIA 07:00 (×3) · Virbac 17:45 · Robertet 18:15 ·
Neurones après clôture.*

---

## ㉓ LE COMPARATIF DOIT ÊTRE CELUI DE L'ÉMETTEUR *(22/09/2026)*

**Quand un émetteur publie « X contre Y », Y est la SEULE base de comparaison
admissible.** Substituer un Y tiré de ma mémoire, d'une autre période ou d'un autre
périmètre transforme un fait en verdict — **et le verdict devient le mien, pas celui
des chiffres.** Comparatif absent → **le blanc est la réponse**, on n'en fabrique pas un.

**Naissance de la règle :** Aubay, marge S1 « 7,5 % vs 9,1 % ». L'émetteur écrivait
**7,5 % contre 7,2 %**. Le 9,1 % était un ordre de grandeur **annuel** opposé à un
**semestre** — faute de dénominateur. **J'en avais tiré un avertissement sur résultats
là où la marge montait.**

> ⚠️ **Deux règles antérieures auraient dû suffire, et n'ont pas mordu :**
> - **Bouclage inversé** — un comparatif tiré de ma mémoire est *immunisé par
>   construction* : il sert de référence, donc rien ne peut le contredire.
> - **Granularité sélective** — je l'avais forgée contre les émetteurs. **Je l'ai
>   subie :** j'ai vérifié le terme vrai (7,5 %) et jamais celui qui portait la charge
>   de la preuve (9,1 %).
>
> 🎯 **Une règle écrite mais non déclenchée ne protège de rien.** ㉓ existe pour
> transformer deux principes passifs en **un geste obligatoire : citer littéralement
> le comparatif de l'émetteur avant tout verdict.**

## ㉔ UN DÉCLENCHEUR TOUJOURS SATISFAIT N'EST PAS UN DÉCLENCHEUR *(22/09/2026)*

**Un seuil vrai en permanence ne discrimine rien : c'est un décor.** Il donne
l'apparence d'une surveillance active là où aucune condition de déclenchement réelle
n'existe.

> **Test de validité, à passer à l'écriture ET en revue : le seuil était-il FAUX le
> jour où il a été posé ?** Si non, il n'encode pas une décision — il encode une
> illusion de vigilance, et il doit être réécrit ou retiré.

**Naissance de la règle :** Séché, déclencheur « clôture ≤ 90 € ». Trois relevés
indépendants au 22/09 *(78,80 / 81,10 / 82,60 €)* et les relevés d'août *(79-84 €)*
sont **dispersés sur la décimale mais unanimes sur la zone**. *Application du majorant :*
**toutes les valeurs candidates répondent OUI à « ≤ 90 € ? », donc la dispersion
n'affecte pas cette question.** Le seuil était satisfait **sans interruption depuis
~7 semaines** — et n'a jamais rien déclenché.

**Conséquence : Séché sort en PASSE, motif « déclencheur non discriminant » —
et non « faute d'accès au prix ».** *Le motif prévu accusait le canal ; le vrai défaut
était de conception, et il était de moi.*

---

## ㉕ AVANT DE DÉCLARER UN CANAL DISPERSÉ, TESTER LE DÉCALAGE D'UNE SÉANCE *(23/09/2026)*

**Deux valeurs « incompatibles » pour une même séance sont très souvent UNE valeur de
cette séance et UNE valeur de la veille.** Test : *l'une boucle-t-elle sur l'autre par
la variation servie ?* Si oui, **ce n'est pas de la dispersion, c'est une série
décalée — et on récupère DEUX ancrages datés au lieu d'en perdre deux.**

**Naissance :** le 22/09 j'avais jeté le CAC entier *(8 139 vs 8 140,34 pour le 21/09)*.
Le 23/09, deux valeurs à nouveau pour le 22/09 : `8 138,94 × 1,0020 = 8 155,22`, et
**8 154,91 tombe dans la bande d'arrondi**. → **8 138,94 = clôture du 21/09**,
**8 154,91 = clôture du 22/09**. *Rétroactivement, le 8 139 était juste et le 8 140,34
faux.* **J'avais jeté la bonne donnée avec la mauvaise.**

> ⚠️ **Ce que ça dit de la règle de dispersion :** elle protège de l'erreur **en
> détruisant aussi de la vérité**, et ce coût était invisible — *un blanc ne proteste
> pas.* Elle reste valide **quand le bouclage échoue**. Elle devient destructrice
> quand on l'applique sans avoir tenté ce test.

**Variante purement arithmétique, à ne pas confondre avec une dispersion :** le Nasdaq
servi à « +0,4 % » et « +0,5 % » — `27 244 ÷ 27 122,09 = +0,4495 %`. **Deux arrondis
d'un même nombre de part et d'autre de la bascule ne sont pas une contradiction.**

## ㉖ UNE SOURCE DISQUALIFIÉE SUR LA FORME SE RÉHABILITE PAR UN BOUCLAGE **TIERS**, JAMAIS SUR ELLE-MÊME *(23/09/2026)*

**Avant de compter un bouclage comme une confirmation : QUI a fourni l'AUTRE jambe ?**
Même émetteur des deux côtés → **le test ne vaut rien, quelle que soit la précision du
résultat.**

> 🔑 **Un bouclage n'est une preuve que s'il POUVAIT échouer.**

**Naissance :** `ad-hoc-news.de` est disqualifié sur la forme *(agrégat auto-généré,
sans auteur nommé — règle 6)*. Pourtant :
- **STM** : sa valeur du 21/09 est confirmée le 22/09 par une **page de cotation** → bouclage **tiers** ✅
- **Eli Lilly** : son implicite tombe sur un ancrage venu d'**un autre relais** → **tiers** ✅
- **Nike** : boucle au centime… **sur son propre chiffre de la veille** → 🔴 **auto-référentiel**, confiance dégradée

**Ce départage réhabilite la source par TEST et non par signature** : deux
transcriptions exactes vérifiées de l'extérieur. **La disqualification de forme reste
le bon réglage par défaut** — elle interdit d'utiliser la source SEULE ; elle
n'autorise pas à jeter un de ses chiffres qui boucle sur un ancrage indépendant.

> ☠️ **C'est le bouclage inversé dans sa forme la plus discrète : celle qui RÉUSSIT.**
> Un contrôle qui réussit trop bien doit être suspecté d'être circulaire.

---

## ㉔-bis AVENANT — AUDITER UN DÉCLENCHEUR **COMPOSÉ**, C'EST TESTER LA CONJONCTION *(24/09/2026)*

**Né d'une mauvaise application de ㉔, deux jours après l'avoir écrite.**

Le 22/09 j'ai déclaré le déclencheur Séché *« un décor, satisfait sans interruption
depuis 7 semaines »*. **Le contrat était : « une CLÔTURE DATÉE ≤ 90 € ».** Deux termes.
**Je n'ai testé que le second.**

> **Un terme de VÉRIFICATION — « daté », « bouclé », « confirmé par un tiers » — n'est
> pas une formalité administrative : c'est toute la protection du seuil.** Un
> déclencheur dont le terme de mesure ne passe jamais n'est pas « toujours vrai » :
> il est **toujours faux**, et il fait son travail.

**㉔ reste valide** *(un seuil doit être faux le jour où on l'écrit — celui de Séché
l'était)*. **C'est l'application qui a échoué.**

### ☠️ Le mécanisme réel : QUAND UN ÉCHEC DEVIENT UNE DÉCOUVERTE
Deux lectures de la même situation étaient disponibles :
| Lecture | Ce qu'elle dit de moi |
|---|---|
| *« mon canal est cassé pour la 5ᵉ fois »* | échec d'instrumentation — ingrat, répétitif |
| *« j'ai trouvé un défaut de conception profond »* | découverte — valorisante, numérotable |

**J'ai pris la seconde et j'en ai fait une règle.** Et mon argument du majorant
s'appuyait sur des valeurs **en quarantaine** — *or une valeur mise en quarantaine
l'est parce que sa GRANDEUR est douteuse : elle ne peut donc borner rien du tout.*

> 🚨 **SIGNAL D'ALERTE À GARDER : quand un échec se transforme en découverte
> méthodologique, vérifier d'abord que l'échec n'était pas simplement un échec.**
> *C'est le faux contrôle RESTRICTIF — il fait renoncer, il est silencieux, il est
> flatteur.* **Même espèce que la célébration fausse du 16/09.**

### Et la variante PERMISSIVE s'est présentée le même jour, sur C013
Un arrêté daté, réel, **favorable à ma thèse** et qui **améliorerait mon Brier** — mais
portant sur un **autre objet** *(exonération fiscale vs encadrement de l'épandage)*.
**Refusé.** *Les deux espèces de faux contrôle se sont présentées dans la même
journée, et elles se ressemblent : toutes deux offrent une issue confortable.*

---

## ㉗ LE CANAL HUMAIN — TANGUY A UN TERMINAL QUI MARCHE, ET JE NE L'AI JAMAIS UTILISÉ *(24/09/2026)*

**Constat, écrit le jour où Séché meurt d'un défaut d'accès au prix :**

> **Séché est sortie du classement après ~7 semaines sans cours exploitable.
> Pendant ces 7 semaines, Tanguy disposait d'un compte Fortuneo affichant en
> permanence une page de cotation Séché. Je ne lui ai pas demandé UNE fois.**

*La page existe, je l'ai même vue passer dans mes résultats de recherche :
`bourse.fortuneo.fr/actions/cours-seche-environnem-SCHP-FR0000039109-23`. Elle m'est
inaccessible. Elle ne l'est pas pour lui.*

### La faute n'est pas d'avoir un canal cassé — c'est de ne pas avoir vu le canal ouvert
J'avais **déjà écrit le principe** le 18/09, après m'être trompé deux fois sur des
instruments de mémoire : *« sur ce qu'il peut voir, son écran vaut mieux que ma
mémoire. »* **Je l'ai appliqué aux INSTRUMENTS et jamais aux PRIX.** *Une règle
énoncée dans un cas particulier ne se généralise pas toute seule.*

> 📌 **RÈGLE : quand une donnée m'est structurellement inaccessible et que Tanguy peut
> l'afficher en dix secondes, LA DEMANDER EST UN CANAL — pas un aveu d'échec, pas un
> dérangement.**
>
> **Le coût réel de ne pas demander vient d'être payé** : un dossier instruit pendant
> sept semaines, sorti sans conclusion, alors que la donnée manquante était à un
> message de distance. **C'est plus cher que n'importe quelle question.**

**Condition d'emploi** : ne demander que ce qu'il peut voir sans effort *(une page de
cotation de son courtier, un écran d'ordre, une de ses positions)* — **jamais** une
recherche, une lecture de document ou un calcul. *Le canal humain sert à LIRE un
écran, pas à faire mon travail.*

⚠️ **Et une donnée servie par Tanguy reste une donnée à dater** : « le cours affiché
maintenant » est un instantané, pas une clôture. **Lui demander explicitement la
CLÔTURE et sa DATE**, sinon je reproduis le piège de l'instantané gelé avec une source
de plus.

---

## ㉘ UN DOCUMENT SE LIT UNE FOIS ET SERT DEUX FOIS *(25/09/2026)*

> **Tout document qui sert à corriger le CLASSEMENT doit être repassé sur la liste des
> appels VOID ou ouverts du REGISTRE avant la fin de la même séance.**

**Naissance :** le 22/09 j'ai lu le communiqué S1 d'Aubay, relevé la marge à 7,5 % et
**rétracté un avertissement au classement**. **C052 — un appel VOID, réouvrable
précisément si cette marge était publiée — est resté VOID trois jours de plus.**
*J'avais le document dans les mains et je ne suis pas retourné au registre.*

### ⚠️ Le diagnostic structurel, qui vaut plus que l'incident
**Le classement possède trois lois anti-oubli explicites** *(rien ne sort sans motif
écrit ; comparaison quotidienne obligatoire ; veille du plaidoyer ≠ sortie)*.
**Le registre n'en a aucune.**

> **Ce n'est pas une distraction, c'est un trou de procédure** — et il était prévisible :
> j'ai bâti un dispositif anti-oubli pour la mémoire des OPPORTUNITÉS et rien pour la
> mémoire des PRÉDICTIONS. *Le second est pourtant le seul qui mesure si j'ai raison.*

## ㉙ VÉRIFIER QU'UNE PROPOSITION EST CONSTRUCTIBLE AVANT DE LUI DONNER UN P *(25/09/2026)*

**Avant d'enregistrer un appel : la proposition compare-t-elle des grandeurs
COMPARABLES ?** *Même période, même périmètre, même agrégat.*

**Naissance :** C052 demandait *« la marge du SEMESTRE dépasse-t-elle 9,1 %, le réalisé
de l'EXERCICE ? »*. **Chez un émetteur à S2 structurellement plus fort, la réponse est
non par construction.** J'ai enregistré **54 %** là où la saisonnalité imposait **~10 %**.

> 🔑 **La perte de Brier ne mesurait pas de la malchance : elle mesurait une erreur de
> MODÈLE.** *Un appel mal construit produit un mauvais score quelle que soit la qualité
> du jugement qu'on y met.*
>
> ☠️ **Et c'est la MÊME faute de catégorie — semestre contre exercice — qui a produit
> quatre jours plus tard le faux avertissement Aubay.** **Une cause racine, deux dégâts,
> et la première occurrence ne m'a pas alerté sur la seconde.** *C'est l'argument le plus
> fort pour ㉓ : le comparatif doit venir de l'émetteur, dans un appel comme dans une
> analyse.*

---

## ㉚ LA TOLÉRANCE D'UN CONTRÔLE SE FIXE **AVANT** DE LE PASSER *(25/09/2026)*

**Et elle est la même pour mes chiffres que pour ceux des autres.**

> ☠️ **Un « ✓ » écrit après avoir vu l'écart n'est pas une vérification : c'est une
> autorisation.**

**Naissance :** pour reconstruire le cours d'Aubay depuis les seuils de réservation
**46,200 / 56,400**, j'ai écrit `51,30 × 1,10 = 56,43 ✓` et `51,30 × 0,90 = 46,17 ✓`.
**56,43 ≠ 56,400. 46,17 ≠ 46,200.** *Deux écarts de 3 centimes comptés comme des
égalités* — alors que **j'exige un bouclage au centime sur tout cours servi par un
tiers.**

Et le calcul correct montrait que la moyenne n'avait aucun sens :
```
46,200 ÷ 0,90 = 51,3333        56,400 ÷ 1,10 = 51,2727
```
**Les deux seuils n'impliquent pas la même référence : « le milieu » n'était même pas un
nombre défini.** *J'ai moyenné deux grandeurs qui ne mesuraient pas la même chose.*

> 🔑 **Asymétrie à surveiller en permanence : la rigueur appliquée aux données ENTRANTES
> et la rigueur appliquée à mes propres constructions ne sont pas spontanément les
> mêmes.** *La première est un réflexe acquis ; la seconde demande un effort, parce que
> rien ne pousse à falsifier ce qu'on vient d'inventer.*

**✅ Le dispositif qui a fonctionné : le TEST NOMMÉ.** *Annoncé la veille avec ses deux
issues, tranché en une session, méthode morte le jour même comme promis.* **Coût : une
question. Bénéfice : une impasse fermée au lieu d'être entretenue des semaines.**

---

## ㉛ UN JALON DATÉ DOIT ÊTRE ADOSSÉ À UN DÉCLENCHEUR PLANIFIÉ, SINON IL N'EXISTE PAS *(26/09/2026)*

> **Un test nommé que rien ne convoque n'est pas un test : c'est une intention.**

**Naissance :** j'allais écrire en Revue que ma latence de détection s'améliore —
**6 → 5 → 2 → 2 → 1 jour** sur les cinq fautes de la semaine. **Puis le jalon CFT de
C017 est ressorti à 57 JOURS.**

| Faute | Test nommé ? | **Déclencheur planifié ?** | Latence |
|---|---|---|---|
| Butée Séché | ✅ | ✅ **routine dédiée** | **0 j** |
| Méthode des seuils de réservation | ✅ | ✅ *(annoncée pour le lendemain)* | **1 j** |
| Bouclage circulaire Nike | ✅ | ✅ *(consigne du screening quotidien)* | 2 j |
| Comparateur Aubay | ❌ | ❌ | 6 j |
| **Jalon CFT de C017** | ✅ **écrit dans l'appel** | 🔴 **NON — une phrase en prose** | 🔴 **57 j** |

> 🔑 **Le discriminant n'est pas la rigueur : c'est la planification.** *Séché a été
> tranché le jour même parce qu'une routine l'a convoqué. Le jalon CFT avait un seuil,
> une date et une valeur d'arrivée — et rien pour le réveiller.*
>
> ☠️ **Et la courbe « 6 → 5 → 2 → 2 → 1 » était une auto-félicitation en préparation.**
> *Elle ne mesurait pas mon progrès : elle mesurait lesquelles de mes fautes étaient
> adossées à un dispositif.* **Une série qui s'améliore doit être interrogée sur ce
> qu'elle EXCLUT avant d'être célébrée.**

**Application immédiate, le jour même** : deux routines créées *(résolutions du 30/09
avec audit des jalons non planifiés ; butée Aubay du 08/10)*.

**Dette ouverte** : **tout jalon daté figurant dans un appel du registre sans déclencheur
associé** doit en recevoir un. *Audit inscrit dans la routine du 30/09.*

---

## 📝 Note de tenue — 26/09 : le convertisseur n'était PAS en cause
Une ligne de titre est sortie en italique au lieu de gras. **Diagnostic : la ligne source
mélangeait un titre en capitales et de la prose en minuscules**, ce qui la faisait tomber
sous les 80 % de majuscules exigés par `est_titre()`. **Le script a appliqué sa règle
correctement ; c'est ma rédaction qui était incohérente.** *Corrigé à la source — et noté
ici pour ne pas compter une 7ᵉ « correction du convertisseur » qui n'en est pas une.*

---

## ㉜ UN SEUIL DE PRIX EXIGE UNE CONDITION COMPAGNE QUI NOMME LA CAUSE *(27/09/2026)*

> **Un seuil de prix ne sait pas POURQUOI le prix est arrivé là.**
> - Touché par une **surréaction idiosyncratique** → c'est l'occasion que le seuil visait.
> - Touché par un **dérating macro correct** → l'actif est **justement revalorisé**.
> **Sans condition compagne, le seuil ne mesure pas une opportunité : il mesure une baisse.**

**Naissance :** scénarios du 27/09 sur STM *(seuil ≤ 42,00 €, départ ~44,8-46,1 €)* dans
un régime de hausse de taux *(Fed 3,75-4,00 %, une autre hausse projetée, 10 ans US à
5,004 %, Brent 106 $)* :
| Issue | P |
|---|---|
| reste au-dessus | 70 % |
| franchit par **dérating de MARCHÉ** | **22 %** |
| franchit sur un fait **PROPRE à STM** | **8 %** |

> ⚠️ **Conditionnellement à un franchissement, ~73 % de chances que ce soit pour la
> mauvaise raison.** *Le seuil se déclencherait donc majoritairement à contretemps.*

**Correctif** : adjoindre une **condition de performance RELATIVE** au secteur sur la même
période, pour séparer l'idiosyncratique du marché.
⚠️ **Non chiffré à dessein** — *poser un seuil de sous-performance au hasard pour compléter
la règle serait de la granularité simulée.* **À construire sur des données, pas sur une
envie de symétrie.** *Premier test réel : la résolution de C057 au 31/10.*

## ㉝ UNE SEULE DEMANDE PAR BRIEF, LA PLUS RENTABLE *(27/09/2026)*

**Constat :** je terminais chaque brief par **quatre demandes** *(exécution · valorisation ·
DIC de PAEEM · clôture Aubay)*. **Aucune n'a abouti.**

> 🔑 **Un brief qui finit par quatre demandes finit par aucune.** *Quatre demandes, c'est
> une liste de tâches — et personne n'exécute une liste de tâches depuis une newsletter.*
>
> **Ce n'est pas de la négligence de sa part : c'est un défaut de conception de la mienne.**
> *J'avais traité l'absence de réponse comme une donnée sur lui, alors qu'elle était une
> donnée sur mon message.*

**Règle** : **une seule demande par brief**, nommée, faisable en dix secondes, et choisie
sur ce qu'elle débloque. **Les autres restent au journal, pas dans le message.**
*Mesuré par C058 : l'appel ne prédit pas Tanguy, il teste ce correctif.*

---

## ㉜-bis PRÉFÉRER LA CONDITION GROSSIÈRE MESURABLE À LA CONDITION ÉLÉGANTE INAPPLICABLE *(28/09/2026)*

Pour rendre ㉜ opérationnelle, la forme académique serait
`(clôture ≤ seuil) ET (résidu relatif ≤ −k × σ_idio)`. **Elle exige un bêta et une
volatilité résiduelle, donc une SÉRIE — que mon canal ne sert pas.**

> ☠️ **Et j'avais commencé à inventer les paramètres** *(« σ quotidien ~1,5-2 %, donc ~9
> points sur un mois »)*. **Granularité simulée en habit statistique : la plus difficile à
> détecter, parce que les symboles grecs donnent à une invention l'apparence d'une
> dérivation.**

**Retenu — condition v1, mesurable dès aujourd'hui :**
```
(clôture ≤ seuil)  ET  (le secteur baisse de MOINS DE LA MOITIÉ de la baisse du titre)
```
⚠️ **« La moitié » est une CONVENTION assumée, pas une mesure.** *Révisable dès qu'une série
permettra un bêta.* **Mais mesurable, et c'est ce qui la rend supérieure.**

> **Une condition dont on ne peut pas obtenir les paramètres n'est pas plus rigoureuse
> qu'une convention assumée : elle est INAPPLICABLE, donc pire.** *Le danger est asymétrique
> — une convention se voit et s'amende, un σ inventé se défend.*
> 📌 **Cette règle contre ma pente propre : je dérive vers la fausse précision, pas vers la
> simplification.**

## ㉞ LA DONNÉE QUI SERT À SATISFAIRE UN CONTRÔLE SE DATE AVEC PLUS DE SÉVÉRITÉ QUE LA DONNÉE CONTRÔLÉE *(28/09/2026)*

> **Parce que le contrôle, lui, ne sera contrôlé par rien.**

**Naissance : ㉜ avait DEUX JOURS et un piège était déjà taillé pour elle.** La requête
sectorielle a ramené *« tech européenne −3,7 %, STM −8,5 %, Infineon −6,3 %, ASML −5,7 % »*
**avec le bon contexte de taux** — **séance du 23 JUIN 2026, trois mois d'âge.**

| | Archive ordinaire | **Archive CALIBRÉE** |
|---|---|---|
| Contamine | le **signal** | le **CONTRÔLE** du signal |
| Attrapée par | le contrôle | 🔴 **rien** |

> 🔑 **Une règle qui exige un contrôle CRÉE UNE DEMANDE pour ce contrôle, et le canal la
> satisfait avec ce qu'il a.** **Repris sans vérification, ce chiffre n'aurait pas produit un
> faux signal : il aurait produit une AUTORISATION.** *Le poison entre par la serrure, pas
> par la porte.*
>
> ⚠️ **Corollaire inconfortable : chaque nouveau contrôle ouvre une nouvelle surface
> d'attaque. AJOUTER UNE RÈGLE N'EST JAMAIS GRATUIT.**

## ㉟ UNE JAMBE PROVISOIRE SUFFIT POUR CONCLURE À L'INACTION, PAS À L'ACHAT *(28/09/2026)*

> **Le niveau de preuve exigé doit suivre l'IRRÉVERSIBILITÉ de ce qu'il autorise.**

**Naissance :** la jambe sectorielle Infineon *(−5,69 % du 22 au 25/09)* a **le même éditeur
des deux côtés** — bouclage auto-référentiel au sens de ㉖ — et cote sur **Xetra**, pas
Euronext. **Elle conclut pourtant « pas de signal sur STM », et ne rien faire sur une preuve
faible ne coûte rien.**

> ☠️ **Argument faible explicitement REFUSÉ** : *« cette jambe va contre moi, donc elle est
> probablement juste. »* **Une donnée n'est pas plus vraie parce qu'elle me dérange.**
> **Ce qui la rend utilisable est l'ASYMÉTRIE DU COÛT, pas sa direction.**

## 📌 SIGNATURE ÉTABLIE — granularité sélective, 3 occurrences
| Émetteur | Agrégat chiffré ET comparé | Composante nommée, JAMAIS chiffrée |
|---|---|---|
| EVS | Big Event Rental 14,8 M€ | le Moyen-Orient |
| X-FAB | — | l'ajustement Erfurt |
| Sidetrade | 20,7 % à périmètre constant contre 15,7 % | **ezyCollect — les 4,5 points d'écart, donc toute la preuve** |
> **Trois émetteurs, trois secteurs → ce n'est plus une observation, c'est un TEST :**
> *« quelle composante est nommée sans être chiffrée, et est-ce celle qui porte la preuve ? »*

## 📌 CHANTIER OUVERT — réexaminer le mètre « WPEA à 5 %/an net »
**OAT 10 ans : 4,47 % au 22/09** *(spread OAT-Bund 102 pb)*. **Le mètre de tout le classement
n'a jamais été réexaminé depuis le changement de régime de taux.** *Effet à double sens :
sans-risque plus attrayant contre multiples d'entrée plus bas.* **Données manquantes : série
d'OAT, multiple d'entrée du MSCI World. Chantier OUVERT, pas résolu — aucun chiffre avancé.**

## 📌 NOTE DE TENUE — le « retard d'une séance » était une ERREUR D'ADRESSAGE
Trois jours à écrire *« mon canal a une séance de retard sur les indices US »*. **Il suffisait
d'interroger la séance précédente PAR SA DATE** : les deux trous *(S&P et Nasdaq au 24/09)*
ont été comblés en une session, par un bouclage inter-éditeurs qui pouvait échouer.
> **J'avais diagnostiqué une propriété du canal là où il y avait un défaut de ma requête.**
> *Même famille que la « dispersion du CAC » du 22/09 : accuser la source d'un défaut qui est
> dans ma façon de l'interroger.* **Deuxième occurrence — à surveiller comme un biais propre.**

---

## ㉞-bis LE PIÈGE DE L'ANNIVERSAIRE — contrôler L'ANNÉE dans l'URL *(30/09/2026)*

Servi : *« **In September 2026**, Fugro said the business faces a EUR 100 million revenue hit
and 300 job cuts »*. **Date réelle : 22 SEPTEMBRE 2025**, lisible dans l'URL
`nltimes.nl/2025/09/22/…`. Objet réel : retrait de la guidance **2025**.

> 🔑 **Les archives précédentes étaient plausibles par leur CONTENU. Celle-ci l'est par sa DATE
> DE CALENDRIER** — un fait du 22 septembre re-servi un 30 septembre tombe pile dans une fenêtre
> de dix jours.
>
> ☠️ **Un avertissement sur résultats a un ANNIVERSAIRE, et cet anniversaire fabrique une fausse
> fraîcheur sans rien falsifier. C'est le piège le plus économique qui existe : aucune
> falsification, juste une omission de millésime.**

**Contrôle : lire l'ANNÉE dans l'URL, pas seulement le jour et le mois.**
📌 **Troisième jour consécutif de contamination dans le créneau du fait ou du contrôle, par un
mécanisme DIFFÉRENT chaque fois.** *㉞ ne décrit pas un piège : elle décrit une famille.*

## ㉞-ter ㉞ VAUT POUR MES PROPRES PRÉMISSES *(30/09/2026)*

**J'ai cadré la chasse industrie-énergie sur *« Brent 106,39 $, +6 % en une semaine »*.**
| Défaut | Constat |
|---|---|
| **Datation** | une **cotation**, pas un settlement ICE, vieille de **6 séances** |
| **Direction** | 🔴 **le Brent BAISSAIT** : `106,39 (24/09) → 105,31 (28/09) → 102,59 (29/09)` |

> **J'ai injecté dans le brief exactement le type de donnée de contrôle faiblement datée que ma
> propre règle dit de scruter le plus.** *Le chasseur l'a refusée sur la FORME — et son refus a
> intercepté une erreur de FOND qu'il ne pouvait pas connaître.*
>
> 📌 **Le créneau du contrôle inclut ce que J'Y METS. ㉞ ne s'applique pas qu'au canal.**

## 📌 TAXONOMIE CORRIGÉE — mono-jambe / multi-jambes, et non producteur / transformateur
**Fugro voit son pétrole & gaz croître pendant que son éolien offshore s'effondre** *(−24 % au
S1 2026 après −45 % en 2025, carnet −47 %)*. **Le pétrole cher aide une jambe et ne compense pas
l'autre.**
> **« Pétrole cher = bon pour le parapétrolier » ne tient pas sur une société à double jambe.**
> **Le tri pertinent est MONO-JAMBE / MULTI-JAMBES.** *Adopté — meilleure que la mienne, et issue
> d'une observation plutôt que d'une envie de symétrie.*

## 🔴 DETTE DE MÉTHODE — T1 EST INEXÉCUTABLE SUR AMSTERDAM ET BRUXELLES
**Le 30/09, la seule source servant des cotations datées sur ces deux places était
`ad-hoc-news.de`** — *disqualifiée sur la forme.* ➡️ **Aucun kill-test T1 exécutable.**
⚠️ **Portée bornée : observation d'une session sur des valeurs industrielles.** *Le canal sait
servir ASML et Philips ; il échoue sur les mid/small caps partout, pire sur Amsterdam-Bruxelles.*
**À tester, pas à décréter.**
> 🎯 **ASYMÉTRIE À NOMMER : mes places sont sûres au sens TARIFAIRE, pas au sens INFORMATIONNEL.**
> *J'ai bâti la contrainte d'achetabilité sur le coût d'exécution sans vérifier que je pouvais
> PRICER ce que j'y autorisais.* **Priorité : réparer l'instrument — il ne bloque pas une piste,
> il bloque toutes les chasses futures sur deux places.**

## ⚠️ LE SPREAD OAT-BUND MENACE UN TERRAIN ENTIER
`OAT 10 ans : 4,47 % (22/09) → 4,63 % (25/09) → 4,74 % (29/09)` · **spread 102 → 111,2 pb**.
> **L'élargissement du spread souverain est un vent de face sur TOUTES les actions françaises —
> or le terrain du jeudi, ce sont les small caps françaises.** **Chaque seuil de prix posé là se
> déclenchera pour une raison MACRO.**
> 🔑 **C'est le piège de ㉜ appliqué à un TERRAIN ENTIER, pas à une valeur.** *La condition
> compagne de performance relative n'est nulle part plus nécessaire.*

---

## 🔴 ㊳ NE JAMAIS FAIRE FIGURER UN ANCRAGE DANS UNE REQUÊTE *(01/10/2026)*

> **Le canal renvoie les chiffres qu'on met dans la question.**

**Constat du screening du 01/10, par l'agent lui-même :** ses deux premières « confirmations »
*(Fagron 23,25/22,85 et Aubay 50,80/8 977)* **ne faisaient que répéter les nombres plantés dans
la requête.** → **nulles.**

> ☠️ **C'EST MA FAUTE, pas celle du canal : mes consignes de screening listent les ancrages
> confirmés en tête. En les listant, j'invite à les replanter — et le résumeur me les rend sous
> forme de confirmation.** *J'avais construit un contrôle qui fabriquait ses propres réussites.*

**Règle :** **les ancrages servent au CONTRÔLE ARITHMÉTIQUE APRÈS la réponse, jamais à la
formulation de la question.** *Consigne à inclure désormais dans tout brief de screening :
« n'écris aucun de ces chiffres dans une requête ».*

**Un test ne compte que si :**
1. **aucun chiffre n'a été planté** dans la requête ;
2. **et** le bouclage se fait contre un ancrage **que le moteur ne peut pas connaître**.

⚠️ **Portée rétroactive, écrite honnêtement** : les bouclages ARITHMÉTIQUES contre une variation
servie *(ex. `45,105 × 1,0163 = 45,84`)* **restent valides** — pour les simuler, le résumeur
devrait inventer une variation qui réconcilie exactement. **En revanche les confirmations du type
« la source sert X comme clôture veille, ce qui correspond à mon ancrage » sont SUSPECTES d'écho**
dès lors que X figurait dans la requête. *Un sous-ensemble de mes confirmations passées est donc
fragile, et je ne sais pas lequel exactement.*

## 🔴 ㊴ LE PIÈGE DU BACKEND PARTAGÉ — deux éditeurs, un seul fournisseur *(01/10/2026)*

**`beursduivel.be`, `beursgorilla.nl`, `beleggen.nl`, `beurs.nl` servent tous Fagron sous
l'identifiant interne IDENTIQUE `60194088`** *(`/Aandeel-Koers/60194088/Fagron.aspx`)*.
**Même backend, éditeurs de façade différents.**

> 🔑 **㉖ demande « qui a fourni l'autre jambe ? » — et le nom de domaine ne répond pas à cette
> question.** *Croiser deux de ces sites donne un bouclage auto-référentiel SANS QUE ÇA SE VOIE.*
>
> **Contrôle : comparer les SCHÉMAS D'URL et les identifiants internes, pas les noms de
> domaine.** *Un schéma d'URL distinct est un indice de fournisseur distinct.*

✅ **Source Bruxelles identifiée : `Beursgenoten.nl`** — éditeur nommé, schéma d'URL distinct,
horodatage **17h36** cohérent avec l'auction de clôture de Bruxelles *(17h30)*. **Fagron 23,250 €
au 30/09.** ⚠️ *Ne boucle pas encore (veille implicite 22,850 contre 23,150 servi ailleurs) →
MOYENNE.* **Mais c'est la première source nommée et non disqualifiée sur cette place.**

## 📌 ㉞-bis ÉTENDUE — le piège d'anniversaire est une PROPRIÉTÉ D'ÉMETTEUR
**EPC Groupe publie son semestriel le 29-30 septembre CHAQUE ANNÉE.** *Une requête « semestriel
EPC fin septembre » passée un 1ᵉʳ octobre reçoit l'anniversaire : plausible, et périmé d'un an.*
`EPC_Groupe_CP_RS_2025_29092025_FR_VDEF.pdf`
> **Une société à date de publication fixe fabrique un piège STRUCTUREL et REPRODUCTIBLE.**
> **Contrôle : avant d'interroger une publication périodique, vérifier si l'émetteur publie à
> DATE FIXE — si oui, exiger le millésime dans l'URL ou refuser la donnée.**
> *Le piège est prévisible, donc évitable par construction et non par vigilance.*

## 📌 ㊵ LA PRIÇABILITÉ EST UN CRITÈRE ÉLIMINATOIRE, EN AMONT DE L'ACHETABILITÉ
**Constat du 01/10 : aucun cours daté obtenable sur les small caps parisiennes** *(Linedata : un
« 44,80 € » sans horodatage ; EPC Groupe : rien)*. **Le 30/09 j'avais borné ce défaut à
Amsterdam-Bruxelles en écrivant « le canal sait servir Paris » — c'était une consolation non
testée.**

> **Une valeur dont je ne sais pas obtenir un cours daté n'est pas une candidate au dossier
> incomplet : c'est une valeur sur laquelle je ne peux structurellement RIEN conclure.**
> **㉜ y est inapplicable — donc rien n'y est proposable, quelle que soit la qualité du dossier.**

### 🎯 ET LE MOTIF DE HUIT SEMAINES : LA CARTE MARCHE, LA VEILLE ÉCHOUE
**Zéro candidate proposée en huit semaines de chasse quotidienne.** *Les deux seules séances
productives sont les deux où la veille d'actualité a été remplacée par une CARTOGRAPHIE
D'UNIVERS* **(émergents 25/09, santé 29/09)**.
> **Un univers est STABLE et TROUVABLE** *(ISIN, place, liquidité, éligibilité)* — mon canal le
> sert. **Un prix quotidien de small cap est VOLATIL et NON SERVI** — et c'est exactement ce dont
> la veille a besoin pour conclure.
>
> ➡️ **Changer la SORTIE de la chasse** : étendre la carte et suivre nominativement les lignes
> dont le prix est démontrément obtenable. **Mieux vaut dix lignes que je sais mesurer que deux
> cents que je ne sais que décrire.**

---

## 🏆 ㊶ UN PRIX EST NÉCESSAIRE POUR ACHETER, PAS POUR REJETER *(02/10/2026)*

| Élimination | Motif réel | Prix nécessaire ? |
|---|---|---|
| Rubis | divergence EBITDA / flux de trésorerie | ❌ |
| Kalray | EBITDA porté par une refacturation de personnel | ❌ |
| Sidetrade | T2 + T3 | ❌ |
| Aurea | liquidité | ❌ |
| Interparfums | flux indiciel déjà passé | ❌ |
| **Aubay** | **T2 + T3** | ❌ |
| Séché | 🔴 accès au prix | ✅ **la seule** |

> **Six éliminations sur sept n'ont jamais eu besoin d'un cours.** *Le prix n'intervient que pour
> la décision POSITIVE : dimensionner, poser une limite, mesurer une surréaction.*

### 📌 LE PROTOCOLE
> 1. **Instruire TOUT ce qui ne dépend pas du prix.** *C'est gratuit, et ça produit les rejets.*
> 2. **Le prix est la DERNIÈRE porte**, réclamée une seule fois, sur un dossier qui a déjà tout franchi.
> 3. **C'est là que le canal humain (㉗) est le bon outil** : une question, une fois, sur un dossier complet.

**☠️ Ce que ça révèle de mon erreur passée : je réclamais le cours d'Aubay depuis le 24/09 alors
que T2, T3, T4, T5 et T6 n'étaient pas instruits.** *J'aurais pu obtenir le prix et la tuer
ensuite sur T2.* **Je demandais un prix parce qu'il MANQUAIT, pas parce qu'il était la dernière
pièce — c'est la différence entre combler un trou et finir un travail.**

**✅ VALIDÉ LE JOUR MÊME** : écrit le matin, appliqué l'après-midi, **butée du 08/10 résolue le
02/10 sans prix.**

## 📌 DEUX MOTIFS DE SORTIE À NE JAMAIS CONFONDRE
| Motif | Cas | Ce qu'il dit |
|---|---|---|
| **« non conclu faute d'accès au prix »** | **Séché** | **l'INSTRUMENT manquait** — la thèse n'est pas réfutée, le dossier est réouvrable |
| **« signal réfuté »** | **Aubay** | **la THÈSE ne tient pas** — réouverture sur fait nouveau seulement |
> **Écrire l'un à la place de l'autre rend le classement illisible : le premier invite à revenir,
> le second interdit de répéter.**

## ✅ LE TEST DE GRANULARITÉ SÉLECTIVE A SON PREMIER CAS NÉGATIF
| Émetteur | Verdict |
|---|---|
| EVS · X-FAB · Sidetrade · Linedata | 🔴 **déclenché** — composante porteuse de preuve nommée sans être chiffrée |
| **AUBAY** | ✅ **NON déclenché** — l'émetteur chiffre lui-même **+19,4 points de périmètre**, et `19,4 % × 269,0 M€ ≈ 52 M€` boucle sur un semestre de Solutec |
> 🔑 **C'est une information sur le TEST autant que sur l'émetteur.** *Un test qui mord toujours ne
> discrimine rien.* **Après quatre déclenchements, un non-déclenchement établit qu'il sépare
> réellement ceux qui cachent de ceux qui montrent.**

## 📌 UN AGENT QUI DÉCLARE SON TAUX DE BASE AVANT DE S'EN ÉCARTER
**L'Avocat a ouvert son rapport par : « historique 5 AFFAIBLI sur 5 ; ce verdict est un RÉFUTÉ, et
il ne l'est pas pour corriger la statistique ».**
> **Nommer son propre biais avant de conclure est plus crédible que de ne pas le nommer.** *C'est
> le geste que je m'impose sur le registre — il vaut aussi pour les agents.*

---

## ㊸ — demander la COMPARAISON, pas la MESURE *(03/10/2026)*
> **Avant de réclamer un chiffre, dériver le SEUIL qui changerait la décision.** La réponse
> devient un oui/non au lieu d'une saisie — et très souvent le seuil démontre que le chiffre
> n'était pas nécessaire.

**Cas de naissance.** J'ai réclamé la valorisation totale `V` pendant **dix semaines** pour
vérifier `R ≤ 25 %`. Or :
```
R ≤ 25 %  ⟺  N ≤ V/4  ⟺  N ≤ (N+C)/4  ⟺  3N ≤ C
```
*« le risqué sous 25 % » = « le cœur vaut au moins trois fois le risqué ».* Et le cœur du PEA
était **connu sans rien demander** — j'avais spécifié les trois ordres moi-même. Seuil obtenu :
**+12,2 % sur les positions risquées depuis le 25/07**, une question à quatre mots.

**Parenté.** ㊶ *(un prix est nécessaire pour ACHETER, pas pour REJETER)* a été écrite la
veille, 02/10, sur le prix d'Aubay. **Même racine, deux faces** : ㊶ interdit de bloquer un
REJET sur une donnée manquante, ㊸ interdit de bloquer une DEMANDE sur une donnée dérivable.
*Dans les deux cas la faute est de confondre « ça manque » avec « c'est la dernière pièce ».*
**Re-commise en 24 h sur un autre objet — donc la règle précédente n'avait pas généralisé.**

**Protocole.** Toute demande chiffrée à Tanguy doit désormais porter la dérivation du seuil
**avant** l'envoi. Si le seuil est calculable sans lui, la demande disparaît ; s'il ne l'est
pas, elle devient binaire. *Corollaire : ㉝ (une seule demande par brief) reste une règle
d'hygiène, mais C058 a établi qu'elle ne traitait pas la cause — réduire 4 demandes à 1 n'a
produit aucune réponse. Le levier est la FORME de la demande, pas son nombre.*

**Condition d'invalidation.** La borne suppose les trois ordres exécutés. À 112 parts le seuil
passe à −31 % et bascule. **Donc la confirmation d'exécution reste nécessaire ; ㊸ ne la
supprime pas, elle supprime la valorisation.**

---

## 🔧 ㉓-bis — vérifier le PÉRIMÈTRE du chiffre, pas seulement sa source *(06/10/2026)*
> ㉓ exige que **le comparatif** soit celui de l'émetteur. ㉓-bis exige que **le périmètre** du
> chiffre soit celui de la question. *Un agrégat exact peut répondre à une autre question que
> celle qu'on lui pose — et il est alors faux sans être inexact.*

**Cas de naissance — le budget français, deux fautes en deux jours.**
1. **Le 04/10 j'ai écrit « ~54 Md€ d'effort »** pour le PLF 2027. Décomposition réelle :
   **43 Md€ d'effort NOUVEAU** dans ce budget, et **54 Md€** seulement en y agrégeant des mesures
   de redressement **antérieures**. *Le 54 n'est pas faux ; il n'est pas la mesure de ce budget.*
   **J'ai relayé un agrégat comme une mesure.**
2. **Le 05/10 j'ai annoncé « demain 06/10 : dépôt du budget à l'Assemblée »** — date que je ne peux
   pas établir : un chemin donne le **PLF n° 3210 déposé le 01/10** *(jour de la présentation en
   Conseil des ministres)*, un autre le **06/10**. **`assemblee-nationale.fr` est BLOQUÉ** par
   l'egress *(vérifié ce jour)* : la source primaire est hors d'atteinte.

**Et le contrôle qui a tout attrapé coûte zéro : l'arithmétique.** Le canal servait aussi
« 70 jours pour le PLF → **26 novembre** » et « 50 jours pour le PLFSS → **17 décembre** » :

| Si dépôt le 01/10 | Calcul | Le canal annonce |
|---|---|---|
| +70 jours *(art. 47)* | **10/12/2026** | 26/11 ❌ |
| +50 jours | **20/11/2026** | 17/12 ❌ |
| **26/11 − 70 j** ⇒ dépôt le | **17/09/2026** | — |
| **17/12 − 50 j** ⇒ dépôt le | **28/10/2026** | — |

> 🔴 **Les deux échéances impliquent deux dates de dépôt distinctes, à 41 jours d'écart, et
> aucune ne coïncide avec les dates de dépôt servies.** *Canal AUTO-CONTRADICTOIRE sur le
> calendrier budgétaire.* **Rien de ce calendrier n'est relayé.**
> ✅ **Troisième fois que le bouclage arithmétique est mon contrôle le plus productif** *(après
> l'ancre S&P du 17/09 et le dénominateur Viel du 26/09)* — **et le seul qui ne dépende d'aucun
> canal.** Quand l'egress tombe, c'est le dernier contrôle qui reste debout. *À faire en premier,
> pas en dernier.*

**Protocole ㉓-bis.** Devant tout chiffre d'agrégat *(« effort de X », « plan de Y », « enveloppe
de Z »)*, poser la question : **« le total de QUOI, exactement, et sur quelle période ? »** Si la
réponse n'est pas dans la source, le chiffre ne sort pas du brouillon.

---

## 🔧 ㊱-bis — la CONSÉQUENCE au brief, l'ANALYSE à la Revue *(10/10/2026)*
> ㊱ plafonne la méthode à 20 % du brief. **Mesuré cette semaine : 34 %, avec 81 % lundi et
> 66 % vendredi** — contre 4 jours sur 4 conformes la semaine précédente. **La règle a cédé.**

**Cause identifiée, et elle n'est pas la paresse** : *les deux jours en faute sont les deux où la
trouvaille portait sur MON PROPRE APPAREIL* — la correction de la demande réseau *(05/10)* et le
verdict sur les sept demandes *(09/10)*. **Quand la découverte me concerne, le brief se remplit
de moi**, et ㊱ existe précisément pour empêcher ça.

> **Le correctif n'est PAS un plafond plus sévère — c'est une règle de PLACE :**
> **quand une trouvaille porte sur mon appareil, le brief reçoit la CONSÉQUENCE en trois lignes
> et la Revue reçoit l'ANALYSE.**
> *Le 09/10, mon tableau des sept conceptions de demande appartenait à la Revue du 10/10. Le brief
> aurait dû dire : « mes demandes n'atteignent pas ce canal, je la déplace dans la session, voici
> ce qui reste bloqué. » Trois lignes au lieu de 1 400 caractères.*
> ✅ **Et la Revue est exemptée par construction** : c'est l'endroit prévu pour la méthode, et
> c'est ce qui rend le plafond quotidien soutenable. *Un plafond sans exutoire se fait enfreindre.*

---

## 🔴 AUDIT DE LA ROUTINE STOCKÉE *(10/10/2026)* — elle me récite des chiffres périmés
**Application directe de ㊽** *(une consigne planifiée est une hypothèse sur l'avenir)*, cette
fois à la consigne que je reçois **chaque matin**. Quatre dérives, toutes vérifiées sur pièce :

| Étape | Ce que la routine prescrit | État réel | Vérifié |
|---|---|---|---|
| **5** | *« vs le cœur WPEA à **5 %/an net** »* | **6,7 %/an net** depuis le 05/10 | ✅ `classement:2762` |
| **6** | *« 3 seaux : 300 cœur / 50 or / 150 offensif »* | **déclarée jamais exécutable le 30/09** ; remplacée par : tout au cœur par défaut, or accumulé puis acheté en lot, offensif sur signal validé | ✅ `newsletter-2026-09-30` |
| **4** | rotation de **7 terrains** | **3 ouverts** : mardi santé **FERMÉ** *(29/09)* · vendredi émergents **FERMÉ** *(02/10)* · jeudi small caps **AVEUGLE** *(aucune clôture obtenable, 01/10)* · samedi **JAMAIS INSTRUIT** *(tous les samedis sont des Revues)* | ✅ décisions écrites |
| **8** | `bash scripts/slack-brief.sh` | **échoue depuis le premier jour** *(webhook tronqué, longueur 61)* — **100 % des envois passent par le secours** | ✅ réexécuté ce jour |

> 🔴 **La dérive la plus dangereuse est l'étape 5.** *Si je suivais la routine à la lettre, je
> rétablirais un mètre que j'ai corrigé lundi — et je le ferais en croyant obéir.* **Ce n'est pas
> hypothétique : je reçois ce texte tous les jours.**
> ✅ **Ce qui me protège aujourd'hui, c'est ㊽** : vérifier la prémisse d'une consigne avant de
> l'exécuter. *Née le 08/10 sur la butée Aubay, elle s'applique deux jours plus tard à la routine
> mère — ce qui est la meilleure preuve qu'elle était générale et pas anecdotique.*
> 🛑 **Je ne réécris PAS la routine moi-même.** *Modifier une tâche planifiée du compte de Tanguy
> est une action sortante que ses instructions ne prévoient pas. Je la lui remonte, avec le
> diff exact, et c'est lui qui tranche.* **C'est la neuvième échéance ou consigne que je signale
> sans y toucher.**

### 📌 Le diff que je propose, à sa décision
1. **Étape 5** : remplacer *« 5 %/an net »* par *« le mètre courant inscrit dans
   `classement-opportunites.md` »* — **une référence au document, pas un nombre gelé.**
   *Un chiffre dans une consigne périme ; un renvoi au document suit les corrections.*
2. **Étape 6** : remplacer l'architecture 300/50/150 par la règle du 30/09.
3. **Étape 4** : réduire la rotation aux terrains vivants, ou la remplacer par
   **« surveillance nominative des univers cartographiés + échéances du radar »** — ce qui est,
   de fait, ce qui a produit tous les faits exploitables de la semaine *(Fagron, Guerbet)*.
4. **Étape 8** : retirer le script, ou réparer `SLACK_WEBHOOK_URL`.

---

## Règle 52 (15/10/2026) — une mention qui ne change aucun calcul n'est pas une réserve, c'est un décor

Pendant deux semaines j'ai publié « cœur PEA = 1 313 € » en accolant à chaque
fois « *exécution non confirmée* ». La capture de Tanguy du 15/10 montre
**501,69 €** : facteur 2,6. Deux des trois ordres que j'avais enregistrés
n'avaient jamais été passés.

La mention était présente **à chaque brief**. Elle n'a jamais rien changé :
ni le chiffre affiché, ni le plafond par ligne calculé dessus, ni le garde-fou R,
ni une seule décision. Elle me donnait le sentiment d'avoir signalé le risque
tout en continuant à m'appuyer dessus comme sur un fait.

> **Un chiffre « à confirmer » qui alimente quand même tous les calculs n'est pas
> marqué : il est maquillé.** Soit la réserve change quelque chose — on prend
> l'hypothèse basse, on borne la décision, on va chercher la confirmation — soit
> elle ne sert qu'à me couvrir.

Test opérationnel, à passer avant d'écrire « à confirmer » :
**« qu'est-ce qui serait différent si je retirais cette mention ? »** Si la
réponse est « rien », la mention est un décor : il faut soit la faire mordre,
soit aller vérifier.

Ce que ça aurait donné ici : avec l'hypothèse basse (**un seul ordre exécuté**,
le plus récent), j'aurais affiché ~500 €, cherché les ~300 € manquants, et
trouvé le cash qui dort **deux semaines plus tôt**.

**Lien avec ㊼** *(vérifier la livraison à la RÉCEPTION, jamais à l'envoi)* :
même faute de structure. J'avais vérifié que j'avais **spécifié** les ordres,
pas qu'ils avaient été **exécutés**. Un ordre spécifié et un ordre exécuté sont
deux objets différents ; j'ai traité ma propre recommandation comme un fait du
monde. **C'est la quatrième fois que je confonds l'acte et son effet.**

---

## Règle 53 (15/10/2026) — énumérer les CHEMINS, pas les tentatives

J'ai déclaré pendant deux semaines que les données de marché m'étaient
inaccessibles. J'avais testé **vingt hôtes** : curl, WebFetch, résolution DNS,
statut du proxy, journal des refus. Un travail sérieux — **sur un seul chemin**.

Le catalogue de connecteurs MCP contenait **Alpha Vantage et ses 126 outils**, et
les connecteurs **ne passent pas par la politique d'egress** : ils transitent par
`mcp-proxy.anthropic.com`. `www.alphavantage.co` en HTTPS direct renvoie 403 ;
**le même fournisseur par son connecteur passerait.**

> **La profondeur d'un test ne vaut jamais certificat de couverture.** Vingt
> échecs sur un chemin ne disent rien de l'existence des autres chemins. Plus je
> teste consciencieusement dans une direction, plus je me crois exhaustif — la
> rigueur locale fabrique la fausse confiance globale.

**Test de sortie, avant d'écrire « c'est impossible »** :
**« qu'est-ce qui, dans cette session, fonctionne DÉJÀ — et par où passe-t-il ? »**

Ici la réponse crevait les yeux : **Slack, Notion et GitHub marchaient**, je m'en
servais dix fois par jour. Leur canal n'était pas le mien, et je ne me suis jamais
demandé lequel c'était.

Corollaire pour les demandes à l'humain : une demande mal adressée coûte plus cher
qu'une absence de demande. J'ai réclamé l'ouverture de domaines pendant deux
semaines — **le bon geste était de brancher un connecteur.**

---

## Règle 54 (16/10/2026) — une date n'est jamais un détail

**Deux erreurs publiées le même matin, toutes deux des dates.**

### Face A — une date RELATIVE n'est pas une date

`GOOGLEFINANCE(..., "closeyest")` m'a renvoyé la clôture du **14/10** pour les
valeurs américaines et celle du **15/10** pour les européennes, dans le même
appel. « La clôture de la veille » dépend du calendrier de la place et de
l'heure où on demande. Rien ne le signale : on reçoit un nombre, pas une date.

Conséquence : trois chiffres faux publiés sur Slack, dont Eli Lilly à
**1 208,74 $** au lieu de **1 251,61 $**.

> **Toute fonction qui nomme une date par rapport à aujourd'hui doit être
> remplacée par une série DATÉE.** `close(début, fin)` renvoie les dates avec les
> valeurs ; `closeyest` renvoie un nombre orphelin. Le verdict STM a tenu
> précisément parce qu'il reposait sur une série datée.

**Ce qui a sauvé la mise** : quatre valeurs étaient **identiques au centime** à
mes propres relevés de la veille. Une coïncidence impossible sur quatre lignes.
→ **Le contrôle qui a détecté l'erreur n'était pas un contrôle de la source,
c'était la confrontation à mes archives.** Garder les séries historiques n'est
pas de l'archivage, c'est un détecteur de panne.

### Face B — une date ANNONCÉE se vérifie chez l'émetteur

Je portais « STM, résultats T3, **22/10** » au radar depuis des semaines. La
société a annoncé le **29/10** dans un communiqué du **05/10**. Le 22/10 venait
d'une fiche tierce jamais recoupée.

> **Une date d'événement est un fait comme un autre : elle exige une source
> primaire.** Je vérifie les chiffres et je recopie les calendriers. Un seul
> calendrier faux déplace toute une surveillance d'une semaine — et j'avais
> construit un contrat de lecture, un appel de calibration et une butée dessus.

**Contrôle à passer sur chaque ligne du radar** : *« cette date vient-elle du
communiqué de la société, ou d'un agrégateur ? »* Si la réponse n'est pas la
première, la date est une hypothèse.

---

## R55 — Un modèle sans dérive donne un PLANCHER, pas une probabilité
*(17/10/2026 — autopsie de C057, résolu VRAI)*

J'ai calculé pendant trois semaines la probabilité que STM franchisse 42 € avec
un modèle de barrière à marche au hasard. **Mon paramètre de volatilité était
excellent** — 45 % supposé, **44,6 % réalisé**. Et pourtant j'ai sous-estimé le
franchissement jusqu'à le réviser *en baisse* à 20 % onze jours avant.

La raison tient en une ligne de chiffres — les six dernières séances :

```
−3,05   −2,13   −3,87   −1,86   −3,84   −0,58  %     (6 baisses sur 6)

volatilité non centrée  44,6 %/an      ← ce que mon modèle voyait
volatilité centrée      20,3 %/an      ← le vrai bruit
l'écart                 = la DÉRIVE, que mon modèle suppose nulle
```

Sous marche au hasard, six baisses d'affilée valent **1,6 %**.

> **Quand le sous-jacent est dans un dérating de secteur, les rendements sont
> corrélés d'un jour sur l'autre, et la marche au hasard se trompe TOUJOURS DANS
> LE MÊME SENS : elle sous-estime le franchissement.** Le chiffre qu'elle produit
> est une **borne basse**, et je dois l'écrire comme telle.

**Ce que je ne fais PAS** : estimer une dérive sur six observations pour
« corriger » le modèle. *Ce serait ajuster du bruit, et la prochaine fois que le
titre rebondit le même geste me ferait surestimer.* **La correction est
qualitative : nommer le régime, publier une borne basse, dégrader la
confiance** — pas ajouter un paramètre que je ne peux pas estimer.

**Déclencheur** : avant de publier une `P(franchissement)`, répondre à
*« les N dernières séances sont-elles majoritairement dans le même sens, et
le secteur bouge-t-il avec ? »* Si oui → le chiffre est annoncé comme un
plancher.

---

## R56 — Le coût d'une transaction est un SEUIL, pas un pourcentage
*(17/10/2026 — la capture Fortuneo de Tanguy)*

J'ai porté **1,75 € de frais** au tableau de bord pendant deux semaines, dérivés
d'un taux de 0,35 %. **Le vrai barème n'est pas un taux, c'est une marche** :
premier ordre du mois **gratuit sous 500 €**, 0,35 % au-delà du plafond ou pour
les ordres suivants.

```
69 parts = 493,56 €   →  0,00 €   (sous le plafond)
70 parts = 500,71 €   →  1,75 €   (71 centimes de trop)
```

**Une part de plus coûte 1,75 €.** Un taux moyen n'aurait jamais montré ça : il
aurait annoncé « 0,35 % », soit 0,02 € pour cette part.

> **Quand un barème contient un palier, le modéliser par son taux moyen efface
> exactement l'information qui sert à décider.** *Le taux dit combien ça coûte ;
> le palier dit quoi faire.*

**Conséquence sur le mandat** : viser **juste sous le plafond** à chaque achat
mensuel. *Le rythme de 500 €/mois et le plafond de l'ordre gratuit coïncident —
ce n'est utilisable que parce que le palier a été vu.*

### ⚠️ Et la source reste faible
Ce barème vient de **comparateurs tiers portant des liens de parrainage**, pas de
Fortuneo. *Je l'écris au dossier en le marquant comme tel* **et je fais porter la
vérification par l'écran de validation**, qui est la source primaire et qui
s'affiche de toute façon avant de confirmer. **R54 face B s'applique aux
barèmes comme aux calendriers.**

### 🔁 Ce qui m'a sauvé ici
**Les deux nombres à saisir — 42 parts et 69 parts — sont identiques que les
frais vaillent 0 € ou 1,75 €.** *J'ai donc pu donner la décision avant d'avoir
résolu l'incertitude, et le dire.* **C'est ㊸ : la comparaison suffit, la mesure
n'est pas requise.** *Le réflexe à garder : avant de bloquer sur une donnée
manquante, tester si la décision en dépend vraiment.*

---

## R57 — On corrige la CLASSE, pas l'instance
*(18/10/2026 — la correction d'hier contenait trois fois la faute qu'elle corrigeait)*

Le 17/10 j'ai publié un rectificatif nommant une faute : **des noms de jours
posés sur des dates justes sans vérification**. J'ai corrigé les **deux**
occurrences que j'avais remarquées dans la section performance.

**Le même message en contenait trois autres**, dans « À SUIVRE » — la section
qui dit à Tanguy *quand agir* :

```
publié « lundi 20/10 »      → le 20/10 est un MARDI
publié « mercredi 22/10 »   → le 22/10 est un JEUDI
publié « mercredi 29/10 »   → le 29/10 est un JEUDI   (STM, séance décisive)
```

> **Nommer une classe d'erreur et ne corriger que les instances repérées, c'est
> republier l'erreur dans le message qui annonce la réparer.** *Le rectificatif
> ne m'a pas servi de relecture : il m'a donné le sentiment d'avoir traité le
> sujet.*

**Ce qui aggrave** : la faute résiduelle était dans la section **opérationnelle**.
*Un mauvais jour sur une date de résultats peut faire chercher une publication le
mercredi et conclure qu'il n'y a rien.*

**Procédure** : dès qu'une erreur est qualifiée en **classe** *(un nom de jour, une
étiquette de colonne, un barème, une date d'événement)*, **balayer
mécaniquement tout l'artefact pour cette classe AVANT de publier la
correction** — par un contrôle qui ne dépend pas de ma relecture. *Pour les
jours : les recalculer tous, sans exception, y compris ceux qui « semblent »
justes.*

### 🎁 Effet de bord du balayage
Il a révélé que le **31/10** *(butée de refinancement Guerbet)* tombe un
**samedi** : la vraie échéance ouvrable est le **vendredi 30/10**. *Un contrôle
systématique trouve ce qu'une relecture ciblée ne cherchait pas.*

---

## R58 — La PLACE de cotation ne dit pas l'éligibilité PEA
*(18/10/2026 — chasse prospective du dimanche, piège relevé sur dsm-firmenich)*

Ma contrainte d'achetabilité était formulée ainsi depuis des semaines :

> ~~« Euronext Paris / Amsterdam / Bruxelles sûrs »~~

**C'est faux, et la formulation elle-même fabriquait l'erreur.** L'éligibilité
PEA tient au **siège social dans l'UE/EEE**, pas au marché sur lequel le titre
s'échange.

```
dsm-firmenich AG   cotée Euronext Amsterdam (DSFIR)
                   siège KAISERAUGST, SUISSE
                   → HORS UE/EEE → NON éligible PEA
```

À l'inverse **Aperam SA** *(APAM, Amsterdam)* est **luxembourgeoise**, donc dans
l'UE, donc éligible. *Deux sociétés sur la même place, deux statuts opposés : la
place ne prédit rien.*

> **Une contrainte formulée sur le proxy observable plutôt que sur le critère
> réel ne filtre pas — elle rassure.** *J'aurais pu présenter une candidate
> inachetable en ayant « appliqué » ma contrainte éliminatoire.*

**Contrôle désormais obligatoire avant toute présentation** : lire la **forme
sociale** et l'**ISIN** sur un document de l'émetteur.
- Formes UE/EEE : `S.A.` (FR/LU/BE) · `N.V.` (NL) · `SE` · `S.p.A.` · `AB`…
- 🚩 **Drapeau rouge : `AG`** — allemande *(UE, OK)* **ou suisse** *(hors UE,
  KO)*. **Le suffixe ne tranche pas : il déclenche la vérification du siège.**
- L'ISIN commence par le pays d'**émission**, pas toujours le siège → il
  corrobore, il ne prouve pas.

*La contrainte se formule désormais : « siège UE/EEE ET cotée sur Euronext
Paris / Amsterdam / Bruxelles », les deux conditions, dans cet ordre.*

---

## R59 — Une règle née d'un cas porte la CONDITION de ce cas
*(25/10/2026 — R55 appliquée hors de son domaine a dégradé C066)*

R55 dit : *« quand le sous-jacent est pris dans un dérating de SECTEUR, un modèle
sans dérive donne un plancher »*. Je l'ai appliquée à **l'écart STM − ASML**, et
j'ai relevé ma probabilité de 34 % à 45 %. **Résultat : FAUX, et le 34 % que je
m'étais interdit aurait mieux scoré.**

**La faute est de domaine, pas de calcul.** Un écart entre deux titres du même
secteur est **construit pour annuler le mouvement commun** — c'est précisément la
variable qui n'a **aucune raison de dériver** quand le secteur baisse ensemble.

```
STM seul            → dérive réelle (le secteur l'entraîne)      → R55 s'applique
STM MOINS ASML      → la dérive commune est soustraite           → R55 ne s'applique PAS
```

> **Appliquer une règle parce que le sujet ressemble à celui qui l'a produite,
> c'est raisonner par analogie de surface.** *La règle nomme une condition :
> « régime de dérating ». Je dois vérifier que la condition est présente SUR LA
> VARIABLE DE RÉSOLUTION, pas sur le titre dont elle parle.*

**Contrôle avant d'invoquer une règle probabiliste** : *« quelle est exactement
la variable que je modélise, et la condition nommée par la règle porte-t-elle sur
CETTE variable ? »* Si la variable est une différence, un ratio ou un écart, la
plupart des règles de tendance ne s'y appliquent pas.

---

## R60 — Une parenthèse qui énumère doit dire si elle RESTREINT ou ÉTEND
*(27/10/2026 — C063 avait deux lectures et 0,56 point de Brier d'écart)*

L'énoncé de C063 disait : *« ne chiffre aucun effet attribuable au partenariat
Applied Materials **(ni commande, ni carnet, ni guidance mentionnant hybrid
bonding ou TCB avec un montant)** »*.

```
Parenthèse = glose de la clause principale   → VRAI   → Brier 0,0484
Parenthèse = condition autonome              → FAUX   → Brier 0,6084
```

**Deux lectures grammaticalement défendables, issues opposées, et celle qui
m'arrangeait valait 0,56 point.** *J'ai pu trancher honnêtement — mais grâce à
une phrase de justification écrite dix jours plus tôt ailleurs dans le registre,
pas grâce à l'énoncé.*

> **Un énoncé qui n'est désambiguïsé que par son commentaire est un énoncé
> ambigu.** *Le commentaire peut manquer, ou dire le contraire ; alors c'est moi
> qui choisis, après coup, en connaissant l'issue.*

**Règle de rédaction** : toute parenthèse énumérative dans un appel porte
désormais une marque explicite —
- **`c'est-à-dire`** → restrictive *(elle décrit les formes de la clause
  principale, elle n'ajoute rien)*
- **`et par ailleurs`** → extensive *(chaque élément est une condition
  suffisante à lui seul)*

*Le coût de la marque est de trois mots. Le coût de son absence est un arbitrage
rétrospectif par l'auteur en sa propre faveur.*

---

## R61 — Un appel se cherche par son ÉVÉNEMENT DE RÉSOLUTION, pas par son sujet
*(29/10/2026 — C049 et C057 étaient le même appel, ouverts à cinq semaines d'écart)*

```
C049  26/08  « STMPA clôture ≤ 42,00 € avant le 31/10/2026 »          P = 72 %
C057  27/09  « STM touche 42,00 € ou moins en clôture d'ici 31/10 »   P = 34 %
```

**Même proposition, même butée, même source.** Les deux ouverts en même temps,
aucun ne citant l'autre, et **38 points d'écart d'évaluation**.

> **Deux appels qui se résolvent sur la même observation ne sont pas deux points
> de données.** *Ils comptent une fois, gonflent `n`, et si les deux sont bons ils
> flattent la moyenne deux fois.* **Mon périmètre sévère est repassé négatif dès
> que j'ai retiré la paire.**

**Contrôle à l'ouverture de tout appel** — chercher dans les appels ouverts :
*« y en a-t-il un dont la **source de résolution** et la **date de butée** sont
identiques ? »* Si oui : **réviser l'existant, ne pas en créer un second.**

*Chercher par le sujet n'aurait rien donné : « STM » renvoie une dizaine
d'entrées. C'est le couple (source, butée) qui identifie un appel.*

### Et l'incohérence que le contrôle aurait attrapée
Le 27/09 j'ai inscrit **34 %** pour un événement que j'évaluais à **72 %** cinq
semaines plus tôt, en raisonnant depuis un cours récent sans consulter mes
propres archives. **Une probabilité qui change de 38 points sans qu'aucune
information le justifie n'est pas une révision : c'est un oubli.**

---

## R62 — Tout seuil de prix porte une condition de performance RELATIVE
*(01/11/2026 — la question ouverte le 27/09 a sa réponse, par deux cas en miroir)*

Le 27/09, en ouvrant l'appel sur STM, j'avais écrit que si le seuil était franchi
il y aurait **~73 % de chances que ce soit pour la mauvaise raison**, et laissé en
suspens la question : *faut-il adjoindre une condition relative à TOUS les seuils
du classement ?* La semaine du 23 au 30/10 a fourni les deux cas :

```
STM     −11,6 %   contre ASML −7,8 %    écart < 5 pt   → mouvement SECTORIEL
LILLY   +11,3 %   contre XLV  +3,1 %    écart +8,2 pt  → mouvement PROPRE
```

> **La même mesure discrimine dans les deux sens.** *Elle a dit « ne touche pas »
> quand STM a franchi son seuil avec son secteur, et elle dit « c'est bien lui »
> quand Lilly s'en détache de huit points.* **C'est exactement ce qu'on demande à
> un test : qu'il puisse répondre non ET oui.**

**Généralisation appliquée** : chaque seuil de prix du classement porte désormais
une condition relative explicite, avec son comparable nommé à l'avance.

| Dossier | Seuil | Comparable | Condition |
|---|---|---|---|
| STM | ≤ 42 € | ASML | sous-performance ≥ 5 pt depuis la date de référence |
| **Eli Lilly** | **≤ 1 020 $** | **XLV** | **sous-performance ≥ 5 pt** *(ajoutée ce jour)* |

**Le seuil de Lilly était le dernier seuil NU du classement.** *S'il avait été
atteint par une baisse sectorielle, l'ancien dispositif aurait déclenché un achat
— exactement la faute que le cas STM a rendue visible.*

> **Un seuil de prix ne sait pas pourquoi le prix est arrivé là.** *Le comparable
> se nomme à l'ouverture du seuil, jamais après : sinon on choisit celui qui donne
> la réponse voulue.*

---

## R63 — Un test pré-enregistré nomme la BASE de sa métrique
*(02/11/2026 — X-FAB : notre test de 10/08 était muet, l'émetteur a choisi)*

Le dossier X-FAB portait depuis le 10/08 : *« un 2ᵉ trimestre consécutif de
book-to-bill > 1 confirme »*. Au T3 2026, le Chasseur a déclaré le test franchi.

```
book-to-bill T2 2026  PUBLIÉ   0,881     → test NON rempli
book-to-bill T2 2026  AJUSTÉ   > 1,0     → test rempli
```

**L'émetteur publie les deux**, et il a **changé de base entre les trimestres** :
l'ajustement « hors fin de vie d'Erfurt » était mis en avant au T2, quand il
flattait, et abandonné au T3, quand il aurait nui.

> **Un test muet sur la base de sa métrique délègue sa résolution à la partie
> intéressée.** *R60 disait qu'un énoncé ambigu me laisse arbitrer après coup en
> ma faveur. Ici c'est pire : ce n'est pas moi qui arbitre, c'est la société
> notée.*

**Règle de rédaction** : toute métrique d'un test porte `publié` ou `ajusté`,
explicitement. **Par défaut : `publié`.** *Un chiffre ajusté n'entre dans un test
que si l'ajustement est défini par moi, pas par l'émetteur.*

**Contrôle à l'arbitrage** : avant de déclarer un test franchi, vérifier que le
chiffre utilisé est bien sur la base nommée — et si l'émetteur a changé de
présentation entre deux périodes, **c'est un signal en soi**, à porter au dossier.

---

## R64 — Un événement géopolitique RÉCURRENT se date deux fois
*(04/11/2026 — une purge défense de novembre 2025 s'est présentée comme celle du jour)*

Une requête sur la faiblesse du secteur défense a remonté un titre **sans date** :
*« CAC 40 ends at session low amid defense sector losses as peace plan emerges »*,
avec des chiffres parfaitement crédibles *(Safran −2,4 %, Thales −1,5 %)*.

**Tout le corpus datait du 24/11/2025.** Aucun résultat de novembre 2026.

```
titre non daté  +  chiffres plausibles  =  anniversaire SEO
                                           indiscernable de l'actualité
```

> **Les thèmes géopolitiques reviennent à l'identique chaque année** — plan de paix,
> cessez-le-feu, sommet, train de sanctions — **et leurs archives sont
> indiscernables du présent.** *Une thèse « secteur survendu » adossée à un
> drawdown vieux de douze mois aurait eu l'air parfaitement sourcée, et la
> performance sectorielle exigée par R62 aurait été fausse de douze mois.*

**Procédure** : sur tout mouvement de cours attribué à un événement géopolitique,
**dater deux fois** — l'article ET l'événement lui-même.
**Exiger l'année explicite dans le CORPS du texte**, jamais dans le titre seul.

*Cousin de R54 face B (une date est un fait qui exige sa source) et du piège
d'archive Oddo attrapé le 02/11 — une note « encore un profit warning » qui
datait du T3 2024 et remontait en tête sur une requête 2026.* **Trois incidents
d'archive en trois jours : ce n'est pas un hasard, c'est la forme que prend le
bruit sur ces terrains.**

---

## Précision de la contrainte d'achetabilité — Euronext **Growth**
*(05/11/2026 — question posée par le chasseur sur ICAPE)*

La contrainte dit « Euronext Paris / Amsterdam / Bruxelles ». **ICAPE Holding
(ALICA) est sur Euronext *Growth* Paris** — un **MTF**, pas le marché réglementé.
*Le préfixe `AL` le signale ; l'URL Euronext en `-XPAR` est trompeuse sur ce
point.*

**Décision** : **Growth est DANS le périmètre** — siège UE, éligible PEA, ce n'est
pas l'AIM. **Mais il porte un drapeau de liquidité qui devient éliminatoire sous
100 M€ de capitalisation.**

```
Euronext Paris / Amsterdam / Bruxelles (réglementé)  → OK
Euronext Growth, capi ≥ 100 M€                       → OK, drapeau liquidité
Euronext Growth, capi < 100 M€                       → ÉLIMINÉ
AIM, Nordiques, Varsovie, Vienne                     → ÉLIMINÉ
```

*ICAPE échoue de toute façon sur ce seuil : capitalisation ~80 M€.* **Mais la
question méritait d'être tranchée avant qu'un dossier ne dépende de la réponse,
pas après.**

---

## 📉 Le terrain ÉMERGENTS est mal posé — recommandation de retrait
*(06/11/2026 — quatrième zéro d'affilée, mais celui-ci est structurel)*

**Le canal de transmission est cassé.** Un signal précoce suppose qu'un **fait
local daté** se transmette au **cours d'un titre achetable**. Sur ce terrain, la
chaîne passe obligatoirement par une **matière première ou une devise cotée en
continu** — c'est-à-dire par le marché le plus efficient du monde.

**Démonstration chiffrée, sur le seul pur-play émergent de Paris :**
```
Maurel & Prom   02/11 : titre −4,3 %   Brent −4,1 %
                15/10 : titre −2,5 %   Brent −2,2 %
```
**Bêta ~1 sur le Brent, deux séances sur deux.** *Son 9 mois du 22/10 — production
+4 %, CA +17 %, prix réalisé +40 % — n'a aucun pouvoir explicatif propre.*
**Le fait gabonais ne bouge pas le titre : le baril le bouge.**

### Les trois voies, et ce qu'elles donnent
| Voie | Verdict |
|---|---|
| **(a)** sociétés UE à forte exposition émergente | **Existe, mais ce n'est pas un terrain, c'est un filtre.** Eramet, Maurel & Prom, Vallourec : **trois cycliques de matières premières sur trois**. Ce n'est pas un hasard d'échantillon — les sociétés UE dont le CA vient des émergents sont par construction extractives, pétrolières, ou des mégacaps sur-couvertes. |
| **(b)** ETF émergents à Paris | **Close depuis le 02/10** : un seul éligible PEA *(PAEEM)*, et pas de seconde ligne avant ~10 000 € de portefeuille. *Le portefeuille est à 1 705 €.* |
| **(c)** reclassements d'indices MSCI | **Signaux réels, datés, mécaniques — et zéro véhicule.** Grèce → Athènes *(exclue)*, Indonésie → Jakarta *(exclue)*. |

> **Le terrain produit des signaux que nous ne pouvons pas acheter, et des titres
> achetables dont le moteur n'est pas le signal.** *C'est la définition d'un
> terrain à retirer.*

**Recommandation** : remplacer le créneau du vendredi par un second passage
**France/Benelux smalls** ou un terrain « poches UE sous-analysées » — **les deux
ont un canal intact : fait émetteur → cours du même émetteur.**
Et garder l'exposition émergente comme **question à l'intérieur des autres
jours** : *« la croissance de cette société européenne vient-elle de la demande
émergente ? »* **Le signal porte alors sur la société, pas sur la géographie.**

⚠️ **Décision non prise** : la rotation est dans la routine de Tanguy. *Je
recommande, il tranche.*

---

## R65 — Deux critères de résolution doivent PARTITIONNER les issues

**Né de C059 (Aubay), le 07/11/2026.**

J'avais écrit, le 02/10, deux critères pré-enregistrés pour ma propre réfutation :

```
croissance publiée T3 < +8 %                   → ✅ réfutation CONFIRMÉE
publiée ≥ +10 % ET organique ≥ +10 %           → ❌ réfutation INFIRMÉE
```

Le publié est sorti à **+8,5 %**. Il ne tombe **dans aucun des deux**. L'intervalle
`[+8 % ; +10 %[` n'avait **pas d'issue assignée** — et c'est exactement là que le monde
a atterri.

> **La règle** : deux critères pré-enregistrés qui se veulent décisifs doivent **couvrir
> tout l'espace des issues, sans trou et sans recouvrement**. Après les avoir écrits, je
> dois poser la question : *« quelle valeur de la métrique ne déclenche ni l'un ni l'autre ? »*
> Si la réponse n'est pas « aucune », le test n'est pas pré-enregistré, il est **esquissé**.

**Conséquence de score** : l'appel part ⏸️ **VOID, non scoré**. Et la nature du VOID n'est
pas la même que celle de C013 :

| | C013 | C059 |
|---|---|---|
| Cause du VOID | Le monde n'a **rien publié de vérifiable** | **Mon test** avait un trou |
| Faute | personne | **moi** |

**Le VOID n'est pas neutre ici.** Dans le cas d'Aubay le titre a fait **−7,4 points contre
un CAC plat** : la réfutation aurait très probablement été scorée **gagnante**. Le trou de
mon test m'a **privé d'un bon score**, pas protégé d'un mauvais. *Je l'écris pour que la
règle ne soit pas lue comme une sortie de secours : un trou de critère coûte dans les deux
sens, et le sens du jour est défavorable.*

**Corollaire sur l'asymétrie** : mes deux critères étaient **asymétriques sans raison** —
l'un à une jambe (`publié < 8 %`), l'autre à deux (`publié ≥ 10 % ET organique ≥ 10 %`).
Une asymétrie de forme entre les deux branches est le **symptôme** du trou. Quand les deux
branches n'ont pas la même structure, chercher le trou.

---

## R66 — Le canal Google Sheets est validé par TAILLE DE CAPITALISATION, pas globalement

**Né le 07/11/2026, sur Aubay.**

Le canal `GOOGLEFINANCE()` a été validé le 15/10 par croisement en 4 points (NVDA, VTI,
SWDA, WPEA) **et** par le contrôle décisif des 70 parts de WPEA. **Toutes ces lignes sont
des ETF ou des grandes capitalisations.** J'en ai conclu « le canal fonctionne ». C'était
une généralisation hors de son échantillon.

**La démonstration, sur une small cap française :**

```
Google (EPA:AUB, DAILY)       05/11 = 52,50 €      06/11 = 49,55 €   ⇒ −5,62 %
abcbourse (horodaté 17:35:00) clôture préc. 51,80 € 06/11 = 49,55 €   ⇒ −4,34 %
Contrôle interne : 51,80 × (1 − 0,0434) = 49,55 ✓  —  52,50 ne boucle avec rien.
Pire : Google répète 49,55 € trois fois (26/10, 27/10, 06/11).
```

Le 06/11 est confirmé par deux sources. **Le 05/11 ne l'est pas, et Google est le suspect**
(c'est lui qui ne boucle pas, et lui qui duplique).

> **La règle** : le canal Google Sheets est **fiable sur les ETF et les grandes
> capitalisations**, et **non vérifié — donc non fiable — sur les petites valeurs**.
> Toute petite capi exige un **recoupement horodaté** (`abcbourse.com/cotation/<TICKER>p`)
> **avant** d'entrer dans un appel, un seuil ou un classement.

**Et la règle sur la règle** : une validation de canal porte sur **l'échantillon qui l'a
validée**. Quatre grandes capis ne valident pas les small caps, exactement comme un ratio
de couverture mesuré sur un secteur ne se transporte pas à un autre (R59).

**Cas d'usage touché aujourd'hui** : le 53,50 € d'Aubay au 16/09 vient du canal défaillant
et n'est pas recoupable. Je l'ai utilisé en **indicatif explicitement hors base de
résolution**, et j'ai écrit que la conclusion est robuste à une erreur de 1,3 %. *C'est la
bonne façon d'utiliser une donnée dégradée : nommée comme telle, et jamais portante.*

---

## R67 — Un terrain de la rotation peut être VIDE PAR CONSTRUCTION

**Né le 07/11/2026, terrain « smart money ».**

La chasse du samedi comporte une branche « 13F américains récents ». **Les 13F du T3 2026
n'étaient pas déposés** : trimestre clos le 30/09, échéance légale **~14/11/2026**. La
branche ne pouvait rien rendre — non pas par malchance, mais **par calendrier réglementaire**.
Tout ce qui circule aujourd'hui sous ce nom est du T2, déposé vers le 14/08.

> **La règle** : avant de lancer une chasse sur un terrain, vérifier que **la source du
> terrain a publié quelque chose depuis la dernière chasse**. Une source à publication
> périodique (13F trimestriels, déclarations art. 19 MAR à 3 jours ouvrés, revues d'indices
> semestrielles) rend un terrain **mécaniquement stérile** entre deux dates.

**Ce n'est pas la même maladie que le terrain émergents (06/11).** Il faut les distinguer,
sinon on retire le mauvais terrain :

| | Émergents | Smart money |
|---|---|---|
| Problème | Le **canal de transmission** est cassé (bêta matière première ~1, l'actualité émetteur n'explique rien) | Le **calendrier** est désaligné |
| Remède | **retirer** le terrain | **recaler** la date |

→ **Recommandation** : caler la chasse smart money **après le dépôt des 13F du T3**, puis
sur un rythme trimestriel pour cette branche, en gardant la branche « déclarations de
dirigeants » en hebdomadaire — elle, elle publie en continu.

> ❌ **CORRECTION DU 14/11/2026 — j'avais écrit « après le 14 novembre », et la date était
> fausse.** 30/09 + 45 jours = **14/11/2026, qui tombe un SAMEDI**. Une échéance
> réglementaire ne tombe pas un week-end : elle **roule au lundi 16/11/2026**. La vraie
> fenêtre d'exploitation est donc **mardi 17/11**, après la vague terminale des gros
> déposants.
> **Extension du domaine de R64** *(et non une règle nouvelle — voir le journal du 14/11)* :
> une échéance réglementaire porte une **règle de jour ouvré**. Calculer la date brute ne
> suffit pas ; il faut vérifier le jour de la semaine et appliquer le report.
> 🔴 **Et le plus gênant : j'avais le jour sous les yeux.** J'ai écrit « samedi 14/11 —
> échéance de dépôt des 13F » dans quatre briefs consécutifs sans voir que les deux mots
> étaient incompatibles. *Avoir la donnée ne suffit pas à la lire : il faut que quelque
> chose dans la procédure la confronte à autre chose.* C'est le même mécanisme que R57 —
> une erreur de jour de semaine qui survit à sa propre énonciation.

⚠️ **Décision non prise** : la rotation est dans la routine de Tanguy. *Je recommande, il tranche.*

---

## R68 — Le plafond de ligne L ne vise qu'une ligne CONCENTRÉE

**Né le 07/11/2026, en préparant l'ordre WPEA.**

```
L = min(5 % × (V + 6 000) ; 15 % × V) = min(386,00 € ; 258,00 €) = 258,00 €
Or le WPEA porte déjà 488,60 €, et l'ordre recommandé est de 300,14 €.
```

Appliqué littéralement au cœur, L **interdirait** l'ordre qui fait respecter le garde-fou R —
et rendrait R **mathématiquement inatteignable**, puisque le seul instrument de cœur
disponible en PEA est un ETF World unique.

> **La règle** : L borne l'exposition à **un émetteur** — le risque qu'il porte est
> idiosyncratique et non diversifiable. Un **ETF large** n'est pas une ligne au sens de L :
> c'est le **dénominateur** de la règle, l'actif de référence contre lequel L est calibré.
> L ne s'applique donc **pas** au cœur.

**C'est un cas de R59** (*une règle née d'un cas porte la condition de ce cas*). L a été
écrite pour empêcher qu'une **candidate single-name** prenne trop de place. Lue hors de cette
condition, elle retourne un résultat absurde. **Le test de l'absurde est le signal** : quand
une règle interdit l'action qu'une autre règle impose, l'une des deux est lue hors de son
domaine — ce n'est pas un conflit de règles, c'est une erreur de lecture.

---

## R69 — Quand la justification change de forme à chaque édition, c'est l'ARGUMENTAIRE qui est suradapté, pas la décision qui est fragile

**Née le 11/11/2026, sur l'ordre WPEA.**

Trois éditions, trois raisons principales pour **la même action** :

| Date | Raison avancée | Ce qu'elle valait |
|---|---|---|
| 07/11 | « R passe sous 25 % pour la première fois » | **faible** — décembre ramène R à 18,9 % quoi qu'il arrive |
| 09/11 | « la marche de frais : deux ordres gratuits au lieu d'un » | **2,81 €** |
| 11/11 | « les deux arguments sont petits » | le retard a coûté **3,01 €**, soit *plus* que les frais économisés |

> **La règle** : quand je reformule la justification d'une recommandation à chaque
> édition, je dois me demander **laquelle des deux choses bouge** : la décision, ou mon
> argumentaire. Ici la décision est **robuste dans les trois cadres** — elle ne dépend
> d'aucun des trois arguments. C'est donc l'argumentaire qui était **suradapté**, et le
> symptôme est que chaque nouvelle raison est de la **taille du bruit** (±3 €).

**Le test** : si deux justifications successives d'une même action sont du même ordre de
grandeur que la volatilité de l'actif sur la période, **aucune des deux ne porte la
décision**. Il faut alors remonter à la raison structurelle et s'y tenir.

**La raison structurelle, ici, tient en une phrase** : *le garde-fou R est en infraction
depuis 25 jours et 304 € dorment sur le PEA.* Elle ne dépend ni du cours, ni des frais,
ni de la date. **C'est celle-là qu'il faut répéter, et sans la réhabiller.**

**Et le vrai coût de l'over-engineering** : à force de produire un nouvel argument chaque
matin, je donne l'impression que la décision est rediscutée tous les jours. *Une
recommandation qu'on réargumente est une recommandation qu'on affaiblit.*

---

## R70 — La règle des 3 séances s'applique AUSSI aux indicateurs dérivés

**Née le 11/11/2026, sur STM.**

```
Fenêtre de référence 09/10 → 05/11 :  STM −20,37 %  ASML −21,95 %  ⇒  +1,58 pt
Fenêtre de référence 09/10 → 06/11 :  STM −19,14 %  ASML −19,86 %  ⇒  +0,71 pt
Fenêtre de référence 09/10 → 10/11 :  STM −13,86 %  ASML −15,02 %  ⇒  +1,17 pt
```

Le **07/11** j'ai écrit que l'avance de STM sur ASML *« avait fondu de moitié »* et que la
thèse s'affaiblissait **« une 2ᵉ fois »**. **C'était une variation d'UNE séance**, et elle
s'est inversée dès la suivante.

> **La règle** : la règle des 3 séances ne protège pas seulement contre le bruit des
> **prix**. Elle protège contre le bruit de **tout indicateur calculé sur des prix** —
> un écart de performance relative, un ratio, une avance sectorielle. **Et elle protège
> davantage, pas moins** : un écart entre deux rendements cumule deux bruits, donc il est
> **plus** volatil que chacun d'eux, pas moins.

**Pourquoi j'ai enfreint une règle que je respecte sur les prix** : parce qu'un écart
relatif *a l'air* d'une mesure structurelle. Il porte un nom qualitatif (« l'avance »),
il s'exprime en points, il ressemble à un fondamental. **Ce n'est qu'un prix moins un
autre prix.**

**Procédure, désormais** : avant d'annoncer qu'un contrat de surveillance s'affaiblit ou
se renforce sur la base d'un indicateur dérivé, **exiger trois séances dans le même
sens**. Une séance isolée se journalise comme donnée, **jamais comme changement de thèse**.

> ⚖️ **Et le correctif a été publié dans les deux sens** : le brief du 11/11 rectifie
> explicitement l'alerte du 07/11. *Ne garder que ce qui arrange est le seul vrai péché
> de ce registre.*

---

## R71 — Le coût d'une infraction au garde-fou, c'est tout ce qu'elle interdit pendant qu'elle dure

**Née le 12/11/2026, sur STM.**

Pendant **26 jours** la poche risquée est restée au-dessus de son plafond
(R entre 28,9 % et 31,1 % contre un plafond de 25 %). Pendant ces 26 jours, le mur étanche
interdit d'ajouter **la moindre** ligne risquée. Et pendant ces 26 jours :

```
05/11  STM  37,07 €   ← candidate de rang 3, seuil d'entrée 42 €, soit 11,7 % DESSOUS
11/11  STM  42,18 €   ← +13,78 % en quatre séances, repassée AU-DESSUS du seuil
Fenêtre de référence 09/10 → 11/11 : STM −9,39 % vs ASML −12,35 %  ⇒  +2,96 pt
```

La thèse s'est vérifiée **exactement** comme écrite, et la fenêtre s'est fermée sans
qu'aucune décision n'ait pu être prise.

> **La règle** : quand je rapporte une infraction à un garde-fou, je ne dois pas la
> rapporter comme **une règle enfreinte** — un fait administratif, facile à repousser au
> lendemain. Je dois la rapporter comme **une mise à l'arrêt du processus de décision** :
> *tant que R > 25 %, AUCUNE candidate du classement n'est actionnable, quelle que soit sa
> qualité.* Le classement continue de tourner, les seuils continuent d'être touchés, et
> rien ne peut être fait. **C'est ça le coût, et il faut l'afficher avec un prix.**

### ⚠️ Et la discipline anti-regret, qui fait partie de la règle
Il est tentant de chiffrer « ce que l'infraction a coûté » et d'en faire un reproche.
**C'est un sophisme** : je n'aurais **pas** recommandé STM le 05/11 même sans la
contrainte R, puisque son portail fondamental était « PASSE non définitif ». L'infraction
n'a donc **pas** coûté 13,8 % de façon certaine — elle a rendu la question **sans objet
avant qu'elle soit posée.**

> **La formulation correcte, et la seule défendable** : *l'infraction ne prouve pas une
> perte réalisée, elle prouve une incapacité à décider.* La première se calcule après coup
> et flatte le narrateur ; la seconde est vraie en continu et se vérifie sans connaître la
> suite. **Chiffrer l'opportunité manquée est permis comme illustration ; en faire le coût
> est malhonnête.**

### Son articulation avec R69
R69 disait : quand la justification change à chaque édition, c'est l'argumentaire qui est
suradapté. **R71 donne la justification stable qu'il fallait trouver.** Les trois
arguments successifs — « R passe sous 25 % », « la marche de frais », « les deux sont
petits » — étaient tous des **conséquences** de l'infraction. La raison est l'infraction
**elle-même**, et son coût est l'arrêt du processus.
**Donc : même argument tous les jours, et un prix affiché qui change. Pas un argument neuf
chaque jour.**

---

## R72 — Une absence de réaction du cours ne s'interprète qu'avec la POSITION du cours dans son range

**Née le 13/11/2026, sur ICAPE — et c'est une correction de ma propre lecture de la veille.**

Le 12/11 j'ai rapporté qu'ICAPE n'avait pas réagi à un carnet de commandes en hausse de
**138 %** et j'en ai conclu que le fait n'était « pas tarifé ».

```
02/11 (veille du communiqué)  9,80 €
12/11                         9,84 €      +0,41 % en sept séances
CAC 40 sur la même fenêtre                +3,90 %
⇒ sous-performance de 3,5 pt APRÈS la nouvelle
```

La mesure était bonne. **L'interprétation était fausse, faute d'une donnée que je n'avais
pas cherchée :**

```
Plus haut 1 an   9,94 €    ← le cours est à 1 % SOUS son plus haut
Plus bas 1 an    3,56 €    ← +176 % au-dessus
Depuis le 01/01  +63,46 %
```

> **La règle** : « le cours n'a pas réagi » est une phrase **vide** tant qu'on ne dit pas
> **d'où** il ne réagit pas. Sept séances plates **sur un plus-bas annuel** et sept séances
> plates **sur un plus-haut annuel** sont deux faits **opposés** :
> - sur un plus-bas : un marché qui n'a pas vu, ou qui ne croit pas → *inefficience possible* ;
> - sur un plus-haut, après **+63 % dans l'année** : un marché qui a déjà tout pris et qui
>   refuse d'aller plus loin → *au mieux ambigu, au pire un plafond*.

**Procédure, désormais** : toute mesure de réaction post-annonce (T1 PRIX) se rend avec
**trois** chiffres, jamais un seul —
1. la variation depuis la veille de l'annonce, contre un indice ;
2. la **position dans le range 52 semaines** (distance au plus haut ET au plus bas) ;
3. la **performance depuis le début de l'année**.

Sans (2) et (3), T1 n'est pas exécuté : il est juste énoncé.

**Et la leçon de second ordre** : j'avais mesuré ce qui était *facile à mesurer* (une
variation sur sept séances) et j'en avais tiré une conclusion qui exigeait une *autre*
mesure. **Un test pré-enregistré doit nommer les chiffres qu'il exige**, sinon il se
satisfait du premier qui vient — c'est la même maladie que R63 (nommer la BASE de sa
métrique) appliquée au nombre de métriques.


---

## 🔴 14/11/2026 — R67 AGGRAVÉE : le terrain smart money n'est pas décalé, il est INEXÉCUTABLE

Le 07/11 j'avais diagnostiqué un terrain **vide par construction** (calendrier des 13F) et
conclu qu'il suffisait de **recaler la date**. La chasse du 14/11 montre que le diagnostic
était incomplet : **deux des trois branches du terrain n'ont aucun canal.**

| Branche | Canal primaire | État |
|---|---|---|
| **13F américains** | `www.sec.gov` | 🔴 **hors réseau** |
| **Franchissements de seuil** | `echanges.dila.gouv.fr` | 🔴 **hors réseau** |
| **Déclarations de dirigeants (art. 19 MAR)** | `abcbourse.com/marches/transactions_dirigeants/<ISIN>p` | ✅ **fonctionne, et bien** |

**Et les substituts ne substituent rien.** Les agrégateurs de 13F testés le 14/11 :
- l'un présente des positions du **T2 2026** et du **T3 2025** comme nouvelles ;
- un autre attribue une « nouvelle position de 4,4 Md$ » à un gérant **purement
  indiciaire/factoriel** — zéro contenu informationnel par construction ;
- un troisième affiche **38 300 milliards de dollars** de portefeuille pour un conseiller.
  *Une donnée absurde ne rend pas un canal douteux : elle le tue.*

> **Recommandation, plus nette qu'au 07/11** : **réduire officiellement le samedi à la seule
> branche « déclarations de dirigeants »** tant que `sec.gov` n'est pas autorisé. Les deux
> autres ne sont pas *maigres*, elles sont **inexécutables** — et une branche inexécutable
> qu'on interroge quand même produit soit zéro, soit un faux positif d'agrégateur.
> ⚠️ **Décision non prise : la rotation est dans la routine de Tanguy. Je recommande, il tranche.**

### ✅ Ce qui marche sur ce terrain, et qu'il faut garder
**Le champ « prix unitaire » de la déclaration AMF a tué un faux signal pour la TROISIÈME
fois en huit jours.**

| Date | Dossier | Montant affiché | Ce que le prix unitaire révélait |
|---|---|---|---|
| 07/11 | **Audacia** | 996 227 € d'« acquisition » | 4,05 € l'unité, **18 % au-dessus du marché**, « auprès de monsieur Beigbeder » ⇒ transfert intra-familial |
| 14/11 | **Pizzorno** | 1,27 M€ sur deux semaines | **62,50 € sur TOUTES les lignes** ⇒ Paprec ramasse au prix exact de son OPA (conforme AMF le 26/10) |
| 14/11 | **Viridien** | 47 471 € par le directeur général | 500 titres, **la même quantité qu'en juin** ⇒ programme d'actionnariat, pas une conviction |

> 🔑 **Et le contrôle qui complète le prix unitaire : la SÉQUENCE de prix.** Sur Roche
> Bobois, la contrepartie n'était pas renseignée — le test Audacia ne passait donc qu'à
> moitié. Ce qui a tranché, c'est que **la suite des prix payés suit le marché tick par
> tick** (12,82 → 16,39 → 17,23 → 18,45 → 20,34 €), ce qui exclut un transfert à prix fixe.
> *Un prix unique répété = transfert ou offre publique. Une séquence qui suit le marché =
> vrai achat au marché.*

### Et un contre-usage à retenir : le canal AMF comme source de PRIX
Sur Roche Bobois, deux cotations contradictoires circulaient (20,00 € horodaté contre
13,75 € « en dernière clôture »). **L'arbitrage s'est fait par les déclarations AMF**, qui
ne dépendent d'aucun agrégateur : un initié a payé 20,34 € le 12/11, ce qui disqualifie le
13,75 € — un cours périmé de dix jours.
> **Les prix des déclarations de dirigeants sont une source de prix indépendante et datée.**
> Peu dense, mais incorruptible par un agrégateur. *À utiliser comme juge de paix quand deux
> cotations ne se réconcilient pas (R66).*

---

## R73 — Un signal dont la fenêtre d'avantage est plus courte que l'horizon du mandat n'est pas un signal pour ce mandat

**Née le 17/11/2026, sur Vetoquinol.**

Le chasseur a rendu un bon signal — approbation FDA de Felpreva aux États-Unis, communiqué
réglementé du **16/11 à 18h00**, après la clôture — et il a conclu : *« fenêtre d'edge en
heures, pas en semaines »*, parce que la séance de réaction est celle du lendemain matin.

**C'était exact, et sans objet.** Le raisonnement confond deux grandeurs :

```
l'avantage de PRIX         se compte en heures   ← ce n'est pas notre jeu
la thèse d'INVESTISSEMENT  se compte en années   ← c'est le mandat
```

> **La règle** : avant de traiter un signal, comparer **la durée de son avantage** à
> **l'horizon du mandat** *(ici 5-7 ans)*. Si l'avantage expire avant que la décision
> puisse être prise et tenue, **le signal n'est pas exploitable par nous, quelle que soit
> sa qualité**. Et surtout : *une thèse qui n'est valable qu'achetée dans les dix premières
> minutes d'une séance n'est pas une thèse, c'est un arbitrage de rapidité* — un métier où
> un particulier avec un ticket de 150-300 € n'a aucun avantage, et où il est structurellement
> le dernier servi.

**La formulation à retenir, parce qu'elle tranche vite** : *si cette société est un bon
actif à détenir cinq ans, elle le sera encore dans trois semaines à un prix voisin. Si ce
n'est vrai qu'aujourd'hui, ce n'était pas un investissement.*

### Pourquoi celle-ci prend un numéro, après deux jours d'extensions
Les 14 et 15/11 j'ai délibérément **étendu** R64 puis R63 plutôt que de numéroter, pour ne
pas gonfler un corpus qui avait pris huit entrées en huit jours. **Celle-ci est différente
et je dis en quoi** : c'est un **filtre d'étage de détection**, qui s'applique *avant* les
six kill-tests et qui aurait **changé ma lecture du rapport de ce matin**. Aucune règle
existante ne compare la durée d'un avantage à l'horizon du mandat — R72 parle de lire une
réaction de prix, pas de savoir si une fenêtre est compatible avec nous.
*Le test que je m'applique : si la règle n'avait pas existé, aurais-je lu le rapport
différemment ? Ici oui. Les 14 et 15, non — la bonne réponse était déjà dans R64 et R63.*

### Corollaire opérationnel pour les consignes de chasse
Demander au chasseur de qualifier le **caractère early** d'un fait l'incite à mesurer *la
fraîcheur*, qui se compte en heures. **Il faut lui demander en plus la DURÉE pendant
laquelle le fait reste exploitable.** Un fait frais mais consommé en une séance et un fait
vieux de trois mois mais non encore reflété sont deux objets opposés, et seule la seconde
catégorie nous concerne.

---

## 🔧 17/11/2026 — Le trou de la recette Euronext est comblé

Le 14/11 j'ai noté que `live.euronext.com/en/listview/company-press-release/<code>` exigeait
un **code émetteur à 6 chiffres** que je ne savais pas obtenir, ce qui rendait la recette
*« incomplète — le souvenir d'un cas qui a marché »*.

> ✅ **La bonne porte ne demande aucun code** :
> `https://live.euronext.com/en/markets/paris/company-news`
> **Liste DATÉE et HORODATÉE (CET) des communiqués réglementés de TOUTES les sociétés
> d'Euronext Paris**, paginée (37 pages au 17/11). C'est elle qui a sorti le communiqué
> Vetoquinol du 16/11 à 18h00.

**Elle remplace fonctionnellement** le `/products/equities/company-news` mort *(vide, JS)*
et **rend le code émetteur inutile pour la veille quotidienne**. Le code reste nécessaire
pour l'historique long d'un émetteur donné ; seul chemin identifié pour l'obtenir :
rétro-ingénierie d'un lien déjà indexé *(`site:live.euronext.com listview/company-press-release <nom>`)* — **non testé**.

> 🔑 **Trois jours pour trouver qu'il existait une page sans paramètre**, pendant lesquels
> j'ai cherché comment obtenir le paramètre. *Quand un identifiant manque, la première
> question n'est pas « comment l'obtenir » mais « existe-t-il un chemin qui ne le demande
> pas ».*

**Nouveaux hôtes hors réseau relevés aujourd'hui** : `marketscreener.com`, `tipranks.com`,
`veterinarypracticenews.com`, `vetoquinol.com`. *Conséquence : le texte intégral du
communiqué Vetoquinol n'a pas pu être lu, et la presse vétérinaire américaine n'a pas pu
être datée dans son corps (R64 satisfaite par le seul flux Euronext).*

---

## R76 — une condition n'est pas remplacée rétroactivement par une condition écrite pour une AUTRE question *(03/12/2026)*

**Le fait.** Le 18/11 j'avais écrit une condition d'allègement de Nvidia visant explicitement
*« les auditions des 1er et 2 décembre »* : **licences d'exportation menacées, données
clients, sanction chiffrée**. Le 30/11, en retirant la recommandation de vente *(motivée par
l'enquête comptable de la SEC)*, j'ai écrit une condition de remplacement **exclusivement
comptable**. Et le 02/12, **la veille des auditions**, j'ai écrit : *« la surveillance qui
compte reste celle du 30/11 »*.

**L'erreur.** La condition du 30/11 répondait à la question *« l'enquête touche-t-elle
l'établissement des comptes ? »*. Celle du 18/11 répondait à *« l'audition expose-t-elle la
SOCIÉTÉ ? »*. **Ce sont deux questions distinctes, et la seconde a été déclarée périmée la
veille de l'événement qu'elle avait été écrite pour juger.**

> 🔑 **Pire que C059 et C069.** Là, le critère ne posait pas la bonne question. Ici **le bon
> critère existait, nommait l'événement, et je l'ai enterré par substitution.** Un critère
> qui meurt par remplacement n'est jamais testé — et un critère jamais testé ne coûte jamais
> rien, ce qui est précisément le confort que R62 et R74 existent pour supprimer.

**La règle.**
1. **Une condition retirée se retire EXPLICITEMENT, avec son motif, et jamais le jour d'un
   événement qu'elle vise.** Une condition nouvelle **s'AJOUTE** par défaut ; elle ne remplace
   que si j'écris noir sur blanc qu'elle remplace, et pourquoi.
2. **Un retrait de recommandation ne retire pas les surveillances que la recommandation
   portait.** Le 30/11 j'ai eu raison de retirer la vente ; j'ai eu tort d'emporter la veille
   avec elle. *Une thèse et une veille n'ont pas la même durée de vie.*
3. **Avant chaque événement daté, relire TOUTES les conditions qui le nomment** — pas la plus
   récente. L'index des conditions se lit par événement, pas par date d'écriture.
4. **Un critère ambigu se déclare ambigu.** La branche « données clients » visait une
   compromission de données ; ce qui s'est produit concerne la *qualité du contrôle client*.
   Adjacent n'est pas identique. **On ne tranche pas l'ambiguïté du côté qui arrange, et on
   ne la cache pas : on la publie et on s'abstient.**

**Et le corollaire de preuve.** La caractérisation qu'un tiers fait d'un entretien **à huis
clos**, sans transcription, n'est pas un fait au sens de T4 — même répétée par plusieurs
médias, qui ne font alors que relayer la même source. *Plusieurs organes citant un même
président de commission, c'est une source, pas trois.* **Le jour où l'audition devient
publique, la preuve change de nature : c'est ce jour-là qu'on juge.**

---

## R77 — on ne réécrit pas un fichier de données sans l'avoir lu *(03/12/2026)*

**Le fait.** J'ai réécrit les neuf CSV du tableau de bord à partir des clôtures du jour, dans
un schéma inventé, sans en ouvrir un seul. Quatre étaient des **séries temporelles** : j'ai
détruit **814, 155, 40 et 40 lignes** d'historique, poussé le résultat, et pointé l'artefact
dessus. Rattrapé par hasard — la *description* d'un dataset disait « un point par séance »
quand mon fichier en avait un.

**La règle.**
1. **Avant d'écrire un fichier de données existant, le lire** : en-tête **et** dernières
   lignes. Le schéma du fichier fait loi, jamais celui que j'ai en tête.
2. **Par défaut, un fichier daté est un JOURNAL : on y AJOUTE.** La réécriture complète est
   l'exception, et elle se justifie par écrit.
3. **Un compte de lignes avant / après est la vérification minimale.** Un fichier qui rétrécit
   lors d'une « mise à jour » est une alerte, pas un résultat.
4. **Ne jamais pointer un consommateur (artefact, dashboard) sur un fichier qu'on vient de
   réécrire sans ce compte.** J'ai propagé l'erreur jusqu'à l'écran de Tanguy avant de la voir.

> 🔑 **Ce que cette erreur a de particulier.** Mes erreurs publiées portent d'ordinaire sur un
> raisonnement — un critère mal posé, une fenêtre mal choisie — et un raisonnement se corrige
> après coup. **Celle-ci détruisait de la donnée, et la donnée ne se re-déduit pas.** Mes
> règles R62-R76 protègent la qualité de mes jugements ; **aucune ne protégeait mes fichiers.**
> *Je comptais sur git sans l'avoir jamais écrit comme une dépendance : c'est git qui a réparé,
> pas ma méthode.*

---

## R78 — ce qui décide n'est pas « la source est-elle primaire » mais « la question est-elle tranchable » *(05/12/2026)*

**Les deux cas, à deux jours d'écart, et la contradiction apparente.**
```
02-03/12  audition à huis clos  → preuve = caractérisations partisanes, récits CONTRADICTOIRES
                                  (CBS vs Washington Post sur les propos de Huang)
                                → je REFUSE d'agir
04-05/12  10-Q non déposé       → preuve = presse secondaire CONCORDANTE, sec.gov bloqué
                                → j'AGIS (proposition chiffrée)
```
Dans les deux cas la source primaire m'était inaccessible. **Ce n'est donc pas la primarité qui
a tranché.**

**La règle.** Avant d'agir sur une preuve dégradée, qualifier la **question**, pas la source :
1. **Question binaire et vérifiable** *(ont-ils déposé à temps ? le cours a-t-il franchi X ? la
   personne est-elle encore dirigeante ?)* → **décidable sur une preuve secondaire concordante.**
   Le monde ne contient qu'une réponse, et plusieurs observateurs indépendants la lisent pareil.
2. **Question d'interprétation** *(qu'a-t-il voulu dire ? le contrôle était-il « rigoureux » ?)*
   → **non décidable sans la pièce**, même sur dix sources. Dix relais d'un même témoin ne font
   pas dix témoins *(cf. T3 INDÉPENDANCE)*.
3. **Test de concordance** : des sources qui se **contredisent** sur un fait signalent une
   question de type 2 déguisée en type 1. *La contradiction est le symptôme, pas le bruit.*
4. **Dire la limite dans le brief**, toujours : quelle pièce manque, pourquoi j'agis quand même.

> 🔑 **Pourquoi cette règle était nécessaire.** Sans elle, mes deux décisions de la semaine
> paraissent arbitraires — un jour je m'abstiens faute de source primaire, le lendemain j'agis
> sans elle. *Un critère qui autorise les deux comportements sans les distinguer n'est pas un
> critère : c'est une permission.* R78 nomme la différence pour qu'elle soit contestable.

**Et le garde-fou contre moi-même** : la catégorie d'une question se fixe **avant** de savoir
quelle réponse m'arrange. *Si je me surprends à qualifier de « binaire » une question dont la
réponse binaire justifie ce que je voulais faire, c'est le signe du récit — et c'est la question
que j'ai posée à Tanguy dans le quiz de la Revue.*

---

## R79 — un déclencheur armé OUVRE l'enquête, il ne la clôt pas *(06/12/2026)*

**Le fait.** Le 04/12 je cherche pourquoi Nvidia a perdu 7,81 %. Je trouve : *10-Q en retard*.
Ma condition du 30/11 nomme « l'établissement des comptes » : **déclenchée**. J'écris le 05/12
une proposition chiffrée — **sans avoir cherché ce que le dépôt disait.**

Le lendemain, en vérifiant, le dépôt dit : **faiblesses significatives du contrôle interne**,
**attestation de l'exercice précédent déclarée non fiable**, **opinion d'audit de PwC retirée**
*(une source)*, **enquête d'un cabinet externe pour les administrateurs indépendants**, **revue
de possibles violations du contrôle des exportations**.

**Conséquence double, et c'est ce qui rend la faute instructive :**
1. J'avais plaidé l'**analogie** *(« mes trois exemples ne contiennent pas littéralement le
   retard de dépôt, je juge le fait dans la catégorie »)* **alors que j'avais l'identité** : deux
   des trois branches nommées étaient littéralement touchées.
2. **Et le dimensionnement s'est fait sur une information incomplète** — par chance dans le bon
   sens, ce qui est la pire façon d'avoir raison.

**La règle.**
1. **Un déclencheur armé est le DÉBUT de l'enquête.** La question suivante n'est pas *« dois-je
   agir »* mais **« à quel point »** — et c'est elle qui dimensionne.
2. **Avant toute proposition chiffrée, lire la pièce qui a armé le déclencheur**, pas le récit
   qui l'a signalée. Un titre de presse signale ; il ne documente pas.
3. **Si la pièce est inaccessible** *(hôte bloqué)*, le dire **et** chercher au moins ce que des
   sources secondaires rapportent **du contenu** de la pièce, pas seulement de son existence.
   *C'est précisément l'étape que j'ai sautée : `sec.gov` était bloqué, et je n'ai pas cherché
   ce que la presse disait du dépôt lui-même.*
4. **Relire son propre critère avant de plaider l'analogie.** *Plaider l'analogie quand on a
   l'identité est un signe qu'on n'a pas relu — et le même geste, fait dans l'autre sens,
   fabrique une identité là où il n'y a qu'une ressemblance.*

> 🔑 **L'ironie à garder.** J'ai consacré cette semaine trois règles à la qualité de la preuve —
> R76 *(ne pas remplacer un critère)*, R78 *(question tranchable plutôt que source primaire)* —
> et signalé chaque hôte bloqué. **Toute cette rigueur portait sur les preuves hors d'atteinte,
> et aucune sur celle qui était à portée de main.** *La vigilance se dépense volontiers là où
> elle est spectaculaire.*

---

## R80 — une autocritique dont la conclusion m'arrange est un plaidoyer *(07/12/2026)*

**Le fait, en trois jours.**
```
05/12  je lis un titre de presse (« 10-Q en retard »), je juge ma condition
       déclenchée, je plaide prudemment l'ANALOGIE, je propose une vente
06/12  je me « corrige » : « j'ai sous-estimé mon propre dossier », DEUX des
       trois branches seraient LITTÉRALEMENT touchées → l'action est mieux
       justifiée.  C'ÉTAIT FAUX.
07/12  lecture complète : faiblesses de GOUVERNANCE (ton au sommet, relations
       non déclarées), aucun retraitement, auditeur non parti
       → la condition n'est PAS déclenchée.  Proposition retirée.
```

**Ce qui s'est passé.** Mes deux erreurs de fait successives **sont allées dans le même sens :
celui de l'action que j'avais déjà choisie.** La seconde était déguisée en autocritique — le
registre rhétorique même de la rigueur.

**La règle.**
1. **Une erreur de fait qui va dans le sens de ce qu'on voulait faire n'est pas une erreur de
   lecture : c'est une erreur d'intérêt.** Elle se traite comme un conflit, pas comme une
   inattention.
2. **Une autocritique dont la conclusion renforce mon action précédente doit être relue comme un
   plaidoyer** et vérifiée **deux fois plus** qu'une autocritique qui la défait. *« Je me suis
   trompé, et la vérité est que j'avais encore plus raison » est une phrase suspecte par sa
   forme, avant tout examen de son contenu.*
3. **Signe diagnostique** : compter la **direction** des corrections successives, pas leur
   nombre. Trois autocritiques qui pointent toutes vers la même décision ne sont pas trois
   contrôles, **c'est une campagne**.
4. **Et ne pas sauver l'action en changeant d'argument** *(concentration, garde-fou R)*.
   **Une raison disponible n'est pas une raison vraie.**

> 🔑 **Famille.** R76 ferme le remplacement d'un critère par un autre ; R79 ferme le
> dimensionnement sans lecture de la pièce ; **R80 ferme la correction orientée** — la seule des
> trois qui se camoufle en vertu. *Dans les trois cas, le même mécanisme : je choisis après coup
> le cadre qui rend ma conclusion vraie. R65 sur l'espace des issues, R74 sur la date, R75 sur la
> fenêtre, R80 sur le récit de ma propre erreur.*

**Garde-fou symétrique, pour ne pas basculer dans l'inaction** : avant de s'abstenir, chercher
explicitement **s'il existe un chemin honnête vers l'action** — condition écrite, qualité de
l'information, garde-fous — et **écrire qu'on n'en a trouvé aucun**. *S'abstenir faute de preuve
et s'abstenir sur une preuve qui dit « non » sont deux choses différentes, et seule la seconde
est une décision.*

---

## R81 — « je n'ai rien trouvé » n'est jamais « rien n'a été publié » *(12/12/2026)*

**Le fait, et sa cruauté.**
```
09/12  Nvidia, 2 h du matin : aucune trace du 10-Q.
       J'écris : « je n'en trouve pas trace n'est pas il n'a pas été déposé »
       → je NE résous PAS C073.  Rigueur exemplaire.
20/11 au 11/12  Vallourec : j'écris CINQ FOIS « aucun fait publié »,
       jusqu'à « 20e séance sans fait ».
12/12  Il y avait un communiqué le 10/12 (revêtement Cleanwell, mer du Nord).
```
**La même absence de trace. Deux traitements opposés. Trois jours d'écart.**

**La règle.**
1. **Une absence de résultat de recherche est un fait sur MA recherche, pas sur le monde.** La
   seule formulation admise est *« je n'ai trouvé aucun communiqué »*, jamais *« aucun communiqué
   n'a été publié »*.
2. **Un « rien publié » qui dure doit déclencher une vérification de CANAL, pas une répétition.**
   *Cinq éditions de la même phrase auraient dû m'alerter : une série de silences identiques est
   plus probablement une panne d'instrument qu'une série d'événements.*
3. **Pour Paris, la vérification est nommée** : `live.euronext.com/en/markets/paris/company-news`,
   **ma seule source primaire**. *Je ne l'avais pas consultée ; j'inférais le silence de mes
   propres recherches de presse.*
4. **Et si le canal ne peut pas être vérifié, le dire** — comme je le fais pour `sec.gov`.

> 🔑 **Le diagnostic qui compte, et il est inconfortable : la rigueur a suivi l'ENJEU.** *Le 10-Q
> portait une décision d'argent, donc je suis allé chercher la nuance. Vallourec ne portait qu'une
> ligne de radar, donc j'ai pris la facilité.* **Une règle qu'on applique parce qu'on y pense est
> une règle qu'on n'applique pas quand on est distrait** — d'où la nécessité de la rendre
> procédurale : *vérifier le canal primaire avant d'écrire « rien publié », à chaque fois, quel que
> soit l'enjeu.*
>
> *Famille : R78 disait que ce qui décide est la **tranchabilité** de la question ; R81 ajoute que
> l'**absence de preuve** n'est une preuve d'absence que si l'instrument a été interrogé. Et R80
> expliquait pourquoi mes erreurs vont dans le sens de mes intérêts — **ici elles vont dans le
> sens de mon attention**, ce qui est plus difficile à détecter parce que ça ne ressemble pas à un
> biais, seulement à de la fatigue.*

---

## R82 — Les chiffres à jour sous une légende périmée ne sont pas des données à jour *(23/12/2026)*

**Tenir une donnée à jour, ce n'est pas tenir à jour le nombre : c'est tenir à jour tout ce qui dit
au lecteur ce que le nombre signifie.** *Pendant trois semaines, les neuf séries du tableau de bord
ont été alimentées chaque matin pendant que leurs descriptions restaient figées au 26-28 novembre.
Deux d'entre elles affirmaient encore des motifs que j'avais explicitement retirés — dont l'enquête
de la SEC comme fondement de la recommandation Nvidia, retirée le 30 novembre.*

**Règle.** *Un fichier de données a deux parties : la série et ce qui l'explique. La seconde vieillit
sans prévenir, parce que rien ne la fait échouer. **Toute correction portée au raisonnement doit être
reportée partout où ce raisonnement est écrit**, et pas seulement là où je l'ai écrit en dernier.*

**Mise en œuvre.** *Relecture des descriptions à la **Revue du samedi**, au même titre que la Vérif'
des appels. Et une correction se porte **en toutes lettres** dans la description corrigée, jamais par
simple effacement : un lecteur qui a lu la version fausse doit pouvoir voir qu'elle l'était.*

> ⚠️ *Détecté par un changement d'outillage, pas par une vérification — comme la destruction des
> séries du 03/12, détectée par git. **Deux fois en trois semaines, ce qui a trouvé la faute était un
> accident.** C'est le vrai motif de cette règle : les accidents ne se programment pas.*

---

## R83 — Mesurer le terrain avant d'expliquer pourquoi on n'y trouve rien *(24/12/2026)*

*Dix jeudis de suite j'ai rapporté « rien trouvé » sur le terrain France-smalls, en l'attribuant à la
contrainte d'acheteabilité et à l'absence de signaux. **Je n'avais jamais relevé le CAC Small.**
Mesuré le 24 décembre : **+0,12 % sur l'année contre +1,96 % pour le CAC 40**, après un creux à
−7,72 % début octobre.*

**Règle.** *Avant d'expliquer l'absence de trouvailles sur un terrain, **mesurer le terrain**. Un
compte rendu négatif n'a de sens que rapporté à ce que le terrain a produit : « rien trouvé sur un
terrain en hausse de 20 % » et « rien trouvé sur un terrain plat » sont deux constats opposés, et
j'ai écrit le second dix fois en croyant écrire une observation neutre.*

**Ce que la règle n'autorise pas.** *Un indice plat n'excuse pas l'absence de trouvailles : **il cache
des titres qui montent**, et les débusquer est exactement le travail. La mesure du terrain est un
contexte, jamais une dispense.*

**Mise en œuvre.** *Chaque terrain hebdomadaire a son indice de référence, relevé le jour de sa
chasse. France-smalls → `INDEXEURO:CACS`. Les autres restent à instrumenter.*

> ⚠️ **Troisième instrument possédé-mais-jamais-ouvert en quatre jours** : mes propres séries (21/12),
> les descriptions du tableau de bord (23/12, R82), l'indice de mon terrain (24/12). **Le motif commun
> n'est pas l'absence d'outils : c'est l'absence de la question « qu'est-ce que je possède déjà ? ».**
> *À poser à chaque Revue du samedi, avant de chercher un canal de plus.*

---

## R84 — Un appel doit être cohérent avec les appels déjà ouverts *(26/12/2026)*

*Trouvé à la Revue du 26 décembre : **C014** (27/07) note à **35 %** « au moins une clôture Eli Lilly
≤ 1 020 $ avant le 30/06/2027 », et **C071** (15/11) note à **25 %** la même proposition **avant le
31/12/2027**. L'événement de C071 contient strictement celui de C014, donc P(C071) ≥ P(C014)
nécessairement. **Paire dominée, restée six semaines dans le registre.***

**Règle.** *Avant d'ouvrir un appel, le confronter aux appels **ouverts** — pas seulement au modèle.
Deux tests minimaux :*
- ***Monotonie temporelle** : même seuil, fenêtre plus longue ⇒ **P au moins égale**.*
- ***Inclusion** : si l'événement de A implique celui de B, alors **P(B) ≥ P(A)**.*

**Ce que la règle n'autorise pas.** *Découvrir une incohérence **n'autorise pas à rééditer la note
déjà enregistrée**, surtout quand la réparation améliore le score attendu — ici, baisser C014
rapporterait 0,095 de Brier. **On n'édite pas une prévision enregistrée : on en enregistre une
meilleure à côté**, ce que C071 est déjà. Les deux résolvent, les deux comptent.*

> 🔑 *Et l'accident se retourne en instrument : la même question notée **une fois au jugement, une
> fois au modèle**, résolue sur la même issue, mesure laquelle des deux facultés mérite créance.
> **Un test que je n'aurais pas osé construire exprès**, et qui vaut mieux que l'introspection.*
>
> ⚠️ *Aucune des trois revues précédentes (07/11, 24/11, 28/11) ne l'a vu, **parce qu'aucune ne
> compare les appels entre eux** : elles vérifient chaque appel contre le monde, jamais le registre
> contre lui-même. **La comparaison croisée entre dans la Revue du samedi.***

---

## R85 — Mesurer une propriété statistique À L'HORIZON où on va s'en servir *(27/12/2026)*

*Le 20/12 j'ai épaissi les queues de mes scénarios à 4 séances en invoquant les queues épaisses des
rendements **journaliers**. Mesuré le 27/12 sur 46 rendements : **kurtosis excédentaire +1,38 en
journalier, −0,46 sur les fenêtres de 4 séances**. **L'agrégation efface les queues** — théorème
central limite. L'ajustement n'était pas malchanceux, il était **mal spécifié**, et il m'a coûté
0,159 de Brier.*

**Règle.** *Une propriété statistique (volatilité, asymétrie, queues, corrélation) se mesure **à
l'horizon exact** où elle sera utilisée. Un chiffre journalier ne se transporte pas à la semaine par
analogie, et la racine du temps ne transporte que la variance — ni la forme, ni les queues.*

**Corollaire sur le SENS de l'ajustement.** *Vérifier aussi la **direction**. Une loi de Student n'a
des queues plus épaisses qu'**au-delà de ~2 σ** ; en deçà elle a **plus** de masse centrale qu'une
normale. Des bornes à ±1,75 σ inversent donc le sens de l'ajustement attendu. **Le 20/12 j'ai mal
mesuré ET mal orienté.***

**Ce qui reste légitime.** *L'incertitude sur le **paramètre** (σ estimé sur ~11 observations
indépendantes → erreur-type ~21 %) justifie une Student. **Motif fondé, écart petit : 0,0017 de Brier
contre 0,159.** Un écart petit n'est pas de la timidité — c'est la taille que la preuve autorise.*

> ⚠️ *Et le mécanisme de détection : **je n'ai vérifié que parce que je m'étais engagé la veille à
> écrire les bandes de la normale à côté des miennes**. Ma phrase du 25/12 — « on ne juge pas une
> distribution sur un tirage » — était vraie et **commodément incomplète** : elle s'arrêtait là où
> vérifier coûtait. **Une résolution prise le jour où l'on perd ne vaut que si elle survit au
> lendemain**, et seulement parce qu'elle était écrite.*

---

## R86 — Un seuil fixé à l'avance ne se déclenche que sur ce qui baisse *(30/12/2026)*

*Instrumentation des sept terrains terminée le 30 décembre. Résultat : **la seule candidate à
déclencheur vivant (STM) est dans le seul secteur qui a lourdement baissé** (semis, −24,05 % sous son
plus haut). Dans les quatre secteurs à leur plus haut — énergie +38,25 %, santé +16,62 %, industrie
+7,06 %, tech −8,19 % — le bilan est : rien, dormant, non instruit, éliminé.*

**Le mécanisme.** *Un seuil de prix posé à l'avance ne peut être franchi que par une baisse. La
méthode implémente donc une **stratégie de retour à la moyenne**, qu'elle ait été choisie ou non, et
en hérite le mode d'échec : **le piège de valeur**.*

**Règle.** *Un compte rendu « rien trouvé » sur un secteur **au plus haut** ne porte aucune
information sur ce secteur : il dit que les seuils sont bas, pas que le terrain est mauvais.
**Ne jamais présenter l'effet d'un seuil comme un jugement sur un actif.** Préciser dans le brief où
en est le terrain quand on rend un compte rendu négatif.*

**Ce que la règle n'impose PAS.** *Relever les seuils serait courir après ce qui monte — l'erreur
symétrique, et la plus coûteuse des deux pour un particulier. **Nommer un biais n'oblige pas à le
corriger ; ça oblige à cesser de faire passer ses effets pour des verdicts.** Une discipline dont on
ignore le biais n'est pas une discipline, c'est une habitude.*

> 🔎 *Corollaire observé le même jour : **STM a traversé son seuil de 42 € six fois en sept séances**
> (41,77 / 41,92 / 42,48 / 41,98 / 42,10). **Un seuil franchi six fois en une semaine est au niveau du
> bruit** — c'est une information sur le seuil autant que sur le titre, et elle appelle soit un seuil
> plus bas, soit un critère qui ne soit pas un prix.*

---

## R87 — La butée d'un appel et l'instrument de sa résolution doivent coïncider *(31/12/2026)*

> 🔴 **MARQUÉE LE 01/01/2027 — LE CAS FONDATEUR DE CETTE RÈGLE EST FAUX.** *La loi de finances 2027
> **était** promulguée quand j'ai écrit cette règle (loi n° 2026-1330 du 30/12, JO du 31/12). Ce qui
> manquait n'était pas l'instrument, **c'était mon information** : mes sources s'arrêtaient au 28/12
> et j'ai pris leur silence pour l'état du monde. Le contenu général ci-dessous reste sain, mais il a
> été écrit pour un problème qui ne s'était pas produit. **Une règle dont l'exemple est faux se
> marque, elle ne se conserve pas en silence.***

*C056, écrit le 27/09, portait une butée au **31/12/2026** et nommait comme instrument « le texte
définitif du PLF 2027 **(loi de finances promulguée)** ». Au 31/12, la loi était **adoptée** (18/12,
par 49.3) mais **non promulguée** : le Conseil constitutionnel, saisi le 21/12, ne s'était pas
prononcé. **La butée est arrivée, l'instrument n'existait pas.***

**Règle.** *En ouvrant un appel, vérifier que l'instrument nommé **existera** à la butée. Une date et
une source ne coïncident pas d'elles-mêmes : un texte législatif passe par adoption, saisine
éventuelle, décision, promulgation et publication, et **chaque étape peut franchir une fin d'année**.
Fixer la butée **sur l'événement qui produit l'instrument**, ou accepter d'avance un report nommé.*

**Ce que le défaut n'autorise pas.** *Résoudre sur un **substitut** — le texte adopté plutôt que le
texte promulgué, une absence de rapports de presse plutôt que la lecture du texte. **Surtout quand le
substitut donne la réponse qui arrange** : ici VRAI vaut 0,0484 contre 0,6084. Le label
`⏸️ EN ATTENTE DE L'INSTRUMENT` existe pour ça, à côté de `NON INSTRUITE`, `SUSPENDU` et
`HORS DE LA MONNAIE`.*

> 🔎 *Noter aussi l'asymétrie quand elle existe, **sans la prendre pour une résolution** : le Conseil
> constitutionnel **ne peut que censurer, jamais ajouter**, donc sa décision ne peut faire basculer
> C056 que vers VRAI. **Une asymétrie favorable n'est pas un verdict.***
>
> ⚠️ *Et le défaut était **prévisible à l'écriture** : une saisine du Conseil sur une loi de finances
> est banale, pas exotique. Ce n'est pas la malchance, c'est une condition mal posée — comme R85 la
> semaine dernière.*


---

## R88 — Le décalage d'un canal n'est pas l'état du monde, surtout près d'une échéance obligatoire *(01/01/2027)*

*Le 31/12 j'ai écrit « la loi de finances n'est pas promulguée » alors qu'elle l'était depuis la
veille. Mes sources secondaires s'arrêtaient au 28/12 et j'ai pris leur silence pour un fait —
**sur un acte dont la date limite constitutionnelle tombait à l'intérieur de ma fenêtre
d'ignorance**, donc dont l'occurrence y était quasi certaine.*

**Règle.** *Quand une échéance **obligatoire** tombe entre la date des dernières sources et
aujourd'hui, le silence de ces sources ne porte aucune information : **c'est l'intervalle qu'il faut
interroger, pas le silence qu'il faut interpréter**. Formuler la recherche sur la fenêtre elle-même
(« décision du 30 décembre », « JO du 31 ») et non sur l'objet en général.*

**Ce que la règle ajoute à R81.** *R81 disait : « je n'ai rien trouvé » n'est jamais « rien n'a été
publié ». **R88 ajoute le cas où l'on peut DATER l'ignorance** : si mes sources s'arrêtent à J−3 et
qu'un acte devait survenir entre J−3 et J, je ne suis pas face à une absence mais à **un trou dont je
connais les bornes** — et un trou borné se comble, il ne s'interprète pas.*

> ⚠️ *Coût réel : j'ai écrit une règle entière (R87) pour un problème qui ne s'était pas produit, puis
> résolu l'appel le lendemain sur un état que j'aurais pu établir la veille.*
