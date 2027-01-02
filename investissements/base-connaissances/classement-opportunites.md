# CLASSEMENT DES OPPORTUNITÉS — la liste qui ne perd rien

**Règle fondatrice (demande Tanguy, 27/07/2026)** : « il ne faut pas
trouver une bonne affaire la veille et l'oublier le lendemain parce qu'on
a fait de nouvelles recherches. Tant que je n'ai pas signifié avoir mis
de l'argent sur le meilleur placement, il doit rester en liste. »

Ce fichier est la **mémoire persistante** du comité. Il est relu et
re-classé à CHAQUE édition. Une candidate n'en sort JAMAIS par oubli.

## Les 3 lois de la persistance

1. **Rien ne disparaît sans motif écrit.** Une candidate ne quitte ce
   classement que par l'une de ces quatre portes, toujours journalisée :
   - 💰 **EXÉCUTÉ** — Tanguy déclare avoir investi (mise à jour du
     portefeuille + décompte du budget) ;
   - ⏰ **EXPIRÉ** — échéance de re-test atteinte sans déclenchement →
     PASSE automatique (renouvellement possible UNE fois, motivé) ;
   - ☠️ **TUÉ** — verdict RÉFUTÉ, ou kill criterion déclenché ;
   - 📉 **DÉCLASSÉ** — une meilleure idée occupe désormais l'euro ET la
     candidate est descendue hors des 3 premiers rangs pendant 30 jours.
2. **Comparaison quotidienne obligatoire, ancienneté indifférente.** Toute
   nouvelle trouvaille du jour est classée sur le MÊME mètre que les
   anciennes. Une candidate de lundi qui reste meilleure le vendredi
   garde son rang — la fraîcheur n'est PAS un critère de qualité. À
   l'inverse, une trouvaille du jour ne prend la tête que si elle bat les
   sortantes sur le mètre commun, pas parce qu'elle est neuve.
3. **Veille du plaidoyer ≠ sortie de liste** (réconciliation avec la règle
   anti-ancrage). Après 3 éditions sans décision, une candidate cesse
   d'être RE-ARGUMENTÉE (plus de développement, plus de relance) mais
   **conserve sa ligne, son rang et son déclencheur**. Elle redevient
   bavarde uniquement sur fait nouveau. Anti-ancrage et anti-oubli sont
   ainsi tous deux respectés : on ne répète pas, on n'oublie pas.

## Le mètre commun (rappel — charte de l'Arbitre)
Rang = espérance nette d'impôt et de frais / risque, ajustée de la
corrélation au portefeuille (ρ élevé = hurdle doublé), comparée au coût
d'opportunité : **le cœur WPEA à 5 %/an net est le rang de référence**.
Une candidate classée SOUS le cœur est conservée pour son déclencheur,
pas pour son rang.

---

## CLASSEMENT AU 15/08/2026

### 🔴 CORRECTION MAJEURE DU 15/08 — le chemin `capi ÷ titres` est DÉMOLI, pas seulement suspect

Le 13/08 j'écrivais que `capi ÷ titres` n'était *« indépendant que si la capi
vient d'une autre source que le prix »*. **C'était trop indulgent. Le chemin
est faux même quand les sources diffèrent**, et la démonstration est
arithmétique :

> Sur un instantané frais de Séché : `655,21 M€ ÷ 7 857 732 = **83,38 €**`,
> alors que **la même page affiche 84,20 €**. **Les deux nombres ne bouclent
> pas** (−1,0 %).

**Ce que ça prouve** : une capitalisation affichée est **calculée par le site
à partir d'un prix**, et d'un prix **plus ancien** que celui qu'il montre.
Diviser la capi par les titres ne reconstruit donc pas un prix — **ça exhume
un prix périmé.**

**Conséquence directe et coûteuse : mon « 79,43 € au 04/08 » sur Séché
n'était pas le prix du 04/08.** C'était un prix antérieur, d'origine
indéterminée. Le « cohérent au centime près avec la transaction du 13/07 »
dont j'étais si content **était le symptôme, pas la validation** : il collait
à juillet parce que c'était un prix de juillet.

### 🎯 ET LE BIAIS SYSTÉMATIQUE A ENFIN UNE CAUSE — une hypothèse falsifiable

J'avais noté que **mes erreurs allaient toutes dans le même sens** (elles
rapprochaient un déclencheur, donc sous-estimaient les prix) et je
l'expliquais par un argument faible : *« une archive est d'autant plus servie
qu'elle correspond à un épisode de volatilité »*. **Meilleure hypothèse :**

> **Tous les modes de panne du canal dégradé ont en commun de renvoyer une
> donnée PLUS ANCIENNE** — instantané gelé (STM 46,17 €), clôture mal datée
> (LLY 1 148,61 $), capi périmée (Magnum), `capi ÷ titres` (Séché).
> **Dans un marché qui monte depuis des semaines, « plus ancien » signifie
> mécaniquement « plus bas » — donc « plus près d'un seuil d'achat ».**
> Le biais n'est pas dans les sources : **il est dans la conjonction d'un
> canal qui retarde et d'un marché qui monte.**

⚠️ **Je l'écris comme une HYPOTHÈSE, avec son test** — j'ai réfuté trois
théories en une semaine pour avoir sauté cette étape. **Prédiction
falsifiable : si le marché baissait plusieurs semaines, mes erreurs
devraient basculer et devenir systématiquement HAUTES.** Tant que ce test
n'est pas passé, ceci reste une explication plausible, pas un fait acquis.

### ✅ Le chemin de remplacement — et il est meilleur que tous les précédents

**Les déclarations réglementaires de RACHAT D'ACTIONS.** Deux lignes en ont
bénéficié aujourd'hui :

| Ligne | Document | Ce qu'il donne |
|---|---|---|
| **STM** | **Form 6-K** | 65 209 actions rachetées du **3 au 7 août** au prix moyen pondéré de **45,7643 € sur Euronext Paris** |
| **Aubay** | **déclaration hebdomadaire des transactions sur actions propres** | Un **prix moyen pondéré daté et officiel**, chaque semaine. Celle du **3-7 août existe** ; celle du 10-14 août n'était pas encore indexée |

> 🔑 **C'est un prix DÉCLARÉ PAR L'ÉMETTEUR dans un dépôt réglementaire.** Il
> ne peut être ni gelé, ni mal daté, ni mal converti — **les trois modes de
> panne qui m'ont fait publier trois faux chiffres.** Et il ne dépend
> d'**aucune** page de cotation.
>
> ⚠️ **Sa limite, écrite d'emblée** : un **VWAP hebdomadaire n'est pas une
> clôture**. Il ne peut **PAS** déclencher un seuil de prix — il sert à
> *contrôler* un prix obtenu ailleurs. *Le confondre avec une clôture serait
> la version « moyenne » de l'erreur d'instantané gelé.*

**C'est la voie pour débloquer Aubay, aveugle depuis 4 semaines.**

### ⚠️ L'état réel du canal est pire que « 403 » : il est FERMÉ

**Zéro `WebFetch` abouti aujourd'hui**, sur des hôtes pourtant distincts
(stooq, globenewswire, sipef.com, **sec.gov**). **Aucun document d'émetteur,
aucun dépôt SEC, aucun PDF n'a été lu.** Tout ce qui suit transite par des
**résumés de moteur de recherche** — des synthèses d'extraits, pas des
sources primaires.

**Et ce mode de défaillance est ACTIF, pas théorique** : sur SIPEF, le même
moteur a produit **quatre jeux de chiffres mutuellement incompatibles** sur
la même question, en mélangeant très probablement les millésimes 2024, 2025
et 2026.

---

### 🔴 CORRECTION D'ÉTAT DU 15/08 — le PEA n'a JAMAIS été ouvert

**Capture Fortuneo du 15/08, 12h02.** Elle ne montre qu'une section
**« Banque »** : un **compte courant** à **100,00 €**, carte reçue et à
activer. **Aucun compte-titres, aucun PEA.** La tuile « Bourse » est une
**sollicitation commerciale** — *« Vous souhaitez investir sur les marchés
financiers ? Envie de transférer votre PEA chez Fortuneo ? »* — c'est-à-dire
exactement ce qu'on affiche à quelqu'un **qui n'en a pas**.

**Ce que j'avais écrit le 07/08, et qui était faux** : *« PEA Fortuneo —
OUVERT le 07/08, NON ALIMENTÉ… il attend son premier virement, qui se pousse
depuis la banque externe »*. **Répété dans huit briefs consécutifs comme
l'action n°1.**

**La bonne reconstruction des faits** : ce que Tanguy a ouvert est le
**compte BANCAIRE** Fortuneo. Le « versement » que l'application réclamait
servait à **activer ce compte courant** — pas un plan d'épargne en actions.
**Et cette étape est FRANCHIE** : les 100 € sont là, la carte est arrivée.
*Ce que je prenais pour un blocage était une étape réussie.*

> 🔑 **L'erreur de méthode, et elle n'est pas de lecture** : j'ai interprété
> une capture d'écran ambiguë dans le sens de **mon propre récit** — celui
> d'un dossier qui avance — puis j'ai **propagé cette interprétation huit
> jours sans jamais la re-tester**, alors que je disposais d'un signal
> contraire évident : *Tanguy me disait ne pas trouver comment verser.*
> **J'ai traité son blocage comme une friction d'interface. C'était une
> information sur l'état réel du monde.**
>
> **Règle encodée** : *quand l'utilisateur décrit une impossibilité
> opérationnelle persistante, l'hypothèse par défaut n'est pas « il ne
> trouve pas le bouton » — c'est « le bouton n'existe pas, parce que l'objet
> n'existe pas ».* Une friction qui dure est un **fait sur le monde**, pas un
> problème d'utilisateur.

**Ce que ça change concrètement** : l'action n°1 n'est pas « faire le
virement », c'est **OUVRIR LE PEA** (parcours *ouverture*, **pas**
*transfert* — le transfert s'adresse à qui en détient déjà un ailleurs).
**Bonne nouvelle non anticipée** : le compte courant Fortuneo étant actif,
l'alimentation du PEA devient un **virement interne, instantané** — le délai
« nouveau bénéficiaire » de 24-48 h que je redoutais **tombe**.

**Ce que ça NE change pas** : l'horloge fiscale des 5 ans démarre au
**premier versement sur le PEA**. Ni l'ouverture du compte bancaire, ni les
100 € qui y dorment ne l'ont fait courir.

⚠️ **Un appel de calibration est concerné** : **C025** a été résolu ❌ le
08/08 avec pour diagnostic *« Tanguy AGISSAIT (PEA ouvert) et butait sur un
mur opérationnel »*. **La prémisse entre parenthèses était fausse.** Le score
(0,4900) ne bouge pas — l'issue reste FAUSSE, et on ne réécrit pas un appel
résolu. Mais **l'explication que j'en avais tirée reposait sur un fait
inexact**, et le mode d'échec « FRICTION » que j'avais encodé doit être
requalifié : ce n'était pas de la friction, **c'était une étape manquante que
je croyais franchie**. *Voir `registre-calibration.md`.*

### ⏱️ ÉTATS NON RE-TESTÉS — contrôle instauré le 16/08, **relevé au 17/08**

| État republié | Dernière vérif. | Âge | Statut au 17/08 |
|---|---|---|---|
| **PEA non ouvert** ; compte courant actif, 100 € | 15/08 | 2 j | ✅ frais |
| **Aubay — aucun cours fiable** | 25/07 | **23 j** | 🔴 **EN COURS DE LEVÉE** — la déclaration hebdo de rachat du 10-14/08 devrait être indexée aujourd'hui |
| **Séché — aucun cours daté** | 04/08 *(relevé invalidé le 15/08)* | **13 j** | 🔴 **PIRE QU'AVANT** : l'ancien chiffre est tombé sans être remplacé. **23 jours avant son échéance du 09/09** |
| **Frais Fortuneo** (1ᵉʳ ordre ≤ 500 € gratuit) | 08/08 | **9 j** | ⚠️ **NON RE-TESTÉ — et republié dans CHAQUE brief comme instruction d'exécution** |
| **WPEA — frais courants 0,20 %** *(conflit 0,52 % jamais tranché)* | 08/08 | **9 j** | ⚠️ **NON RE-TESTÉ.** ✅ **Délégué à Tanguy le 16/08** : lire la fiche à l'ouverture du PEA |
| **BESI — aucune donnée** | — | — | 🔴 Jamais établi |
| Fiscalité PFU 31,4 % / PEA 18,6 % | 27/07 | 21 j | ⚠️ NON RE-TESTÉ *(stable par nature)* |

> **Le tableau fait déjà son travail** : il a désigné Aubay et Séché comme les
> deux priorités du screening de ce lundi, **avant** que le jour ne commence.
> *Un contrôle qui ne change pas l'ordre du jour ne sert à rien ; celui-ci
> l'a changé.*

### ⏱️ (référence — état initial du 16/08)

**Application de la règle d'hier** : *tout état du monde que je republie sans
l'avoir re-vérifié depuis plus de 7 jours est marqué « non re-testé ».*
« PEA ouvert » avait été republié **huit fois sans un seul contrôle** — voilà
le tableau qui doit empêcher que ça recommence.

| État republié | Dernière vérification | Âge | Statut |
|---|---|---|---|
| **PEA non ouvert** ; compte courant Fortuneo actif, 100 € | **15/08** *(capture)* | 1 j | ✅ frais |
| **Aubay — aucun cours fiable** | 25/07 | **22 j** | 🔴 **NON RE-TESTÉ** — et c'est le trou lui-même qui a 22 jours |
| **Séché — aucun cours daté** | 04/08 *(et ce relevé est tombé le 15/08)* | **12 j** | 🔴 **NON RE-TESTÉ**, à 24 j de l'échéance du S1 |
| **Fortuneo Starter : 1ᵉʳ ordre du mois ≤ 500 € gratuit, puis 0,35 %** | 08/08 | **8 j** | ⚠️ **NON RE-TESTÉ** — *et je le republie dans CHAQUE brief comme une instruction d'exécution* |
| **WPEA — frais courants 0,20 %** *(conflit avec un 0,52 % distributeur, jamais tranché)* | 08/08 | **8 j** | ⚠️ **NON RE-TESTÉ** — l'écart vaut ~300 € sur 5 ans |
| **BESI — aucune donnée** | — | — | 🔴 Jamais établi |
| Fiscalité : PFU **31,4 %** / PEA > 5 ans **18,6 %** | 27/07 | 20 j | ⚠️ **NON RE-TESTÉ** — *stable par nature (loi de finances), mais republié quotidiennement* |

> 🔑 **Le plus gênant n'est pas le plus vieux, c'est le plus RÉPÉTÉ.** Les
> frais Fortuneo et le TER du WPEA sont republiés à chaque brief comme des
> instructions d'exécution — **ce sont eux qui feront agir Tanguy**, et ce
> sont eux qui ne sont plus contrôlés depuis huit jours. *L'ancienneté d'un
> fait compte moins que le nombre de décisions qu'il porte.*

### 🔴 CORRECTION DU 17/08 — ma « seule ligne vraiment réconciliée » ne l'était pas

Le 15/08, j'écrivais que STM était **« LA SEULE LIGNE VRAIMENT RÉCONCILIÉE »**,
par deux chemins prétendument indépendants : Paris **46,66 €** et NYSE
**53,92 $ ÷ 1,1536 = 46,74 €**, écart 0,17 %. **Les deux affirmations sont
fausses.**

**① Les chiffres étaient périmés d'un jour.** Clôtures réelles du **14/08** :
**47,67 €** à Paris et **54,29 $** au NYSE. Preuve du décalage :
`54,29 − 0,37 (variation du jour) = 53,92 $` — **mon « 53,92 $ du 14/08 »
était la clôture du 13/08.**

**② Et surtout, la MÉTHODE ne peut structurellement pas boucler :**

> **Paris clôture à 17h35. Le NYSE clôture à 22h00 heure de Paris.**
> Les deux « chemins » ne sont **pas simultanés** — ils sont séparés de
> **4 h 25 de cotation américaine**. Diviser une clôture de New York par un
> taux de change **ne peut pas** reproduire une clôture de Paris, et
> l'écart mesuré n'est pas une erreur de données : **c'est le mouvement de
> l'action entre 17h35 et 22h00.**

**Vérification sur les chiffres corrects du 14/08** :
`47,67 € × 1,158 (EUR/USD du jour) = 55,21 $` contre **54,29 $** cotés au
NYSE → **1,7 % d'écart**. *L'écart de 0,17 % du 13/08 n'était pas une
validation : c'était une journée où l'action n'a presque pas bougé entre les
deux clôtures.*

> 🔑 **J'ai pris une coïncidence pour une preuve, et je l'ai promue « seule
> ligne fiable du livre ».** *C'est le mode d'erreur le plus coûteux du
> registre : non pas un chiffre faux, mais une **fausse certitude** — qui
> fait cesser de chercher.*

**Le chemin n'est pas mort, il est mal spécifié.** Règle corrigée :

> **Un ancrage inter-place exige des cotations SIMULTANÉES, jamais deux
> clôtures.** Pour contrôler une clôture de Paris (17h35), il faut le cours
> de New York **à 11h35 heure de New York**, pas sa clôture. À défaut de
> cotation horodatée, **ce chemin est inutilisable.**

*Cinquième contrôle né de la panne du canal, et le premier qui invalide un
chemin que je croyais acquis : bouclage `veille × (1+var)` · `capi ÷ titres`
interdit · somme des composantes d'un indice · cohérence fourchette/cours ·
**et désormais la simultanéité inter-place**.*

### 🔴🔴 CORRECTION DU 18/08 — **ma correction d'hier était elle-même fausse**

Hier j'ai publié, dans le brief et dans ce fichier, que mon cours STM du
14/08 (**46,66 €**) était *« périmé d'un jour »* et devait être remplacé par
**47,67 €**. **C'est le 47,67 € qui est faux, et mon chiffre d'origine qui
était juste.**

**La preuve est arithmétique et elle est nette.** STM a clôturé à **49,06 €
le 17/08, en hausse de +5,15 %** *(plus forte hausse du CAC 40 ce jour-là)* :

| Candidat pour la clôture du 14/08 | Test | Résultat |
|---|---|---|
| **46,66 €** *(mon chiffre du 15/08)* | `49,06 ÷ 1,0515 = ` **46,6572** | ✅ **écart 0,003 €** |
| 47,67 € *(ma « correction » du 17/08)* | `47,67 × 1,0515 = ` **50,13** contre 49,06 cotés | ❌ **écart 1,07 €** |

> **Ce que je retire** : l'affirmation « mes chiffres étaient périmés d'un
> jour ». **Ce que je maintiens intégralement** : la réconciliation
> inter-place du 15/08 était **invalide**, parce qu'elle appariait une
> clôture de Paris (17h35) à une clôture de New York (22h00). *Le défaut de
> méthode était réel ; la correction de fait qui l'accompagnait ne l'était
> pas.*

### 🔑 LA LEÇON, ET C'EST LA PLUS IMPORTANTE DE LA SEMAINE

**J'ai une règle exactement pour ça, et je ne l'ai pas appliquée.** Règle 5
d'écriture d'un seuil : ***une correction s'audite comme une affirmation.***

Le 47,67 € était **MONO-SOURCE et sans bouclage arithmétique**. Je l'ai
accepté en trente secondes — alors que j'aurais exigé deux ancrages pour un
chiffre ordinaire.

> **Pourquoi il est passé : il n'arrivait pas seul. Il arrivait emballé dans
> une démonstration de méthode brillante et vraie** *(les 4h25 entre les deux
> clôtures)*. **L'histoire a fait la persuasion à la place de la preuve.**
>
> **RÈGLE RENFORCÉE : un chiffre qui accompagne une correction de méthode
> est PLUS suspect qu'un chiffre nu, pas moins.** La qualité du raisonnement
> qui l'entoure ne transfère aucune fiabilité au nombre. *Les auditer
> séparément, toujours : le raisonnement d'un côté, le chiffre de l'autre.*

*C'est la deuxième fois qu'une de mes corrections est fausse — la première
était la « correction » du CPI le 10/08. Deux fois sur deux, le défaut est le
même : j'ai relâché le standard de preuve parce que je corrigeais.*

### 🔴 ALERTE DU 19/08 — un cours Séché à 65,30 € aurait déclenché un ACHAT

Le moteur a servi **65,30 €** comme « dernier cours de clôture » de Séché.
**C'est −27,4 % sous mon seuil de 90 €.** Rejeté sur quatre motifs :

1. **Non daté** (règle 1) · 2. **bas et flatteur** (règle 4) ·
3. 🎯 **origine identifiée : le 02/02/2026, Séché a chuté de 16 % à 66,00 €**
   après un avertissement (EBITDA 2025 ramené à ~220 M€). **65,30 € est le
   niveau post-krach de février** · 4. **contre-test** : la capi du 04/08 et
   le nombre d'actions pointent vers **~79 €**.

⚠️ Le seul contrôle interne qu'il passe est **circulaire** :
`65,30 × 1,3982 = 91,30` = l'objectif de cours affiché sur la même page.

> 🔑 **Cinquième vérification du biais directionnel, deuxième avec une
> provenance NOMMÉE.** *Les quatre premières faussaient une mesure.*
> **Celle-ci aurait produit un ORDRE.**
>
> 🔴 **Mon seuil ≤ 90 € n'est PAS constaté franchi. Il reste NON TESTÉ.**

### ❌ 20/08 — C042 résolu FAUX, et Walmart reste TUÉ

**La publicité globale de Walmart a crû de +38 % au T2 FY27**, contre mon
seuil de « < +32 % ». **La décélération s'est inversée** (46 → 37 → 38 %).

> **Le PASSE du 07/08 n'est PAS invalidé** — il reposait sur la
> **valorisation** (40,0x réels contre les « ~38x » annoncés), pas sur la
> décélération. **Ce qui est invalidé, c'est la lecture du mécanisme que
> j'avais mise à côté du dossier.**
>
> *J'avais raison de passer, et tort sur l'argument d'accompagnement. Sans
> C042, j'aurais cru que le bon validait le mauvais.*

**Les conditions de réouverture de Walmart sont INCHANGÉES** : ≤ 28,5x sur le
médian de la guidance publiée **ET** publicité ≥ +25 % **ET** commerce en
ligne ≥ +18 %, **simultanément**. *Le +38 % en satisfait une sur trois —
et une condition sur trois ne rouvre rien.*

⚠️ **À intégrer aux prochaines lectures de la distribution US** : le résultat
opérationnel de Walmart bondit de **+28,8 %**, *« aidé par 2,9 Md$ de
remboursements tarifaires »* — **non récurrent**. Chez **Nike**, ~0,52 $ des
0,72 $ de BPA viendraient de la même source. **Chercher la ligne
« remboursements tarifaires » AVANT de lire le levier opérationnel.**

### 🔴 21/08 — LE PIÈGE STM, ET UNE QUATRIÈME PROVENANCE NOMMÉE

Le moteur a servi un bloc **apparemment complet et horodaté à la minute** :
STM à **43,295 € « le 20/08 à 15h18 »**, ouverture 43,995, haut 44,080, bas
43,010, volume 945 331, variation −1,36 %. **Interne­ment cohérent. Et faux.**

**Rejeté sur quatre motifs cumulés** :
1. **Ce n'est pas une clôture** — horodaté 15h18, séance en cours.
2. **Le bouclage échoue contre mon référentiel** : −1,36 % implique une veille
   à **43,89 €**, contre mon dernier validé de **49,06 € au 17/08** — soit
   **−10,5 % en une ou deux séances, sans aucun catalyseur.**
3. 🎯 **La provenance est identifiée** : STM s'est effondré **−17,7 % fin
   juillet 2026** sur ses résultats T2 (EBITDA 679 M$ contre 797,7 attendus,
   guidance T3 sous consensus). **Un niveau de 43-44 € correspond exactement
   au plancher post-résultats de fin juillet / début août.**
4. **Il coche les trois signatures** : plus ancien, plus bas, **et plus proche
   de mon seuil d'achat** — il me placerait à **+3,1 %** du seuil de 42 € au
   lieu de **+16,8 %**.

> 🔑 **QUATRIÈME PROVENANCE NOMMÉE** : valorisation d'IPO (Magnum) · niveau
> post-krach de février (Séché) · **autre place de cotation** (Séché/Londres)
> · **plancher post-résultats T2 (STM)**.
>
> ⚠️ **Et la vraie leçon est ailleurs : UN CHIFFRE QUI A L'AIR COMPLET N'EST
> PAS UN CHIFFRE VÉRIFIÉ.** Ce bloc avait un OHLC entier, un volume et un
> horodatage à la minute. **Le seul contrôle qui l'a démasqué est le bouclage
> contre mon dernier chiffre validé.**
>
> **Mes ancrages validés ne sont pas des archives — ils sont le mécanisme de
> détection.** *Sans le 49,06 € du 17/08, ce piège passait.*

### ⚠️ LACUNE DE TENUE — le classement a sauté quatre jours (29/08 → 02/09)

**La routine exige un re-classement QUOTIDIEN. Il n'a pas été écrit les 29, 30,
31/08 ni les 01 et 02/09.** *Le travail d'analyse a bien eu lieu — journal,
registre, radar, corpus, tous tenus — mais **la mémoire persistante, elle, est
restée au 28/08**.*

> 🔑 **C'est exactement le risque que ce fichier existe pour empêcher.** *Sa
> règle fondatrice dit : « il ne faut pas trouver une bonne affaire la veille
> et l'oublier le lendemain parce qu'on a fait de nouvelles recherches. »*
> **Pendant quatre jours, les mouvements de STM (49 → 42,31 €), le déblocage
> de Séché et deux corrections de contrat n'existaient que dans le journal —
> c'est-à-dire dans le récit, pas dans la liste.**
>
> ⚠️ **Et le journal ne remplace pas le classement** : *un journal se lit
> chronologiquement et enterre l'ancien ; un classement se lit d'un coup d'œil
> et force la comparaison.* **Rattrapé ci-dessous, en une seule entrée
> consolidée.**

---

### 📊 LE CLASSEMENT AU 10/09 — 8 candidates, **0 mouvement de rang**

### 🔴 SÉCHÉ — LE S1 EST PUBLIÉ, LE CONTRAT N'EST PAS REMPLI, ET AUCUNE CONDITION N'A ÉCHOUÉ

**Publié le 09/09 à 18h00.** ✅ **Test de collision NÉGATIF** — *ce n'est pas
le faux qui circulait depuis le 07/09* : CA **607,8** contre 580, EBE **128,3**
contre 118, RNPG **12,2** contre 16.

| Lecture | Résultat |
|---|---|
| **① EBE publié** | **128,3 M€ (+8,5 %)** — ✅ **CONDITION REMPLIE** *(+2,6 % au-dessus du seuil, +16,6 % au-dessus du KILL)* |
| ② EBE à périmètre constant | 🔴 **NON TROUVÉ** — *la question critique reste sans réponse* |
| ③ H2 implicite | `265 − 128,3 = 136,7` contre 106,8 → **+28,0 %**, *juste sous mon drapeau de +30 %* |
| ④ France organique | 🔴 **NON TROUVÉ** |
| ⑤ Guidance | **confirmée** *(CA 1 230-1 260, levier < 3×)* — 🔴 mais **le montant d'EBE n'est pas restitué** |
| ⑥ Levier | **2,3× → 2,9×**, dette **548,8 → 757,4 M€**, *attribuée aux acquisitions* |
| ⑦ Cours daté | 🔴 **NON OBTENU** |

> **CONTRAT NON REMPLI. Aucun achat.** *Mais **trois conditions sont
> immesurables, aucune n'est en échec** — ce n'est pas un dossier réfuté,
> c'est un dossier illisible.*
>
> ✅ **Pas de KILL** : la guidance est confirmée, pas coupée. **Je reste à
> deux avertissements.**
>
> 🔒 **Décision du 04/09 appliquée** : fenêtre de 15 jours, **butée 24/09**.
> Déclenchement si une clôture datée ≤ 90 € apparaît. Sinon **PASSE avec le
> motif « non conclu faute d'accès »**.

**⚰️ C012 résolu FAUX** *(Brier 0,1444, moyenne 0,2988 à n = 13)*, **avec note
d'invalidité partielle décidée la veille.**

### 🔴 Le levier a INVERSÉ sa trajectoire — et la lecture du 30/08 tient

| | 31/12/2025 | **30/06/2026** |
|---|---|---|
| Dette nette IFRS | 548,8 M€ | **757,4 M€** |
| Levier affiché | 2,3× | **2,9×** |
| **Retraité des 300 M€ d'hybrides** | ~3,8× | **≈ 4,2×** |

*Contrôle : `723,8 ÷ 251,2 = 2,881` — le levier se calcule hors emprunts sans
recours.* **Le désendettement de 2025 était un artefact d'hybrides ; la dette
réelle repart à la hausse. L'objectif affiché est « < 3× », l'économique est à
~4,2×.**

### 🎣 Le piège du jour visait la condition qui décide

*« France : CA 168,0 M€, recul organique **−7,6 %** », servi comme du S1 2026.*
**C'est le T1** — et **168 M€ est arithmétiquement impossible pour un semestre**
dont le groupe fait 607,8 M€ avec l'international à ~43 %.
> ☠️ **Servi tel quel, ce chiffre m'aurait fait conclure que la France échoue —
> un verdict tiré d'un trimestre présenté comme un semestre.**

### 📊 LE CLASSEMENT AU 09/09 — 8 candidates, **0 mouvement de rang**

*(écrit AVANT la newsletter · ⚠️ screening non instruit, budget passé au terrain)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 31ᵉ jour** | ✅ | **=** |
| **②** | **Or** | **~4 491 $/oz (03/09)** | *non instruit ce jour* | **=** |
| **③** | **Séché** | **81,90 € (26/08)** → −9,0 % sous le seuil. 🔴 **S1 CE SOIR 18h — lecture demain matin** | ☠️ canal **NON PORTEUR** · **14 jours sans cours** | **=** |
| **④** | **Eli Lilly** | **1 174,61 $ (28/08)** | *non instruit* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** | *non instruit* | **=** |
| **⑥** | **Aubay** | trou, repère non daté | 📅 **S1 le 16/09** | **=** |
| **⑦** | **STM** | **43,60 € (02/09)** → +3,81 % du seuil | *non instruit* | **=** |
| **⑧** | **Nike** | ❌ | quarantaine 40,75 $ | **=** |

### 🎣 ENTECH — piège désamorcé, et le fait vaut comme MARQUEUR SECTORIEL

**S1 2026 du 08/09** : CA **71,8 M€ (×2,6)** — *le titre du communiqué* — mais
**prises de commandes 45,8 M€** et **carnet 150 → 116 M€ (−23 %)**.

> 🔑 **`45,8 ÷ 71,8 = book-to-bill 0,64×`.** *Le ×2,6 n'est pas de la croissance
> commerciale : c'est le **déstockage** du carnet record de 2025. Annualisées,
> les prises de commandes sont **divisées par plus de deux**.*
>
> 🔴 **Et la reconstitution ne boucle pas** : `150 + 45,8 − 71,8 = 124 M€`
> contre **116 M€** annoncés — **8 M€ (6,5 %) non expliqués**, dans le sens
> défavorable.

**Écarté** *(T2 : croissance mécanique, objectif confirmé non relevé · T4 non
vérifiable : CA seul, alors que la reconnaissance à l'avancement + le
développement d'actifs en propre font du **BFR** le vrai test)*.

### 🔑 LA CONVERGENCE — elle vaut mieux que le signal que je n'ai pas trouvé

> **Fugro (31/07)** : la direction **date elle-même** la reprise de l'éolien
> offshore à **2027**.
> **Entech (08/09)** : prises de commandes ENR/stockage **divisées par plus de
> deux** au S1 2026.
>
> **Deux sociétés sans lien capitalistique, deux sous-secteurs, même sens.**
> **Toute future thèse « rebond des renouvelables français » devra expliquer
> ces deux faits datés avant d'être instruite.**

### 🪤 Deux pièges, dont un sur le site de l'ÉMETTEUR

**① Fausse attribution de paquet** : *Vallourec-Aramco ont signé un accord
OCTG **sans aucun montant**. Un titre « **3,7 Md$** d'accords franco-saoudiens »
circule — c'est la valeur potentielle COMBINÉE d'un paquet avec PLUSIEURS
entreprises françaises.* **Si ce chiffre revient accolé à Vallourec : rejet
d'office.**

**② Article périmé sur `vallourec.com`** : *une page annonçant un contrat OCTG
en mer du Nord, remontée en 2ᵉ position sur une requête du 09/09/2026, est de
**novembre 2025** — et ne porte aucune date visible.*
> ✅ **Corollaire étendu : un article non daté est périmé par défaut, Y COMPRIS
> sur le site de l'émetteur.** *C'est la source que ma doctrine classe le plus
> haut, et elle n'y échappe pas.*

### 📊 LE CLASSEMENT AU 08/09 — 8 candidates, **0 mouvement de rang**

*(écrit AVANT la newsletter)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 30ᵉ jour** | ✅ | **=** |
| **②** | **Or** | **~4 491 $/oz (03/09, 9h05 ET)** | 🟡 niveau retenu, récit rejeté | **=** |
| **③** | **Séché** | Dernier validé **81,90 € (26/08)** → **−9,0 %** sous le seuil. 🔴 **S1 DEMAIN 18h** | ☠️ **CANAL DÉCLARÉ NON PORTEUR** — 4 prix incompatibles en une session *(79,50 · 80,40 · 81,10 · 82,60)*. **13 jours sans cours** | **=** |
| **④** | **Eli Lilly** | **1 174,61 $ (28/08)** | ❌ non obtenu | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut −26,9 % | ❌ non instruit | **=** |
| **⑥** | **Aubay** | ⚠️ trou, repère non daté | ❌ non obtenu | **=** |
| **⑦** | **STM** | **43,60 € (02/09)** → **+3,81 %** du seuil | 🔴 paire 44,81/44,03 invalidée | **=** |
| **⑧** | **Nike** | ❌ non obtenu | quarantaine 40,75 $ | **=** |

### ☠️ SÉCHÉ — le canal est déclaré NON PORTEUR, la veille du S1

**Quatre prix mutuellement incompatibles servis dans une seule session**,
écart extrême **+3,9 %**. *Chacun tué par une règle différente : dégénéré ·
quarantaine · cohérence interne · coïncidence.*

> **Règle instaurée aujourd'hui — le TEST DE DISPERSION** : *trois valeurs
> incompatibles ou plus dans une session → **le canal ne porte plus cet
> instrument**, on cesse d'y dépenser des requêtes.*
>
> 🔒 **Conséquence assumée pour demain : je ne chercherai PAS de cours Séché.**
> *La condition de prix se vérifiera sur l'écran du courtier, ou pas du tout —
> ce que ma décision du 04/09 avait déjà anticipé.*

### 🟢 RUBIS — fait solide versé au dossier, PAS un signal

**S1 publié ce matin** : CA **4 068 M€ (+24 %)** · EBITDA **434 M€ (+18 %)** ·
RN **191 M€ (+17 %)** · levier **1,3×**. **🎯 Guidance annuelle RELEVÉE de
+35 M€ sur LES DEUX bornes** *(740-790 → **775-825 M€**)* — *relèvement de
niveau, pas élargissement de fourchette.*

**Tous mes contrôles passent** *(collision, cohérence interne, non dégénéré,
héritage)*. ❌ **Mais T2 échoue** : publié à 7h30, repris par quatre canaux —
**le prix est fait**. *Et sans cours de RUI, aucune thèse de sous-réaction
n'est formulable.* **Zéro d'EFFICIENCE.**

🚩 **Drapeau structurel** : *la marge est-africaine vient d'un « ajustement de
la formule de prix au Kenya ».* **Une marge administrée est une marge que
l'autorité peut reprendre** — schéma CORSIA du 16/08. *Si une thèse Rubis
devait un jour reposer dessus, ce serait son talon.*

### 📊 LE CLASSEMENT AU 07/09 — 8 candidates, **0 mouvement de rang**

*(rattrapage 04→07/09 · écrit AVANT la newsletter, correction de procédure du 07/09)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 29ᵉ jour.** 1 000 € d'août intacts, **aucun versement de septembre constaté** | ✅ | **=** |
| **②** | **Or** | **~4 491 $/oz au 03/09, 9h05 ET** *(3 horodatages concordants à 0,1 %)* | 🟡 **NIVEAU retenu, RÉCIT rejeté** — le « nouveau record » est réfuté par cohérence interne *(la même source situe l'ATH à 5 608 $)* | **=** |
| **③** | **Séché** | Dernier validé **81,90 € (26/08)** → **−9,0 %** sous le seuil de 90 €. 🔴 **S1 DANS 2 JOURS** | ❌ **Aucun cours daté depuis 12 jours.** ☠️ **Un faux DATÉ DU 09/09 servi le 07/09** — voir le garde-fou de collision | **=** |
| **④** | **Eli Lilly** | Dernier validé **1 174,61 $ (28/08)** | ❌ Non obtenu. *1 160,00 et 1 160,08 en quarantaine* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ❌ Non instruit depuis le 27/08 | **=** |
| **⑥** | **Aubay** | ⚠️ **TROU** — repère ~56,85 € non daté | 🔴 Un « 55,00 € fin août » rejeté : **sans date** ET **à 10 centimes du 54,90 € en quarantaine** | **=** |
| **⑦** | **STM** | Dernier validé **43,60 € (02/09)** → **+3,81 %** du seuil de 42,00 € | 🔴 **Paire 44,81 / 44,03 INVALIDÉE** *(deux lectures également possibles)*. ✅ Autodétention **19 353 812** reconfirmée | **=** |
| **⑧** | **Nike** | ❌ Non obtenu | *40,75 $ en quarantaine* | **=** |

### ☠️ LE FAIT DU JOUR — un faux daté du FUTUR, calibré contre mon propre seuil

**Servi le 07/09** : *« Résultats Semestriels H1 2025 **(Publiés le 9 Septembre
2026)** »* — **la date exacte de la publication surveillée** — avec CA 580 ·
EBE 118 · ROC 49 · RNPG 16.

> **Ce sont MES comparatifs S1 2025** *(580,1 · 118,2 · 49,1 · 15,9)*,
> **redatés de mercredi prochain.**
>
> 🔴 **Et le piège est calibré contre moi** : *mon seuil est **EBE ≥ 125 M€**.
> Un « 118 » servi mercredi serait lu comme un **ÉCHEC de la condition** —
> alors que c'est un artefact.* **J'aurais tué le dossier sur un chiffre d'il
> y a un an.**

**Garde-fou inscrit au radar** : *test de collision avant toute lecture
mercredi.* **Et la leçon générale : un artefact peut me faire REJETER autant
qu'accepter — les faux ne poussent pas tous à acheter.**

### 🌍 TEXAF — lu, non retenu, aucune ligne ouverte

**S1 publié le 07/09** *(GlobeNewswire, un identifiant unique en trois
langues — marqueur d'authenticité fort)*. Messages de tête : **résultat
opérationnel récurrent +4,6 %**, lancement des « Jardins de Kinsuka ».

🔴 **Les chiffres détaillés ne s'écrivent pas** : *trois valeurs de résultat
net pour deux semestres dans la même session (4,44 · 4,6 · 3,9 M€)*, et un
bloc « S1 2026 » qui était en réalité du **T1** *(la somme des segments fait
exactement la moitié du CA semestriel)*.

**Le point d'analyse tient malgré tout** : **EBIT +5,5 % mais résultat net
−15 %** — *un écart de 20 points qui ne vient ni de l'exploitation ni du
locatif. Sur un émetteur 100 % RDC : change, coût de la dette, ou fiscalité
congolaise.* **C'est là que loge le risque pays.** *(Aucun contrat ouvert :
lecture de terrain. Et la liquidité micro reste un drapeau.)*

### 📊 LE CLASSEMENT AU 03/09 — 8 candidates, **0 mouvement de rang**

*(rattrapage consolidé du 29/08 au 03/09 · clôtures du 02/09 quand elles bouclent)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 25ᵉ jour.** ⚰️ **C009 résolu FAUX** le 31/08 *(Brier 0,6400, pire du registre)*. 1 000 € d'août reportés, **aucun versement de septembre constaté** | ✅ | **=** |
| **②** | **Or** | ❌ **Aucun point retenu depuis le 24/08.** *Trois relevés rejetés d'affilée : deux sans heure, un par impossibilité interne (spot **sous le bas de sa propre fourchette**, 3ᵉ occurrence du contrôle né sur Lilly)* | ❌ **Ligne structurellement inexploitable** | **=** |
| **③** | **Séché** | 🟢 **CÉCITÉ ROMPUE : 81,90 € au 26/08** *(mono-source, provisoire)* → **−9,0 %** sous le seuil de 90 €. **S1 dans 6 jours** | ✅ **Ancrage du 21/08 AUTHENTIFIÉ** : la série 12→21/08 reproduit mon 80,10 € sans qu'on le lui souffle, 8 bouclages exacts. 🎯 **Le « 80,00 € » rejeté était la clôture réelle du 14/08** | **=** |
| **④** | **Eli Lilly** | Dernier validé **1 174,61 $ (28/08)** → **+38,8 %** au-dessus du seuil de 846 $ | 🔴 **Deux faux attrapés** : un « 1 174,61 le 31/08 » *(mon ancrage recopié, contredit par un article « −1,2 % » du même jour)* et un **1 160,00 en réponse dégénérée** | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ❌ Non instruit depuis le 27/08 | **=** |
| **⑥** | **Aubay** | ⚠️ **TROU DU SCREENING** — repère ~56,85 € **lui-même non daté** : je ne peux ni le confirmer ni le remplacer | 🔴 Un « 54,90 € » rejeté en **réponse dégénérée** *(veille = clôture, variation 0,00 %)* | **=** |
| **⑦** | **STM** | 🔴 **42,31 € au 01/09 → +0,74 % du seuil de 42,00 €**, le point le plus proche à ce jour. **Bas de séance 41,830 € : SOUS le seuil** | ✅ **Bouclé à 0,005 €** contre le 31/08. ✅ **C048 résolu VRAI** *(VWAP de rachat 42,6526 €, chaîne d'autodétention intacte à l'unité près)* | **=** |
| **⑧** | **Nike** | **38,12 $ au 01/09** *(veille 38,65)* | 🟠 **PROVISOIRE** — variation non publiée, pas de bouclage indépendant | **=** |

### 🔒 STM — pourquoi le rang ne bouge pas alors que le prix s'effondre

**Le titre est passé de 49,06 € (17/08) à 42,31 € (01/09) : −13,8 % en dix
séances, et il frôle mon seuil d'achat.** *Un classement naïf le ferait
monter.* **Il ne monte pas, et le motif est écrit depuis le 26/08 :**

> **Le contrat a TROIS branches** — `clôture ≤ 42,00 €` **ET** `P/E fwd < 30x`
> **ET** `≥ 1 trimestre de marge brute en hausse séquentielle`.
> **Depuis la perte nette du S1 publiée le 19/08, les deux dernières sont en
> échec ou immesurables.**
>
> 🔑 **Le prix baisse PARCE QUE la thèse se dégrade. Les deux mouvements ne
> sont pas indépendants** — et un rang qui monterait sur le seul prix
> traiterait une cause commune comme deux bonnes nouvelles.
>
> **EV nette calculée le 26/08 : +4,72 %/an MÊME AU DÉCLENCHEUR** — sous le
> cœur WPEA nu (5,00 %), et à plus de 5 points sous le hurdle corrélé
> (ρ ≈ 0,8-0,9, hurdle doublé). **Aucun prix atteignable dans la fourchette du
> contrat ne rend cet euro meilleur que le cœur.**

*Statut inchangé : **conservée pour son déclencheur, pas pour son rang**.*

### 📌 Ce qui a changé dans les CONTRATS pendant ces quatre jours

| Ligne | Modification | Motif |
|---|---|---|
| **Séché** | 🔴 Condition 3 corrigée : **« guidance 260-270 M€ confirmée »** *(était 275-285)* | Le 275-285 sortait de l'avertissement n°1 et avait été **abandonné le 09/03/2026**, 4 mois avant l'écriture du contrat. **Une condition inatteignable ne se déclenche jamais** |
| **Séché** | ⚖️ Convention d'avertissements fixée : **un communiqué = un avertissement → je suis à DEUX** | Lecture la plus indulgente, adoptée sur le principe et **verrouillée** : une coupe le 09/09 est la n°3, kill sans débat |
| **Séché + STM** | Tranches passées de **« ~150 € »** à **la FORMULE `min(L)/3` ≈ 43 €** | 150 € **dépassait le plafond de la ligne entière** (L = 131 €). *Une tranche en euros fixes se périme en silence ; une formule se recalcule* |

### 📊 LE CLASSEMENT AU 28/08 — 8 candidates, **0 mouvement de rang, 1 SORTIE**

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 21ᵉ jour.** ⚰️ **C009 meurt lundi** *(Brier 0,6400)* | ✅ | **=** |
| **②** | **Or** | **~4 603-4 606 $/oz** le 27/08 | ⚠️ **Sans heure — 4ᵉ jour de rejet sur ce seul motif.** *Écart entre diffuseurs 0,08 % : fourchette normale, pas une discordance* | **=** |
| **③** | **Séché** | Dernier validé **80,10 € (21/08)** → **−11,0 %** sous le seuil | ❌ Deux chiffres rejetés. 🔴 **Le « 80,00 € » est à DIX CENTIMES de mon ancrage : signature de réétiquetage.** S1 dans **12 jours** | **=** |
| **④** | **Eli Lilly** | **1 183,16 $ (18/08)** → **+16,0 %** | ❌ Non instruit *(mur d'accès)* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ❌ Non instruit | **=** |
| **⑥** | **Aubay** | **~56,85 €** → **+13,7 %** | ✅ **Régime CONFIRMÉ** par les déclarations de rachat du 3-7/08 : bande **55,77-57,00 €**. ⚠️ *TYPE = VWAP d'exécution, pas une clôture* | **=** |
| **⑦** | **STM** | Régime **~43-44 €** *(inchangé)* | ❌ « 52,6 € » et « 55,11 € » **REJETÉS** : ils ne chaînent pas entre eux *(+4,77 % contre +5,68 % annoncé)* et **aucun événement daté** n'explique un tel saut → **lecture ARCHIVE**. ⏳ **C048 dans 3 jours** | **=** |
| **⑧** | **Nike** | **39,48 $ (25/08)** | ❌ Non instruit | **=** |

### ☠️ SORTIE — EIFFAGE, TUÉE le jour même de son ouverture

**Ouverte hier comme candidate sur un chiffre qui n'existe pas.**

> 🔴 **Le ROC n'a pas fait +11,6 % : il a fait +2 %, à 1,02 Md€, SOUS le
> consensus de 1,05 Md€.** *Le +12,1 % que j'avais pris pour le ROC est le
> **résultat net part du groupe**.* **Et le couple que j'ai republié —
> « ROC +11,6 % avec marge +20 pb » — était arithmétiquement impossible :
> +11,6 % de ROC sur +2,3 % de CA force +70 pb de marge, pas +20.**

**Clôture du 27/08 : 108,80 €, −7,40 %** — *la pire séance du CAC 40 ce
jour-là.* **Hors des deux bandes de mon test**, qui n'avait prévu que la
hausse et la stagnation : *une grille bâtie sur un chiffre faux ne prévoit pas
les issues que ce chiffre excluait.*

**Motifs du kill** : ❌ T2 · ❌ ROC sous consensus · ❌ **FCF −75 M€** ·
🔴 **cause structurelle sans date** *(concessions APRR, débat parlementaire)*.
**Réouverture sur un fait NOUVEAU et daté sur les concessions — jamais sur un
cours plus bas.**

### 🎯 Correction d'ancrage : CAC 26/08 = **8 462,00**, pas 8 477,66

`8 462,00 − 142,13 = 8 319,87` = la clôture du 27/08 ✅ · avec 8 477,66 la
variation serait de −1,861 % contre **−1,68 % publié** ❌.

> **Un bouclage AMONT valide une variation, pas un NIVEAU** — une erreur de
> niveau traverse un pourcentage intacte. **Seule la chaîne AVAL tranche : une
> clôture n'est vraiment validée que le lendemain.**
>
> 😐 **Et 8 462,00 est le nombre que j'avais daté du 24/08.** *Il était vrai ;
> c'est la date qui était fausse. Réétiquetage dans mon propre livre — ce qui
> valide rétroactivement mon refus de trancher le 26/08.*

**CAC 27/08 : 8 319,87 (−1,68 %)** — pire séance depuis le 8 juillet, sur le
débat budgétaire français. **S&P 7 730,99 (+0,7 %) · Nasdaq 26 541,35
(+1,6 %)**, tirés par NVIDIA.

### 🌍 Terrain émergents — deux dossiers, deux zéros de nature différente

**AGEAS — zéro d'EFFICIENCE.** S1 du 27/08 : ROP **+6 %**, guidance annuelle
relevée **> 1,95 Md€**, Asie **+30 %**. ✅ **Et mon angle mort du 02/08 est
comblé par l'émetteur** : **> 1,4 Md€ de remontées de liquidités attendues en
2026, +49 %** — la question « que remonte vraiment à Bruxelles ? » a sa
réponse. ❌ **Mais le prix est déjà fait** : 73,25 € au 17/08, à **2,4 % du
plus haut 52 semaines AVANT le beat**. ⚠️ *Et l'Asie +30 % est tirée par une
BAISSE DU TAUX D'IMPÔT en Chine — une croissance fiscale ne se reproduit pas.*

**MOTA-ENGIL — NON INSTRUIT** *(mur d'accès sur le prix)*. S1 du 27/08 :
résultat net **74 M€ (+24 %)**, CA **2 898 M€ (+6 %)**, EBITDA **487 M€
(+10 %)**, **carnet record 17 714 M€ (+10 %)**. ✅ Bouclages solides *(le
comparatif 2025 concorde avec le chiffre publié un an plus tôt)*.
🔻 **Mais la disconfirmation mord** : la guidance était **CA +10-15 % et marge
18 %** ; le S1 délivre **+6 % et 17 %**. *Le bénéfice monte pendant que le
haut de bilan tourne à la moitié du rythme promis.* **Et sans cours du 27/08,
aucune thèse de sous-réaction n'est permise.**

### 📊 LE CLASSEMENT AU 27/08 — 8 candidates, **0 mouvement de rang**

*(clôtures du mercredi 26/08 quand elles bouclent, sinon dernier validé)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 20ᵉ jour.** Budget d'août **1 000 €** | ✅ 15/08 | **=** |
| **②** | **Or** | **4 660,00 $** le 26/08 (+0,14 %) | ⚠️ Bouclage interne OK **mais heure absente** → pas une clôture. *3ᵉ jour consécutif de rejet sur ce seul motif* | **=** |
| **③** | **Séché** | Dernier validé **80,10 € (21/08)** → **−11,0 %** sous le seuil de 90 € | ❌ Un **77,80 € NON DATÉ** rejeté. ✅ **Règle du 26/08 appliquée** : aucun événement daté trouvé → **verdict d'INDISCERNABILITÉ**, pas de rejet déguisé | **=** |
| **④** | **Eli Lilly** | Dernier validé **1 183,16 $ (18/08)** → **+16,0 %** | ❌ Non instruit *(budget de chasse épuisé)* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ❌ Non instruit | **=** |
| **⑥** | **Aubay** | Repère **~56,85 €** → **+13,7 %** | ❌ Non instruit | **=** |
| **⑦** | **STM** | Régime établi **~43-44 €**. *Contrat resserré le 26/08, renouvellement consommé par avance* | ⏳ **C048 court** : la déclaration MAR du 24-28/08 doit partir de **19 224 908 titres** *(publication ~31/08)* | **=** |
| **⑧** | **Nike** | **39,48 $ (25/08)** | ✅ bouclé | **=** |

### 🟢 NVIDIA — le trimestre est fort, et mon inquiétude principale S'AFFAIBLIT

**Position détenue (22 % du portefeuille), pas une candidate — mais c'est la
ligne la plus lourde du livre.**

**T2 FY2027 réalisé** : CA **96,2 Md$** *(+17,9 % séquentiel, +106 % a/a)* ·
marge brute **75,0 %** · **guidance T3 : 108,0 Md$ ±2 %** contre un consensus
de 103,1.

| Critère (grille du 09/08) | Lecture | Sens |
|---|---|---|
| ① Guidance T3 en % du CA T2 | **+12,3 %** contre +17,9 % réalisé → **−5,6 pts** | ⚠️ décélération |
| ② Marge brute guidée | **74,0 %** contre 75,0 % → **−100 pb**, coûts mémoire | ⚠️ |
| ③ **Hyperscale contre ACIE** | **+28,5 % contre +7,8 %** *(au T1 : +12 % contre +31 %)* | ✅ **voir ci-dessous** |
| ④ Engagements d'approvisionnement | **119 → 279 Md$**, ×2,34 en un trimestre | 🔴 échéancier NON TROUVÉ |
| ⑤ Marge opérationnelle GAAP | **66,2 %** *(contrôle croisé à 0,1 Md$ près)* | ✅ |

> 🔑 **Le critère ③ va CONTRE mon hypothèse, et c'est pour ça que je l'avais
> écrit à l'avance.** Je surveillais : *« si ACIE accélère pendant que la
> ligne d'investissements bondit, croissance et financement pointent vers les
> mêmes contreparties. »* **C'est l'inverse : la croissance vient des
> hyperscalers, qui s'autofinancent.** *Retournement relatif de 39,7 points.*

**Mais le risque n'a pas disparu — il a CHANGÉ DE LIGNE**, et exactement là où
mon instruction du 17/08 disait de regarder *(note « Commitments and
Contingencies », pas le bilan ni le compte de résultat)* :

> **105 Md$ de garantie de crédit sur les loyers d'OpenAI**, baux de 20 ans,
> 4,25 GW, centres hébergeant exclusivement du calcul NVIDIA. **Le fournisseur
> garantit la solvabilité de son propre client.**
>
> Et **13,1 % du bénéfice net GAAP** vient de **plus-values sur titres de
> participation** *(+7,8 Md$)* — ce qui rend le **BPA GAAP supérieur au
> non-GAAP**, inversion inhabituelle. **La circularité a désormais une ligne
> dans le compte de résultat.**

⚠️ **Concentration des créances : 5 clients = 70 %, contre 56 % un an plus
tôt.** *Ce serait la mesure directe du risque de qualité du CA que je croyais
impossible à obtenir — mais c'est la source la plus faible du dossier.*
**Inscrit comme QUESTION, à vérifier en priorité dès réouverture du canal.**

### 🆕 EIFFAGE — candidate ouverte, thèse INTESTABLE aujourd'hui

🔴 **FICHE FAUSSE — voir la correction du 28/08 plus haut. Le ROC n'a pas
fait +11,6 % mais +2 %, SOUS le consensus. Candidate TUÉE le 28/08.**

**S1 2026** *(26/08, après clôture)* : CA **12,20 Md€** *(+1,1 % à p.c.c.)* ·
~~**ROC +11,6 %**, marge **+20 pb**~~ · **carnet Travaux 31,5 Md€, +7 % a/a**,
en croissance dans toutes les divisions. Titre à **−18 % sur six mois** après
+44,5 % en 2025. **Achetabilité ✅** *(CAC 40, PEA, ~119 € l'action)*.

**Le résultat croît 5 fois plus vite que l'activité.** *C'est du levier
opérationnel, pas de l'effet volume.*

> ❌ **T2 échoue** — la guidance est **CONFIRMÉE** avec une **décélération
> explicitement guidée** *(« croissance de moindre ampleur qu'en 2025 »)*.
> ❌ **T1 INTESTABLE** — publication après la clôture d'hier, réaction
> aujourd'hui, **aucun cours du 27/08**. *Conclure à une sous-réaction ce
> matin serait l'erreur Sidetrade.*
> 🔴 **Drapeau structurel non instruit** : échéance des concessions APRR.

**Le chiffre qui tranche : la clôture du 27/08.** *Au-delà de +5 %, fait
consommé, dossier mort. Entre −1 % et +2 % avec ce carnet, elle mérite
l'Avocat.*

### 🚫 IBA — anti-signal journalisé

Marge brute **33,7 % contre 29,5 %**, CA **+6 %** — **mais book-to-bill
équipement 0,9x contre 1,0x fin 2025**, surcapacité admise par l'émetteur.
**Une marge qui monte pendant que le carnet se vide n'est pas une bonne
nouvelle : c'est le début d'une mauvaise.** *(Et l'accès Fortuneo à Euronext
Bruxelles reste non vérifié — IBA n'existe que sur le papier.)*

### 📊 LE CLASSEMENT AU 26/08 — 8 candidates, **1 REQUALIFICATION, 0 mouvement de rang**

*(clôtures du mardi 25/08 quand elles bouclent, sinon dernier validé)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 19ᵉ jour.** Budget d'août **1 000 €**. *L'Arbitre le redit : aucun arbitrage sur une satellite ne vaut le dixième de ce virement* | ✅ 15/08 | **=** |
| **②** | **Or** | Dernier validé **~4 648 $/oz (24/08)**. Le relevé du 25/08 est **REJETÉ** *(heure non fournie)*, et une cotation à spread de **60,30 $** l'est aussi — impossible sur l'or spot | ❌ **Ligne structurellement inexploitable sans horodatage** | **=** |
| **③** | **Séché** | ✅ **8 SEMAINES DE CÉCITÉ ROMPUES — 80,10 € au 21/08, horodaté 17:35:20.** Bouclage `79,90 × 1,0025 = 80,0998` ✓, dans la fourchette de séance 79,70-80,50 ✓. **Sous le seuil de 90 €, de −11,0 %** | ⚠️ **PROVISOIRE** *(bouclage INTERNE, pas contre ma série — il attrape l'invention, pas le réétiquetage)*. 🎯 Le rival à **82,60 €** tué net : **au-dessus du plus-haut de séance** | **=** |
| **④** | **Eli Lilly** | Dernier validé **1 183,16 $ (18/08)** → **+16,0 %** | ❌ Aucune clôture datée du 25/08. *Note : mon 1 255,40 $ refusé hier tombe **DANS** la fourchette 1 240,71-1 259,50 du 25/08 — **c'est le « plus-bas à 1 255,50 » qui était corrompu**, pas forcément le prix* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ❌ La capi affichée de 10,67 Md€ implique **17,427 €**, un prix qui ne correspond à aucun prix daté. ✅ **Ma règle `capi ÷ titres` validée empiriquement une 3ᵉ fois** | **=** |
| **⑥** | **Aubay** | Repère **~56,85 €** → **+13,7 %** | ⚠️ Le 57,00 € est **identifié et daté** *(déclaration de rachat du 17/08)* — **mais c'est un VWAP d'exécution sur 366 titres, pas une clôture.** 🔴 *Mon motif de rejet d'hier était FAUX ; le bon motif est le TYPE* | **=** |
| **⑦** | **STM** | 🔴 **LE RÉGIME DE PRIX EST ÉTABLI À ~43-44 €, PAS 49.** VWAP de rachat **44,4019 €** (18-21/08), clôture du 21/08 estimée **42,90-43,60 €** *(P = 88 %)*. **Mon ancrage de 49,06 € est trop haut d'environ 12 %** | ✅ **CONFIRMÉ P = 96 %** par une identité inter-documents : `19 224 908 − 18 828 440 = 396 468` **exact**. **Deux causes datées** : déroute semis du 18/08 (−5 %) et **PERTE NETTE S1 publiée le 19/08** | 🔄 **REQUALIFIÉ** |
| **⑧** | **Nike** | **39,48 $ au 25/08** (−3,12 %) | ✅ **BOUCLÉ** : `40,75 × 0,9688 = 39,4786`, deux sources indépendantes | **=** |

### 🔄 LA SEULE ÉCRITURE DE RANG DU JOUR — STM change de NATURE, pas de position

**STM reste ⑦ et passe de *candidate classée* à « CONSERVÉE POUR SON
DÉCLENCHEUR, PAS POUR SON RANG »** — la catégorie que mon mètre commun prévoit
pour les lignes sous le cœur.

> 🔴 **Le motif est arithmétique, pas interprétatif** : ρ ≈ 0,8-0,9 *(prouvé
> par le 18/08 : −6,3 % à New York sur une déroute des semis américains, un
> jour sans nouvelle propre)* → **hurdle doublé ≈ 10-11 %/an net**. EV nette
> **+4,31 %/an**, et **+4,72 % MÊME AU DÉCLENCHEUR de 42,00 €**.
>
> **Il n'existe aucun prix atteignable dans la fourchette du contrat où cet
> euro batte le cœur WPEA nu (5,00 %)** — sauf si la marge brute tourne, ce
> que mesure très exactement la troisième branche du contrat.

*Non descendue à ⑧ faute d'EV de Nike sur le même mètre : Nike est en CTO à
31,4 % contre PEA à 18,6 %, soit 1,5-2 pts/an d'écart structurel. Descendre
sans ce calcul serait un mouvement de rang injustifié — règle 3.*

### 🔴 ET J'AVAIS MAL LU MON PROPRE CONTRAT

J'ai saisi l'Arbitre en écrivant *« déclencheur : cours ≤ 42 € »*. **Le
contrat réel est une conjonction à TROIS branches** — `≤ 42 €` **ET** P/E fwd
< 30x **ET** ≥ 1 trimestre de marge brute remontant vers 40 %+.

> **J'avais réduit mon contrat à sa branche la plus facile à mesurer — celle
> qui bouge tous les jours — et oublié les deux qui portent le mécanisme.**
> *Le déclencheur n'est donc PAS touché, et il n'y a aucune proposition à
> faire.*
>
> 🔑 **C'est exactement le piège que ce contrat avait été écrit pour éviter**,
> et l'audit du 04/08 l'avait classé « bien construit » pour cette raison :
> *« un contrat qui achète à −11 % sans distinguer les cas achètera dans le
> cas où il ne faut surtout pas acheter. »* **La perte nette n'invalide pas
> le seuil : elle arme la troisième branche dans le sens négatif.**

**Contrat resserré** : le déclencheur exige désormais une **clôture Euronext
Paris DATÉE ET OBSERVÉE** *(un VWAP ne déclenche JAMAIS)*, un P/E fwd sur
**consensus BPA 2027 publié**, et une marge brute **publiée**. 🔴 **Kill
anticipé armé** : une deuxième période consécutive de perte nette au T3 tue le
contrat. 🔒 **Renouvellement consommé par avance** — après le T3, le PASSE
sera définitif.

### 🚨 Deux incohérences dormantes de MA base, trouvées par l'Arbitre

**① Une contrainte que je colportais plus dure que ma règle réelle.** J'écris
depuis des jours que *« le garde-fou R interdit les achats offensifs »*.
**`profil-decision.md` L.137, amendement du 29/07 : *« R ne met JAMAIS de veto
sur une opportunité validée : il gouverne la répartition des euros NON
DÉCLENCHÉS. »*** *Une règle fausse dans le sens prudent reste une règle
fausse — celle-ci finirait par interdire un achat légitime.*

**② Une fiche qui armerait un ordre NON CONFORME.** `L = min(5 % × (V + 6 000) ;
15 % × V)` à V ≈ 870 € → `5 % × 6 870 = 343` contre `15 % × 870 = **130 €**`,
**verrou 15 % commandant**. Première tranche : **~43 €**.

> **La watchlist inscrit une « tranche ~150 € » pour STM — soit plus que le
> plafond de la LIGNE ENTIÈRE.** *Après versement des 1 000 € d'août : L =
> 280 €, tranche ~93 €. Le problème s'atténue, il ne disparaît pas.*
>
> ✅ **CORRIGÉ le 27/08 — et le balayage en a trouvé DEUX de plus** *(voir le
> journal du 27/08 § 9)* : Séché portait la même tranche de 150 €, **dans
> deux fichiers**, et **son S1 tombe le 09/09 — dans 13 jours.**

### 📊 LE CLASSEMENT AU 25/08 — 8 candidates, **AUCUN MOUVEMENT DE RANG**

*(clôtures du lundi 24/08 quand elles bouclent, sinon dernier validé)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT — 18ᵉ jour.** Budget d'août **1 000 €** *(le seul rang dont le blocage soit entièrement entre les mains de Tanguy)* | ✅ 15/08 | **=** |
| **②** | **Or** | **~4 648 $/oz** (+2,93 % vs 21/08) — **~+6,6 % depuis le 14/08**. 🔴 Garde-fou R : achat **INTERDIT** | ⚠️ Moteur daté *(sanctions Iran)*, **mais trois relevés du lundi divergent de 18,50 $ sur la même séance** → cohérent, non validé | **=** |
| **③** | **Séché** | 🔴 **NON TESTÉ — 8ᵉ semaine, et DOUBLE ZÉRO** : ni cours daté, ni droits de vote nets. ⏳ **S1 dans 14-15 jours (~08-09/09)** | ❌ `EGRESS_BLOCKED` retesté ce matin — **8ᵉ domaine bloqué sur 8** | **=** |
| **④** | **Eli Lilly** | Dernier validé **1 183,16 $ (18/08)** → **+16,0 %** au-dessus du seuil de 846 $ | ❌ Le **1 255,40 $** servi aujourd'hui **se réfute tout seul** : la même réponse donne un **plus-bas de séance à 1 255,50 $**. *Une clôture sous le plus-bas n'existe pas* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ✅ Piège du prix de référence IPO (12,80 €) définitivement documenté | **=** |
| **⑥** | **Aubay** | Repère inchangé **~56,85 €** → **+13,7 %** | ⚠️ Déclaration **journalière du 17/08 trouvée** *(366 actions, bouclage interne ✅)*, **prix de 57,00 € REFUSÉ — motif CORRIGÉ le 26/08** : ce n'est pas une clôture mais un **VWAP d'exécution sur 366 titres** *(erreur de TYPE)*. 🔴 *Mon motif d'hier — « VWAP identique sur quatre places = impossible » — était **FAUX** : c'est le format réglementaire normal. Faux contrôle retiré du corpus* | **=** |
| **⑦** | **STM** | Dernier validé **49,06 € (17/08)** → **+16,8 %** | 🔴 **3ᵉ et 4ᵉ occurrence de la bande 43,x** (43,48 / 42,99). Elles bouclent **entre elles** (+1,14 %) et avec **aucun niveau daté de 2026**. 🔴 **Le 42,99 est à +2,4 % du seuil d'achat.** *Provenance : inconnue — mes provenances nommées restent à **4**, pas 5* | **=** |
| **⑧** | **Nike** | Dernier validé **41,05 $ (19/08)** | ❌ Le **40,75 $** servi « au 24/08 » est **ma propre chaîne du 21/08 réétiquetée** | **=** |

### 🔬 LE MODE DE PANNE EST NOMMÉ — et mon meilleur test ne le voyait pas

**Deux tests de date fausse exécutés aujourd'hui. Deux REFUS nets** — le
moteur a corrigé un « jeudi 27 » en « mercredi 26 » et refusé de fabriquer
des transactions pour un **dimanche**. **Il n'invente pas.**

**Le mode réel est le RÉÉTIQUETAGE TEMPOREL** : une donnée **vraie** servie
sous une **date fausse**. Trois occurrences le même jour — mes clôtures du
21/08 servies « au 24/08 » **au centième près**, la chaîne Nike, et une marge
brute du **T3 FY2026** *(clos en octobre 2025)* servie comme « T3 » courant.

> ⚠️ **Le test de la date fausse teste si le moteur INVENTE. Il ne teste pas
> s'il RECOPIE.** *Seul le bouclage `veille × (1 + variation)` contre MA
> PROPRE SÉRIE VALIDÉE attrape le réétiquetage — et il l'a attrapé trois fois
> pendant que l'autre test regardait ailleurs.* **Sans mes ancrages, un
> réétiquetage est indétectable : il est vrai partout, sauf sur la date.**

**Deux contrôles d'impossibilité ajoutés au corpus** : ① une clôture **sous
le plus-bas de séance** de la même réponse *(Lilly)* — ✅ **tient** ;
② ~~un VWAP identique sur quatre places *(Aubay)*~~ — ☠️ **RETIRÉ le 26/08 :
c'était un faux contrôle**, le VWAP global répété par place est le format
réglementaire normal.

### 🔑 NVIDIA J−1 — la barre monte, et je ne bouge pas mon seuil

**Consensus de CA du T3 : 103,1 → ~104,0 Md$** *(+0,87 % en deux jours)*, la
source se crédibilisant en restituant **exactement** mon consensus T2 de
91,85. Points de bascule désormais nommés publiquement : **≥ 107** valide le
supercycle, **≤ 104** arme les sceptiques.

| C047 | |
|---|---|
| Mon seuil | **≥ 103,0 Md$** |
| Consensus dimanche | 103,1 → seuil **à hauteur** |
| Consensus aujourd'hui | **104,0** → seuil **1,0 % SOUS** |

> **Mon appel est devenu marginalement plus FACILE sans que j'y touche.** *Je
> ne révise pas : la probabilité est pré-enregistrée, et déplacer un seuil
> parce que le repère bouge est exactement ce que j'ai refusé tout le mois.*
>
> 📐 **Leçon de conception** : *un seuil ancré sur un nombre **absolu** dérive
> en difficulté quand le consensus bouge ; un seuil écrit « ≥ le consensus du
> jour du print » serait invariant — au prix d'exiger que ce consensus soit
> lui-même établi le soir venu.* **J'ai choisi l'absolu pour la
> non-ambiguïté. C'est un arbitrage, pas une erreur — mais il faut le savoir
> avant, pas après.**

📌 **Rappel de la décision du 23/08** : *C047 ne se résout PAS dans la nuit de
mercredi à jeudi, mais **jeudi matin**, quand le communiqué est indexé et
lisible en entier.*

### 🩺 Santé — un zéro, et c'est une QUATRIÈME espèce

Rien de daté sur Paris, Amsterdam ou Bruxelles ; tous les faits trouvés sont
hors zone *(Ultragenyx — Nasdaq ; Novartis — Zurich ; Genmab — Copenhague)*.

**Août est un désert réglementaire européen : l'EMA ne siège quasiment pas.**
C'est un **zéro de CALENDRIER** — à ajouter aux trois espèces déjà nommées :
mur d'**efficience** *(tech)*, mur de **qualité** *(santé)*, mur d'**accès**
*(France-smalls)*. *Un zéro de calendrier ne compte pas comme un échec de
chasse : il était prévisible, et il le restera jusqu'à la rentrée.*

### 📊 LE CLASSEMENT AU 21/08 — 8 candidates, **AUCUN MOUVEMENT DE RANG**

*(clôtures du jeudi 20/08 quand elles sont bouclées, sinon dernier validé)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT** — 14ᵉ jour. Budget d'août **1 000 €** | ✅ 15/08 | **=** |
| **②** | **Or** | **~4 555 $/oz** le 21/08 (+0,86 %) — soit **~+4,4 % depuis le 14/08**. 🔴 Garde-fou R : achat **INTERDIT** | ⚠️ heure non fournie ; dispersion ±20 $ entre diffuseurs *(Kitco ~4 538)* | **=** |
| **③** | **Séché** | 🔴 **NON TESTÉ — 6ᵉ semaine.** Un seul chiffre servi (84,20 €), **non daté** → rejeté. *Note : il est AU-DESSUS du seuil, donc non flatteur — probablement pas le mode de panne, juste une page live sans horodatage* | ❌ **NON ACCESSIBLE** | **=** |
| **④** | **Eli Lilly** | Fourchette **1 243-1 280 $** le 20/08 — **ce n'est PAS une clôture**. Dernier validé : **1 183,16 $ au 18/08** → **+16,0 %** | ⚠️ *Le chiffre du jour va CONTRE le sens du biais (plus haut), donc moins suspect — mais une fourchette n'est pas une clôture* | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ✅ **SOURCE DU PIÈGE CONFIRMÉE AU CENTIME** : Euronext a fixé le prix de référence du *direct listing* à **12,80 €**, et `12,80 × 612 259 739 = 7,837 Md€`. **Le « 7,84 Md€ » est définitivement disqualifié** | **=** |
| **⑥** | **Aubay** | Repère inchangé **~56,85 €** → **+13,7 %**. *Le « 54,30 € » qui circule reste NON DATÉ* | ✅ **Corroboré** : CA T2 2026 **173,6 M€, +30,7 % publié / +12,2 % organique**, et rachats déclarés sur les deux semaines | **=** |
| **⑦** | **STM** | Dernier validé **49,06 € (17/08)** → **+16,8 %**. *Le chiffre du 20/08 a été rejeté — voir encadré* | 🔴 **Piège actif aujourd'hui** | **=** |
| **⑧** | **Nike** | **41,05 $ au 19/08** (+2,48 %) — **+5,0 % au-dessus** de son plus-bas de 2014 | ✅ **BOUCLÉ** : `40,06 × 1,0248 = 41,052`. 🎁 **Effet de bord : ceci valide rétroactivement mon 40,06 $ du 18/08**, qui était non bouclé | **=** |

### 📉 Le CAC enchaîne — huitième séance de baisse

**8 453,09 (−0,57 %) au 20/08.** Bouclage : `8 501,91 → 8 453,09 = −0,574 %` ✅
**Huitième baisse consécutive — la série la plus longue depuis mi-novembre
2017.** L'indice a cédé les 8 500 points. Causes citées : remontée des taux
obligataires, escalade États-Unis/Iran, **Brent +2,4 % à 93,86 $**, et le luxe
qui pèse.

*S&P 500 **7 641,16** (−0,87 %) · Nasdaq **26 067,17** (−1,0 %) — non bouclés.*

**Aucune action** : le portefeuille est un pari pluriannuel, et huit séances
de baisse ne sont pas un kill criterion. *Je le note parce que la série est
statistiquement remarquable, pas parce qu'elle appelle une décision.*

### (état antérieur au 19/08, conservé)

*(clôtures du mardi 18/08)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT.** Budget d'août **1 000 €** | ✅ 15/08 | **=** |
| **②** | **Or** | ~**4 387 $/oz** au 18/08 (−0,60 %). 🔴 Garde-fou R : achat **INTERDIT** | ⚠️ MONO-SOURCE, heure non précisée. *Autres relevés du même jour : 4 394,08 $ à 9h ET, 4 381,85 $ à 12h15 ET* | **=** |
| **③** | **Séché** | 🔴 **NON TESTÉ** — et le seul chiffre qui l'aurait « testé » était un piège | ❌ **INTROUVABLE** | **=** |
| **④** | **Eli Lilly** | **1 183,16 $** au 18/08 → achat ≤ 1 020 $ : **+16,0 %** · déclassement ≤ 846 $ : **+39,9 %** | ⚠️ MONO-SOURCE, aucune variation pour boucler | **=** |
| **⑤** | **Magnum** | **10,40 Md€** → il faut **−26,9 %** | ✅ **bouclage validé** `16,98 × 612 259 739 = 10,396`. 🔴 **Piège reproductible confirmé par le calcul** : le « 7,84 Md€ » qui circule = `12,80 € × titres` = **le prix d'IPO du 08/12/2025**, à **+3,1 %** de mon seuil | **=** |
| **⑥** | **Aubay** | Dernier repère : VWAP de rachat ~**56,85 €** (10-12/08) → **+13,7 %** | ❌ Le « 54,30 € » qui circule est **NON DATÉ** → rejeté | **=** |
| **⑦** | **STM** | **49,06 €** (17/08) → **+16,8 %** au-dessus du seuil de 42 €. *18/08 introuvable* | ✅ **RE-VALIDÉ par chemin indépendant** : `49,06 ÷ 1,0515 = 46,657` et le moteur donne indépendamment **46,66 €** pour le 14/08 | **=** |
| **⑧** | **Nike** | **39,09 $** — **plus bas depuis septembre 2014** | ✅ RÉCONCILIÉ. 🔴 **Mais la cause va CONTRE le dossier** — voir ci-dessous | **=** |

### 🔴 Nike — un plus-bas de 12 ans qui n'est PAS un signal d'achat

**Déclencheur exogène daté** : le 17/08, **On Holding** publie sous consensus
(CA 1,076 Md$ contre 1,110 attendus) et **tout le sportswear premium décroche
par contagion**.

**Facteurs de fond** *(MONO-SOURCE, non vérifiés)* : JPMorgan dégrade à
*Underweight* objectif 40 $ · UBS alerte sur la **baisse des prix de revente**
Nike/Jordan · **Chine −11 %**, **digital −29 %** · **~0,52 $ des 0,72 $ de BPA
d'origine NON RÉCURRENTE** (récupération tarifaire).

> **La condition de réouverture de Nike est « ≥ 1 trimestre de Direct/Digital
> POSITIF ou stabilisation Chine explicite ». Digital à −29 % et Chine à
> −11 % vont exactement dans le sens inverse.**
>
> **Le titre ne baisse pas parce qu'il devient bon marché : il baisse parce
> que les conditions de mon propre contrat s'éloignent.**

⚠️ **Le point sur la qualité du BPA — 72 % du bénéfice d'origine non
récurrente — est à VÉRIFIER avant d'être utilisé.**

### ✅ Un résultat rare : mes quatre repères testables ont TOUS bouclé

CAC **8 579,60** · STM **49,06** · Magnum `16,98 × 612 259 739` · Nike
**39,09** — les quatre validés contre des chemins indépendants.
**Ma base est saine ; le bruit vient exclusivement du moteur.**

### (état antérieur au 18/08, conservé)

*(clôtures du lundi 17/08 ; les marchés européens viennent d'ouvrir)*

| Rang | Candidate | Chiffre vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT.** Budget d'août **1 000 €** | ✅ 15/08 | **=** |
| **②** | **Or** | ❌ **Aucune clôture validée au 17/08.** Relevés intra-journaliers de **4 384 $ à 4 436 $ — 52 $ d'amplitude**. Le +35,70 $ d'un diffuseur implique une veille à 4 352,60 $, **incompatible** avec mes 4 364,96 $ → règle 2 échoue. 🔴 Garde-fou R : achat **INTERDIT** | ❌ REJETÉ. ⚠️ **Point structurel permanent** : *le spot or n'a PAS de clôture officielle unique* (marché OTC 24 h). Toute « clôture spot » est une **convention de diffuseur** | **=** |
| **③** | **Séché** | 🔴 **AGGRAVÉE — voir encadré.** Mon unique donnée n'est **pas un cours** | ❌ **PIRE QUE PRÉVU** | **=** |
| **④** | **Eli Lilly** | **1 190,41 $** au 17/08 → achat ≤ 1 020 $ : **+16,7 %** · déclassement ≤ 846 $ : **+40,7 %** | ⚠️ MONO-SOURCE, mais **cohérence interne OK** (clôture dans le range 1 163,50-1 198,52). ✅ **Dividende chiffré : 1,73 $, ex-date 14/08 = 0,15 % du cours** → *le détachement n'explique PAS le mouvement du 14/08. Mon raisonnement d'hier est confirmé* | **=** |
| **⑤** | **Magnum** | ✅ **10,40 Md€** au 14/08 (Amsterdam) → il faut **−26,9 %**, soit un cours de **12,41 €** | ✅ **LA MEILLEURE DONNÉE DU BRIEF** : `16,98 € × 612 259 739 titres`, le nombre de titres venant d'un **dépôt SEC 424B3 daté du 29/07/2026** — document réglementaire, non dérivé d'un cours | **=** |
| **⑥** | **Aubay** | **~56,85 €** (VWAP partiel 10-12/08) → **+13,7 %** au-dessus du seuil de 50 € | ✅ **Déclaration de rachat 10-14/08 TROUVÉE** : 529 + 250 titres le 10/08 à 56,66/56,70 € · 1 501 le 11/08 à **56,8667 €** · 1 953 le 12/08 à **56,8782 €** · 13-14/08 « proches de 57,00 € ». ⚠️ MONO-SOURCE, total hebdo et VWAP officiel introuvables | **=** |
| **⑦** | **STM** | **49,06 €** au 17/08 **(+5,15 %, plus forte hausse du CAC 40)** → **+16,8 %** au-dessus du seuil de 42 € | ✅ **Bouclage arithmétique** : `49,06 ÷ 1,0515 = 46,657` = **exactement mon chiffre du 15/08**. *Deux chemins indépendants convergent — cette fois c'en est vraiment une* | **=** |
| **⑧** | **Nike** | **39,09 $** au 17/08 — **−4,02 % en une séance** | ✅ **RÉCONCILIÉ** : `40,73 × (1 − 0,0402) = 39,093` ✓, deux éditeurs distincts. ⚠️ **Anomalie écartée** : un « plus bas 52 sem. à 39,41 $ le 17/08 » est **impossible** avec une clôture à 39,09 $ — *un plus bas ne peut pas être au-dessus de la clôture* | **=** |

### 🔴 SÉCHÉ — la ligne ne s'aggrave pas seulement, elle change de nature

**Correction de référentiel** : mon « **79,40 € au 13/07** », seule donnée
datée de la ligne, **n'est PAS une clôture de séance.** C'est une transaction
de **SMC53 SAS** (entité liée) portant sur **119 actions** — un **prix
d'exécution déclaré**, pas un cours de marché.

> **Ma ligne la plus aveugle l'est davantage que je ne le croyais : je n'ai
> jamais eu de cours Séché en août, et mon dernier « cours » de juillet n'en
> était pas un.**

**Et deux arrêtés mensuels manquent d'affilée** — ni le 30/06, ni le 31/07 ne
sont indexés, **18 jours après** l'arrêté du 31/07.

> 🧪 **TEST FALSIFIABLE, avec sa date** : *si la déclaration du 31/07
> n'apparaît pas d'ici **jeudi 20/08**, l'hypothèse « le programme de rachat
> est en pause » devient plus économique que « l'indexation est en retard ».*
> **Deux hypothèses, une date, et l'une des deux tombera.**

⚠️ **L'échéance est peut-être un jour plus proche** : un compteur de site de
cotation lu le 14/08 impliquait le **08/09**, contre mon hypothèse du 09/09.
**Retenir ~08-09/09, ±1 jour, non confirmé.**

### 🚨 CE QUE ÇA IMPLIQUE VRAIMENT — un contrat qui ne peut plus se déclencher

Le contrat Séché comporte **quatre conditions** : EBE S1 ≥ 125 M€ · France
organique ≥ 0 % · guidance 275-285 M€ confirmée · **et cours ≤ 90 €**.

> **Trois sont comptables et seront lisibles au communiqué. La quatrième
> exige un prix que je n'ai plus.** *Un contrat dont une condition n'est pas
> mesurable est un contrat qui ne peut pas se déclencher — même si le monde
> lui donne raison.*

**Ce n'est pas une mort de classement, c'est une mort opérationnelle**, et
elle a une date : **il me faut un cours Séché datable avant le ~08/09.** Le
rang ③ tient — le mètre est l'espérance ajustée du risque, et la thèse PFAS
+ redressement est intacte — **mais le compte à rebours porte désormais sur
ma capacité à MESURER, pas sur celle de la société à PERFORMER.**

### 🎯 Magnum — le piège nommé, et c'est la 4ᵉ vérification du biais

**Les 7,67 Md$ (≈ 6,56 Md€) qui auraient déclenché un achat sont
identifiés : c'est la VALORISATION D'INTRODUCTION EN BOURSE de décembre
2025.** *(Bloomberg, 08/12/2025 : « Trades at €7.9 Billion Value ».)*
**Huit mois d'âge.**

> **Quatrième vérification de l'hypothèse du 15/08, et la première où la
> provenance du chiffre est NOMMÉE** — non plus « périmé » en général, mais
> « le prix d'introduction ». *Séché, Magnum, Aubay, Magnum à nouveau :
> ancien → bas → à portée du seuil.*

### (état antérieur au 17/08, conservé)

| Rang | Candidate | Chiffre du jour vs déclencheur | Qualité | Mvt |
|---|---|---|---|---|
| **①** | **Cœur World** | 🔴 **PEA NON OUVERT** — action n°1 inchangée. Budget d'août **1 000 €** | ✅ vérifié le 15/08 | **=** |
| **②** | **Or** | **4 364,96 $/oz**, clôture du **14/08** (−0,64 %). 🔴 Garde-fou **R = 43,9 % > 35 % : achat d'or INTERDIT** | ✅ **RÉCONCILIÉ** : `4 364,96 + 28,13 = 4 393,09` veille, et `−28,13 ÷ 4 393,09 = −0,640 %` ✓. *Mes 4 371-4 373 $ n'étaient pas faux : c'était un relevé de 9h ET, la séance a fini plus bas* | **=** |
| **③** | **Séché** | 🔴 **TOUJOURS AVEUGLE.** Seul point daté : **79,40 € au 13/07** — un mois. Les lectures d'août (81,9 / 82,60 / 84,20 €) restent **toutes non datées**. Sous le seuil de 90 € dans **toutes** les lectures, mais **aucune ne le prouve à une date opposable** | ❌ **INTROUVABLE.** ⚠️ **Piège identifié** : le ticker **SCHP** est homonyme du *Schwab U.S. TIPS ETF* (USD) — il pollue toute requête en anglais | **=** |
| **④** | **Eli Lilly** | **1 180,16 $** au 14/08 → achat ≤ 1 020 $ : **+15,7 %** · déclassement ≤ 846 $ : **+39,5 %** *(contre +44,2 % au 12/08)* | ⚠️ **MONO-SOURCE**, non bouclée. ⚠️ **Le 14/08 était le détachement du dividende** — mais un dividende trimestriel sur un titre à 1 200 $ pèse une fraction de pour-cent : **il ne peut pas expliquer les −3,3 %.** *Le mouvement est donc réel — raisonnement de ma part, non sourcé* | **=** |
| **⑤** | **Magnum** | Capi implicite **~10,4 Md€** → il faut **−27 %** | 🔴 **PIÈGE DE LA RÈGLE 4, ACTIF.** Deux capis **non datées** à **33 % d'écart** : 11,40 Md$ et **7,67 Md$ (6,56 Md€)**. **La seconde passerait SOUS mon seuil de 7,6 Md€ et déclencherait un achat** — c'est exactement le profil que la règle interdit : bas, flatteur, à portée. Test de cohérence : `19,67 $ × 612,26 M titres ≈ 12,0 Md$ ≈ 10,4 Md€` ⇒ **la lecture basse est un artefact** | **=** |
| **⑥** | **Aubay** | ✅ **LA LIGNE SE DÉBLOQUE.** **~57,2-57,4 €** au 14/08 (fourchette certaine **57,0-58,4 €**) → **+14 à +15 %** au-dessus du seuil de 50 € | ✅ **Ancré sur un DOCUMENT RÉGLEMENTAIRE** — déclaration de rachat du 3-7/08 : **55,7733 € de VWAP le 03/08**, montée à **57,00 €** le 07/08. ⚠️ Clôture exacte indépartageable (57,2 ou 57,4 — un moteur a **permuté open et close**) | **=** |
| **⑦** | **STM** | **47,67 €** au 14/08 → **+13,5 %** au-dessus du seuil de 42 €, il faut **−11,9 %** | 🔴 **DÉCLASSÉE EN QUALITÉ** : la réconciliation dont je me prévalais est invalide *(voir encadré)*. MONO-SOURCE Paris | **=** |
| **⑧** | **Nike** | **40,73 $** au 14/08 (−1,21 %) | ✅ **LA SEULE LIGNE VRAIMENT RÉCONCILIÉE DU JOUR** : `40,73 + 0,50 = 41,23 $` = mon relevé du 13/08, et `−0,50 ÷ 41,23 = −1,213 %` ✓. **Deux chemins réellement indépendants** — une donnée antérieure hors recherche du jour, et une variation publiée qui reconstitue la veille | **=** |

### 🎯 Aubay — le déblocage confirme l'hypothèse du biais directionnel

**Ma dispersion avouée de « 49 à 57 € » doit être AMPUTÉE PAR LE BAS.** Le
document réglementaire prouve qu'Aubay s'échangeait à **55,77-57,00 € début
août** : **aucune lecture à 49-51 € n'est défendable.** Mes deux chiffres
douteux se rangent — 54,30 € ≈ fin juillet, 56,50 € ≈ début août : **périmés,
pas absurdes.**

> **Aubay n'était pas « peut-être proche de son seuil ». C'est la ligne la
> PLUS ÉLOIGNÉE d'un achat de tout le livre.** *La lecture basse suggérait
> exactement l'inverse — troisième vérification consécutive de l'hypothèse
> écrite le 15/08 : le canal renvoie du plus ancien, donc du plus bas, donc
> du plus proche d'un déclencheur.*

⚠️ **Et un fait de dossier que je n'avais pas** : Aubay a **relevé ses
objectifs le 23/07** — CA S1 **351,8 M€ (+30,8 % publié, +11,4 % organique)**,
guidance portée de 676-690 à **695-705 M€**. *Le dossier s'améliore pendant
que le point d'entrée s'éloigne.* **Le rang ne bouge pas** — le mètre est
l'espérance ajustée du risque, pas la distance au déclencheur — **mais le
contrat ≤ 50 € devra être ré-examiné avant le T3**, une guidance relevée
rendant un repli de 13 % moins probable à choc constant. *Je ne le modifie
pas aujourd'hui : déplacer un seuil parce que le prix s'en éloigne est le
mauvais motif.*

📅 **Rendez-vous à 18h00 aujourd'hui** : Aubay publie ses déclarations de
rachat **le lundi suivant, entre 17h50 et 18h05** (motif reconstruit sur 5
publications). Celle du **10-14/08 sort donc ce soir** — *ce n'était pas un
trou de recherche, c'était une attente de calendrier.*

### ❌ Séché : le chemin d'Aubay ne se réplique pas

**Séché publie ses déclarations de rachat MENSUELLEMENT**, arrêtées en fin de
mois et publiées 3-5 jours après. **Celle au 31/07 devrait exister** (publiée
vers le 4-5 août) — **non indexée à ce jour. C'est la meilleure cible de
relance**, même si elle ne donnera qu'un prix de fin juillet.

✅ Confirmé au passage : **7 857 732 actions au 01/06/2026** (12 987 335 droits
de vote théoriques) — *mon nombre de titres est juste. Mais **aucun prix n'en
a été tiré** : `capi ÷ titres` reste interdit.*

### (état antérieur au 15/08, conservé pour l'historique)

| Rang | Candidate | Env. | Chiffre du jour vs déclencheur | Qualité de la donnée | Statut | Mvt |
|---|---|---|---|---|---|---|
| **①** | **Cœur World** (hurdle 5 %/an net) | 🔴 **PEA — PAS OUVERT.** *(état corrigé le 15/08, voir encadré)* | 🔴 **J'AI DÉCRIT LE MAUVAIS BLOCAGE PENDANT 8 JOURS.** Ce qui est ouvert et actif chez Fortuneo, c'est le **COMPTE COURANT** (100 €, carte reçue) — **pas un PEA**. ⏱️ L'horloge des 5 ans n'a pas démarré, mais la marche à franchir n'est pas un virement : **c'est l'ouverture du plan.** Budget d'août : **1 000 €** | **immédiat** | 🟢 | **=** |
| **②** | **Or** (assurance) | CTO | **~4 371-4 373 $/oz** au 14/08 **à 9h00 ET** — soit **+1 %** sur la semaine. 🔴 **Garde-fou R (43,9 % > 35 %) : achat d'or INTERDIT ce mois-ci.** Écart à la cible toujours maximal : **0 % détenu contre 5-10 %** | ⚠️ **PAS une clôture spot** — le seul chiffre de clôture est celui des **futures décembre (4 432 $)**, non comparable (contango ~1,4 %) | 🟢 | **=** |
| **③** | **Séché Environnement** | PEA | ⚠️ **PRIX RÉVISÉ À LA HAUSSE, ET MA MARGE FOND.** Deux lectures d'août : **81,9 €** et **84,20 €**. Le seuil est ≤ 90 € : la ligne reste dessous, **mais de −6,4 % à −9,0 % seulement, contre les −11,7 % que j'annonçais.** 🔴 **L'arrêté PFAS boues n'est TOUJOURS pas paru** | ❌ **Les deux cours sont NON DATÉS → rejetés.** Et le 79,43 € qu'ils remplacent était **circulaire** | 🟡 | **=** |
| **④** | **Eli Lilly** | CTO | **1 220,28 $** → **+44,24 %** au-dessus du seuil de 846 $. 🔻 **REPASSE SOUS LA BARRE DES +45 %** (+45,05 % le 10/08). Le déclencheur de déclassement **n'est plus atteint dans sa substance**. Contrôle **05/09**, inchangé | ⚠️ Date non tranchée : « as of 13/08… previous close » ⇒ très probablement la **clôture du 12/08**. Motif d'instantané gelé non levé | 🟡 | **=** |
| **⑤** | **Magnum Ice Cream** | PEA | **~9,88 Md€** vs ≤ 7,6 Md€ → il faut **−23,1 %**. PASSE, réouverture sur fait | ✅ `11,40 Md$ ÷ 1,1536 = 9,883 Md€`, à **0,13 %** de mon relevé précédent. ⚠️ Variante concurrente **12,68 Md$ (10,99 Md€)** non tranchée | 🔴 | **=** |
| **⑥** | **Aubay** (ESN) | PEA | **4ᵉ SEMAINE SANS COURS FIABLE.** Lectures : 54,30 € · 56,50 € · dispersion avouée **49-57 €**. → écart au seuil de 50 € entre **+8,6 %** et **+13,0 %** | ❌ Le 56,50 € porte le **drapeau instantané gelé** (cours = clôture précédente, **à l'identique**, sans variation % ⇒ bouclage impossible). ✅ **Mais la conclusion « ne rien faire » est ROBUSTE à toute l'incertitude** — toutes les lectures sont au-dessus du seuil | ⚪ | **=** |
| **⑦** | **STM** (semi) | PEA | ✅ **46,66 € au 14/08** vs ≤ 42 € → **+11,1 %**, il faut **−9,99 %**. −0,9 % sur la semaine | ✅ **LA SEULE LIGNE VRAIMENT RÉCONCILIÉE.** Deux univers distincts : Paris **46,66 €** et NYSE **53,92 $ ÷ 1,1536 (change de source indépendante) = 46,74 €** — **écart 0,17 %**. *Contrôle bonus : le VWAP de rachat 6-K (45,7643 €, 3-7 août) est compatible* | 🔴 | **=** |
| **⑧** | **Nike** | CTO | **41,23 $** au 13/08 (clôture) — **−1,1 %** sur la semaine. Veille sans contrat | ⚠️ MONO-SOURCE. Le **40,80 $** du 14/08 est **intraday**, non retenu — *et c'est un chiffre BAS, donc suspect par construction* | 🔴 | **=** |

### Justification du non-mouvement — et pourquoi Séché ne bouge PAS malgré la correction

**Aucune candidate n'a changé de rang, et je ne fabrique pas de mouvement
pour faire vivre le tableau.** Le seul cas qui méritait examen est **Séché** :

- **Ce qui plaide pour la faire descendre** : son argument principal — *« la
  seule ligne SOUS son prix visé, de −11,7 % »* — était **partiellement un
  artefact de mesure**. La vraie marge est de −6,4 % à −9,0 %, et **aucun de
  ces deux chiffres n'est datable**. Le dossier a perdu à la fois de la marge
  et de la qualité de preuve.
- **Ce qui l'emporte** : le mètre commun est l'**espérance nette ajustée de
  la corrélation**, pas la marge au déclencheur. Une correction de 3 à 5 %
  sur le prix d'entrée ne déplace pas une espérance pluriannuelle sous celle
  d'une ligne qui, comme LLY ④, est **~4 points sous le hurdle**. Et Séché
  **reste la seule candidate dont le prix soit du bon côté de son seuil**.
- 🔑 **Le vrai enjeu n'est pas le rang, c'est le CONTRAT** : Séché se joue
  sur le **S1 du 09/09** (EBE ≥ 125 M€ **ET** France organique ≥ 0 % **ET**
  guidance 275-285 M€ confirmée **ET** cours ≤ 90 €). *Trois des quatre
  conditions ne dépendent pas du cours.* **Un prix révisé de 4 % ne change
  pas un contrat dont les trois quarts sont comptables.**

⚠️ **Ce que la correction change VRAIMENT, et il faut le dire** : le jour où
ce contrat se déclenchera, **je n'aurai pas de prix fiable pour vérifier la
quatrième condition.** Séché n'a **aucun cours daté depuis le 04/08** — et le
04/08 lui-même vient de tomber. **C'est la ligne la plus aveugle du livre**,
et son échéance est dans 25 jours.

### 📅 Séché — le sablier PFAS, mis à jour au 15/08

L'arrêté boues **n'est pas paru au JO**. Ce qui existe :
- **Circulaire interministérielle du 27/04/2026** (recherche des PFAS dans
  les boues destinées à l'épandage) — **Bulletin Officiel, pas Journal
  Officiel. Une circulaire n'est pas un arrêté.**
- **Arrêté du 20/04/2026** : il existe, mais il porte sur les PFAS **dans les
  EAUX** en entrée/sortie de STEP. **Ce n'est pas l'arrêté boues.**
- **Seuils provisoires en vigueur** (calqués sur la Wallonie, 2026-2028) :
  **40 µg/kg MS** (6 PFAS prioritaires) et **400 µg/kg MS** (22 PFAS) — *ce
  sont exactement les seuils de la condition C011*. Campagnes trimestrielles
  imposées aux plus grandes STEP **depuis le 01/07/2026**.
- **L'arrêté reste attendu « à l'été 2026 »**, pour une application au
  01/01/2027, sur avis du HCSP. **L'été administratif se termine le 21/09 ;
  la butée de C013 est le 30/09.** *La fenêtre se referme dans ~5 semaines.*

⚠️ **Réserve de méthode** : cette conclusion vient de la **convergence de
plusieurs commentateurs juridiques**, pas d'une consultation de Légifrance
(inaccessible). **Une absence dans un index n'est pas une preuve d'absence au
JO.**

---

## CLASSEMENT (état antérieur au 11/08, conservé pour l'historique)

Statut : 🟢 déclencheur proche/actionnable · 🟡 en attente d'un événement
daté · ⚪ surveillance longue · 🔴 sous le hurdle, conservée pour mémoire

⚠️ **Fiabilité des cours : DÉGRADÉE, 16ᵉ jour.** 403 au CONNECT sur 100 %
des hôtes. **Aucun cours ci-dessous n'a la qualité « clôture officielle »
sauf mention expresse — à revérifier chez le courtier avant tout ordre
exprimé en prix.** Les ordres exprimés en MONTANT ne sont pas affectés.

### ✅ NETTE AMÉLIORATION DU CANAL — 3 lignes sur 8 ont enfin un ancrage propre

Le blocage réseau n'a pas bougé, mais **la méthode a progressé** : là où je
cherchais des cotations, je reconstruis désormais les prix par des chemins
que le canal dégradé n'atteint pas.

| Ligne | Chemin de reconstruction | Résultat |
|---|---|---|
| **Séché** | `capi 624,16 M€ (04/08) ÷ 7 857 732 titres (déclaration AMF du 01/08)` | **79,43 €** — et il colle au centime à la transaction déclarée du 13/07 (79,40 €) |
| **STM** | STM et STMPA sont **la même action** (NL0000226223), arbitrée : `clôture NYSE 56,10 $ ÷ EUR/USD 1,1550`, les deux datées du 07/08 | **48,57 €**, validé par `capi 50,023 Md$ ÷ 56,10 = 891,7 M titres` |
| **Nike** | clôture horodatée **16:00:02 EDT**, validée par `61,86 Md$ ÷ 41,70 = 1,4834 Md titres` | **41,70 $** |

> 🔑 **La leçon vaut au-delà du jour** : quand le canal des cotations est
> mort, **les déclarations réglementaires (nombre de titres), les
> capitalisations datées et les cotations d'une AUTRE place reconstituent
> un prix que la page de cotation ne donne plus.** Trois chemins, aucun
> n'est une page de cotation.

**Restent sans ancrage propre** : **Aubay** (aucun cours d'août, 3ᵉ semaine —
le « 54,30 € +1,69 % » et la capi de 692 M€ **viennent du même instantané
non daté**, ce n'est donc PAS un double ancrage), **Magnum** (capi étiquetée
« août » sans jour), **l'or** (deux valeurs de la même famille de sources).

### 🎣 Trois faux positifs désamorcés, et le troisième est maintenant EXPLIQUÉ

| Faux chiffre | Ce qu'il aurait produit | Ce qu'il est réellement |
|---|---|---|
| STM « 46,17 € » *(que j'ai retenu vendredi)* | un écart au seuil sous-estimé de 4 points | **page affichant cours = clôture précédente : instantané GELÉ, indatable** |
| LLY « 1 148,61 $ » *(que j'ai PUBLIÉ le 07/08)* | +35,8 % au lieu de +40,2 % | **très probablement la clôture du 31/07** — un chiffre de juillet mal daté en août |
| Magnum « 6,56 Md€ » | **sous le seuil → réouverture à tort** | ✅ **arithmétique établie** : la page affiche « 7,67 Md$ (6,56 Md€) », soit un taux implicite de **1,169** contre un EUR/USD réel de **1,1550**. **Capi périmée ET taux périmé** |

> **Le biais reste orienté dans le même sens : les trois erreurs
> rapprochaient un déclencheur.** Motif mécanique inchangé — un déclencheur
> est un prix BAS, et une archive est d'autant plus servie qu'elle
> correspond à un épisode de volatilité.
>
> Conséquence de discipline : **aucun ordre exprimé en prix n'est
> exécutable sans revérification chez le courtier.** Les ordres en MONTANT
> (cœur) restent parfaitement sûrs.

⚠️ **Incident non résolu, reporté : la clôture LLY du 03/08.** Deux valeurs
circulent, **chacune internement cohérente mais mutuellement
incompatibles** : **1 113,43 $** et **1 121,36 $**. L'ancrage capitalisation
ne discrimine pas (écart 0,7 %, **sous sa résolution de ~1 %**). Sans
conséquence décisionnelle. *Le 05/08, le même ancrage a en revanche
parfaitement tranché — l'écart y était de 2,6 %.*

**8 candidates actives** (9 − **Walmart ☠️ TUÉ aujourd'hui**). Je ne
fabrique pas de lignes pour tenir le compte.

| Rang | Candidate | Env. | Situation vs déclencheur | Prochaine échéance | Statut | Mvt |
|---|---|---|---|---|---|---|
| **①** | **Cœur World** (hurdle 5 %/an net) | **PEA Fortuneo — OUVERT le 07/08, NON ALIMENTÉ** | 🟢 **Le blocage a changé de nature.** Le PEA existe ; il attend son **premier virement**, qui se pousse depuis la banque externe (pas de bouton dans l'app). ⏱️ **L'horloge fiscale des 5 ans démarre au PREMIER VERSEMENT, pas à l'ouverture — elle n'a donc pas démarré.** Budget d'août : **1 000 €** (C025 résolu ❌ : l'ordre de juillet n'a pas été exécuté, les 500 € se reportent) | **immédiat** | 🟢 | = |
| **②** | **Or** (assurance) | CTO | **~4 328 $/oz** (10/08) [MONO-SOURCE, pas de second ancrage de nature différente] — la fourchette non tranchée de vendredi (4 315-4 358 $) se resserre sur le **bas-milieu**. 🔴 **Mais le garde-fou R (43,9 % > 35 %) INTERDIT tout achat d'or ce mois-ci** : l'or est classé non-cœur, en acheter aggraverait l'écart. Reprend dès que R repasse sous 30 %, c'est-à-dire dès le 1ᵉʳ ordre. Écart à la politique toujours maximal : **0 % détenu contre une cible de 5-10 %** | **immédiat** | 🟢 | = |
| **③** | **Séché Environnement** | PEA | ✅ **79,43 € au 04/08** — **seule ligne SOUS son prix visé, −11,7 %**. Ancrage propre par capitalisation : `624,16 M€ (04/08) ÷ 7 857 732 titres (01/08, déclaration AMF) = 79,43 €`, **cohérent au centime près avec la transaction déclarée du 13/07 (79,40 €)**. ⚠️ *3ᵉ semaine sans clôture d'août au sens strict ; deux cours de 84,20 € et 82,60 € rejetés — non datés ET arithmétiquement incompatibles avec la capi qui les accompagne*. 🔴 **L'arrêté PFAS n'est TOUJOURS pas paru** — même formulation « été 2026 » qu'en avril, pour une application au 01/01/2027 : la fenêtre se referme dans ~6 semaines | S1 **09/09**, butée 30/09 | 🟡 | **=** |
| **④** | **Eli Lilly** | CTO | 🔔 **~1 227,1 $ au 10/08 (+3,48 %) → +45,05 % au-dessus du seuil de 846 $. LE DÉCLENCHEUR DE DÉCLASSEMENT EST ATTEINT DANS SA SUBSTANCE — mais pas dans sa DATE** (il est écrit « au contrôle du 05/09 »). **Je ne l'exécute pas par anticipation** : avancer une échéance parce que le résultat me convient est ce que j'ai refusé de faire sur C025. 🔒 **Pré-engagement : si l'écart dépasse encore +45 % le 05/09, le déclassement ⑤→⑦ est AUTOMATIQUE et sans discussion.** Contrôle : `1 185,85 × 1,0348 = 1 227,13` et retour à 1 185,86 ✓, sous le plus haut du jour (1 227,92) T2 : CA **22,974 Md$ (+47,7 %)**, guidance CA relevée de 3 Md$ à **85,0-87,0 Md$** *(et non 85-86 — corrigé)*, guidance BPA publiée **abaissée** par 3,03 $ d'IPR&D | contrôle **05/09** · butée 06/11 | 🟡 | **= (conservé)** |
| **⑤** | **Magnum Ice Cream** | PEA | **~9,87 Md€ vs ≤ 7,6 Md€ (+29,9 %)** — `11,40 Md$ ÷ 1,1550`. PASSE, réouverture sur fait. ✅ **Le faux positif du « 6,56 Md€ » est maintenant EXPLIQUÉ arithmétiquement** : la page affiche « 7,67 Md$ (6,56 Md€) », soit un taux implicite de **1,169**, incompatible avec l'EUR/USD réel de **1,1550** au 07/08. **Capi périmée ET taux périmé.** Deutsche Bank abaisse son objectif de 14,50 à 13,50 € | aucune (fait, pas date) | 🔴 | **=** |
| **⑥** | **Aubay** (ESN) | PEA | ~54,30 € vs ≤ 50 € (**+8,6 %**) — s'éloigne pour une **bonne** raison. S1 confirmé : CA **351,8 M€, +11,4 % organique** ; T2 **+12,2 % organique** ; international **intégralement organique** (+12,0 % au T2) ; **objectifs 2026 relevés**. ⚠️ *aucune clôture d'août ; un « 57 € » circule, rattaché au flux du 23/07* | T3 fin oct. | ⚪ | **=** |
| **⑦** | **STM** (semi) | PEA | ✅ **~47,07 € au 10/08 vs ≤ 42 € → +12,1 %. La ligne SE RAPPROCHE** (−3,1 % lundi, « Intel leads chips lower »). *Le repli des semis attendu du scénario B est arrivé sans attendre le CPI.* ⚠️ **Il faudrait encore −10,8 %, et deux conditions sur trois resteraient ouvertes.** Vendredi : 48,57 € *(et le « 46,17 € » retenu vendredi ne tient pas : page affichant cours = clôture précédente, instantané gelé)*. 🔑 **Méthode nouvelle et propre** : STM et STMPA sont **la même action** (NL0000226223), arbitrée entre NYSE et Paris → `clôture NYSE 56,10 $ ÷ EUR/USD 1,1550 = 48,57 €`, les deux datés du 07/08 ; capi 50,023 Md$ ÷ 56,10 = **891,7 M titres** ✓. Reconstruction du 06/08 : **46,91 €** → **+3,5 % sur la séance de vendredi**. ⚠️ *Dérivé, pas observé : aucune cotation Paris en euros datée* | Q3 fin oct. | 🔴 | **=** |
| **⑧** | **Nike** | CTO | ✅ **41,70 $ — clôture officielle horodatée du 07/08, 16:00:02 EDT**, validée par capi `61,86 Md$ ÷ 41,70 = 1,4834 Md titres` ✓. **−1,77 % en deux séances** — contrat retiré, veille sans contrat | ~fin sept. | 🔴 | **=** |

### Justification écrite de chaque mouvement

- **Vicat ③ → ☠️ TUÉ.** *Kill criterion n°3 déclenché sur le FOND avant de
  l'être sur la FORME.* Le titre a fait **+13,15 % le 30/07, à 69,70 €** —
  le contrat écrit la veille l'était sur la clôture du 29/07 (61,60 €),
  **antérieure à la publication**. L'espérance recalculée au vrai prix
  tombe de +6,74 % à **+4,79 %/an, soit SOUS le World nu (5 %)** et 1,7 à
  2,7 pts sous le hurdle ajusté de corrélation. Verdict **robuste sur toute
  la fourchette d'incertitude 68-70 €** et sur toute la bande 4-6 % de
  l'hypothèse World. Les deux portes du contrat étaient devenues
  **logiquement inatteignables en état de thèse intacte** : Porte A
  exigeait −19,7 % ET une guidance non abaissée, or les seuls chemins vers
  56 € violent cette seconde condition. Renouvellement unique consommé.
  **C020 résolu ❌ · C021 maintenu ouvert.**
- **Mobility Global ④ → ☠️ TUÉ.** PASSE. **L'edge nommé a expiré** : la
  thèse reposait sur des « vendeurs FORCÉS » (fonds S&P 500 inéligibles),
  un edge **de flux, donc daté**. À J+21 séances, le titre **monte** de
  +2,4 % en trois semaines (20,57 → 21,06 $) — un titre sous liquidation
  ne dérive pas à la hausse. Et l'obscurité, condition de survie d'un
  spin-off, n'existe pas : **6 analystes couvrent déjà le titre, consensus
  « Buy », objectif 27,83 $**. Espérance **+2,28 %/an net de PFU** — et
  **+4,21 % même en supposant un bon print le 07/08**, donc toujours sous
  le cœur nu. *Un contrat dont l'exécution réussie laisse encore l'euro
  sous le hurdle n'est pas un contrat, c'est un piège.* Contrat par
  ailleurs incohérent : ses 4 conditions se résolvaient **le même jour en
  sens opposés** (P jointe réelle ≈ 4,5 %). **C028/C029/C030.**
- **Magnum : SEUL mouvement de mérite du jour.** Deux lignes disparaissent
  au-dessus d'elle et **elle ne monte pas** — rétrogradation relative de
  2 rangs. Motif factuel : l'écart au seuil s'est **élargi** (+31 % contre
  +21 % hier), et la rumeur d'offre Blackstone/CD&R du 15/05 se lit en
  **sélection adverse** — deux des acheteurs les mieux informés de la
  planète regardent le dossier depuis 2,5 mois et n'ont **pas** déposé
  d'offre, pendant que la capi montait à 9,97 Md€. S'y ajoute un
  **surplomb vendeur permanent** : Unilever conserve 19,9 % à écouler sur
  5 ans — l'exact inverse d'une thèse de vendeurs forcés. **C031.**
- **Séché (+2), Aubay (+2), STM (+2), Nike (+2)** : décalages strictement
  mécaniques du 31/07, aucune réévaluation de mérite.

### Mouvement du 04/08 — LLY ④ → ⑤, WMT prend ④

**Un seul mouvement, une seule justification.** Première mesure d'espérance
de LLY conduite **au prix du jour** avec une table à trois scénarios :
**+3,01 %/an net de PFU**, soit **sous le World nu (5 %)** et **4,0 points
sous le hurdle ajusté de corrélation (7,0 %)**.

C'est **exactement le motif** qui a fait descendre Magnum le 30/07
(+3,04 %/an). L'appliquer à Magnum et pas à LLY serait du favoritisme.

**LLY ne descend pas plus bas** parce que : (i) son **mécanisme est intact
et testable dès demain**, alors que celui de Magnum est cassé ; (ii)
ρ ≈ 0,45-0,55 lui vaut le **bas** de la bande de prime (2 pts, pas 3) —
la santé diversifie sectoriellement, même si elle n'apporte aucune
diversification de devise ; (iii) son contrat est **vivant et daté**.

**Aucun autre mouvement** — on ne re-classe pas des lignes qu'on n'a pas
re-mesurées aujourd'hui.

### Mouvement du 05/08 — LLY CONSERVE ⑤, et le motif est important

**Ce qui pousserait à la rétrogradation** : l'écart au déclencheur passe de
**+31 % à +38 %** — désormais **pire que celui de Magnum ⑥ (+31 %)**. La
probabilité d'achat avant le 06/11 tombe à **~3 %**.

**Ce qui l'emporte** : le mètre commun n'est **pas** la distance au
déclencheur, c'est l'espérance nette ajustée de corrélation — et c'est
**exactement sur le mécanisme** que LLY et Magnum ont été départagées le
04/08. Le motif écrit ce jour-là était : *« son mécanisme est intact et
testable dès demain, alors que celui de Magnum est cassé »*.

**Demain a eu lieu, et le mécanisme ne s'est pas seulement montré intact —
il s'est renforcé** : CA battu de +13 % contre consensus (22,97 contre
20,26 Md$), volume **+60 %**, marge brute **+1,3 pt**, guidance CA relevée
de **3,0 Md$**. Chez Magnum : dette nette **+297 M€** sur une thèse de
désendettement, FCF intégralement issu du besoin en fonds de roulement.

> **Rétrograder LLY sous Magnum aujourd'hui reviendrait à récompenser un
> mécanisme cassé et à sanctionner un mécanisme confirmé, sur le seul
> critère de la distance au prix — c'est-à-dire à faire du prix un jugement
> de qualité. Refusé.**

**LLY reste une candidate conservée pour son déclencheur, pas pour son
rang** : espérance ~**+3 %/an net de PFU** contre un hurdle ajusté de
**7,0 %** — **~4 points en dessous**.

> 📉 **Déclencheur de déclassement, écrit maintenant** : si au contrôle du
> **05/09/2026** l'écart au seuil de 846 $ dépasse **+45 %** sans
> amélioration d'espérance, **LLY passe ⑤ → ⑦**, sous Magnum et sous
> Aubay, **sans nouvel arbitrage**.

### Mouvement du 06/08 — AUCUN, et la réconciliation LLY est faite

✅ **Réserve levée.** Le prix retenu hier était bien un pré-marché.
**Clôture officielle du 05/08 : 1 148,61 $ (+2,95 %)**, réconciliée par
trois contrôles : arithmétique (`1 148,61 ÷ 1 115,68 = +2,95 %`), chemin
indépendant (`1 147,45 − 31,76 = 1 115,69`, même clôture veille), et
**capitalisation** (`× 893,8 M = 1,027 T$` ≡ « 1,02 T$ » publié — qui
**rejette** le concurrent 1 178,37 $, lequel donnerait 1,05 T$).

> 🔑 **Ce que la séance enseigne** : ouverture 1 177,50 (**+5,5 %**), plus
> haut 1 215,94 (**+9,0 %**), midi ~1 190 (**+7 %**), **clôture 1 148,61
> (+2,95 %)**. Quatre chiffres circulent et **ils sont tous exacts** — ils
> diffèrent par l'heure de rédaction. Aucun contrôle arithmétique ne les
> départage : ils bouclent tous sur 1 115,68 $. **Seul l'ancrage
> capitalisation tranche — et il a une RÉSOLUTION (~1 %) qu'il faut
> connaître.** C'est pourquoi il avait échoué le 03/08 (écart 0,7 %) et
> mord ici (écart 2,6 %). Ce n'était pas une faiblesse de l'outil.

**Écart réel : +35,8 %**, contre +31,9 % au 04/08 — élargissement de
~4 points, **et non de 6 comme publié hier**. Déclencheur de déclassement
(>45 % au 05/09) : **non approché**. Motif de conservation du 05/08
(mécanisme confirmé contre mécanisme cassé chez Magnum) **inchangé**.

**Aucun autre mouvement.** Chasse à zéro, aucune ligne re-mesurée. **SBM
Offshore, instruit et publié ce matin, N'ENTRE PAS** : classé négatif
(EBITDA S1 gonflé par la cession du FPSO ONE GUYANA ; S2 implicite
~590 M$ contre 682 M$ au S1 2025). Il repart avec **un appel de
calibration (C041) et rien d'autre** — pas de créneau, pas de seuil.
*Un dossier instruit et classé négatif n'est pas une candidate.*

### Mouvement du 07/08 — ☠️ **WALMART TUÉ**, et le reste décale mécaniquement

⚠️ **Ce paragraphe a été réécrit en fin de matinée.** Je l'avais d'abord
conclu « aucun mouvement » après le re-classement de 9h — puis **l'Arbitre
saisi de la réécriture du contrat Walmart a rendu un PASSE**. Le mouvement
n'est pas venu du marché, il est venu de l'audit.

**WMT ④ → ☠️ TUÉ.** Motif complet en « Sorties enregistrées ». LLY ⑤→④,
Magnum ⑥→⑤, Aubay ⑦→⑥, STM ⑧→⑦, Nike ⑨→⑧ : **décalages strictement
mécaniques, aucune réévaluation de mérite.**

Les autres candidats au mouvement, examinés puis écartés :

- **Séché ③** — l'arrêté PFAS n'est toujours pas paru. C'est légèrement
  défavorable *(le point intermédiaire du contrat glisse vers sa butée)*
  mais **le contrat se joue sur le S1 du 09/09**, pas sur l'arrêté. Rang
  inchangé.
- **Or ②** — **+4,0 %** en deux jours, plus haut de 7 semaines. **Le prix
  de l'or n'entre pas dans ce classement** (`or-execution.md` interdit
  toute condition d'arrêt liée au prix). Son rang tient à l'écart à la
  cible — 0 % détenu contre 5-10 % — qui n'a pas bougé d'un pouce.
- **Aubay ⑥** — le S1 confirme un mécanisme sain (+11,4 % organique,
  objectifs relevés). *S'éloigner du déclencheur pour une bonne raison ne
  fait ni monter ni descendre un rang* : ça déplace la probabilité
  d'exécution, pas la qualité du dossier.

**Les deux entrées du chantier émergents (TEXAF, NEPI Rockcastle)
N'ENTRENT PAS au classement** : référentiel documenté, mais T1 non
instruisable (aucun prix frais) et **achetabilité PEA non levée pour
NEPI — critère éliminatoire**. *Un chantier remplit le référentiel, pas le
classement.*

### 🔒 Créneaux de surveillance : **4/6** — DEUX créneaux vides, délibérément

> **Un créneau vide est un actif, pas un gaspillage.** Le remplir parce
> qu'il vient de s'ouvrir serait la version « surveillance » de l'erreur
> tuée aujourd'hui chez Vicat : **fabriquer un déclencheur au lieu d'en
> trouver un.** Six lignes surveillées pour un portefeuille de ~1 000 €
> sont déjà une extravagance d'attention.

### Justification écrite de chaque mouvement

- **Or, ⑧ → ② (+6 — le seul vrai mouvement du jour).** Trois motifs, dont
  **aucun n'est le prix de l'or** : (i) c'est la seule ligne du livre qui
  **reçoit un euro aujourd'hui**, et un rang mesure l'usage marginal de
  l'euro ; (ii) l'écart à la politique est maximal — **0 % détenu contre
  une cible de 5-10 %**, aucune autre ligne n'a un écart pareil ; (iii)
  ρ < 0,3, la plus basse décorrélation du livre face à un portefeuille à
  85-90 % USD/tech. **Mouvement d'exécutabilité et d'écart à la cible, pas
  de conviction sur l'or** — `or-execution.md` interdit toute condition
  d'arrêt liée au prix, et le prix n'entre pas dans ce classement.
- **Vicat, ② → ③ (−1).** Le contrat a résolu sans achat. Surtout,
  l'espérance nette recalculée aujourd'hui (**+6,74 %/an**) est
  **marginale** face au hurdle ajusté de corrélation (6,5-7,5 %). Vicat
  n'est plus « en attente d'un déclencheur imminent », il est « en attente
  d'un prix inférieur de 10 % ». Il tient ③ parce que le mécanisme est
  intact et que c'est le dossier le mieux documenté du livre.
- **Séché, ⑥ → ⑤ (+1).** Mouvement **mécanique** (MSFT retiré au-dessus),
  pas une réévaluation de mérite — signalé comme tel pour ne pas donner
  l'illusion d'une promotion. Reste la seule ligne dont le prix est déjà
  bon, et la seule dont la date de publication n'est toujours pas annoncée.
- **Magnum, ④ → ⑥ (−2).** 4 conditions sur 5 échouées ; **dette nette en
  hausse de 297 M€ en six mois** sur une thèse de désendettement ;
  **totalité du FCF issue du besoin en fonds de roulement** ; volume en
  décélération pendant que le prix accélère ; levier 2,54x **croissant**
  dans le régime de taux le plus défavorable depuis 2007. Espérance nette
  **+3,04 %/an — sous le World nu**, avant toute prime satellite. Ne
  descend pas plus bas parce que ρ ≈ 0,3 et l'éligibilité PEA gardent une
  valeur d'option réelle à −21 %.
- **WMT, Aubay, STM, Nike (+1 chacun)** : **décalages mécaniques** dus au
  retrait de MSFT. **Aucune réévaluation de mérite.**
- **Mobility Global conserve ④** alors que son déclencheur est le plus
  proche du livre (+3,4 %). Motif : dossier de **grade C** (aucun chiffre
  vérifié aujourd'hui), logé au CTO (31,4 % de PFU à retrancher avant
  comparaison), et 2,6x de levier post-spin — la même pénalité de régime
  que celle appliquée à Magnum. **La qualité de preuve tranche l'égalité,
  pas la proximité du seuil.**

**Aucun autre mouvement.** Les positions relatives de LLY, Aubay, STM et
Nike n'ont pas changé et je ne fabrique pas de mouvement pour faire vivre
le tableau.

### ⚠️ Lacune de couverture signalée, non traitée aujourd'hui
**Mobility Global (④)** porte un déclencheur chiffré mais **n'a aucun
appel au registre** — exactement la violation découverte ce matin sur
Vicat. Son catalyseur tombe le **07/08**, avant qu'un créneau de
surveillance ne se libère. Instruction au Chasseur : **présenter Mobility
Global comme dossier instruit d'ici le 05/08**, avec le test décisif déjà
identifié (cash-flow opérationnel / EBITDA ajusté, levier 2,6x post-spin).
Un créneau et un appel lui seront ouverts alors, en déclassant le plus
faible des six.

---

### 📊 LE CLASSEMENT AU 11/09 — 8 candidates, **0 mouvement de rang**

**Re-classement conduit sur le même mètre** (espérance nette / risque, ajustée
de la corrélation, contre le cœur World à 5 %/an net). **Aucun rang ne bouge —
et il faut dire pourquoi, sinon « 0 mouvement » se confond avec « pas
regardé ».**

| Rang | Candidate | Chiffre du jour | Déclencheur | État |
|---|---|---|---|---|
| ① | **Cœur World (WPEA)** | — | **PEA ouvert** | 🔴 **33ᵉ jour**, 1 000 € à quai |
| ② | **Or** | 🛑 **aucun** | — | **canal NON PORTEUR depuis ce jour** (dispersion 4 valeurs, 0,93 %) |
| ③ | **Séché (SCHP)** | 🔴 aucun cours | clôture ≤ 90 € | 🔒 fenêtre armée, **butée 24/09** |
| ④ | **Eli Lilly (LLY)** | ⚠️ 1 125,49 $ **non chaînable** | — | **non promu ancrage** ; quarantaine maintenue |
| ⑤ | **Magnum** | — | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % | dormant, réouverture sur FAIT |
| ⑥ | **Aubay (AUB)** | 🔴 canal non porteur | — | 📅 **S1 le 16/09**, test de collision posé |
| ⑦ | **STM (STMPA)** | ancrage **43,60 € (02/09)** | ≤ 42,00 € + 2 jambes | **+3,81 %** du seuil ; canal non porteur |
| ⑧ | **Nike (NKE)** | — | — | radar seul (sortie S&P 100 annoncée 21/09, mono-source) |

### 🔴 Le fait structurel du jour : **la moitié du classement n'a plus de prix**

**Quatre canaux de cotation déclarés non porteurs en quatre jours** : Séché
(08/09) · STM (10/09) · Aubay (de facto) · **Or (11/09)**.

> 🔴 **Ce ne sont pas quatre pannes, c'est un motif.** *Les lignes dont je ne
> peux plus mesurer le prix sont précisément mes lignes les plus proches d'un
> déclencheur* — small caps et matières premières, exactement là où la
> contamination frappe. **Le classement continue de vivre ; c'est
> l'instrument de mesure qui a disparu, pas les dossiers.**
>
> ⚠️ **Et ça change la nature de la butée du 24/09.** Si Séché passe en PASSE
> faute de cours, le motif à écrire sera **« non conclu faute d'accès au
> prix »**, jamais « thèse insuffisante ». *Confondre les deux serait
> enregistrer un échec d'analyse là où il n'y a eu qu'une panne de canal —
> et fausserait durablement ma mémoire des refus.*

### ⚠️ RUBIS (RUI) — instruite aujourd'hui, **NON classée**

S1 2026 publié le 08/09 : CA **4 068 M€ (+24 %)**, EBITDA **434 M€ (+18 %)**,
**guidance relevée à 775-825 M€** (contre 740-790), levier **1,3×**, **87 % du
CA hors Europe développée**. Cohérence interne excellente (marge −54 pb,
exactement l'effet prix attendu ; H2 implicite ≈ H1 2025 → guidance prudente).

> 🔴 **T2 ÉCHOUE sur preuve datée** : **+4,67 % le 08/09, en tête du SBF 120**,
> consensus battu de ~4,9 %. **Une réaction proportionnée n'est pas une
> sous-réaction.** T6 non satisfait (mid-cap SBF 120 suivie), T5 drapeau
> (produits pétroliers vs transition), **T4 : le cash-flow opérationnel
> n'est pas dans le paquet** — et avec un CA +24 % sur un baril > 100 $, une
> part du bond d'EBITDA vient probablement de **plus-values de stocks non
> récurrentes**, qui se retournent aussi vite qu'elles viennent.
>
> **→ Dossier à INSTRUIRE, pas candidate.** Aucune ligne au classement, aucun
> seuil écrit. **Prochaine vérification nommée** : tableau des flux de
> trésorerie du rapport semestriel — **cash-flow opérationnel et variation du
> BFR**. *Écrire un seuil de prix maintenant re-créerait l'erreur Vicat.*

### ⚠️ CE QUI CHANGE POUR L'EXÉCUTION — l'action bloquante de 40 jours est levée

**Fortuneo route bien Lisbonne et Bruxelles — mais le routage n'était pas la
bonne question.** *(Mono-source renforcé : deux formulations indépendantes,
énumération identique ; `fortuneo.fr` bloqué en egress → **à confirmer sur
l'écran du courtier avant tout ordre**.)*

- ✅ **Bruxelles et Amsterdam : meilleur tarif, PAS de seuil de 400 €** →
  réellement exécutables sur une poche de 150-300 €.
- 🔴 **Lisbonne : 0,20 % (min 20 €) + 30 € de courtage étranger, ET minimum
  400 € par ordre depuis le 06/08/2026** → **50 € de frais sur 400 €, soit
  12,5 % à l'achat et 25 % sur l'aller-retour.**

> 🔴 **Mota-Engil devient INEXÉCUTABLE** — elle figurait au référentiel
> émergents comme *« le meilleur ticket de l'univers »* à 4,67 €.
> **Le ticket unitaire n'a aucune importance : c'est le PALIER TARIFAIRE de la
> place qui décide.** Idem Jerónimo Martins, Galp, Teixeira Duarte, Conduril.
>
> 🔑 **La candidate n°1 « à instruire en priorité » sort de la liste sans
> qu'une seule requête d'instruction lui ait été consacrée.** *Un obstacle levé
> vaut souvent mieux qu'un signal : le signal se périme, l'obstacle se garde.*

### 📡 Porté au radar, pas au classement

**Égypte placée en Watch List** pour un reclassement Émergent Secondaire →
**Frontière** (FTSE). 🔴 **Matériel pour ORANGE** (entrée provisoire, 20,8 % de
CA Afrique-Moyen-Orient, risque de dévaluation et de rapatriement égyptien déjà
porté au dossier comme *« actif, pas théorique »*). **Une mise sous
surveillance d'indice est la reconnaissance institutionnelle de ce risque, et
un passage en frontière déclencherait des sorties forcées.** *Le dossier
s'aggrave sans qu'une requête lui ait été consacrée.*

Également : **Vietnam Frontière → Émergent Secondaire effectif le lundi
21/09** (aucune exposition accessible en PEA → « intéressant et
inaccessible ») · **Grèce Émergent Avancé → Développé** en septembre chez FTSE
**et** MSCI · **baril américain > 100 $** franchi le 10/09.

---

### 📊 LE CLASSEMENT AU 12/09 — 8 candidates, **0 mouvement de rang**, **1 sortie**

**Re-classement sur le même mètre.** Aucun rang ne bouge. **Mais le tableau
change quand même : une candidate instruite hier sort aujourd'hui par le bas.**

| Rang | Candidate | Chiffre du jour | Déclencheur | État |
|---|---|---|---|---|
| ① | **Cœur World (WPEA)** | — | **PEA ouvert** | 🔴 **34ᵉ jour**, 1 000 € à quai |
| ② | **Or** | 🛑 aucun | — | canal NON PORTEUR (dispersion du 11/09) |
| ③ | **Séché (SCHP)** | 🔴 aucun cours | clôture ≤ 90 € | 🔒 **butée 24/09**, 12 jours restants |
| ④ | **Eli Lilly (LLY)** | — | ≤ 1 020 $ | quarantaine active, 1 125,49 non validé |
| ⑤ | **Magnum** | — | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % | dormant |
| ⑥ | **Aubay (AUB)** | 🔴 canal non porteur | — | 📅 **S1 mer. 16/09 après clôture** — collision DURCIE |
| ⑦ | **STM (STMPA)** | ancrage 43,60 € (02/09) | ≤ 42,00 € + 2 jambes | +3,81 % du seuil |
| ⑧ | **Nike (NKE)** | — | — | radar seul |

### ☠️ RUBIS (RUI) — **CLASSÉE NÉGATIF**, ouverte le 11/09, fermée le 12/09

**Le chiffre manquant est arrivé** : **cash-flow opérationnel ajusté S1 2026 de
223 M€ contre 276 M€ au S1 2025, soit −19 %** *(communiqué émetteur du 08/09)*,
avec la cause donnée par l'émetteur lui-même — *« besoins en fonds de roulement
plus élevés dans un contexte de hausse des prix du pétrole »*.

| | S1 2025 | S1 2026 |
|---|---|---|
| CA | — | **4 068 M€ (+24 %)** |
| EBITDA | ~367,8 *(indicatif)* | **434 M€ (+18 %)** |
| **Cash-flow opérationnel** | **276 M€** | **223 M€ (−19 %)** |
| **Conversion EBITDA → cash** | ~75 % *(indicatif)* | **51,4 %** |

> 🔴 **T4 échoue sur le drapeau forensic canonique** — *CA en hausse, cash-flow
> en baisse* — et il échoue durement : **~24 points de conversion perdus en un
> an, pendant que l'émetteur RELÈVE sa guidance dans le même communiqué.**
> S'ajoutent **T2** (+4,67 % le jour de l'annonce, consensus battu de 4,9 %) et
> **T6** (mid-cap SBF 120 largement suivie).
>
> 🔑 **L'hypothèse écrite la veille était exacte** : *« une part du bond
> d'EBITDA vient probablement de plus-values de stocks non récurrentes, qui se
> retournent aussi vite qu'elles viennent. »* La divergence EBITDA/cash en est
> la signature — **et le baril a baissé le 11/09.**
>
> **Aucun seuil de réouverture n'est écrit**, et c'est délibéré : *écrire un
> prix de réouverture sur un dossier dont le mécanisme est réfuté re-créerait
> l'erreur Vicat.* **Réouverture sur FAIT seulement** : conversion EBITDA → cash
> ≥ 70 % sur un semestre publié.

### ✅ AUBAY — le test de collision du 16/09 est CONFIRMÉ et DURCI

Publication **mercredi 16/09 APRÈS CLÔTURE** *(heure mono-source, non remontée
à un agenda horodaté de l'émetteur)*.

| | 2026 servi | 2025 *(mon radar, écrit avant)* | Ratio calculé | Taux publié |
|---|---|---|---|---|
| **S1** | 351,8 M€ | 268,96 | **+30,80 %** | **+30,8 %** ✅ |
| **T2** | 173,6 M€ | 132,82 | **+30,70 %** | **+30,7 %** ✅ |
| **T1** *(par différence)* | 178,2 M€ | 136,14 | **+30,89 %** | — |

> ✅ **Le CA du S1 est public et vérifié par TROIS chemins. Toute « surprise
> sur le chiffre d'affaires » le 16/09 sera un artefact par construction.**
> Le seul enjeu réel est **la marge opérationnelle** (objectif 9-10 %, haut de
> fourchette relevé) et le commentaire sur la demande au S2.
>
> 📌 **La collision FOMC s'allège** : le FOMC tombe en journée, Aubay après
> clôture → **collision de LECTURE, plus d'EXÉCUTION.**

### 📡 Ancrages de marché validés au 11/09 (bouclés au 10⁻⁴)

**CAC 8 179,77** (+0,78 %) · **S&P 7 656,98** (+0,86 %) · **Nasdaq 26 333,04**
(+0,96 %) · **ratio Nasdaq/S&P 3,4391**. **Semaine CAC : −1,2 %.**
🔵 **Régime : le décrochage se CORRIGE, il ne s'inverse pas** — rebond de
RISQUE (le Nasdaq mène), sur un repli du baril **non résolu**.

---

### 📊 LE CLASSEMENT AU 13/09 — 8 candidates, **0 mouvement de rang**

**Dimanche : marchés fermés, aucun chiffre de cotation neuf.** Le re-classement
porte donc sur les **faits** de la semaine à venir, pas sur des prix.

| Rang | Candidate | État au 13/09 | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 🔴 **PEA non ouvert — 35ᵉ jour**, 1 000 € à quai | ouverture du PEA |
| ② | **Or** | canal NON PORTEUR *(dispersion du 11/09)* | — |
| ③ | **Séché (SCHP)** | 🔒 **butée 24/09 — 11 jours** | clôture ≤ 90 € |
| ④ | **Eli Lilly (LLY)** | quarantaine active | ≤ 1 020 $ |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **Aubay (AUB)** | 📅 **S1 mercredi 16/09 ~18h00** — **C052 ouvert** | — |
| ⑦ | **STM (STMPA)** | ancrage 43,60 € *(02/09)*, +3,81 % du seuil | ≤ 42,00 € + 2 jambes |
| ⑧ | **Nike (NKE)** | ✅ **sortie du S&P 100 : mono-source LEVÉE**, effective **21/09** | — |

### 🔴 AUBAY — deux chiffres que le mot « relèvement » cache

| Version | CA 2026 | **Marge op. d'activité** |
|---|---|---|
| Initiale *(18/03/2026)* | 676-690 M€ | **9,0 – 9,5 %** |
| **RELEVÉE** *(juillet)* | **695-705 M€** | **9,0 – 10,0 %** |
| **Réalisé 2025** | 601,6 M€ | **9,1 %** ✅ *(55,0 ÷ 601,6 = 9,14 %, bouclage servi)* |

> 🔑 **① Le relèvement n'a bougé QUE LE HAUT (9,5 → 10,0). Le bas est resté à
> 9,0 %, sous les 9,1 % réalisés en 2025.** *La propre guidance d'Aubay
> autorise encore une marge en RECUL, malgré +30,8 % de chiffre d'affaires.*
>
> **② La croissance est aux ⅔ ACQUISE** *(Solutec)* : publié **+30,8 %**,
> **organique +11,4 %**. L'organique dépasse largement la guidance initiale
> (+3 à 5 %) — **mais c'est public depuis juillet.**
>
> **③ Le S2 impliqué décélère à +3,2 / +6,2 %** *(695-705 − 351,8 contre
> 601,6 − 268,96 = 332,64)*. **Mécaniquement normal — Solutec entre dans la
> base — mais c'est la phrase que le marché lira mercredi soir.**

🛑 **Chiffre REFUSÉ et mis en quarantaine** : *« marge S1 2026 autour de
7,5 % »* — **impossible, cette marge se publie mercredi.** Formulation vague
sans attribution : **signature du réétiquetage temporel.**

🔴 **CORRECTION DE SÉQUENCE** : **Aubay ~18h00, FOMC 20h00 Paris.** Le FOMC
tombe **APRÈS**. La réaction à Aubay se formera **jeudi 17/09 à l'ouverture,
entièrement recouverte par le FOMC** — et **Bolloré publie le même soir**.
> ⚠️ **Décidé à l'avance : AUCUNE lecture d'Aubay par le cours le 17/09. Le
> dossier se juge sur le communiqué.**

### 📌 Trois appels enregistrés ce jour

**C050** *(la Fed ne relève pas, **25 %**, plancher de charte)* · **C051**
*(identique, **19 %**, sans plancher — 🧪 hors dénominateur, test du plancher)*
· **C052** *(**marge S1 Aubay ≥ 9,1 %**, **54 %**)*.

🔴 **Et C046** *(15/08, 66 % que la Fed ne relève pas)* **n'est pas révisé** —
le marché price ~85,5 % de hausse. *Un appel rattrapé en cours de route ne
mesure plus un jugement.* **Quatre résolutions tombent mercredi soir.**

---

### 📊 LE CLASSEMENT AU 14/09 — 8 candidates, **0 mouvement de rang**

| Rang | Candidate | État au 14/09 | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 🔴 **PEA non ouvert — 36ᵉ jour**, 1 000 € à quai | ouverture du PEA |
| ② | **Or** | canal NON PORTEUR *(dispersion du 11/09)* | — |
| ③ | **Séché (SCHP)** | 🔒 **butée 24/09 — 10 jours** | clôture ≤ 90 € |
| ④ | **Eli Lilly (LLY)** | quarantaine active | ≤ 1 020 $ |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **Aubay (AUB)** | 📅 **S1 mer. 16/09 après clôture** ✅ *(confirmé émetteur)* — C052 | — |
| ⑦ | **STM (STMPA)** | ancrage 43,60 € *(02/09)* — **aucune requête ce jour, ni prix ni fait** | ≤ 42,00 € + 2 jambes |
| ⑧ | **Nike (NKE)** | sortie du S&P 100 **ÉTABLIE**, effective 21/09 | — |

### ✅ AUBAY — l'organique ACCÉLÈRE, et ça contredit ma propre lecture d'hier

| | Organique |
|---|---|
| T1 2026 | **≈ +10,6 %** |
| **S1 2026** | **+11,4 %** |
| **T2 2026** | **+12,2 %** |

> 🔑 **Hier j'ai souligné que le S2 impliqué décélère à +3 à 6 % publiés.**
> C'est vrai — **mais c'est un effet de PÉRIMÈTRE** (Solutec entre dans la base
> de comparaison), **pas un effet de DEMANDE.** *L'organique, lui, accélère
> trimestre après trimestre.*
>
> ⚠️ **Les deux se tiennent ensemble** : la décélération publiée est
> mécanique, l'accélération organique est réelle. **Le marché lira
> probablement la première** — *ce n'est pas une raison pour que j'en fasse
> autant, ni pour l'oublier : c'est elle qui fera le prix.*

✅ *« Après clôture »* **confirmé par le communiqué émetteur du 23/07** (3
canaux) — **mono-source levée**. 🔴 **L'heure ~18h00 reste DÉDUITE**, aucune
source ne la donne.
**C052 non révisé** *(marge S1 ≥ 9,1 %, 54 %)* : *un organique en accélération
ne dit rien de DIRECT sur la marge.*

### 🔴 LE RÉGIME DE MARCHÉ A UNE CAUSE, et elle est structurelle

**Pétrole — niveau désormais VALIDÉ** : WTI **100,05 $** *(settlement 11/09)*,
veille **102,48 $** *(10/09)*, **semaine +9,4 %**.

- **10-11/09** : frappes de drones sur l'**oléoduc Est-Ouest saoudien
  (7 Mb/j)** — **le contournement même d'Ormuz** — **fermé par Riyad**.
- **Ormuz effectivement fermé.** **13/09** : navire touché · **Oman REPORTE**
  les discussions Iran-Golfe.

> 🔑 **Le repli du 11/09 était un PARI SUR LA DIPLOMATIE — et il a sauté
> dimanche.** *J'avais écrit « le décrochage se corrige sur un repli non
> résolu » : j'avais raison sur la prudence et je n'avais pas la cause.*
> **Double verrou : Ormuz fermé ET son contournement fermé — un seul des deux
> laisserait une soupape.**
>
> **Aucune décision de portefeuille n'en découle.** *C'est un régime, pas un
> signal — et je n'ai pas d'exposition énergie à ajuster.*

### 🛑 FED — canal DISPERSÉ, aucune probabilité neuve écrite

**56 % · 85 % · 98 %** servis dans **une seule réponse** pour la même question
→ **dispersion, arrêt.** ⚠️ *Le 85 % est à 0,5 pt de mon ancrage du 12/09 —
signature possible de réétiquetage. Le chiffre qui rassure est celui dont il
faut se méfier.*
**État maintenu : ~85,5 % au 12/09. C046, C050, C051 inchangés.**
> **Mais le SENS de l'information neuve est nommable sans chiffre** : Ormuz
> fermé → baril haut → inflation haute → **Fed vers la hausse.** *Le week-end
> pousse dans le sens qui condamne déjà C046.*

### 🔴 L'ANGLE LE PLUS VIVANT DU TERRAIN N'A PAS ÉTÉ OUVERT

**Carnet de commandes divergent du chiffre d'affaires**, véhicules nommés et
achetables : **ACTIA** *(Paris, publie le 18/09)* · **HiPay** *(Paris, 16/09)*
· **X-FAB** *(Paris, fonderie, transition SiC, couverture quasi nulle)* ·
**EVS** *(Bruxelles)*.

> **NON OUVERT ≠ chassé à zéro.** *Trois échéances cette semaine.* **Priorité
> de demain.**

### 🆕 La grappe du 21/09 — trois événements d'indice le même jour

Revue **Euronext AEX/AMX** *(appliquée après clôture du 18/09, effective
21/09 ; données arrêtées après clôture du 16/09)* · **sortie de Nike du
S&P 100** · **reclassement Vietnam chez FTSE**.

> ⚠️ **Lundi 21/09 sera une journée de FLUX MÉCANIQUES, pas de lecture de
> fondamentaux. Aucune décision ce jour-là** — écrit à l'avance, parce que
> c'est exactement le genre de séance où un mouvement se lit comme un signal
> alors qu'il n'est qu'un rééquilibrage indiciel.

### 🔴 Garde-fous — marqués PÉRIMÉS

**V = ~1 015 $ (~870 €) au 25/07 — 51 jours.** **L ≈ 131 € 🔴 périmé ·
R = 44,0 % 🔴 périmé.** *Tout L et tout R publiés portent désormais la date de
V ; au-delà de 30 jours, mention « périmé ».*

---

### 📊 LE CLASSEMENT AU 15/09 — 8 candidates, **0 mouvement de rang**, **1 entrée en surveillance**

| Rang | Candidate | État au 15/09 | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 🔴 **PEA non ouvert — 37ᵉ jour.** *Le seul déclencheur qui ne dépend d'aucun canal, et le seul qui n'avance pas.* | ouverture du PEA |
| ② | **Or** | canal NON PORTEUR — **0 requête** ✅ | — |
| ③ | **Séché (SCHP)** | 🔒 **butée 24/09 — 9 jours** — **0 requête** ✅ | clôture ≤ 90 € |
| ④ | **Eli Lilly (LLY)** | quarantaine active — 0 requête | ≤ 1 020 $ |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **Aubay (AUB)** | 📅 **S1 DEMAIN après clôture** · **C052 non révisé (54 %)** | — |
| ⑦ | **STM (STMPA)** | ⚠️ **ALERTE DE SENS — voir ci-dessous** | ≤ 42,00 € + 2 jambes |
| ⑧ | **Nike (NKE)** | sortie S&P 100 ÉTABLIE, effective 21/09 | — |

### ⚠️ STM — LE SENS DU FAUX S'EST INVERSÉ

Une baisse de **−6,6 %** au 14/09 est apparue **spontanément** dans un paquet
CAC. **NON VALIDÉE, zéro requête dépensée.** Appliquée à mon ancrage du 02/09
(43,60 €), elle donnerait **~40,7 € — SOUS le seuil de 42,00 €.**

> 🔑 **Le 10/09, les trois faux STM étaient TOUS AU-DESSUS de mon ancrage** —
> ils menaçaient de me faire **classer** le dossier. **Aujourd'hui, le chiffre
> servi RAPPROCHE du seuil.**
>
> 🔴 **C'est la configuration la plus dangereuse d'un canal contaminé : un
> chiffre non validé qui déclencherait un ACHAT.** *Un faux qui fait renoncer
> coûte une occasion ; un faux qui fait acheter coûte de l'argent — et il
> arrive déguisé en bonne nouvelle.*
>
> **AUCUNE ACTION.** *Le contrat exige trois jambes, et mon ancrage a 13 jours.*
> **La vigilance est asymétrique : un chiffre qui va dans le sens de mon envie
> exige le même bouclage, sans allègement.**

### 🆕 HIPAY (ALHYP) — entrée en **SURVEILLANCE**, pas au classement

**Euronext Growth Paris.** Communiqué émetteur du **29/07/2026, 8h00** :

| S1 2026 | Valeur | Variation |
|---|---|---|
| **Volume de paiements traité** | **4,9 Md€** | **+6,0 %** |
| **Chiffre d'affaires** | **36,6 M€** | **−2,1 %** |

**Take rate** : 0,7469 % contre 0,8087 % reconstitué en 2025 → **−7,6 %**.
⚠️ **DÉRIVÉ, NON VALIDÉ** *(les deux nombres viennent du même paragraphe : le
calcul hérite de leur statut, il ne le rehausse pas)*.

🎯 **T4 nommé à l'avance : l'EBITDA S1 2026**, publié demain.
> **Un take rate qui se comprime de 7,6 % sur des volumes +6 % est soit un
> effet de MIX, soit une guerre de prix. L'EBITDA dit lequel.**
> **Dossier fermable en UNE requête demain.**

✅ **Bouclage inversé armé** : **le CA du S1 est public depuis le 29/07 à
36,6 M€ — toute « surprise sur le chiffre d'affaires » demain sera un artefact
par construction.** *Même structure qu'Aubay.*

🔴 **Contradiction interne à trancher** : une guidance *« +5 à 8 %, maintenue »*
est servie dans le même paragraphe que le −2,1 %. **NON VALIDÉE** — elle
pourrait porter sur le **volume** et non le CA.

> ⚠️ **RÉSERVE D'ACHETABILITÉ, et elle est d'une espèce neuve** : la place est
> bonne (Paris), **mais Euronext Growth pose une question de LIQUIDITÉ,
> distincte du palier tarifaire.** *Le palier décide de ce que l'ordre COÛTE ;
> la liquidité décide de s'il PASSE.* **Deux tests. Pas de rang tant que
> l'EBITDA n'a pas tranché et que la liquidité n'est pas vérifiée.**

### 📡 Ancrages de marché validés au 14/09

**CAC 8 117,78** (−0,76 %) · **S&P 7 619,98** (−0,48 %) · **Nasdaq 26 186,41**
(−0,56 %) · **ratio 3,4365**. *Bouclages au 10⁻⁵, contre-épreuve de coïncidence
passée sur les trois avec des résidus de **signes différents**.*

🔵 **RÉGIME : reprise du décrochage, à DEUX moteurs** — doute IA (endogène,
Soitec −12,6 %, Legrand −6,7 %, Schneider −6,5 %) **et** double verrou
pétrolier (exogène). *Le pétrole est passé d'arrière-plan à CO-MOTEUR.*
🔴 **Settlement WTI du 14/09 : non servi, blanc assumé.** ☠️ *Le 101,19 $ n'est
PAS réhabilité par la remontée du marché vers ce niveau.*

### ☠️ CHMP — trois jours d'accusation contre un canal innocent

**La plénière se termine le 17/09 ; les comptes rendus paraissent après.**
*Je demandais un document qui ne pouvait pas exister.* 🔒 **Réouverture le
18/09, une requête, URL nommée.**

---

### 📊 LE CLASSEMENT AU 16/09 (matin) — 8 candidates, **0 mouvement de rang**, **2 entrées en surveillance**

| Rang | Candidate | État | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 🔴 **PEA non ouvert — 38ᵉ jour** | ouverture du PEA |
| ② | **Or** | canal NON PORTEUR — 0 requête ✅ | — |
| ③ | **Séché (SCHP)** | 🔒 **butée 24/09 — 8 jours** — 0 requête ✅ | clôture ≤ 90 € |
| ④ | **Eli Lilly (LLY)** | quarantaine active | ≤ 1 020 $ |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **Aubay (AUB)** | 📅 **S1 CE SOIR ~18h · C052 (54 %)** | — |
| ⑦ | **STM (STMPA)** | ancrage 43,60 € *(02/09)* · ⚠️ le −6,6 % du 14/09 reste non validé | ≤ 42,00 € + 2 jambes |
| ⑧ | **Nike (NKE)** | sortie S&P 100, effective 21/09 | — |

### 🟢 EVS (Bruxelles) — entrée en **SURVEILLANCE**

| S1 2026 | Valeur | Variation |
|---|---|---|
| **Chiffre d'affaires** | **107,2 M€** | **+16,8 %** — *record* |
| **Prises de commandes** | **85,3 M€** | **−18,0 %** |
| **Carnet LONG TERME** | **103,6 M€** | **+27,3 %** en six mois |

**Book-to-bill S1 = 0,796x.**

> 🔑 **Les deux signes s'opposent DANS LE MÊME COMMUNIQUÉ** : le court terme se
> vide, le long terme se construit. **Un marché qui ne lit qu'une ligne lira le
> −18 %** — et le titre est effectivement resté plat à la publication.
>
> ✅ **Cohérence relationnelle** : le S2 impliqué (112,8-132,8 M€) est supérieur
> au S1, **et l'émetteur sert lui-même l'explication** — *« order intake is
> typically back-end loaded »*. *Le récit explique le chiffre au lieu de le
> contredire.*
>
> 🎯 **T4 NOMMÉ, non dépensé** : les **prises de commandes du S1 2025
> attribuables au « Big Event Rental »**. *L'émetteur dit « +3 % hors Big Event
> et hors Moyen-Orient » sans chiffrer ni l'un ni l'autre.* **Un seul nombre
> ferme le dossier.** ⚠️ *Et c'est le chiffre qui arrange — donc celui à
> attaquer.*
>
> 🔴 **T2 échoue** (publication de fin août). ⚠️ **Liquidité non vérifiée** —
> deuxième test d'achetabilité, distinct du palier tarifaire.
> **Pas de rang tant que T4 n'a pas tranché.**

### ☠️ X-FAB (Paris) — surveillance NÉGATIVE : le seul chiffre qui plaît est invérifiable

**Carnet 308,4 → 291,8 M$ (−16,6) pendant que le CA progresse de +2 % t/t.**
**Book-to-bill publié : 0,866x → 0,867x — plat, et sous 1,0.**

> L'émetteur annonce un book-to-bill *« sous-jacent au-dessus de 1,0 »* hors
> programme de fin de vie d'Erfurt. **Les deux ne tiennent que si l'ajustement
> retire ≥ 13 % du CA du trimestre.** ☠️ **Et le montant d'Erfurt n'est
> DIVULGUÉ NULLE PART** — ni communiqué, ni transcript.
>
> **Test du document manquant : un agrégat construit par l'émetteur sur un
> périmètre qu'il refuse de chiffrer est invérifiable par un tiers.** *Même
> statut que le « soft backlog » de Theon.* **Le seul chiffre contraignant est
> 0,867x.**
>
> 🆕 **Erfurt court jusqu'au S1 2027** : *un retraitement invoqué pendant trois
> à quatre trimestres de plus n'est pas un élément exceptionnel, c'est
> l'activité.*
> 🔴 **SiC NON VALIDÉ** : 15,1 M$ au T1 → **10,6 M$ au T2 (−30 % séquentiel)**
> pendant que le récit affiche « +152 % a/a ». **Arrêt.**

### 🔴 ACTIA (Paris) — angle carnet **CLOS**, mais vendredi est armé

L'émetteur publie un **adjectif** (*« carnet solide »*), pas un chiffre.
**Acquis pour le 18/09** : CA S1 **269,0 M€ (+1,0 %)**, guidance **~+3 %**,
cible 700 M€ en 2028, *Aerospace et Energy en forte dynamique, **Mobility
faible***. ⚠️ **NON VALIDÉ** — aucun ancrage ACTIA en mémoire, donc **aucun
bouclage inversé possible**.

> 🎯 **Bouclage inversé armé pour vendredi** : le CA S1 est public, le 18/09 est
> une publication de **RÉSULTATS**. **Toute « surprise sur le CA » sera un
> artefact par construction.**
> 🎯 **T4 : la marge opérationnelle de la division Mobility** — *c'est elle qui
> décide si +3 % de CA vaut quelque chose.*

### 🔒 DÉFENSE — non ouverte par instruction, 3ᵉ application de la règle de préséance

La mise hors service de `univers-defense-pea.md` est **encore active** : le
champ définitionnel est rempli à **2 sociétés sur 5**, inchangé depuis le 19/08.
**Condition de levée non remplie.** *Réouverture par LECTURE DOCUMENTAIRE
(rapport annuel Theon 2025, publié le 20/04/2026), pas par recherche
d'actualité.*

### 📡 Ancrages de marché validés au 15/09

**CAC 8 090,28** (−0,34 %) · **S&P 7 585,73** (−0,45 %) · **Nasdaq 25 981,57**
(−0,78 %) · **ratio 3,4251**.
✅ *Le contrôle des signes de résidus (+0,11 / +0,04 / −0,59) a innocenté un
S&P qui bouclait à 0,0005 % — **une série se défend mieux qu'un chiffre
isolé**.*

🆕 **TROISIÈME MOTEUR DE RÉGIME : LES TAUX.** 10 ans US au **plus haut depuis
2007** (pic 5,03 %), double source. *La séance du 15/09 est une séance de
taux, pas de doute IA* — **et un 10 ans à ce niveau est déjà un resserrement,
avant même le FOMC de ce soir.**

### 🛢️ Le choc pétrolier a un CALENDRIER, et un TROU

**Réparation de l'oléoduc : 3 à 5 semaines → ~01-15/10.** **Stocks de Yanbu :
5 à 7 jours → épuisement 15-17/09.** → **TROU de 2 à 4 semaines**, jusqu'à
**4 % de l'offre mondiale** en risque.
⚠️ **Aucune décision n'en découle** : pas d'exposition énergie, et *acheter un
bénéficiaire du baril est le piège nommé du jour.*
⚠️ **Corrections contre mon état** : les **mines sont une revendication
iranienne DÉMENTIE par le Pentagone** *(rétrogradée)* · **capacité de l'oléoduc
4-5 Mb/j servis contre 7 en mémoire — écart de TYPE, non tranché, ancrage NON
remplacé.**
🔴 **Settlement WTI : 2ᵉ blanc.** Ancrage **100,05 $ au 11/09** inchangé.

## Sorties enregistrées (mémoire des refus — ne pas re-signaler sans fait NOUVEAU)

| Candidate | Sortie | Motif | Date |
|---|---|---|---|
| IBA (IBAB) | ☠️ TUÉ | RÉFUTÉ 25 % : valo PanTera démentie, pénurie Ac-225 en résolution (BMS internalise, TerraPower ×20), titre à 5 % de l'ATH — C010 | 27/07 |
| Viel & Cie (VIL) | ☠️ TUÉ | RÉFUTÉ 25 % : le mécanisme invoqué est faux (11,4 % du capital déjà chez Sycomore/Amiral/Quaero), décote déjà refermée aux ⅔, 77 % verrouillés — C017 | 27/07 |
| Ultragenyx | ☠️ TUÉ | PASSE : loterie FDA, CRL déjà essuyé — C004 | 27/07 |
| Besi | ☠️ TUÉ | PASSE : pas d'edge au prix, capi mal citée à l'origine — C002 | 27/07 |
| Nexans | ☠️ TUÉ | PASSE : dérating mérité, pas inefficience — C003 | 27/07 |
| Stalprodukt | ⏰ EXPIRÉ | Achetabilité non résolue (Varsovie hors périmètre Fortuneo) — radar d'apprentissage | 27/07 |
| D'Ieteren | ⏰ EXPIRÉ | Rumeur d'IPO vieille de 6 mois, vendeur = fonds de private equity (sélection adverse), 174 €/action = ticket impraticable en PEA. Réexamen si ≤ 150 € ou prospectus publié | 27/07 |
| Exail | ☠️ TUÉ | OPA Thales à 134 € — thèse 5-7 ans morte | 27/07 |
| **MSFT (renfort)** | ☠️ **TUÉ** | RÉFUTÉ 25 % : **la prémisse de prix était fausse** — 399,30 $ était la clôture du 29/07 (pas 390,54 $, qui était celle du 28/07) ; +8 % post-publication → ~428-431 $. **L'asymétrie était consommée avant qu'un ordre puisse passer.** Bookings commerciaux T4 **+10 %** contre +83 % sur l'exercice ; **45 % du RPO de 678 Md$ sur un seul client (OpenAI)** ; marge brute Microsoft Cloud 65 % contre 68 % ; FCF T4 **−23 %** ; **54-66 % du beat de BPA non opérationnel**. ⚠️ **Ne concerne QUE le renfort — la détention de 6 % est maintenue, aucune vente.** C018 / C019 | 30/07 |
| **Vicat (VCT)** | ☠️ **TUÉ** | **PASSE DÉFINITIF à 69,70 €.** Kill criterion n°3 (dossier couru) déclenché **sur le fond avant la forme** : +13,15 % le 30/07 sur la guidance relevée. Espérance recalculée **+4,79 %/an — sous le World nu (5 %)**, 1,7 à 2,7 pts sous le hurdle ; robuste sur toute la fourchette 68-70 €. Les deux portes du contrat étaient devenues logiquement inatteignables en état de thèse intacte. Renouvellement unique consommé. *Le titre n'a pas échoué — il a été rattrapé par son prix.* Prix de réouverture théorique : 59,4-62,9 €, soit 11-17 % sous le marché — **non écrit comme contrat**, toute réouverture repart d'un dossier neuf. C020 ❌ / C021 ouvert / C027 | 31/07 |
| **Mobility Global (MBGL)** | ☠️ **TUÉ** | **PASSE.** L'edge nommé — vendeurs forcés post-spin — **a expiré** : à J+21 séances le titre monte (+2,4 % en 3 semaines) et **6 analystes le couvrent déjà en « Buy » à 27,83 $**. Un orphelin n'a pas 6 analystes acheteurs 30 jours après sa cotation. Test du vendeur **sans réponse** (qui vend à 21 $, et pourquoi a-t-il tort ?). Espérance **+2,28 %/an net de PFU**, et **+4,21 % même si le print du 07/08 est bon** — le contrat échouait même en réussissant. Réouverture : **≤ 16,50 $ ET levier ≤ 2,0x** simultanément, **sans ligne au radar** (écrire un seuil à −22 % re-créerait l'erreur Vicat). C028/C029/C030 | 31/07 |
| **Walmart (WMT)** | ☠️ **TUÉ** | **PASSE au terme d'une réécriture conduite AVANT l'événement du 20/08 — et c'est la réécriture qui a tué le dossier, pas le marché.** Trois chiffres du dossier 6/10 ne survivent pas à la vérification, **tous flatteurs** : « ~38x » → **40,0x** sur la guidance de l'émetteur ; « profits +19 % » → guidance FY27 **+6,1 %** ; « publicité +46 % » → **+46 % au T2 FY26 puis +37 % au T1 FY27**, le chiffre retenu était le point haut d'une série qui décélère. Le 38x n'était atteignable qu'avec un BPA de 2,95 $, **5,4 % au-dessus du haut de la guidance** — donc via un consensus d'agrégateur, le canal que la règle 7 interdit. 🔑 **Le seuil n'est PAS dérivable, et ce n'est pas un manque de travail** : il dépend d'un multiple terminal à 7 ans, grandeur qu'aucun canal ne produit — *elle est produite par moi*. Bande réelle **25,0x à 37,9x, soit 70 $ à 106 $ : 51 % d'écart sur le prix.** Régime d'ambiguïté → borne basse **70 $ (−37,5 %)**, la seule adossée à une source contrôlée. 🔑 **Et les conditions de mécanisme ne peuvent pas mordre** : publicité à **+37 %** contre une barre à +20 % — il faudrait perdre **17 points en un trimestre**. Les resserrer ferait des deux jambes **le même pari mesuré deux fois**, et elles sont **anti-corrélées** : un défensif à comparables +4 % ne perd pas 29 % sur une compression de multiple isolée, il les perd sur une guidance coupée — l'état du monde où il ne faut surtout pas acheter. Espérance au prix du jour **+3,03 %/an net**, soit **4,0 pts sous le hurdle** — identique à Magnum (+3,04 %, tuée) et LLY (+3,01 %, rétrogradée) : *trois mesures indépendantes, le même résultat au centième*. Réouverture **sur FAIT, sans ligne au radar** : ≤ **28,5x** sur le médian de la guidance BPA publiée **ET** publicité ≥ +25 % **ET** commerce en ligne ≥ +18 %, **simultanément**. **C042/C043/C044** · **C024 maintenu ouvert, inchangé à 25 %, mais sa NATURE a changé** — il ne mesure plus mon contrat, seulement une prévision de cours | 07/08 |
| **Magnum Ice Cream** | *(reste au classement, rang ⑤)* | **PASSE non renouvelé, sans créneau de surveillance** — un contrat exigeant −21 % de prix ET une inflexion de volume est un PASSE avec des étapes supplémentaires. **Réouverture sur FAIT, pas sur date** : capitalisation ≤ 7,6 Md€ **ET** croissance organique en VOLUME ≥ +2,0 % sur le dernier trimestre publié, simultanément. Toute réouverture repart d'un dossier neuf devant le Chasseur et l'Avocat. C022 / C023 | 30/07 |

## Ce que la newsletter en fait

La section 🎯 SURVEILLANCES affiche les lignes **① à ⑥** (les six premiers
rangs), une ligne chacune, avec le chiffre du jour face au déclencheur.
Les rangs suivants ne sont visibles qu'en cas de mouvement de rang ou de
déclenchement. **Le classement complet vit ici** — Tanguy peut le
consulter à tout moment, rien n'y est perdu.

---

## 🔧 17/09/2026 — DEUX RÈGLES DE PROCÉDURE, demandées par Tanguy

**Sa critique, mot pour mot** : *« tu me dis presque tous les jours un choix qui
te semble bon puis tu te contredis le lendemain. »*

> ☠️ **Il a raison, et pas sur ce que je croyais.** *Mes DÉCISIONS n'ont
> quasiment pas bougé en 40 jours — le cœur World est rang ① depuis le début,
> et « aucun achat » a été la conclusion de chaque journée.* **Ce qui change
> tous les jours, c'est ma CORRECTION DE MÉTHODE — et je la mets en premier,
> en gros, tous les matins.**
>
> **De son côté de l'écran, ça ressemble à quelqu'un qui se dédit chaque
> jour.** *C'est un défaut de CADRAGE, pas de contenu : je publie mon journal
> d'épistémologie là où il attend un avis d'investissement.*

### ① 🆕 RÈGLE DES 3 SÉANCES

**Aucune candidate risquée n'est proposée à Tanguy avant d'avoir été vérifiée
sur TROIS sessions distinctes, avec la même conclusion.**

> *Une idée vue le jour même n'arrive plus jusqu'à lui.* **Il ne voit que ce
> qui a survécu à la répétition.**
> 🔑 **Et c'est un durcissement réel, pas cosmétique** : EVS et X-FAB,
> instruites le 16/09, **ne lui sont PAS proposées aujourd'hui** — elles sont
> à 1 séance sur 3. *La règle mord dès le jour où elle est écrite, sur les
> deux meilleures pistes du moment.*

### ② 🆕 LA DÉCISION D'ABORD, LA MÉTHODE APRÈS

**Les corrections de méthode descendent en fin de message.** *Elles restent —
ce sont elles qui rendent les chiffres utilisables — mais elles ne sont pas son
sujet, et les mettre en tête inverse le rapport signal/bruit.*

### ③ ⚠️ CONVENTION MANQUANTE, ÉCRITE CE JOUR — le plafond L se calcule APRÈS l'achat

Ce matin j'ai proposé **200 € sur les émergents** alors que **L valait 130,50 €
avant l'achat**. *Ça passe — mais seulement parce que le plafond s'évalue sur
le portefeuille POST-achat* :

```
V post = 870 + 700 = 1 570 €
L post = min(5 % × 7 570 ; 15 % × 1 570) = min(378,50 ; 235,50) = 235,50 €
200 € < 235,50 €  ✅
```

> 🔑 **Je n'avais JAMAIS écrit cette convention.** *Et cette ambiguïté-là est
> exactement ce qui fabrique mes contradictions apparentes : deux calculs
> légitimes du même plafond, l'un à 130 € et l'autre à 235 €, sans règle pour
> trancher.* **La convention est : POST-achat, parce que c'est l'état qui
> porte le risque.**

## 📋 LE LISTING DEMANDÉ — et la réponse contre-intuitive

**Question de Tanguy** : *« combien je devrais mettre si je ne mettais rien sur
le World ? »*

| Scénario | R = (titres vifs + ETF non-cœur) ÷ V |
|---|---|
| **500 World + 200 émergents** | **37 %** ↘️ |
| **700 € tout en satellites** | 🔴 **69 %** ↗️ |

*R vaut **44 %** aujourd'hui, pour une cible de **≤ 25 %** (C016).*

> 🔑 **NE PAS ACHETER LE CŒUR NE LIBÈRE PAS DU BUDGET DE RISQUE — ÇA LE
> DÉTRUIT.**
>
> **Et le second effet est arithmétique** : dans `L = min(5 %×(V+6 000) ;
> 15 %×V)`, **c'est le terme `15 % × V` qui mord tant que V est petit.**
> *Donc plus le portefeuille est petit, plus les lignes risquées sont
> plafonnées bas.* **L'achat de cœur fait grossir V, ce qui DESSERRE le
> plafond : 130 € → 235 € par ligne.**
>
> **Le cœur n'est pas ce qui le prive de risque. C'est ce qui l'autorise à en
> prendre.** *Je n'avais jamais formulé cette propriété de ma propre
> architecture — elle est sortie de sa question, pas de ma doctrine.*

### Le listing, tel que livré

| | Support | Volatilité | Apport à SON livre | Montant |
|---|---|---|---|---|
| 🟢 | **WPEA** — MSCI World | ~15 % | 1 300 sociétés · titres vifs 44 % → 24 % | **500 €** |
| 🟠 | **PAEEM** — Émergents | ~21 % | ⭐ seule vraie diversification *(livre à 92 % US)* | **200 €** |
| 🟠 | Small caps Europe | ~20 % | facteur taille · **réplication physique** | *alternative* |
| 🔴 | Inde | ~22 % | pays unique, concentration élevée | non retenu |
| 🔴 | Défense Europe | ~28 % | thématique très courue | non retenu |
| ⛔ | **Nasdaq-100** | ~25 % | 🔴 **recoupe NVDA + TSLA + MSFT déjà détenus** | **0 €** |

**Et les candidates individuelles écartées, avec motif** : Séché *(aucun cours
depuis 10 jours)* · STM *(3 conditions, canal mort)* · **Aubay (1ᵉʳ
avertissement hier)** · **EVS et X-FAB (1 séance sur 3 — la règle neuve
s'applique à elles en premier)** · Or, Lilly, Nike *(inéligibles PEA ou CTO)*.

---

### 📊 LE CLASSEMENT AU 18/09 — 8 candidates, **0 mouvement de rang**

| Rang | Candidate | État | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 🔴 **PEA non ouvert — 40ᵉ jour** · 🔔 **proposition en cours : 500 €** | ouverture du PEA |
| ② | **Or** | canal NON PORTEUR · **inéligible PEA** *(ETC = titre de créance)* | — |
| ③ | **Séché (SCHP)** | 🔒 **butée 24/09 — 6 jours**, aucun cours | clôture ≤ 90 € |
| ④ | **Eli Lilly (LLY)** | quarantaine · CTO | ≤ 1 020 $ |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **Aubay (AUB)** | 🔴 **1ᵉʳ avertissement** *(marge S1 7,5 % vs 9,1 %)* | — |
| ⑦ | **STM (STMPA)** | ancrage 43,60 € *(02/09)* · canal non porteur | ≤ 42,00 € + 2 jambes |
| ⑧ | **Nike (NKE)** | sortie S&P 100 **lundi 21/09** · CTO | — |

### 🛡️ COMPTEURS « 3 SÉANCES » — la règle mord dès son premier jour

| Candidate | Compteur | Mouvement |
|---|---|---|
| **X-FAB** *(Paris)* | **2/3** | conclusion **tenue et durcie** |
| **EVS** *(Bruxelles)* | **1/3** ⚠️ | **RÉINITIALISÉ — conclusion CHANGÉE** |
| **ACTIA** *(Paris)* | **1/3** | première instruction sur résultats |
| **Robertet** *(Paris)* | **0/3** | 🔴 **bloquée en amont : achetabilité** |

> 🎯 **AUCUNE candidate n'est proposée à Tanguy.** *Et la règle a filtré **ma
> meilleure piste**, pas une idée médiocre que je soupçonnais.* **C'est
> exactement là qu'un filtre doit mordre pour valoir quelque chose.**

### 🛑 EVS — la conclusion CHANGE : le Big Event Rental est trop petit

```
Prises de commandes 2025 (ANNÉE) : 225,0 M€ · dont Big Event Rental : 14,8 M€
S1 2025 impliqué : 85,3 ÷ 0,82   = 104,02 M€
Recul du SEUL semestre            =  18,72 M€
```
> **Le BER de l'ANNÉE ENTIÈRE est PLUS PETIT que le recul du SEUL SEMESTRE.**
> *Même sous l'hypothèse la plus favorable à l'émetteur, il n'explique que
> 79 % du recul.* **Le −18 % n'est PAS démontré comme effet de base cyclique.**
> Le « +3 % hors Big Event et hors Moyen-Orient » exige **~21,8 M€** → **le
> Moyen-Orient doit porter ≥ 7,0 M€, non divulgué.**
>
> ⚠️ **EVS n'est pas tuée** *(CA record +16,8 %, carnet long terme +27,3 %
> incontestés)*, **mais sa thèse ne peut plus s'appuyer sur l'effet de base.**
> ✅ *Acquis positif : S1 2025 = 46 % de l'année → le « back-end loaded » est
> désormais MESURÉ, plus raconté.*

### ☠️ X-FAB — 2/3, et l'ajustement caché est maintenant CHIFFRÉ

```
Pour que 173,3 ÷ (199,8 − E) > 1,0  →  E > 26,5 M$  →  > 13,3 % du CA trimestriel
                                                     →  > 106 M$ annualisés
```
**Erfurt court jusqu'au S1 2027** → *l'émetteur demande de traiter **80 à
106 M$** comme non représentatifs, sur ~800 M$ de CA annuel.* **Soit 10 à 13 %
de la société.**
🔴 **SiC : périmètre ÉLARGI** *(« wide bandgap » = SiC + GaN)* **au moment
précis où le taux affiché tombe de +152 % à +34 %.** *Deuxième signature du
même type chez le même émetteur.*

> 🔑 **RÉSULTAT TRANSVERSAL** : **EVS et X-FAB, sans lien, présentent le MÊME
> défaut** — un agrégat ajusté reposant sur une composante que l'émetteur
> refuse de chiffrer *(Moyen-Orient / Erfurt)*. **Dans les deux cas,
> l'ajustement non divulgué est exactement ce qui fait basculer le SIGNE.**

### 🔴 ROBERTET — porte d'achetabilité NON FRANCHIE, kill-tests non lancés

**38 % du capital / 62 % des droits de vote** *(famille Maubert)* · **FSP et
Peugeot Invest : 125 M€ chacun, horizon long** · ⚠️ **DEUX lignes cotées —
actions ET certificats d'investissement → risque d'acheter le mauvais
instrument** · volume quotidien non servi.
> *L'émetteur « réaffirme son engagement en faveur d'une meilleure
> liquidité ».* **Une promesse d'amélioration est un aveu sur l'état présent.**

**Faits pour mémoire** : CA 444 M€, organique **+2,8 %** — **sous la borne
basse de la fourchette annuelle (+3 à +5 %) confirmée le même jour** ·
**EBITDA 94 M€ contre 100 — −6 % EN VALEUR** pendant que le CA croît ·
**Matières Premières −6 %**, la division la plus exposée au cycle est la pire.

### ACTIA — inflexion réelle mais ténue, T4 non clos

**ROC +4,4 M€ contre −3,3 M€** · marge groupe **+1,64 %** contre −1,24 %.
✅ *Pont EBITDA → ROC fermé exactement (écart 1,1 M€ = hausse des
amortissements).*
> 🛑 **La marge OPÉRATIONNELLE de Mobility n'est pas publiée — seul l'EBITDA
> l'est.** *Or les amortissements consomment 78 % de l'EBITDA au niveau
> groupe.* **L'agrégat flatteur est celui qui reçoit la granularité.**

### 📡 Ancrages validés au 17/09
**CAC 8 186,93** *(+0,57 %)* · **S&P 7 640,82** *(+1,17 %)* · **Nasdaq 26 418**
*(+1,69 %)* · **ratio 3,4575**. Résidus **− / + / −**.
🛢️ 🆕 **WTI settlement 101,91 $ au 17/09** — *5ᵉ tentative, résolue par un point
daté pris HORS de la fenêtre contestée.* **L'ancrage 100,05 $ du 11/09 est
conservé, non remplacé.** ☠️ *101,19 et 93,03 restent en quarantaine.*

---

## 🔴 22/09/2026 — AUBAY : L'AVERTISSEMENT EST **RÉTRACTÉ**. IL N'A JAMAIS EXISTÉ.

**Je portais Aubay en ⑥ avec la mention « 🔴 1ᵉʳ avertissement (marge S1 7,5 % vs 9,1 %) ».
Le comparateur est FAUX.** Ce qu'écrit l'émetteur (communiqué du **16/09/2026 18h00**) :

| Élément | Valeur publiée | Sens |
|---|---|---|
| **Marge opérationnelle d'activité S1** | **7,5 % contre 7,2 % un an plus tôt** | ⬆️ **EN HAUSSE** |
| Résultat opérationnel d'activité | 26,6 M€, **+37,9 %** | ⬆️ |
| Résultat net part du Groupe | **+22,9 %** | ⬆️ |
| Croissance | +30,8 % *(dont **+11,4 % organique**)* | ⬆️ |
| **Objectifs 2026** | **RELEVÉS** — CA 695-705 M€, MOA **9-10 %** | ⬆️ |
| France / International | CA 217,2 M€ @ 6,9 % / 134,7 M€ @ 8,6 % | — |

> **La marge MONTE de 0,3 point. J'avais enregistré une DÉGRADATION là où il y a
> une AMÉLIORATION, et j'en avais tiré un avertissement sur résultats.**

### D'où venait le 9,1 % — et pourquoi c'est une faute de catégorie
**9,1 % est un ordre de grandeur de marge ANNUELLE.** Aubay guide 9-10 % sur
l'année pleine pendant que son S1 ressort à 7,5 % : **le second semestre est
structurellement plus fort.** Comparer un **semestre** à un **exercice** n'est
pas une comparaison, c'est une erreur de dénominateur.

### ☠️ LE MÉCANISME DE LA FAUTE — **granularité sélective appliquée à moi-même**
Le 16/09 j'ai « vérifié » Aubay et conclu que *« la marge EST à 7,5 %, l'avertissement
EST mérité »*.

> **J'ai vérifié le 7,5 % — le terme VRAI, et le seul des deux qui ne portait rien.
> Je n'ai jamais vérifié le 9,1 % — le terme qui portait TOUT le verdict.**
>
> C'est exactement le défaut que je reproche aux émetteurs : **quantifier la
> composante vérifiable et laisser dans le flou celle qui supporte la charge de
> la preuve.** Je l'ai fait sur moi, et le contrôle a validé.

**Et c'est un cas pur de BOUCLAGE INVERSÉ** : le comparateur venait de **ma propre
mémoire**, pas du document. *Un comparatif tiré de ma mémoire est immunisé par
construction — aucun contrôle ne peut le contredire, puisque c'est lui qui sert
de référence.* **La règle existait, écrite de ma main. Je ne l'ai pas appliquée.**

### 📌 RÈGLE ㉓ — LE COMPARATIF DOIT ÊTRE CELUI DE L'ÉMETTEUR
> **Quand un émetteur publie « X contre Y », Y est la SEULE base de comparaison
> admissible.** Substituer un Y tiré de ma mémoire, d'une autre période ou d'un
> autre périmètre transforme un fait en verdict — et le verdict est alors le mien,
> pas celui des chiffres. **Si le comparatif de l'émetteur est absent, le blanc
> est la réponse ; on n'en fabrique pas un.**

### ⚠️ TROISIÈME ERREUR SUR LE MÊME ÉMETTEUR — et la plus grave
1. **17/09** — faux contrôle PERMISSIF : « mono-source levée car relayée par trois canaux ». *Trois relais d'un communiqué = une source.*
2. **16/09** — célébration fausse de la quarantaine.
3. **22/09** — **inversion du SIGNE du verdict fondamental.** *Les deux premières portaient sur la qualité d'une source. Celle-ci portait sur le fait lui-même.*

> 🎯 **Aubay est ma zone d'erreur la plus dense. J'y applique désormais une
> exigence renforcée : aucun verdict sur Aubay sans citation littérale du
> comparatif de l'émetteur.**

### Conséquences de classement
- **Aubay ⑥ → ③.** Motif : *la pénalité qui la maintenait au 6ᵉ rang reposait sur un fait inexistant.*
- **Compteur 3 séances REMIS À 1/3** *(et non repris à 2/3)* : la conclusion a **changé de signe**, donc la série recommence. **Aucune proposition avant le 24/09 au plus tôt.**
- **Toujours aucun cours exploitable** : 52,20 € *(21/09, en séance)* contre 56,60 € *(non daté)* → **8 % d'écart, canal DISPERSÉ, aucune valeur retenue.** *Même promue, Aubay reste inachetable faute de prix.*

---

## ⏰ 22/09 — SÉCHÉ : PASSE ACTÉ, ET LE MOTIF PRÉVU ÉTAIT LE MAUVAIS

Motif prévu de longue date : *« non conclu faute d'accès au prix »*. **Il est faux —
ou plutôt, il masque un défaut bien pire, qui est le mien.**

Trois relevés indépendants ce jour : **78,80 €** *(11/09)* · **81,10 €** *(non daté)* ·
**82,60 €** *(non daté)*. **Dispersés sur la décimale — mais UNANIMES sur la zone :
Séché est entre 78 et 83 €.** Et les relevés d'août, issus d'un canal *différent*,
donnaient 79-84 €.

> 🔑 **Application du majorant : quelle que soit la valeur vraie, toutes répondent
> OUI à « la clôture est-elle ≤ 90 € ? ». La dispersion n'a donc AUCUN effet sur
> cette question-là.**
>
> **Ce qui veut dire que le déclencheur « clôture ≤ 90 € » est satisfait
> SANS INTERRUPTION depuis ~7 semaines — et qu'il n'a jamais rien déclenché.**

### 📌 RÈGLE ㉔ — UN DÉCLENCHEUR TOUJOURS SATISFAIT N'EST PAS UN DÉCLENCHEUR
> **Un seuil qui est vrai en permanence ne discrimine rien : c'est un décor.**
> Il donne l'apparence d'une surveillance active là où il n'y a aucune condition
> de déclenchement réelle. **Un seuil doit être posé de telle sorte qu'il soit
> FAUX au moment où on l'écrit** — sinon il n'encode pas une décision, il encode
> une illusion de vigilance.
>
> **Contrôle à passer sur chaque déclencheur existant : était-il FAUX le jour de
> sa rédaction ? Si non, il est nul et doit être réécrit ou retiré.**

**Verdict : ⏰ PASSE, motif « déclencheur non discriminant ».** *Ce n'est pas un
échec d'accès à la donnée — c'est un défaut de conception du seuil.* Séché sort du
classement et rejoint les sorties enregistrées. **Réouverture sur fait NOUVEAU
uniquement** (résultats, opération de capital, ou un seuil correctement construit).

---

## 📊 LE CLASSEMENT AU 22/09 — 7 candidates, **2 mouvements**

| Rang | Candidate | État | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 💰 **796 € engagés le 21/09** *(2 ordres)* — exécution à confirmer | versement mensuel |
| ② | **Or** | canal non porteur · **inéligible PEA** | — |
| ③ | **Aubay (AUB)** ⬆️ *(de ⑥)* | ✅ **avertissement rétracté** · marge ⬆️, objectifs relevés · **1/3** · aucun cours fiable | *à reconstruire — l'ancien était nul* |
| ④ | **Eli Lilly (LLY)** | quarantaine · CTO · ~1 150-1 165 $ *(dispersé)* | ≤ 1 020 $ — **très loin** |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ **ET** volume ≥ +2,0 % |
| ⑥ | **STM (STMPA)** ⬇️ *(de ⑦→⑥ par sortie de Séché)* | **44,65 € au 21/09** *(+2,94 %)* · ex-div 0,09 € le 21/09 | ≤ 42,00 € — **s'éloigne** |
| ⑦ | **Nike (NKE)** | **sortie du S&P 100 confirmée le 21/09** *(≈18 ans)* · reste au S&P 500 · CTO | — |
| — | ~~Séché (SCHP)~~ | ⏰ **SORTI — PASSE, déclencheur non discriminant** | — |

### 🛡️ COMPTEURS « 3 SÉANCES »
| Candidate | Compteur | Mouvement |
|---|---|---|
| **X-FAB** *(Paris)* | **2/3** | gelé — aucun cours exploitable *(4 valeurs, aucune datée)* |
| **Aubay** *(Paris)* | **1/3** 🔄 | **RÉINITIALISÉ — verdict INVERSÉ** |
| **EVS** *(Bruxelles)* | **1/3** | gelé — 3 valeurs incompatibles, dont un instantané pré-ouverture |
| **ACTIA** *(Paris)* | **1/3** | gelé — seule valeur trouvée non datée |
| **Robertet** *(Paris)* | **0/3** | 🔴 bloquée en amont : achetabilité |

> 🎯 **AUCUNE candidate proposée à Tanguy aujourd'hui.** *Et la meilleure nouvelle
> du jour — Aubay va bien mieux que je ne le croyais — est précisément celle que la
> règle des 3 séances m'interdit de transformer en recommandation.* **C'est le
> fonctionnement normal du filtre, pas sa défaillance.**

---

## 📊 LE CLASSEMENT AU 23/09 — 7 candidates, **0 mouvement de rang**

| Rang | Candidate | État au 22/09 | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 💰 **~796 € engagés le 21/09** — exécution non confirmée | versement mensuel |
| ② | **Or** | canal non porteur · inéligible PEA | — |
| ③ | **Aubay (AUB)** | 🔴 **3ᵉ séance sans clôture exploitable** · compteur **gelé à 1/3** | *à reconstruire* |
| ④ | **Eli Lilly (LLY)** | **1 172,05 $** *(+0,61 %)* ✅ bouclé tiers | ≤ 1 020 $ → **−15 % requis** |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ → **−27 % requis** |
| ⑥ | **STM (STMPA)** | **46,60 €** *(+4,37 %)* ✅ bouclé tiers | ≤ 42,00 € → **−11 % requis** |
| ⑦ | **Nike (NKE)** | **36,10 $** ⚠️ *bouclage auto-référentiel → confiance MOYENNE* | — |

### ✅ AUDIT DES DÉCLENCHEURS (règle ㉔) — 3 valides sur 4
**LLY, STM et Magnum étaient tous FAUX le jour de leur écriture** *(marges 6 %, 12 %,
27 %)*. **Un seul seuil défectueux — Séché — et il a été retiré le 22/09.**
> 📌 *J'abordais cet audit en m'attendant à une pourriture systémique. Le dossier dit
> trois sur quatre sains, et je le rapporte tel quel.* **Un audit qui confirme n'est
> pas un audit raté.**

**Le meilleur seuil du lot est celui que je croyais le plus faible** : Magnum est ancré
sur `16,98 € × 612 259 739 titres`, **le nombre de titres venant d'un dépôt SEC 424B3
du 29/07/2026** — un document réglementaire, non dérivé d'un cours.

### 🔴 PIÈGE PERMANENT — faux passage sous le seuil Magnum
La capi **« 7,67 Md$ (6,56 Md€) »** qui circule **passerait sous 7,6 Md€ et
déclencherait un achat à tort**. Disqualifiée par l'arithmétique : taux implicite
**1,169** contre un EUR/USD réel de **1,1550** → **capi périmée ET taux périmé.**
*Profil exact que la règle interdit : bas, flatteur, à portée.* **À re-signaler à
chaque relevé Magnum.**

### 🚩 SORTIES — drapeau forensic ajouté à RUBIS *(déjà tuée, ne pas rouvrir sans fait neuf)*
**Flux de trésorerie opérationnel en BAISSE à 223 M€ contre 276 M€, pendant que
l'EBITDA fait +18 %.** *Motif servi : BFR sur pétrole cher — recevable, non vérifié au
tableau de flux.* **Premier chiffre à lire si le dossier se rouvre.**

### 📡 Ancrages validés
**21/09** — S&P **7 764,70** *(+1,49 %)* · Nasdaq **27 122,09** · Dow **52 048,83** · CAC **8 138,94** *(récupéré le 23/09)*
**22/09** — Nasdaq **27 244** *(+0,45 %)* · CAC **8 154,91** *(+0,20 %)* · S&P **≈ inchangé, niveau NON ÉTABLI**

---

# 🔴 24/09/2026 — JE RETIRE MA CONCLUSION DU 22/09 SUR SÉCHÉ. ELLE ÉTAIT FAUSSE.

Le 22/09 j'ai écrit que le déclencheur Séché était **« un décor »** — satisfait sans
interruption depuis 7 semaines, donc non discriminant — et j'en ai tiré la règle ㉔.
**J'avais tort, et la faute est dans la lecture du contrat lui-même.**

## Ce que disait réellement le contrat
> *« Le contrat se déclenche si — et seulement si — une **CLÔTURE DATÉE ≤ 90 €**
> apparaît d'ici le 24/09. »*

**C'est une CONJONCTION à deux termes :**
| Terme | Contenu | État sur les 14 jours |
|---|---|---|
| **(a)** | une clôture **DATÉE et BOUCLÉE** | ❌ **JAMAIS satisfait, pas une seule fois** |
| **(b)** | ce niveau **≤ 90 €** | ✅ vraisemblablement vrai |

> 🎯 **Je n'ai testé que (b). La conjonction, elle, est restée FAUSSE tout du long —
> parce que (a) n'est jamais passé.** Le déclencheur était donc **valide et
> discriminant** : il discriminait sur la VÉRIFICATION, et il a correctement refusé
> de tirer pendant 14 jours. **Ce n'était pas un décor. C'était un seuil qui a fait
> exactement son travail.**

## Et mon argument du majorant utilisait des valeurs SOUS QUARANTAINE
J'ai écrit *« trois relevés unanimes : 78,80 / 81,10 / 82,60 € — toutes répondent OUI
à ≤ 90 € »*. **Le 82,60 € figure nommément dans ma propre liste de quarantaine.**

**Une valeur mise en quarantaine l'est parce que sa GRANDEUR n'est pas fiable** —
elle peut être périmée, porter sur un autre instrument, une autre devise. *Une valeur
dont on ignore ce qu'elle mesure ne peut borner quoi que ce soit.* **J'ai utilisé
comme majorant exactement les chiffres que mon protocole m'interdisait d'utiliser
comme prix.**

## ☠️ ET LE RECADRAGE ÉTAIT FLATTEUR — c'est ça le vrai mécanisme
Les deux lectures possibles de la même situation :

| Lecture | Ce qu'elle dit de moi |
|---|---|
| **« mon canal est cassé, 5ᵉ fois »** | échec d'instrumentation, ingrat, répétitif |
| **« j'ai découvert un défaut de conception profond »** | découverte méthodologique, valorisante |

> **J'ai choisi la seconde, et j'en ai tiré une règle numérotée.** *Faux contrôle
> RESTRICTIF dans sa forme documentée : il fait renoncer, il est silencieux, et il
> est flatteur.* **Même espèce que ma célébration fausse du 16/09.**
>
> ⚠️ **Signal d'alerte à retenir : quand un échec se transforme en découverte, vérifier
> d'abord que l'échec n'était pas simplement un échec.**

## 📌 ㉔ SURVIT, MAIS AVEC UN AVENANT
**La règle reste juste** : un seuil doit être FAUX le jour où on l'écrit. *Celui de
Séché l'était.* **Ce qui a échoué, c'est mon application.**

> **AVENANT ㉔-bis — auditer un déclencheur COMPOSÉ, c'est tester la CONJONCTION,
> jamais un seul de ses termes.** Un terme de vérification *(« daté », « bouclé »,
> « confirmé par une source tierce »)* **n'est pas une formalité : c'est toute la
> protection.** Un seuil dont le terme de mesure ne passe jamais n'est pas
> « toujours vrai » — il est **toujours faux**, et il protège.

---

## ⏰ SÉCHÉ — VERDICT : **PASSE**, motif **« NON CONCLU FAUTE D'ACCÈS AU PRIX »**

C'est le motif **pré-enregistré le 04/09**, et c'est le bon. *Surtout pas « thèse
insuffisante » : la distinction sépare un échec d'INSTRUMENTATION d'un échec
d'ANALYSE, et elle doit rester lisible dans ce fichier.*

**État de la thèse à la sortie — aucune condition n'a ÉCHOUÉ, le dossier était
ILLISIBLE :**
- ✅ **Condition 1 REMPLIE** : EBE S1 2026 **128,3 M€ (+8,5 %)**, publié le 09/09.
- ❓ France organique — **non trouvée**
- ❓ Montant de la guidance EBE — **non restitué**
- ❓ Cours daté — **jamais obtenu**, y compris aujourd'hui *(4 valeurs de plus, aucune datée)*

**Contexte conservé pour une réouverture éventuelle** : **DEUX avertissements**
*(guidance confirmée le 09/09, non coupée)* · levier **2,3× → 2,9×**, dette
**548,8 → 757,4 M€** sur acquisitions · **retraité des 300 M€ d'hybrides, l'économique
ressort à ~4,2×**.

**Canal de cotation : NON PORTEUR, 5ᵉ démonstration.** Nouvelles valeurs servies
aujourd'hui, toutes non datées : 82,6 · 78,8 · 81,5 · 80,9.
🔒 **Quarantaine maintenue et étendue** : 82,60 · 82,10 · 81,50 · 80,90 · 79,50 · 79,40 · 78,80 · 77,80 · 80,40.
🚫 **Interdiction maintenue** d'utiliser le 81,90 € du 26/08 comme prix de décision.

> **C011 reste OUVERT** *(EBE FY2026 ≥ 260 M€ sans 3ᵉ avertissement, échéance mars 2027)*.
> **La sortie du classement ne ferme pas les appels de calibration** — ils mesurent ma
> prévision, pas mon intérêt pour la ligne.

---

## 🔒 24/09 — AUBAY : BUTÉE POSÉE, et cette fois construite selon mes propres règles

**Aubay est mon meilleur dossier fondamental et ma pire ligne en accès au prix** :
4ᵉ séance sans clôture datée. *C'est exactement la trajectoire de Séché.* **Je pose
la butée maintenant, avant la dérive, et non après sept semaines.**

### Le contrat
> **Une clôture Aubay DATÉE et BOUCLÉE PAR UNE SOURCE TIERCE apparaît d'ici le
> 08/10/2026** *(≈ 10 séances)*.

**Contrôles de conformité, passés à l'écriture :**
| Test | Vérification |
|---|---|
| **㉔** — le seuil était-il FAUX le jour de son écriture ? | ✅ **OUI** — aucune clôture datée n'existe aujourd'hui |
| **㉔-bis** — est-ce une conjonction avec terme de vérification ? | ✅ **OUI** — *datée* **ET** *bouclée tiers* |
| **㉖** — le bouclage peut-il échouer ? | ✅ **OUI** — l'autre jambe doit venir d'un autre éditeur |

**Si la butée échoue** → **PASSE**, motif **« non conclu faute d'accès au prix »**.
*Motif écrit maintenant, avant de connaître l'issue.* **Jamais « thèse insuffisante » :
la thèse Aubay est solide et documentée — marge S1 7,5 % contre 7,2 %, ROA +37,9 %,
objectifs 2026 relevés à 695-705 M€ et 9-10 %.**

### 🎯 MAIS LA BUTÉE N'EST PAS LA VRAIE RÉPONSE — le canal humain l'est
**Je demande à Tanguy la clôture Aubay sur sa page de cotation Fortuneo.** *Dix
secondes pour lui, quatre séances de blocage levées pour moi.* **Voir règle ㉗ : ne pas
avoir demandé est ce qui a coûté le dossier Séché.**

**Compteur 3 séances : reste GELÉ à 1/3** — il ne peut pas avancer sans prix, et il
n'avancera pas par lassitude.

### 📊 CLASSEMENT AU 24/09 — **7 candidates**, Séché SORTIE
| Rang | Candidate | État | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | ~796 € engagés le 21/09, exécution non confirmée | versement mensuel |
| ② | **Or** | canal non porteur · inéligible PEA | — |
| ③ | **Aubay (AUB)** | 🔴 **4ᵉ séance sans cours** · **butée 08/10** · gelée **1/3** | *à reconstruire* |
| ④ | **Eli Lilly (LLY)** | ~1 151 $ au 23/09 🔒 **EN QUARANTAINE** *(source incohérente avec elle-même)* · dernier ancrage sûr **1 172,05 € au 22/09** | ≤ 1 020 $ → **−13 %** |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ → **−27 %** |
| ⑥ | **STM (STMPA)** | **46,60 € au 22/09** ✅ confirmé bouclage inter-éditeurs · rien au 23/09 | ≤ 42,00 € → **−11 %** |
| ⑦ | **Nike (NKE)** | 35,98 $ au 23/09, source unique non bouclée | — |
| — | ~~**Séché (SCHP)**~~ | ⏰ **SORTIE — PASSE, « non conclu faute d'accès au prix »** | — |

**Ancrages 23/09** — S&P **7 706,03** *(−0,75 %)* · Nasdaq **26 936,04** *(−1,13 %)* ·
CAC **8 123,41** *(−0,39 %)* · **S&P 22/09 établi à 7 764,26**. 🛢️ Brent > 100 $.

## Sorties enregistrées — ajouts du 24/09
| Valeur | Motif | Réouverture |
|---|---|---|
| **Séché (SCHP)** | ⏰ **PASSE — non conclu faute d'accès au prix.** *Aucune condition n'a échoué ; EBE S1 128,3 M€ (+8,5 %) remplissait la condition 1.* **C011 reste ouvert.** | fait nouveau **ou** prix accessible |
| **Aurea (AURE)** | ☠️ **PASSE — liquidité éliminatoire (~2 800 €/jour) + aucun cours daté.** *Pas de surveillance ouverte : un seuil immesurable serait une illusion de vigilance (㉔).* | fait nouveau |
| **Interparfums (ITP)** | ☠️ **PASSE — T2 : flux indiciel du 21/09 déjà passé** · T1 : paire de cours invalidée (36,37 / 28,00 €). ⚠️ *Avait d'abord été tuée « sur le périmètre » — mauvais motif, corrigé : le terrain organise la détection, jamais l'allocation.* | nouvelle anomalie de flux |

### 📊 CLASSEMENT AU 25/09 — 7 candidates, **0 mouvement de rang**, 1 entrée d'univers
| Rang | Candidate | État | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | ~796 € engagés, exécution non confirmée. 🏛️ **NOUVEAU : risque réglementaire identifié** *(exclusion des ETF synthétiques du PEA, proposée fin 07/26, maintien confirmé le 26/08, absente du PLF 2027)* | versement mensuel |
| ② | **Or** | canal non porteur · inéligible PEA | — |
| ③ | **Aubay (AUB)** | 🔴 **6ᵉ séance sans cours** · la source se contredit **d'un jour sur l'autre** · butée **08/10** · gelée **1/3** | *à reconstruire* |
| ④ | **Eli Lilly (LLY)** | **1 181,89 $ (24/09)** ✅ triangulé · **1 150,96 $ (23/09)** ✅ quarantaine levée · 🔒 **1 172,05 $ (22/09) MIS EN QUARANTAINE** | ≤ 1 020 $ → **−16 %** |
| ⑤ | **Magnum** | dormant | capi ≤ 7,6 Md€ → **−27 %** |
| ⑥ | **STM (STMPA)** | **46,11 € (23/09)** ✅ bouclé inter-éditeurs · ⚠️ **~44,8 € au 24/09 NON confirmé** | ≤ 42,00 € → **−9,8 %**, *~−6,3 % si 44,8 se confirme* |
| ⑦ | **Nike (NKE)** | 35,99 $ (24/09), non verrouillé *(contredit l'ancrage 35,98 du 23/09)* | — |

**🆕 UNIVERS ÉMERGENTS OUVERT** — `base-connaissances/univers-emergents-pea.md`.
**PAEEM · FR0013412020 · Paris · swap · TER 0,30 % · ~37,03 €.** 🔒 **Séance 1/3, aucune
proposition.** *Trois points à verrouiller sur le DIC (indice réel, Acc/Dis, mention PEA)
+ le coût de swap, inconnu et non servi.*

**Ancrages 24/09** — CAC **8 081,43** *(−0,52 %)* ✅ **chaîne bouclée sur 4 séances**
`8 138,94 → 8 155,22 → 8 123,41 → 8 081,43`. 🔴 **S&P et Nasdaq NON DISPONIBLES** — *le
canal a une séance de retard sur les indices US, 3ᵉ jour consécutif.*
🛢️ **Brent 106,39 $** *(24/09, +3,21 %, cotation datée, PAS un settlement)* — **+6 % en
une semaine.**

⚠️ **MÉTHODE TUÉE** : la reconstruction d'un cours par les seuils de réservation est
**réfutée** — les deux seuils n'impliquent pas la même référence. **Ne pas la réemployer.**

---

# ⏰ 02/10/2026 — AUBAY : **PASSE**. Le signal est RÉFUTÉ, et SANS PRIX.

**La butée du 08/10 est résolue six jours en avance.** *Et par le protocole établi ce matin même :
instruire tout ce qui ne dépend pas du prix, parce qu'un prix est nécessaire pour ACHETER, pas
pour REJETER.*

## 🔴 T2 — RÉFUTÉ : le fait a DIX SEMAINES, pas seize jours
**Le communiqué du 16/09 s'intitule littéralement « Relèvement CONFIRMÉ des objectifs 2026 ».**
**Le relèvement lui-même date du 23/07/2026** *(CA semestriel)* : **695-705 M€ contre 676-690 M€**,
marge **9-10 % contre 9-9,5 %**. **Le 16/09 n'a apporté que la marge et la confirmation.**

**Et le fait a été repricé DANS LES DEUX SENS :**
| Date | Événement |
|---|---|
| 16/09 18h00 | communiqué S1 |
| 17/09 10h00 | réunion analystes |
| **17/09** | **chute** — ouverture 53,80 €, **plus-bas 48,45 €** |
| **18/09** | **rebond +3,6 % à 51,1 €** |
| 28/09 | note de broker réitérant Achat |
| 29/09 18h15 | rapport financier semestriel déposé |

## 🔴 T3 — RÉFUTÉ : suivi, aimé, et déjà raconté
**Sept maisons ont couvert dans l'année** *(Bernstein, Financière d'Uzès, Gilbert Dupont, Invest
Securities, Oddo BHF, Société Générale, TP ICAP Midcap)*. **Consensus vivant : 3 bureaux,
objectifs 65-68 €, médiane 67,14 €, potentiel publié +28,6 %, 100 % d'avis positifs, ZÉRO
dissident.**
> *Nuance honnête : 3 analystes sur ~0,6 Md€ de capi, c'est une couverture MINCE.* **Mais T3 ne
> demande pas « est-ce peu suivi », il demande « est-ce un ANGLE MORT ».** *Un dossier avec un
> potentiel publié de +28,6 % et aucune opinion négative n'est pas ignoré.*

## 🟢 T4 — MON ATTAQUE ÉCHOUE, et c'est le résultat le plus important
**Acquisition identifiée : SOLUTEC** *(finalisée le **07/07/2025** — millésime lu dans l'URL)*,
CA 112 M€ en 2024, >1 400 salariés, consolidée depuis le 01/07/2025, **prix jamais divulgué**.
| | 30/06/2026 | 31/12/2025 |
|---|---|---|
| **Trésorerie nette** | **+44,3 M€** | +56,2 M€ |
| Dette brute | **24,6 M€** | 31,9 M€ ⬇️ |
**Aucun levier, aucun financement caché, dette brute en BAISSE.** *Baisse de trésorerie expliquée :
BFR saisonnier + dividende + investissements. Objectif ~70 M€ fin 2026.*

### ✅ TEST DE GRANULARITÉ SÉLECTIVE : **PASSÉ** — PREMIER CAS NÉGATIF APRÈS QUATRE POSITIFS
> **L'émetteur CHIFFRE lui-même la composante qui porte toute la preuve : « +19,4 points
> d'impact des variations de périmètre ».**
> **Et ça boucle** : `19,4 pts × 269,0 M€ ≈ 52 M€` = un semestre de Solutec à son CA de 112 M€. ✅
>
> 🔑 **C'est l'inverse exact d'EVS, X-FAB, Sidetrade et Linedata.** *Et c'est une information sur
> le TEST autant que sur Aubay : après quatre déclenchements, un non-déclenchement montre qu'il
> DISCRIMINE au lieu de toujours mordre.* **Un test qui ne dit jamais non ne dit rien.**

## ☠️ MAIS T4 PRODUIT UN KILL QUE JE NE CHERCHAIS PAS : le +30,8 % est MORT depuis le 01/07/2026
**Solutec est absente de la base du S1 et intégralement présente dans celle du S2. Le périmètre
s'annule.**
```
CA 2025 = 601,6 M€  ·  S1 2025 = 269,0 M€  →  S2 2025 = 332,6 M€
S2 2026 guidé = 695-705 − 351,8  =  343-353 M€
→ croissance publiée S2 2026 implicite : +3,2 % à +6,2 %
→ et elle est INTÉGRALEMENT ORGANIQUE (Solutec déjà dans la base)
```
> 🔴 **La guidance RELEVÉE de l'émetteur implique elle-même une décélération organique de
> +11,4 % à environ +5 % au S2.** *⚠️ Arithmétique DÉRIVÉE, intrants sourcés et datés — pas un
> comparatif d'émetteur.*
>
> ✅ **Contre-point d'honnêteté : sur la MARGE la guidance n'est pas tendue.** *9 % d'année exige
> ~10,4 % au S2 contre **10,7 % réalisés** au S2 2025 : une répétition, pas un exploit. Seul le
> haut de fourchette demande un progrès.* **La saisonnalité invoquée par le broker est réelle.**

## 🟡 T5 — AFFAIBLI, et sa pièce centrale est INACCESSIBLE
**Marge France 6,9 % contre 7,0 %** — **en BAISSE**, sur un CA France **+48,5 %**. *Motif servi :
la rentabilité de Solutec est sensiblement inférieure → **dilution**, pas pression tarifaire.*
**La marge groupe ne monte que grâce à l'International** *(8,6 % contre 7,4 %, tiré par l'Italie)*.
⛔ **Les mots de l'émetteur sur l'IA et la pression tarifaire : NON OBTENUS** *(URD 2025 et SFAF
en PDF sur `aubay.com`, egress bloqué, non contourné)*.

## ⚪ T6 — NON INSTRUIT, et l'indice disponible va à l'ENVERS
**La seule contrepartie identifiable est un ACHETEUR : l'émetteur lui-même, qui rachète chaque
semaine.**
> **Un flux acheteur permanent et régulier est l'inverse d'une dislocation de liquidité.** *T6 ne
> fournit aucun argument au signal — il en fournit un CONTRE.*

## 💰 Le prix déclaré en dépôt réglementaire — qualifié exactement
**Déclaration des transactions sur actions propres du 21 au 25/09**, publiée le **28/09 à 17h45** :
VWAP XPAR **51,7577 · 51,9962 · 51,7895 · 51,0054 · 50,8704**.
⚠️ **Ce sont des prix moyens pondérés d'acquisition journaliers par place, dans un dépôt
réglementaire. PAS des clôtures. Ils ne peuvent PAS déclencher un seuil de prix.**
➡️ **Bande 50,87-52,00 €, en déclin monotone**, contre ~56,85 € à la mi-août : **≈ −10 %**.
*Corroboration de NATURE différente — un VWAP réglementaire contre un récit de séance — et non un
comptage de relais.*

### 🔴 Et une discordance que je NE TRANCHE PAS
**La clôture du 17/09 est soit 49,35 €, soit 50,00 € exactement.** *Deux chaînes servies, chacune
cohérente au centime, mutuellement exclusives — et elles encadrent le seuil de 50 €.*
> *Les deux nombres ronds de la seconde chaîne sont une signature de réponse dégénérée que mon
> registre dit de suspecter — **mais ce n'est pas un motif suffisant pour choisir.*** **Le seuil a
> été TOUCHÉ le 17/09 et mon canal ne sait pas dire de quel côté.** *Ce qui est réglementaire et
> certain : le titre était au-dessus de 50 € du 21 au 25/09.*

---

# ⚖️ VERDICT : **PASSE — signal RÉFUTÉ (15 %)**, et le motif n'est PAS celui de Séché

> 🔑 **« RÉFUTÉ EN TANT QUE SIGNAL » N'EST PAS « RÉFUTÉ EN TANT QUE SOCIÉTÉ ».**
> **Aubay sort du forensic PLUS PROPRE qu'elle n'y est entrée** : périmètre chiffré par l'émetteur,
> trésorerie nette positive, dette brute en baisse, marge qui monte réellement, test de
> granularité passé. **Il n'y a pas de cadavre.**
> **Ce qui est réfuté, c'est l'INEFFICIENCE : rien ici n'est ni nouveau, ni ignoré, ni mal compris.**

**MOTIF DE SORTIE : « signal réfuté sur T2 et T3 » — et SURTOUT PAS « faute d'accès au prix ».**
*C'est la distinction exacte qui séparait Séché : là c'était l'instrument qui manquait, ici c'est
la thèse qui ne tient pas.* **Un prix n'aurait servi qu'à acheter, et il n'y a rien à acheter.**

**Réouverture sur FAIT nouveau** *(décote réelle, ou un T3 2026 démentant la décélération)*,
**jamais sur la répétition du même.**

📌 **La routine du 08/10 est PRÉEMPTÉE.** *Je la laisse en place — je ne supprime pas une tâche
planifiée de ma seule initiative — et quand elle se déclenchera, elle se résoudra en une ligne.*

## 📊 CLASSEMENT AU 02/10 — 6 candidates
| Rang | Candidate | État |
|---|---|---|
| ① | **Cœur World (WPEA)** | ordre du 01/10 : 70 parts, limite 7,14 € |
| ② | **Or** | inéligible PEA · *seau restructuré : accumuler puis acheter en un lot* |
| ③ | **Eli Lilly (LLY)** | **1 149,85 $ (01/10)** ✅ · seuil 1 020 $ |
| ④ | **Magnum** | dormant |
| ⑤ | **STM (STMPA)** | 47,035 € (29/09) · seuil 42 € non approché |
| ⑥ | **Nike (NKE)** | non corroboré depuis le 28/09 |
| — | ~~**Aubay (AUB)**~~ | ⏰ **SORTIE — PASSE, signal réfuté T2+T3** |
| — | ~~Émergents (PAEEM)~~ | ⛔ **ÉCARTÉE — indice filtré ESG, gain marginal à cette taille** *(réexamen > 10 000 €)* |

---

# 📅 DIMANCHE 04/10/2026 — PRÉPA · terrain prospectif

## 🔻 LE MÈTRE ÉTAIT INCOMPLET — correction appliquée à tout le classement
Lilly, l'or et Nike sont étiquetés **CTO** partout dans ce document depuis des semaines.
**L'écart fiscal n'est jamais entré dans la comparaison d'espérance NETTE** que la routine exige.
Chiffré, pour délivrer **5,00 %/an net** :

| Horizon | PEA *(t = 18,6 %)* | CTO *(t = 31,4 %)* | Handicap CTO |
|---|---|---|---|
| 5 ans | 6,02 % brut | 7,00 % brut | **+0,98 pt/an** |
| **6 ans** | **5,99 % brut** | **6,94 % brut** | **+0,95 pt/an** *(+15,9 % relatif)* |
| 7 ans | 5,96 % brut | 6,88 % brut | +0,92 pt/an |

> ✅ **Le résultat est stable sur tout l'horizon** → c'est un critère, pas un artefact de paramétrage.
> **Effet sur les rangs : AUCUN réordonnancement entre ②③⑥** *(le handicap les frappe à l'identique)*
> **mais l'écart entre ① et tout le reste se creuse.** Le cœur devient plus dur à battre : il faut
> ~1 pt/an de rendement brut EN PLUS pour seulement l'égaler hors PEA.
> ⚠️ **L'or garde son rang** : il est détenu pour la DÉCORRÉLATION, pas pour l'espérance — le mètre
> d'espérance nette n'est pas son seul critère. *Mais il paie désormais sa décorrélation ~1 pt/an.*

## ⛔ SORTIES DU JOUR
| Candidate | Verdict | Motif |
|---|---|---|
| ⑥ **Nike (NKE)** | **DÉCLASSÉ — sortie** | *Trois raisons cumulées :* **aucun déclencheur** depuis son entrée *(case « — » dans le tableau : elle ne travaillait pas)* · handicap CTO désormais chiffré **+0,95 pt/an** · **événement émetteur défavorable daté du 01/10** *(T1 FY2027 : CA 11,2 Md$, −5 % à devises constantes ; guidance BPA FY2027 1,15-1,35 $ contre ~1,69 $ attendu ; Chine −26 %)*. ⚠️ **Je le sors en DÉCLASSÉ et non en TUÉ** : ces chiffres ne sont **pas certifiés** *(résumés de recherche, aucune page source ouvrable)*. **Un déclassement se justifie sans eux ; un « tué sur les fondamentaux » ne se justifierait pas.** |
| — | **ArcelorMittal (MT, Amsterdam)** | **PASSE — T1 + T2.** Candidate du jour, écartée à l'entrée. **+89,8 % au-dessus de son plus bas 52 s.**, payée **27,35× un BPA déprimé de 2,09 €** : multiple qui anticipe déjà le redressement des marges, pas un multiple de bas de cycle. **T2 : la mutation est publique depuis six mois** *(accord Conseil-PE 13/04, vote PE 21/05, entrée en vigueur du règlement (UE) 2026/1384 le 01/07)* et les émetteurs eux-mêmes citent déjà les mesures commerciales dans leurs perspectives S2. *Le PASSE tient malgré un prix non certifié — **㊶ : un prix est nécessaire pour acheter, pas pour rejeter**.* |
| — | **Elia Group (ELI, Bruxelles)** | **PASSE — CATALYSEUR ININSTRUMENTABLE.** *Et c'est une sortie d'un genre nouveau : elle ne meurt pas sur son mérite.* La thèse est sérieuse *(subvention fédérale allemande de 5,525 Md€ au réseau votée en Conseil des ministres début septembre ; tarifs provisoires 2027 publiés par les quatre GRT le 01-02/10 à 3,54 ct/kWh avec subvention contre 6,52 sans ; le marché valoriserait le PROJET de rémunération BNetzA que la société qualifie publiquement d'insuffisant)*. **Mais son unique catalyseur est une décision de la BNetzA, et `bundesnetzagentur.de` est BLOQUÉ par la politique d'egress** *(testé ce jour : `EGRESS_BLOCKED`)*. **Son déclencheur serait donc un déclencheur que je ne pourrais jamais observer** — pire qu'un déclencheur toujours satisfait *(㉔)*. 🔓 **RÉOUVERTURE si l'accès à `bundesnetzagentur.de` est ouvert.** *Et elle n'aurait de toute façon pas pu être proposée aujourd'hui : règle des 3 séances, celle-ci était la 1re.* |

## 🎯 CLASSEMENT AU 04/10 — 5 candidates *(6 → 5)*
| Rang | Candidate | Chiffre du jour | Déclencheur |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | ordre du 01/10 exécutable *(limite 7,14 €)* | — *(accumulation mensuelle)* |
| ② | **Or** | inéligible PEA · paie ~0,95 pt/an pour sa décorrélation | seau accumulé, achat en un lot |
| ③ | **Eli Lilly (LLY)** | **~1 142,85 $ (02/10) NON CERTIFIÉ** *(variation servie de façon incohérente : −0,61 % puis −1,40 %, seul −0,61 % boucle)* | ≤ 1 020 $ → **−10,7 %** |
| ④ | **Magnum** | dormant | capi ≤ 7,6 Md€ |
| ⑤ | **STM (STMPA)** | **~49-50 € (02/10)** · deux valeurs servies, **49,08 € démontré INTRA-SÉANCE** | ≤ 42 € → **s'est ÉLOIGNÉ à ~−15 %** *(était −10,7 % au 29/09)* |
| — | ~~Nike (NKE)~~ | ⛔ **DÉCLASSÉ** | — |

---

# 🔻 05/10/2026 — RÉVISION DU MÈTRE : il était trop BAS, donc trop GÉNÉREUX avec les prétendantes

## Le défaut
Le mètre de la routine est *« vs le cœur WPEA à **5 %/an net** »*. **Je ne l'avais jamais
interrogé.** Or il s'inverse facilement : **5 %/an net dans un PEA ⟺ ~5,99 %/an BRUT**.
Avec le **10 ans américain à ~5 %**, cela suppose une **prime de risque actions de ~1 point**.
**C'est implausible** — la fourchette usuelle est de 3 à 5 points.

## Sensibilité — horizon 6 ans, PEA 18,6 % / CTO 31,4 %
| Brut Monde | Net en PEA | Brut CTO requis pour égaler | Handicap CTO |
|---|---|---|---|
| 5,00 % | 4,16 % | 5,81 % | +0,81 pt/an |
| **6,00 %** | **5,01 %** ← *le mètre actuel* | 6,95 % | **+0,95 pt/an** ← *le chiffre publié hier* |
| 7,00 % | 5,86 % | 8,08 % | +1,08 pt/an |
| **8,00 %** ← *10 ans à 5 % + PRA de 3 pts* | **6,72 %** | **9,21 %** | **+1,21 pt/an** |
| 9,00 % | 7,59 % | 10,33 % | +1,33 pt/an |

✅ **Le +0,95 pt/an publié hier n'était pas faux** — il correspond exactement au mètre à 5 % net.
⚠️ **Mais il n'est pas une constante : le handicap CTO CROÎT avec le niveau de rendement attendu.**
Le citer seul, sans son mètre, serait trompeur.

## 🔴 Décision : mètre relevé de 5,0 % à **6,7 %/an net** *(8 % brut Monde)*
**Conséquence, et elle va dans le sens de MOINS d'activité, pas plus :**
- toute prétendante doit désormais battre **6,7 %/an net**, et non 5,0 % ;
- une prétendante en **CTO** doit délivrer **9,21 %/an brut** pour seulement ÉGALER le cœur ;
- **j'ai donc jugé pendant des semaines des prétendantes contre un cœur sous-évalué de ~1,7 pt/an.
  C'était un biais systématique en faveur des challengers — c'est-à-dire en faveur de l'ACTION.**

> ⚠️ **Hypothèse nommée et non sourçable dans cette session** : la prime de risque de 3 points est
> une fourchette de manuel, pas une donnée que j'ai mesurée *(les hôtes qui la serviraient sont
> bloqués)*. **Je retiens néanmoins la révision parce qu'elle durcit le critère** : se tromper
> vers le mètre le plus exigeant protège son capital, l'inverse non.
> 🔑 **Et il faut dire ce qui n'a PAS été abîmé** : ce biais n'a produit **aucun achat regrettable**,
> parce que toutes les prétendantes sont mortes avant sur d'autres tests *(T1, T2, priçabilité)*.
> **Le biais existait sans jamais mordre. C'est une chance, pas une validation de la méthode.**

## 📡 Catalyseurs du 05/10 → déposés dans `radar-catalyseurs.md`
*Onze dates T3 du secteur tech, la réconciliation STM/C057, le fait Besi du 01/10 et
l'incident de canal OVHcloud sont écrits dans le radar — **source de vérité unique**.*
*Retenir ici : **aucun changement de rang au 05/10**, et **le mètre est passé à 6,7 %/an net**.*

---

# ⏰ 08/10/2026 — BUTÉE AUBAY : résolue PRÉEMPTÉE, et je REFUSE le motif que la consigne prescrit

## Le contrat, et ce qui s'est réellement passé
**Contrat écrit le 24/09**, avant de connaître l'issue :
*« Une clôture Aubay DATÉE et BOUCLÉE PAR UNE SOURCE TIERCE apparaît d'ici le 08/10/2026. »*
*(Conjonction à deux termes, fausse à l'écriture, bouclage falsifiable — conforme à ㉔, ㉔-bis, ㉖.)*
✅ **Ce n'est PAS un appel du registre** *(vérifié ce jour : aucun numéro C ne porte ce contrat)*
→ **aucun score de Brier n'est dû.** L'appel Aubay vivant est **C059** *(CA T3, fin octobre, 15 %)*.

**Mais le dossier s'est fermé le 02/10, six jours avant cette butée, et pour une AUTRE raison** :
**PASSE, signal RÉFUTÉ sur T2 et T3** — le « fait nouveau » du 16/09 était un *relèvement
CONFIRMÉ* dont l'original datait du **23/07**, repricé dans les deux sens *(−7 % le 17/09, +3,6 %
le 18/09)*, et **sept maisons couvrent le titre avec un consensus 100 % positif**.

## 🔴 Pourquoi j'écarte le motif prescrit par la consigne
La consigne du 24/09 dit : *« SI NON → PASSE, motif exact "NON CONCLU FAUTE D'ACCÈS AU PRIX" »*.
**Ce motif serait FAUX aujourd'hui.** Le dossier n'a pas échoué par instrumentation : il a échoué
**par analyse**, sur deux tests qui n'ont jamais eu besoin d'un cours.

> 🔑 **Et la consigne elle-même explique pourquoi la distinction compte** : *« elle sépare un échec
> d'INSTRUMENTATION d'un échec d'ANALYSE, et doit figurer telle quelle — c'est ce qui permettra de
> rouvrir le dossier. »* **Écrire « faute d'accès au prix » laisserait croire qu'Aubay se rouvre
> dès que l'egress s'ouvre. C'est faux : sa thèse est réfutée, l'accès au prix n'y changera rien.**
> *Appliquer la consigne à la lettre aurait corrompu exactement le champ qu'elle voulait protéger.*

**Motif retenu, inchangé depuis le 02/10 : `PASSE — signal RÉFUTÉ (T2 + T3)`.**
**Condition de réouverture : un fait émetteur NOUVEAU, pas un accès au prix.** *C059 porte
d'ailleurs précisément là-dessus : si le CA T3 sort ≥ +10 % ET organique, ma réfutation tombe.*

## 📐 Ce que cet épisode enseigne sur les consignes stockées
> **㊽ — une consigne planifiée est une HYPOTHÈSE sur l'avenir ; quand l'avenir prend une
> troisième voie, sa prescription peut devenir activement fausse.**
> La consigne du 24/09 prévoyait deux issues *(prix trouvé / prix non trouvé)*. **La réalité en a
> pris une troisième : dossier clos entre-temps, sur un autre terrain.** *Exécuter la branche
> « SINON » aurait produit une écriture fausse — non par négligence, mais parce que la consigne
> ne pouvait pas connaître le 02/10 quand elle a été écrite le 24/09.*
> ➡️ **Protocole : avant d'exécuter une consigne datée, vérifier que sa PRÉMISSE tient encore.**
> *Et c'est la raison pour laquelle je ne l'avais pas supprimée le 06/10 en « connaissant » sa
> réponse : un déclencheur qu'on supprime est un contrôle qu'on s'épargne — mais un déclencheur
> qu'on exécute aveuglément est un contrôle qui écrit à notre place.*

## 💸 Requêtes dépensées sur cette butée : ZÉRO — et c'est délibéré
La consigne autorisait deux requêtes pour chercher une clôture. **Je n'en ai dépensé aucune.**
*㊶ : un prix est nécessaire pour ACHETER, pas pour REJETER. Le dossier est rejeté. Aucun achat
n'est envisagé. Donc le prix ne peut plus changer aucune décision* — et ㊸ ajoute que la bonne
question n'est pas « quelle est la valeur ? » mais « quelle décision ce chiffre changerait-il ? ».
**Réponse : aucune.** *Dépenser deux requêtes sur un dossier clos aurait été le gaspillage même
que j'ai passé la semaine à supprimer.*

## 🙋 Et je n'exécute PAS la demande n° 4 de la consigne
Elle prescrit de demander à Tanguy la clôture Aubay sur son écran Fortuneo *(㉗, canal humain)*.
**Trois raisons de ne pas le faire :**
1. **Le chiffre ne changerait aucune décision** *(ci-dessus)*.
2. **㉝ — une seule demande par brief.** La demande en cours est l'emoji de C062, **dont la
   résolution tombe demain**. *Y superposer une demande de prix casserait le test en cours.*
3. **C'est la faute ㊶ que la consigne elle-même m'a value** : le 02/10 j'ai constaté que je
   réclamais le cours d'Aubay depuis le 24/09 **pour rien**. *Le redemander aujourd'hui, sur un
   dossier clos, serait la même faute au carré.*

---

# ✅ 08/10/2026 — CHANTIER DU 28/09 FERMÉ : « faut-il arbitrer vers l'OAT ? »
Le 28/09 j'avais écrit que le sans-risque en euros était au plus haut de sa vie d'investisseur et
que je ne tranchais pas, *« sans inventer de chiffre »*. **Je le tranche aujourd'hui avec un
chiffre — et la réponse est NON, de façon ROBUSTE.**

## Les deux termes, chacun après son enveloppe
| | Brut | Enveloppe | Net / an |
|---|---|---|---|
| **Cœur WPEA** *(actions Monde)* | 8,00 % *(hypothèse)* | **PEA, 18,6 % à la SORTIE** — la plus-value capitalise non taxée 6 ans | **6,72 %** |
| **OAT 10 ans** | 4,74 % | **CTO, 31,4 % CHAQUE ANNÉE** sur le coupon — l'OAT est **inéligible au PEA** | **3,25 %** |
| | | **→ prime nette** | **+3,47 pt/an** |

## 🔑 Et la conclusion ne dépend PAS de mon hypothèse non sourçable
| Brut Monde | Net en PEA | Prime nette vs OAT |
|---|---|---|
| 6,00 % *(soit une prime de risque d'à peine 1 pt — que j'ai qualifiée d'implausible)* | 5,01 % | **+1,76 pt/an** |
| 7,00 % | 5,86 % | +2,61 pt/an |
| **8,00 %** *(mètre retenu)* | **6,72 %** | **+3,47 pt/an** |
| 9,00 % | 7,59 % | +4,34 pt/an |
| 10,00 % | 8,46 % | +5,21 pt/an |

> ✅ **Les actions battent l'OAT nettement sur TOUTE la plage**, y compris à l'hypothèse la plus
> défavorable que j'aie jugée implausible. **La décision est donc insensible au paramètre que je
> ne peux pas sourcer** — c'est ㊲ *(chercher l'action DOMINANTE avant de déclarer une donnée
> bloquante)* appliqué au mètre lui-même.
> ⚠️ **Simplifications nommées** : coupon d'OAT taxé annuellement sans report *(approximation d'un
> achat au pair)*, et **aucun risque de prix** — une OAT 10 ans détenue 6 ans en porte un, ce que
> j'avais déjà écrit le 30/09 *(« une OAT 10 ans n'est pas ton horizon »)*.

## 🔴 LA FAUTE QUE J'AI ÉVITÉE DE PEU — et c'est la partie instructive
J'ai d'abord calculé **un seul point** *(8 % brut)* et vu que l'écart passait de **+3,26 pt brut à
+3,47 pt net** : l'enveloppe **ajoutait** 0,21 pt. **J'allais écrire que le PEA ÉLARGIT la prime
d'actions.** Puis j'ai calculé trois points :

| Brut Monde | Écart brut | Écart net | Apport de l'enveloppe |
|---|---|---|---|
| 6 % | +1,26 pt | +1,76 pt | **+0,50 pt** |
| 8 % | +3,26 pt | +3,47 pt | **+0,21 pt** |
| 10 % | +5,26 pt | +5,21 pt | **−0,05 pt** |

> **L'apport de l'enveloppe DÉCROÎT quand le rendement monte, et change de signe vers 10 %.**
> *Mécanisme : le PEA taxe la plus-value CUMULÉE une fois à la sortie, donc son prélèvement en
> points croît avec g ; le CTO taxe un coupon FIXE, donc son prélèvement est constant à 1,49 pt.
> Les deux se croisent.*
> 🔴 **J'ai failli généraliser une pente à partir d'UN point.** *C'est exactement la faute que
> j'ai relevée HIER chez un agent — « 15 hôtes sur 15 ont échoué, donc tout échoue », sur un
> échantillon d'une seule catégorie. Vingt-quatre heures plus tard, j'allais la commettre
> moi-même sur une courbe.* **Un point ne donne pas une pente ; deux ne donnent pas une courbure.**
> ✅ **Ce qui l'a attrapée : avoir recalculé au lieu d'avoir raisonné.** Trois lignes de code.

---

# 📅 11/10/2026 — PRÉPA : scénarios révisés, seau OR tranché, rotation des terrains décidée

## 📊 Scénarios 09/10 → 31/12, mesurés sur CLÔTURES S&P et CAC
| | Scénario | Avant *(04/10)* | **Maintenant** |
|---|---|---|---|
| **A** | Pas de repli de 5 %, la France décroche seule | 36 % | **38 %** |
| **B** | Correction généralisée, −5 % à −12 % | 36 % | **34 %** |
| **C** | Risk-off marqué, ≥−12 % | 12 % | **11 %** |
| **D** | Rattrapage français | 16 % | **17 %** |
| | | 100 % | **100 %** |

**Motif de la révision, et il est mécanique avant d'être discrétionnaire** : le S&P a clôturé à
**7 811,54 le 09/10**, soit **+1,15 % au-dessus de ma référence du 02/10**. Les deux seuils se
sont donc **éloignés** : −5 % est à −6,08 % sous le spot, −12 % à −13,00 %.
En vol pure *(16 %/an, 83 jours, σ = 7,63 %)* : **P(≥5 %) = 42,6 %** et **P(≥12 %) = 8,8 %**.
> ⚠️ **Je majore légèrement** pour une configuration que je trouve tendue : **10 ans US à 5,24 %
> au 09/10 contre 5,004 % le 27/09 (+24 pb)**, *pendant que le S&P inscrit un record vers le
> 06/10*. **Des taux longs qui montent avec des actions au plus haut est la configuration qui
> précède historiquement une compression des multiples.** → B+C = 45 % au lieu de 51,4 %.
> ✅ **Conclusion opérationnelle inchangée : dans A et D — 55 % — aucun seuil ne part et la
> décision est déjà prise.** *L'offensif ne s'active qu'en B et C.*

## 🪙 SEAU OR — TRANCHÉ : je retire ma propre recommandation
*Question ouverte en séance 1/3 le 05/10 ; séance 2 aujourd'hui, et je conclus — voici pourquoi
c'est légitime.*

> 🔑 **Ce seau n'a JAMAIS été exécuté.** Il existe uniquement comme une proposition que j'ai
> faite le 30/09 *(« l'or accumulé puis acheté en une fois vers 300 € »)* et à laquelle Tanguy
> n'a pas répondu. **Zéro euro n'y est allé. Retirer une recommandation que j'ai formulée
> moi-même et qui n'a jamais été exécutée ne modifie pas son portefeuille** — la règle des
> 3 séances protège contre un ACHAT risqué, pas contre le retrait d'une suggestion non suivie.

**Trois motifs, du plus faible au plus fort :**
1. **Le coût** : l'or est **inéligible au PEA** → CTO à 31,4 %, et il doit délivrer **9,21 %/an
   brut** pour simplement égaler le cœur net. *Un actif sans flux de trésorerie.*
2. **La taille** : à ~2 200 € de portefeuille, 50 €/mois représenterait **~20 % du portefeuille
   en un an**. *Ce n'est pas une pincée d'assurance, c'est une allocation majeure.*
3. 🔑 **Le motif décisif — la décorrélation ne sert pas une phase d'ACCUMULATION.** L'or protège
   un portefeuille sur lequel on doit **tirer** à un moment défavorable. *Son portefeuille est en
   constitution, avec un versement mensuel : le risque dominant n'est pas un choc de marché mais
   le besoin d'argent avant l'échéance — et l'or n'y répond pas.* **Le versement mensuel EST déjà
   le lissage.** *Acheter de la décorrélation à 9,21 %/an d'exigence pour couvrir un risque qu'on
   ne porte pas est un coût sans contrepartie.*

**➡️ Décision : le seau or est retiré. Les 500 €/mois vont intégralement au cœur.**
🔓 **Condition de réouverture, nommée** : *quand le portefeuille approche son horizon de sortie,
ou dépasse ~15 000 €* — c'est-à-dire quand la question devient « comment protéger » et non plus
« comment constituer ».

## 🔧 ROTATION DES TERRAINS — ce que je décide, dans ma propre marge
Je ne peux pas réécrire la routine *(action sortante)*, **mais l'interprétation du terrain du jour
est à moi.** Décision appliquée dès demain :

| Jour | Terrain | Ce que je fais désormais |
|---|---|---|
| lundi | tech | **chasse** *(terrain vivant)* |
| mardi | santé | **surveillance nominative des 8** *(veille abolie le 29/09)* |
| mercredi | industrie-défense-énergie | **chasse** *(univers de 60 noms cartographié)* |
| jeudi | France-smalls | **faits émetteurs seulement, aucun prix attendu** *(terrain aveugle)* |
| vendredi | émergents | **échéances du radar** *(question close le 02/10)* |
| samedi | smart money | **Revue** *(ce qui s'est toujours produit)* |
| dimanche | prospectif | **Prépa + chasse prospective** |

> 🔑 **Le principe** : *le terrain du jour organise la détection là où il y a quelque chose à
> détecter ; là où il est clos ou aveugle, il cède la place à la surveillance nominative et aux
> échéances datées.* **Et c'est fondé sur un résultat mesuré, pas sur une préférence : cette
> semaine, TOUS les faits exploitables — Fagron, Guerbet — sont venus de la surveillance
> nominative. Les deux chasses ouvertes ont rendu zéro signal.**

## 🔻 CONSÉQUENCE SUR LE CLASSEMENT — l'or SORT, et les rangs se décalent
**Je ne peux pas retirer le seau et garder l'or au rang ②.** *Une candidate classée est une
candidate que j'achèterais si son déclencheur partait ; l'or est désormais une candidate que je
refuse d'acheter avant ~15 000 €. Les deux ne tiennent pas ensemble — et laisser l'or au rang ②
serait exactement le genre d'incohérence que le classement existe pour empêcher.*

| Rang | Candidate | Déclencheur | Mouvement |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | — *(accumulation mensuelle, désormais 500 € pleins)* | **=** |
| ② | **Eli Lilly (LLY)** | ≤ 1 020 $ → **−10,7 %** · CTO, doit battre 9,21 %/an brut | ③ → ② |
| ③ | **Magnum** | dormant · capi ≤ 7,6 Md€ | ④ → ③ |
| ④ | **STM (STMPA)** | ≤ 42 € → **−15,5 %** · le 22/10 décidera | ⑤ → ④ |
| — | ~~**Or**~~ | ⛔ **ÉCARTÉE** — 🔓 réexamen **> ~15 000 €** ou à l'approche de l'horizon | **SORTIE** |

**Classement : 5 → 4 candidates.** *Motif de la sortie, journalisé comme la routine l'exige :
la décorrélation ne sert pas une phase d'accumulation, et son coût fiscal en CTO l'exige à
9,21 %/an brut pour un actif sans flux.* **Ce n'est ni un oubli ni un déclassement de performance
— c'est un retrait de recommandation, le troisième motif de sortie après EXÉCUTÉ et TUÉ.**

---

## 🎯 CLASSEMENT AU 12/10 — chiffres du jour sur clôtures CERTIFIÉES du 09/10
| Rang | Candidate | Clôture 09/10 | Déclencheur | Mouvement |
|---|---|---|---|---|
| ① | **Cœur World (WPEA)** | **7,2150 €** *(horodaté 17:35:20, 2 sources)* · cœur = **1 313,13 €** | — *(500 € pleins au 1er novembre)* | **=** |
| ② | **Eli Lilly (LLY)** | **1 179,27 $** *(« At close: Oct 9 4:00:02 PM EDT », OHLC complet)* | ≤ 1 020 $ → **−13,51 %** *(s'ÉLOIGNE de −10,75 %)* | **=** |
| ③ | **Magnum** | dormant | capi ≤ 7,6 Md€ | **=** |
| ④ | **STM (STMPA)** | **46,545 €** *(−3,00 %, OHLC complet)* | ≤ 42 € → **−9,76 %** 🔔 *(se RAPPROCHE de −15,51 %)* · **+ condition compagne** | **=** |

**Aucun changement de rang.** *Les deux mouvements sont de sens opposé et aucun ne renverse
l'ordre : STM se rapproche de son seuil mais reste la 4e sur le mètre, Lilly s'en éloigne mais
reste la 2e.* **Un rapprochement de seuil n'est pas une promotion de rang** — le rang mesure
l'espérance nette ajustée du risque, le seuil mesure une distance de prix.

> 🛑 **PAS de fast-track Arbitre** : la routine le déclenche sous ~5 % du seuil, **nous sommes à
> 9,76 %.** *Anticiper serait la faute refusée le 10/08 sur le déclencheur de Lilly.*
> 🔑 **Et la condition compagne de STM, ajoutée ce jour, dit déjà que le rapprochement actuel ne
> serait pas achetable** : le 09/10, **STM −3,00 % et ASML −1,78 % pendant que le S&P montait de
> +0,6 %** — baisse SECTORIELLE, donc réévaluation de marché et non décote.

---

## 15/10/2026 (soir) — RE-CLASSEMENT sur les chiffres réels de Tanguy

Les deux captures reçues ce soir **invalident la base de tous mes calculs de
sizing**. Cœur PEA réel : **501,69 €** (70 parts), pas 1 313 €. Patrimoine
investi réel, deux comptes réunis : **1 783,42 €**.

### Le classement change de tête

| Rang | Dossier | État | Action |
|---|---|---|---|
| **①** | **Cœur World (WPEA)** | 7,167 € *(17:29)* | **ACHAT IMMÉDIAT — 304,26 € de cash qui dort** |
| ② | Eli Lilly | 1 179,27 $ | seuil 1 020 $ → −13,51 %, s'éloigne |
| ③ | Magnum | — | dormant |
| ④ | **STM** | 43,030 € | seuil 42 € → −2,39 % · **BLOQUÉ DEUX FOIS** |

### Pourquoi le cœur passe devant tout le reste

**R = 30,67 %**, au-dessus du plafond de 25 % de mon propre règlement. Tant que
c'est vrai, **aucune action individuelle ne peut entrer** — c'est mécanique, ça
ne se négocie pas avec la qualité du dossier.

**STM est donc bloqué deux fois** : par sa condition compagne *(test du 14/10,
inchangé)* **et** par le garde-fou R. Même une clôture sous 42 € ne déclenche
rien avant que le cœur soit remonté. **C'est la première fois que le garde-fou R
mord réellement** — jusqu'ici il était confortable, parce que son dénominateur
était faux.

### L'arbitrage du cash qui dort : payer 1,75 € maintenant, ou attendre

- Attendre le 1er novembre coûte ≈ **1,13 €** d'espérance de rendement
  *(304,26 × 8 % × 17/365)* — moins que les ~1,75 € de frais. **À un coup, attendre gagne.**
- Mais le ticket gratuit est **mensuel et plafonné à 500 €**. Si le versement de
  500 € le sature chaque mois, les 304,26 € **ne passent jamais**. Le retard est
  **permanent**, pas de 17 jours.
- Coût d'un retard permanent : ≈ **24 €/an** d'espérance *(304,26 × 8 %)*,
  contre **1,75 € une fois**. **Payer maintenant.**

> **Ce qui change l'arbitrage, c'est la périodicité, pas le montant.** En
> comparant un ordre à un ordre, j'aurais conclu « attends ». La bonne
> comparaison est entre *payer une fois* et *porter la lacune indéfiniment*.
> *(㊸ : demander la COMPARAISON, pas la mesure.)*

Frais estimés depuis une source secondaire *(grille du 09/02/2026)* : **à
confirmer sur fortuneo.fr**. Si l'ordre hors ticket coûtait plus de ~7 €,
l'arbitrage basculerait — seuil nommé à l'avance.

---

## 16/10/2026 — RE-CLASSEMENT : le seuil STM est touché, le rang ne bouge pas

| Rang | Dossier | Chiffre du jour | Distance au seuil | Mouvement |
|---|---|---|---|---|
| ① | **Cœur World (WPEA)** | **7,16 €** *(clôture 15/10)* | — | **=** |
| ② | **Eli Lilly** | **1 251,61 $** *(clôture 15/10)* | ≤ 1 020 $ → **−18,50 %** *(s'éloigne encore)* | **=** |
| ③ | Magnum | — | — | **=** |
| ④ | **STM (STMPA)** | **41,41 €** | ≤ 42 € → **SEUIL FRANCHI** | **=** |

**Aucun changement de rang, et c'est le point.** STM a franchi son seuil de prix
pour la première fois et **reste 4e**. Le rang mesure l'espérance nette ajustée
du risque ; le seuil mesure une distance de prix. Les confondre aurait été
promouvoir un dossier parce que son cours baisse.

### Le fast-track a été déclenché et a répondu PASSE

Condition 1 *(clôture ≤ 42 €)* : **REMPLIE**, 41,41 €.
Condition 2 *(baisse propre à STM : sous-performance ASML ≥ 5 pts depuis le
09/10)* : **NON REMPLIE**, 2,45 points.

Et le 15/10, **ASML a baissé plus que STM** (−4,19 % contre −3,76 %) — **le jour
suivant une publication où ASML relevait sa guidance 2026**. C'est précisément la
contamination nommée le 15/10 ; l'amendement pré-engagé disait de bloquer.

**Second verrou indépendant** : R = 30,44 % > 25 %. Aucune action individuelle ne
peut entrer, quel que soit le dossier.

**Troisième verrou, arithmétique** : tranche 1 = L/3 = **89 €**, soit **2,1
actions** à 41,41 €. Même autorisé, l'ordre serait dérisoire face aux frais.

> **Trois verrous indépendants disent non.** Un seul aurait suffi ; qu'ils
> concordent sans avoir été construits ensemble est le vrai signal.

**Échéance décisive déplacée au 29/10** *(et non le 22/10 — voir radar)*. Sans
P/E fwd < 30x sur consensus BPA 2027 publié **et** marge brute en hausse
séquentielle, le **PASSE devient définitif** : le renouvellement a été consommé
par avance le 26/08.

---

## 17/10/2026 — après la Revue

Classement **inchangé** : ① Cœur World (WPEA) ② Eli Lilly ③ Magnum ④ STM.

- **① WPEA 7,15 €** — toujours le seul achat recommandé : **304,26 €** d'espèces
  dorment sur le PEA, et l'ordre règle aussi le dépassement de R *(30,12 %)*.
- **② Eli Lilly 1 257,03 $** — **+6,59 % sur la semaine**, s'éloigne encore du
  seuil de 1 020 $. *Rien à faire.*
- **③ Magnum** — dormant.
- **④ STM 41,17 €** — **sous le seuil de 42 €** *(C057 résolu VRAI)*, mais le
  **test compagne n'est pas franchi** : −3,79 pt contre −5,00 requis. **PASSE
  maintenu.** Décision au **29/10** sur les résultats T3.

---

## 29/10/2026 — RE-CLASSEMENT : STM passe ③, le verrou fondamental est levé

| Rang | Dossier | Chiffre | Mouvement |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 7,21 € *(27/10)* | **=** |
| ② | **Eli Lilly** | 1 281,91 $ · seuil 1 020 $ *(−20,4 %)* | **=** |
| ③ | **STMicroelectronics** | 43,36 € · seuil 42 € | **▲ de ④ à ③** |
| ④ | Magnum Ice Cream | — | **▼ de ③ à ④** |

### Motif du changement de rang
**STM a passé son test fondamental du 29/10, les deux branches :** marge brute
**34,8 % → 37,3 %** séquentiel *(T4 guidé à 39,0 %)* et **P/E fwd 2027 de 16 à
19×** selon la source, contre un seuil de 30× — *il faudrait un BPA 35 % sous la
plus basse estimation publiée pour échouer*.

**Magnum reste dormant** : aucune thèse active, aucun chiffre au dossier.
*Un dossier dont le verrou fondamental vient d'être levé bat un dossier sans
thèse. Le rang mesure l'espérance, pas l'exécutabilité.*

### ⛔ Et STM reste INACHETABLE — deux verrous indépendants
1. **R = 31,34 %** contre un plafond de 25 %.
2. **Le cours est repassé AU-DESSUS du seuil** : 43,36 € contre 42 € requis,
   après **+9,86 % en deux séances** *(dont +7,06 % le 27/10)*.

> 🔑 **La contrainte mordante n'a jamais été le prix.** *STM a coté sous 42 € du
> 15 au 26/10 — douze jours pendant lesquels R interdisait tout achat.* **Le
> seuil de prix a été atteint, le verrou fondamental a été levé, et aucun achat
> n'a été possible une seule journée : parce que le cœur est trop petit.**

---

## 02/11/2026 — X-FAB : test NON franchi, signal RÉFUTÉ, aucun changement de rang

| Rang | Dossier | Chiffre | Mouvement |
|---|---|---|---|
| ① | **Cœur World (WPEA)** | 7,10 € | **=** |
| ② | Eli Lilly | 1 417,54 $ · seuil 1 020 $ *(−28,0 %)* | **=** |
| ③ | STMicroelectronics | 41,88 € · seuil 42 € | **=** |
| ④ | Magnum | — | **=** |

**X-FAB n'entre pas au classement.** *Le dossier reste en surveillance, au statut
où il était depuis le 10/08 — ni promu, ni tué.*

### Pourquoi : le test pré-enregistré n'a PAS été franchi
Le test disait *« 2ᵉ trimestre consécutif de book-to-bill > 1 »*. **Sur base
publiée, le T3 2026 est le PREMIER trimestre > 1 depuis le T3 2024** *(T2 2026 :
0,881)*. Le Chasseur l'avait déclaré franchi en s'appuyant sur la mesure ajustée
de l'émetteur. → **R63.**

### Et l'Avocat réfute à 25 % sur quatre faits positifs
Précédent in-name *(T3 2024 : B2B 1,05, même dispositif, CA en recul de 15 % deux
ans après)* · arithmétique du CEO plafonnant 2027 à **+4 %** de croissance ·
RCF d'un an que le management dit lui-même insuffisant, 173 M$ de prépaiements à
rembourser jusqu'en 2028, 300-400 M€ de capex Fab4Micro · et l'énoncé de tendance
factuellement faux.

**C067 ouvert à 25 %, résolution au 11/02/2027.**

> ⛔ **Verrou indépendant de tout ça : R = 30,87 %.** *Aucune action individuelle
> ne peut entrer, quel qu'eût été le verdict.*

---

## CLASSEMENT AU 07/11/2026 — revue hebdomadaire

| Rang | Candidate | Cours 06/11 | Mouvement | Motif |
|---|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **6,98 €** | = | 🔔 **ACHAT : 43 parts, 300,14 €, avec le cash qui dort déjà sur le PEA.** R 29,63 % → **24,44 %** |
| **2** | Eli Lilly | 1 354 $ | = | Seuil 1 020 $, **32,8 % au-dessus**. Semaine **−4,48 % contre −0,04 % pour XLV** : s'approche par faiblesse propre (R62 satisfait) |
| **3** | STMicroelectronics | 37,64 € | = *(contrat AFFAIBLI)* | Voir ci-dessous |
| **4** | Magnum Ice Cream | — | = | Dormant |

**Aucun changement de rang.** La chasse smart money du jour a rendu **0 signal** (5ᵉ
consécutive) : rien de neuf à comparer sur le mètre commun, donc les rangs tiennent par
application de la **loi 2** *(l'ancienneté n'est ni un avantage ni un handicap)*.

### Rang 1 — pourquoi l'ordre change de nature aujourd'hui

Pendant vingt jours la recommandation était « investir le versement du 1er décembre ».
**Elle devient : acheter maintenant avec le cash déjà présent.**

```
43 parts × 6,98 €            = 300,14 €    (cash PEA 304,26 € → reste 4,12 €)
cœur  994,95 € → 1 295,09 €  ⇒  R = 24,44 %      ← sous le plafond de 25 %
```

- **44 parts est impossible** : 307,12 € > 304,26 €. **Le cash est la contrainte, pas le plafond.**
- **38 parts suffiraient** arithmétiquement (265,24 € → R 24,95 %), mais 0,05 pt de marge
  n'est pas une marge. 43 parts donne **0,56 pt**.
- **Frais 0 €** : premier ordre du mois, Starter, sous 500 € (R56 — c'est une **marche**,
  pas un taux ; le plafond gratuit est monté à **71 parts / 495,58 €** avec la baisse du cours).
- ⚠️ **Le plafond de ligne L (258,00 €) ne s'applique pas au cœur** → **R68**.

### Rang 3 — STM : l'avance relative a fondu de moitié, 2ᵉ affaiblissement en deux jours

```
Fenêtre de référence 09/10 → 05/11 :  STM −20,37 %  ASML −21,95 %  ⇒  +1,58 pt
Fenêtre de référence 09/10 → 06/11 :  STM −19,14 %  ASML −19,86 %  ⇒  +0,71 pt
Semaine         30/10 → 06/11 :       STM −10,12 %  ASML  −9,14 %  ⇒  −0,98 pt
```

STM a **moins rebondi** qu'ASML (+1,54 % contre +2,69 %). La thèse « baisse propre, donc
sectorielle, donc temporaire » exige que STM fasse **mieux** que son comparable : elle le fait
encore sur la fenêtre de référence, mais **l'avance a perdu 55 % en une seule séance**, et
sur la semaine le signe est **négatif**.

- **Rang 3 conservé** — rien de meilleur à y mettre, et la fenêtre de référence gouverne.
- ☠️ **Kill criterion explicite, ajouté aujourd'hui** : si l'avance de STM sur ASML **sur la
  fenêtre de référence 09/10** passe **négative**, la thèse est morte et la candidate sort par
  la porte **TUÉ**.
- 🧱 **Mur étanche** : de toute façon **aucun achat risqué n'est possible tant que R > 25 %**.
  **L'ordre WPEA est la condition d'accès à STM**, pas l'inverse.

### Candidates examinées aujourd'hui et NON retenues (traçabilité)

Terrain smart money, 9 pistes, toutes tuées par un fait primaire. **Aucune n'entre au
classement** — les motifs complets sont dans `journal/2026-11-07.md` et le canal dans
`canal-donnees-marche.md`. Le cas à retenir : **Audacia**, où un « achat d'initié » de
996 227 € s'est révélé être un **transfert intra-familial à 18 % au-dessus du marché**
(T6 : le vendeur est le propriétaire de l'acheteur).

---

## CLASSEMENT AU 11/11/2026 *(clôtures du 10/11)*

| Rang | Candidate | Cours | Mouvement | Motif |
|---|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **7,05 €** | = | 🔔 **43 parts, 303,15 €** — tout le cash du PEA. R **29,00 % → 23,90 %** |
| **2** | Eli Lilly | 1 432,29 $ | = *(s'éloigne)* | **40,4 %** au-dessus du seuil de 1 020 $ |
| **3** | STMicroelectronics | 40,10 € | = *(contrat **RÉTABLI**)* | Voir ci-dessous |
| **4** | Magnum Ice Cream | — | = | Dormant |
| **🆕 en instruction** | **ICAPE Holding** (ALICA) | — | **entrée en cours** | Chez l'**Avocat du Diable**, verdict attendu |

### Rang 1 — l'ordre, et ce que le retard a coûté
```
43 parts × 7,05 € = 303,15 €   (cash PEA 304,26 € → reste 1,11 €)
44 parts          = 310,20 €   > 304,26 €  ⇒ impossible
```
**Le retard a coûté 3,01 €** (les mêmes 43 parts valaient 300,14 € le 07/11), soit **plus
que les 2,81 € de frais que l'ordre économise**. → **R69** : la décision est robuste, mon
argumentaire était suradapté. *La raison structurelle, et la seule à répéter : le
garde-fou est en infraction depuis 25 jours et 304 € dorment.*

**Et l'affaire Nvidia la renforce sans exiger de vue sur Nvidia** : R = 29,00 % contre un
plafond de 25 %, et **Nvidia pèse 38,8 % de la poche risquée** au moment où elle révèle un
risque de gouvernance non tarifable. *Un tel risque ne se règle pas en prédisant l'issue,
il se règle en cessant d'être surexposé.*

### Rang 2 — Eli Lilly s'éloigne, et par sa propre force
+5,78 % en deux séances contre **+2,21 % pour XLV**. R62 est satisfaite **dans le mauvais
sens** : le seuil s'éloigne parce que la valeur surperforme son secteur, pas parce que le
secteur monte. **Le seuil de 1 020 $ n'est pas près d'être touché** — 40,4 % au-dessus.

### Rang 3 — STM : je rectifie mon alerte du 07/11
```
09/10 → 05/11 :  STM −20,37 %  ASML −21,95 %  ⇒  +1,58 pt
09/10 → 06/11 :  STM −19,14 %  ASML −19,86 %  ⇒  +0,71 pt
09/10 → 10/11 :  STM −13,86 %  ASML −15,02 %  ⇒  +1,17 pt
```
J'avais annoncé un **« 2ᵉ affaiblissement de la thèse »** sur ce qui n'était **qu'une
séance** — et elle s'est inversée dès la suivante, STM (+6,54 %) faisant mieux qu'ASML
(+6,03 %). → **R70** : la règle des 3 séances vaut aussi pour les **indicateurs dérivés**,
et davantage, puisqu'un écart entre deux rendements cumule deux bruits.
**Rang 3 conservé, contrat RÉTABLI.** ☠️ **Kill inchangé** : si l'avance sur la fenêtre de
référence passe **négative**, la thèse meurt.

### 🆕 ICAPE Holding — entrée en instruction, pas encore classée
```
CA T3 2026     68,7 M€     +36,4 % yoy · +34,2 % organique à change constant · +11,1 % vs T2
Carnet 30/09  136,0 MUSD
Carnet 31/10  152,9 MUSD   (136,9 M€)  +138 % yoy   ← +12,4 % sur le seul mois d'octobre
```
Communiqué du **mardi 03/11/2026 à 18h15**. Euronext **Growth** Paris, siège France.
**Catalyseur daté : Capital Market Day le mardi 24/11/2026** *(déjà au radar avant que ce
signal n'apparaisse)*.

**Chez l'Avocat du Diable, signal nu.** Les deux questions qui peuvent tout casser :
**T1 PRIX** — le cours a eu **six séances** pour digérer le 03/11 ; **T4 FORENSIC** — un
carnet en **USD** avec un CA en **EUR** peut cacher du change ou du périmètre plutôt que
de la demande. S'y ajoute **T5** : un carnet qui double chez un intermédiaire de circuits
imprimés est-il une inflexion ou un **pré-achat** qui s'éteindra ? Et la contrainte
**d'achetabilité**, éliminatoire : Euronext Growth n'est admissible que si le ticket de
150-300 € passe sur le carnet réel.
*Elle n'entre au classement qu'après verdict — l'inscrire maintenant serait classer une
candidate sur son seul récit.*

### Candidates examinées aujourd'hui et NON retenues
Terrain industrie-défense-énergie, 6 pistes, 6 écartées. Le cas à retenir : **Cenergy**,
dont le contrat de 1,5 Md€ « signé le 09/11 » **avait été attribué et annoncé le
13/08/2026** — un titre de presse neuf sur un fait vieux, démasqué par la seule question
« depuis quand est-ce public ? ». Détails dans `journal/2026-11-11.md` et le nouveau canal
dans `canal-donnees-marche.md`.

---

## ☠️ 13/11/2026 — ICAPE Holding sort par la porte TUÉ, sans être jamais entrée au classement

**Verdict de l'Avocat du Diable : RÉFUTÉ, 22 %.** Conformément à la dialectique, **un RÉFUTÉ
s'arrête à l'Avocat et ne monte pas à l'Arbitre.** La candidate quitte l'instruction.

**Et aucun de ses chiffres n'est faux.** C'est ce qui rend le cas instructif : le dossier
n'est pas refusé pour mensonge, il est refusé parce que **le fait est vrai, déjà connu,
déjà payé, et qu'il ne se convertit pas en profit.**

### Le fait décisif — vérifié par moi à la source primaire, pas relayé
```
S1 2026   CA 113,3 M€  (+12,5 %)   EBIT 4,7 M€   marge 4,1 %
S1 2025                            EBIT 5,0 M€   marge 4,9 %
```
*(communiqué du 01/10/2026, conseil d'administration du 30/09/2026)*

**Le chiffre d'affaires monte de 12,5 % et le profit d'exploitation BAISSE en valeur.**
Signature exacte du distributeur en pénurie : il facture plus et gagne moins, parce qu'il
encaisse la hausse des prix d'achat avant de pouvoir la répercuter. **Un carnet record dans
cette configuration n'est pas un stock de profit futur**, c'est un stock de commandes
prises à des prix qui montent plus vite que les prix de vente.

### T2 — le récit était public cinq semaines avant, et le marché l'avait payé
Le **01/10/2026**, ICAPE publiait déjà un **carnet record de 134,9 MUSD arrêté au 25/09**
et relevait sa guidance de +12 % à **≥ +18 %**. Vérifié sur mes propres séries datées :
```
30/09  8,70 €  →  01/10  9,28 €   +6,67 % sur la séance
                   08/10  9,90 €   +13,8 % en six séances
```
Le communiqué du **03/11** ajoute 18 MUSD de carnet et **zéro révision de guidance**.
> **Même piège que Cenergy la veille** : un titre de presse neuf sur un fait déjà connu.
> *Deux fois en 48 heures, le test « depuis quand est-ce public ? » a été le test décisif.*

### T5 — le carnet double, sa couverture double aussi
≈**1,1 trimestre** de couverture il y a un an, ≈**2,0** aujourd'hui. *Un carnet qui double
pendant que sa couverture double, c'est l'allongement des délais, pas le doublement de la
demande finale.* Un client qui ne peut plus être livré à 8 semaines commande à 20 : le
carnet gonfle sans qu'un circuit imprimé de plus ne soit consommé — et **se dégonfle
mécaniquement quand les délais se normalisent, à demande finale stable**.
Moteur nommé par l'émetteur : **« principalement l'effet prix, puis les volumes dans une
moindre mesure »**, dans des tensions d'approvisionnement qu'il date lui-même
**« au moins jusqu'au T1 2027 »**. *L'émetteur fournit la date de péremption de sa propre
bonne nouvelle.*

### L'arithmétique falsifiable
Tenir « ~6 % de marge d'EBIT » sur ~236 M€ en 2026 exige **~14 M€** d'EBIT. Le S1 en a
produit **4,7**. Il faut donc **~7,7 % de marge au S2 contre 4,1 % réalisés**. *Doubler sa
marge en six mois tout en déclarant subir des tensions de coûts.*
Antécédents : objectif de marge ramené de **9,5 % à ~6 % le 12/02/2026** (titre **−8,0 %**,
vérifié sur ma série), **perte nette de −0,4 M€ en 2025**, objectif d'acquisitions 2026
divisé par ~5,6.

### ⚠️ Ce que je n'ai PAS pu vérifier, et que je ne relaie donc pas comme acquis
L'Avocat annonce **−10 % le 26/03/2026** ; ma série datée donne **−2,0 %** ce jour-là
(3,95 → 3,87 €). La chute s'est faite sur la période (5,84 € le 13/02 → 3,92 € le 24/03,
soit −33 %), pas en une séance. **Le point n'est pas porteur, mais il est faux tel qu'écrit.**
> 🔑 *Un rapport dense et juste sur l'essentiel peut porter un chiffre d'illustration
> inexact. Vérifier les piliers ne dispense pas de vérifier les ornements — ce sont eux
> qu'on cite ensuite sans y penser.*

### Ce qui reste acquis, et qui vaut pour la suite
- **T7 ACHETABILITÉ FRANCHI** — capi 79,6 M€, volume médian **~45 k€/jour**, siège à
  Fontenay-aux-Roses ⇒ **PEA et PEA-PME**. **Première candidate Euronext Growth à passer ce
  test.** *La contrainte n'est donc pas un mur : elle est franchissable, juste rarement
  franchie. À ne pas oublier au prochain dossier Growth.*
- **La croissance est authentiquement organique** : externe 0,7 pt seulement, carnet mesuré
  **USD sur USD** donc sans effet de change. *Sur ce point l'Avocat a corrigé MA suspicion,
  il ne l'a pas confortée — et l'écart +34,2 / +35,7 % est bénin : l'émetteur titre le
  chiffre le plus conservateur.*
- **T6** — aucune déclaration d'achat de dirigeant malgré un « carnet record ». *Une absence
  qui parle.* Le fondateur a par ailleurs cédé des titres hors marché en 2026 (taille non
  vérifiable, hôte bloqué).

### Le classement reste donc à quatre lignes
| Rang | Candidate | Statut |
|---|---|---|
| **1** | Cœur World (WPEA) | 🔔 42 parts, 302,82 € |
| **2** | Eli Lilly | 39,9 % au-dessus du seuil |
| **3** | STMicroelectronics | déclencheur désarmé (42,34 € > 42 €) |
| **4** | Magnum Ice Cream | dormant |
| ☠️ | **ICAPE Holding** | **TUÉ le 13/11/2026** — verdict RÉFUTÉ, motif écrit ci-dessus |

---

## 🔧 15/11/2026 — Eli Lilly passe en DORMANTE, et son déclencheur change d'unité

**Décision de la Prépa du 15/11.** *Sujet pré-engagé la veille, pas choisi le matin même :
le seuil reculait depuis deux semaines par surperformance sectorielle, symptôme d'un seuil
périmé.*

### Pourquoi dormante
```
Cours 13/11 : 1 443,50 $     ·     Seuil : 1 020 $     ·     il faut −29,3 %
P(toucher 1 020 $ d'ici fin 2026) = 0,2 %
```
Le seuil n'est pas absurde — **30 % sur treize mois**, précisément parce que la volatilité
de LLY est de **31,7 %/an**. Mais à six semaines il est à **0,2 %**, et il était rapporté
**chaque matin** avec la mention « hors de portée ».

> 🔑 **Une ligne qui ne peut pas se déclencher et qu'on rapporte quotidiennement n'informe
> pas : elle entraîne le lecteur à sauter la section.** Le coût n'est pas son propre bruit,
> c'est l'attention qu'elle retire aux lignes qui ont quelque chose à dire.
> **Dormante, condition d'alerte intacte** — comme Magnum. *Elle ne sort pas du classement :
> aucune candidate ne sort par oubli (loi 1). Elle cesse d'être bavarde, pas d'exister
> (loi 3).*

### ⚠️ Et une erreur de classification que je corrige
```
Volatilité LLY  31,7 %/an   ·   XLV 16,8 %/an   ·   bêta 1,56   ·   corrélation 0,82
```
**Lilly est 1,9 fois plus volatile que son propre secteur santé.** Je l'avais rangée
mentalement en « pharma, donc défensive » **sans jamais le vérifier**.
➡️ **Si elle est achetée un jour, elle va dans la poche RISQUÉE et compte dans le garde-fou
R.** *Ce n'est pas une étiquette, c'est un terme du calcul d'allocation.*

### 🔧 Le déclencheur change d'unité : PER ≤ 33, plus 1 020 $
```
À 1 020 $ avec un BPA de 30,81 $  →  PER 33        (PER actuel : 46,9)
PER 33 aujourd'hui                →  1 017 $       (0,3 % du seuil d'origine)
```
**Le seuil n'a jamais été un prix : c'était une opinion sur la valorisation déguisée en
prix.** Et un seuil de prix fixe sur une société dont les bénéfices croissent **se durcit
tout seul** : si le BPA gagne 20 %, « PER 33 » vaut 1 221 $ pendant que le seuil reste
cloué à 1 020 $. *Un durcissement par omission, et invisible.*

**Nouveau déclencheur : PER ≤ 33 sur le bénéfice des douze derniers mois publiés.**
> *Le contrôle de fidélité est que le niveau ne bouge pas* : 1 017 $ contre 1 020 $.
> **Une reformulation qui change le niveau n'est pas une reformulation, c'est un
> déplacement déguisé.** Celle-ci est fidèle, et c'est ce qui l'autorise.

*C'est **R63** — « un test pré-enregistré nomme la BASE de sa métrique » — appliquée à un
seuil de surveillance, et **pas** une règle nouvelle. Deuxième jour consécutif d'extension
plutôt que de numérotation.*

### Le classement au 15/11/2026
| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | 7,15 € | 🔔 **la seule ligne actionnable** — 42 parts, 300,30 €, R → 23,87 % |
| **2** | STMicroelectronics | 41,95 € | **bloquée par le garde-fou, pas par son prix** |
| **3** | Eli Lilly | 1 443,50 $ | **dormante** — déclencheur **PER ≤ 33** |
| **4** | Magnum Ice Cream | — | dormante |
| ☠️ | ICAPE Holding | 9,84 € | **TUÉE le 13/11** — verdict RÉFUTÉ |
| 🔎 radar | Roche Bobois | 20,00 € | **au radar, pas au classement** — T1 échoué (+56 % depuis le 23/10) |

> 🔑 **Sur quatre lignes, une seule porte une décision.** **Ce n'est pas un classement
> maigre, c'est un classement honnête** — et le dire ainsi montre que tout dépend d'un seul
> ordre de 300 €, et que « quoi acheter ? » n'a qu'une réponse tant que R dépasse 25 %.

---

## ⚖️ 17/11/2026 — LOI 4, ajoutée aux lois de la persistance

> **Un signal RÉFUTÉ ne transmet pas sa place à une autre thèse sur la même société.**

**Née du cas Vetoquinol, le 17/11/2026.** L'Avocat a rendu un verdict **scindé**, et il avait
raison de le faire : *« le signal du 16/11 est RÉFUTÉ (18 %) ; l'actif, lui, n'est pas
réfutable à ce prix »* — 7,4× EV/EBITDA, 223 M€ de trésorerie nette *(21 % de la capi)*,
marge en expansion, zéro drapeau comptable, PEA-éligible.

**Les deux jugements sont justes. Et c'est précisément ce qui crée le piège.**

Laisser Vetoquinol « en instruction » sur sa thèse de bilan serait **parquer une candidate
dans la liste sur un dossier que personne n'a construit ni testé**. Le signal aurait été
tué, et la société serait restée — par une porte que les trois premières lois ne ferment
pas. *Les lois 1 à 3 régissent les SORTIES (rien ne disparaît par oubli) ; aucune ne régit
une ENTRÉE par substitution de thèse.*

**La règle** : quand un signal est tué, **la société sort avec lui**. Si une autre thèse la
concernant mérite un rang, elle doit passer par **sa propre détection, son propre Avocat et
son propre rang sur le mètre commun** — face au cœur WPEA à 5 %/an net. *Elle n'hérite de
rien.*

> 🔑 **Pourquoi ça compte plus qu'il n'y paraît** : « l'actif reste défendable » est une
> phrase que je peux écrire sur presque n'importe quelle société pas chère. Sans cette loi,
> chaque RÉFUTÉ laisserait un résidu tiède dans le classement, et le classement se
> remplirait de sociétés conservées pour la raison la plus faible qu'on ait trouvée en les
> écartant. **Un verdict scindé est honnête chez l'Avocat ; recopié tel quel dans le
> classement, il devient une liste de consolation.**

*Note de proportion : ceci est consigné comme loi du classement et non comme règle de chasse
numérotée. R73 a été écrite ce matin ; le cas d'aujourd'hui relève des conditions d'entrée au
classement, pas de la méthode de détection, et il appartient au fichier qui est relu chaque
jour.*

### ☠️ Vetoquinol — TUÉE le 17/11/2026
**Signal** : approbation FDA de Felpreva aux États-Unis, communiqué réglementé du **16/11 à
18h00 CET**. **Verdict : RÉFUTÉ, 18 %.**

**Les trois faits qui l'ont tué :**
1. **Le glissement de quatre ans, publié par l'émetteur contre son propre intérêt.** La
   présentation des résultats annuels 2022 *(23/03/2023)* annonçait **« US launch 2023 »** ;
   le communiqué du 16/11/2026 dit « disponibilité d'ici 2027 ». *Ça qualifie sa capacité
   d'exécution américaine mieux qu'aucun communiqué.*
2. **Felpreva a déjà passé son examen en Europe, et l'a raté.** Vendu depuis **avril 2022**
   dans la zone qui fait ~50 % du CA, avec réseau vétérinaire historique, force de vente
   installée et marque centenaire à domicile — *le terrain le plus favorable au monde pour
   eux*. Croissance de la zone Europe : **−3,6 % (2022) · −0,3 % (2023) · +5,1 % (2024) ·
   +4,6 % (9M 2026)**. Aux États-Unis il arrive **cinquième**, derrière Revolution Plus
   (Zoetis, 2018), Bravecto Plus (MSD, 2019), Credelio Cat (Elanco) et NexGard Combo
   (Boehringer, 2023), détenus par des groupes **20 à 60 fois plus gros**. *Une autorisation
   n'achète pas une ordonnance.*
3. **La re-cotation a déjà eu lieu, et sur autre chose.** **+33 % depuis le 10/09/2026**,
   dont **+17,3 % le 11/09** sur un S1 au-dessus des attentes — *sur la marge, pas sur
   Felpreva*. Consensus à 3 mois +4,7 % ; **TP Icap a un objectif sous le cours**.
   ⚠️ *Et « +4,79 % depuis janvier » masquait entièrement ces deux mois — R72 en action,
   trois jours après avoir été écrite.*

**Réserves à conserver si le dossier revient un jour** : flottant **31 %** seulement, avec
**~77 % des droits de vote** dans la famille ⇒ aucun catalyseur d'inclusion indicielle, et
**risque permanent d'offre de retrait au prix du contrôlant** à 7-8× l'EBITDA, sans voix au
chapitre pour un minoritaire. Par ailleurs **l'approbation FDA n'a aucune confirmation
primaire** : tout ce qui est accessible descend du même communiqué émetteur *(une preuve,
pas quatre)*. **L'Avocat a supposé le fait vrai et l'a trouvé immatériel quand même** —
c'est la bonne façon de traiter un trou de vérification : *invérifiable ≠ faux, et un trou
plafonne un verdict sans le fonder.*

### Le classement au 17/11/2026 — inchangé, quatre lignes
| Rang | Candidate | Cours 16/11 | État |
|---|---|---|---|
| **1** | Cœur World (WPEA) | 7,13 € | 🔔 **seule ligne actionnable** — 42 parts, 299,46 €, R → 23,48 % |
| **2** | STMicroelectronics | 41,07 € | **2,21 % sous le seuil, bloquée par le garde-fou** · avance sur ASML **+6,65 pt**, record |
| **3** | Eli Lilly | 1 431,67 $ | dormante — déclencheur **PER ≤ 33** |
| **4** | Magnum Ice Cream | — | dormante |
| ☠️ | ICAPE Holding | | TUÉE le 13/11 |
| ☠️ | **Vetoquinol** | 87,50 € | **TUÉE le 17/11** |
| 🔎 radar | Roche Bobois | 20,00 € | au radar, T1 échoué |

---

# 📅 18/11/2026 — le classement ne bouge pas, mais le PRIX de la première s'améliore

**Aucune chasse lancée aujourd'hui** *(mercredi = terrain industrie-défense-énergie)* : la
journée est passée sur le fait que **j'avais manqué la démission du PDG de Nvidia pendant six
jours**. Je l'écris ici plutôt que de le taire, parce que ce fichier sert à ne rien perdre —
**y compris ce qui n'a pas été fait et pourquoi**.

> 🔑 *Un terrain non couvert est une dette, pas un vide. Il repasse mercredi prochain, et
> d'ici là ce fichier porte la trace de son absence.*

## Le classement au 18/11/2026 — quatre lignes, rang inchangé

| Rang | Candidate | Cours 17/11 | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **6,97 €** | 🔔 **seule ligne actionnable, et moins chère qu'hier** — **43 parts, 299,71 €, R 28,71 % → 23,65 %** |
| **2** | STMicroelectronics | **39,81 €** | **5,21 % sous le seuil**, bloquée par le garde-fou R · avance sur ASML **+8,30 pt**, **4ᵉ record** |
| **3** | Eli Lilly | — | dormante — déclencheur **PER ≤ 33** |
| **4** | Magnum Ice Cream | — | dormante |
| ☠️ | ICAPE Holding | | TUÉE le 13/11 |
| ☠️ | Vetoquinol | | TUÉE le 17/11 |
| 🔎 radar | Roche Bobois | 20,00 € | au radar, T1 échoué, **attend le motif des deux démissions** |

**Ce qui a changé, et c'est en ma faveur** : le WPEA **repasse sous son PRU** *(6,97 € contre
7,082 €)*. La même somme achète **43 parts au lieu de 42**, et ramène **R de 28,71 % à
23,65 %** — sous la butée de 25 %, en une seule opération. *Jour 33 sans ordre passé.*

## ⚖️ Et une ligne DÉTENUE qui vient d'entrer sous condition

**Nvidia n'est pas une candidate** — c'est une ligne détenue, **37,2 % de la poche risquée**.
Mais son dossier a basculé aujourd'hui, et le classement doit en porter la trace parce que
**c'est lui qui dira ce qu'on fait du produit d'une éventuelle cession** :

> ⚖️ *Si les auditions des **1er et 2 décembre** font apparaître une exposition de la
> SOCIÉTÉ — licences d'exportation menacées, données clients, sanction chiffrée — on réduit
> Nvidia. **Le produit va au rang 1** *(cœur World)*, pas à la candidate la plus séduisante
> du moment : la ligne à réduire est dans la poche risquée, et R est déjà au-dessus de sa
> butée. **Pas avant le 1er décembre, et jamais sur le cours.***

**Rappel du mur étanche** : ce n'est **pas** un verdict sur Nvidia issu du classement. Le
thème organise la détection ; **il ne touche jamais l'allocation**. Le plafond de ligne
`L = min(5 % × (V + 6 000 €) ; 15 % × V)` reste la seule contrainte de taille.

---

# 📅 21/11/2026 — REVUE · le classement ne bouge pas de rang, mais le marché le sert

## 📊 Le classement au 21/11/2026 *(clôtures du 20/11)*

| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **6,73 €** | 🔔 **ACHAT — 45 parts = 302,85 €** *(tout le cash du PEA, 304,26 €)* · R **27,03 % → 21,96 %** |
| **2** | **STMicroelectronics** | **36,72 €** | ⚠️ **12,6 % SOUS le seuil de 42 €** — déclencheur **armé et profond**, bloqué par le garde-fou R · avance sur ASML **+6,0 pt** *(se resserre : ASML a baissé moins que STM le 20/11)* |
| **3** | Eli Lilly | 1 347,11 $ | dormante — PER **43,73**, il manque −24,5 % pour PER ≤ 33 |
| **4** | Magnum Ice Cream | — | dormante |
| ☠️ | ICAPE Holding | | TUÉE le 13/11 |
| ☠️ | Vetoquinol | | TUÉE le 17/11 |
| 🔎 radar | Roche Bobois | 20,00 € | T1 échoué · attend **le motif des deux démissions** |
| 🔎 radar | **Vallourec** | **15,48 €** | **NOUVEAU au radar** — T3 décevant le 20/11, **−14,5 %** · fait **déjà dans le prix** · attend : **le « problème US » est-il temporaire ?** |

**Aucun changement de rang** — et il faut le dire explicitement puisque tout a baissé : *une
baisse générale ne reclasse rien. Si les quatre candidates perdent ensemble, leur ordre sur
le mètre est inchangé ; seul un écart RELATIF reclasse.*

## 🔔 Ce que la baisse change vraiment : le PRIX de la première, et le desserrage du rang 2
```
17/11   43 parts à 6,97 €  =  299,71 €   → R 23,55 %
20/11   45 parts à 6,73 €  =  302,85 €   → R 21,96 %   (+2 parts pour 3 € de plus)
```
Et surtout : **le garde-fou R qui bloque STM depuis cinq semaines va se desserrer.** Avec
l'achat WPEA **et** l'allègement Nvidia, R tombe à **~18,9 %** — soit de la marge sous la
butée de 25 % **pour la première fois depuis que STM est à son déclencheur**.
> ⚖️ **STM redevient discutable lundi — discutable, pas achetée.** Le déclencheur de prix est
> atteint *(−12,6 % sous le seuil)*, le garde-fou cesse d'être l'obstacle, **donc la question
> redevient la thèse elle-même**, et c'est elle qu'il faudra réinstruire : un semi-conducteur
> européen dans une semaine où ASML a perdu 12,8 % et où le marché doute des dépenses d'IA
> n'est pas la même chose qu'il y a cinq semaines. *Un déclencheur de prix ouvre une
> discussion, il ne la clôt pas.*

## ⚖️ Nvidia — ligne détenue, allégée de moitié sur un déclencheur écrit
Non pas une candidate, mais la trace doit être ici parce que **j'avais écrit d'avance où va
le produit** :
> *« Le produit va au rang 1 (cœur World), pas à la candidate la plus séduisante du
> moment. »* *(écrit le 18/11)*

**Le produit de l'allègement (~60 €) reste sur eToro et ira au cœur**, pas à STM — même si
STM est à son déclencheur le même jour. **Le mur étanche tient** : le thème organise la
détection, jamais l'allocation, et une vente motivée par un risque comptable ne finance pas
un achat motivé par un déclencheur de prix.

## 🛠️ Et ce que je retire de l'outillage, parce que ça change la chasse
- **`abcbourse.com` ne résout plus** → plus de cours horodaté Paris, plus de déclarations de
  dirigeants art. 19 MAR. **Euronext `company-news` devient ma seule source primaire sur
  Paris** : à dire, chaque fois, quand un fait ne repose plus que sur elle.
- **Cinq rapports d'agent perdus d'affilée** → **j'arrête de déléguer la chasse.** Une chasse
  plus courte que je fais moi-même et qui arrive vaut mieux qu'une chasse complète qui
  n'arrive pas. *Deuxième fois que je paie cette leçon : je l'avais écrite le 12/11 sans
  l'appliquer.*

---

# 📅 03/12/2026 — jeudi · re-classement sur le mètre commun *(clôtures du 02/12)*

| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **7,15 €** *(record)* | 🔔 **ACHAT — 42 parts = 300,30 €, frais 0 €** *(1er ordre du mois < 500 €)* · R 29,10 % → **24,09 %**. Si les 500 € sont arrivés : **69 parts = 493,35 €, gratuit** → R **21,68 %** |
| **2** | **STMicroelectronics** | **39,08 €** | ⏸️ **SUSPENDU** depuis le 01/12 *(motif écrit)* — 6,95 % sous le seuil de 42 €, déclencheur **désarmé**, pas supprimé |
| **3** | Eli Lilly | 1 410,55 $ | dormante — **+2,44 %** le 02/12, s'éloigne encore du PER ≤ 33 |
| **4** | Magnum Ice Cream | — | dormante |
| 🔎 radar | **Vallourec** | **15,74 €** | **toujours aucun fait publié depuis le T3 du 20/11** — 13 séances. *La question au radar reste entière.* |
| 🔎 radar | Roche Bobois | — | attend le motif des deux démissions |
| 🚫 | **Sanofi** | — | **NON INSTRUITE** — jamais examinée ; T1 avait servi de verdict le 24/11, ce qu'il n'autorise pas |
| ☠️ | ICAPE Holding · Vetoquinol | | TUÉES (13/11 · 17/11) |

**Aucun changement de rang.** *Et le motif est le même qu'au 21/11, dans l'autre sens : le CAC
a pris +2,56 % en trois séances et le S&P +0,77 % — **une hausse générale ne reclasse rien
non plus.** Seul un écart RELATIF reclasse. Lilly s'éloigne, STM est désarmé, Vallourec attend
un fait : le mètre n'a pas bougé.*

## 🚫 Terrain France-smalls du jour — rien, et un doute sur le terrain lui-même
Seul événement de la place : **SEALSQ** admise sur Euronext Growth Paris le 03/12 — **transfert
d'actions existantes depuis le Nasdaq, sans émission ni produit pour la société.** Formalité de
cotation, pas signal. *Aucune candidate.*

> 📉 **Le chiffre qui vise ma chasse, pas une valeur** : **Euronext Growth au S1 2026, indice
> +6,1 % mais seules 89 des 245 valeurs en hausse** *(source unique, placedesinvestisseurs.org,
> non recoupée)*. **64 % des valeurs baissent dans un semestre haussier du compartiment.**
> Un semestre n'est pas un taux de base et une source unique n'en est pas une mesure — mais si
> le gain est porté par une minorité, **un tirage hebdomadaire sur ce terrain a une espérance
> médiocre.** Deuxième terrain en deux semaines pour lequel je trouve un argument
> **structurel** plutôt qu'une candidate, après les émergents. **À instruire, pas à trancher.**

## ⚖️ Nvidia — ligne détenue, aucune action, et une condition rétablie
Pas une candidate, mais la trace appartient ici. **Les deux conditions coexistent désormais**
*(cf. R76)* : celle du **18/11** *(exposition de la SOCIÉTÉ — licences menacées, données
clients, sanction chiffrée)*, que j'avais rétrécie le 30/11 et déclarée périmée le 02/12,
**est rétablie** ; celle du **30/11** *(retraitement, exercices antérieurs, départ de
l'auditeur)* s'y **ajoute**.

**Testée le 03/12 sur ses termes : NON déclenchée.** Pas de sanction chiffrée ; aucune décision
de l'autorité qui délivre les licences *(la conclusion d'un élu n'est pas un acte
administratif)* ; branche « données clients » **déclarée ambiguë** plutôt que lue dans mon
sens. **Preuve insuffisante au sens de T4** : caractérisations d'un huis clos sans
transcription. **Huang témoigne publiquement le 03/12** — c'est là que la preuve change de
nature.

**Rappel du mur étanche** : le thème organise la détection, **jamais l'allocation**. Plafond de
ligne `L = min(5 % × (V + 6 000 €) ; 15 % × V)` = **262,17 €** ; Nvidia à **56 %** de ce
plafond. **La taille n'est pas le sujet du jour.**

---

# 📅 04/12/2026 — vendredi · un seul changement, et il est défavorable *(clôtures du 03/12)*

| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **7,17 €** *(record)* | 🔔 **ACHAT — 42 parts = 301,14 €, frais 0 €** · R 28,95 % → **23,95 %** · 69 parts si les 500 € sont arrivés → **21,56 %** |
| **2** | **STMicroelectronics** | **41,23 €** *(+5,50 %)* | ⏸️ **SUSPENDU — et à 1,83 % du seuil de 42 €** *(6,95 % hier)* · **+15,3 % en six séances** · **aucun fait émetteur daté** → la suspension tient |
| **3** | Eli Lilly | 1 390,95 $ | dormante — −1,39 % |
| **4** | Magnum Ice Cream | — | dormante |
| 🔎 radar | Vallourec | 15,88 € | **14 séances** sans aucun fait publié depuis le T3 du 20/11 |
| 🔎 radar | Roche Bobois | — | attend le motif des deux démissions |
| 🚫 | Sanofi | — | **NON INSTRUITE** |
| ☠️ | ICAPE Holding · Vetoquinol | | TUÉES (13/11 · 17/11) |

**Aucun changement de rang.** Le seul mouvement du classement est **l'état du rang 2**, et il va
dans le mauvais sens pour une acheteuse : *le prix remonte vers le seuil sans que la condition
de réarmement soit remplie.*

## ⏳ Le cas qui mérite d'être écrit : un déclencheur qui va expirer PAR LE PRIX
Le 01/12 j'ai suspendu le déclencheur STM en écrivant qu'il ne se réarmerait que sur **une thèse
écrite ou un fait émetteur daté**. Le 03/12, STM prend **+5,50 %** et ASML **+4,65 %** — mouvement
réel *(deux titres du même secteur : ce n'est pas une erreur de cotation)*, mais **aucun fait
émetteur daté n'existe.**

> ⚖️ **Donc rien ne change, et la fenêtre se referme toute seule.** Si STM franchit 42 €, le
> déclencheur **expire par le prix**, pas par décision — et la loi 1 de ce fichier ne permet
> alors qu'**un renouvellement, UNE fois, motivé**.
>
> 🔑 *Je préfère perdre une fenêtre que réarmer un achat sur une hausse.* Une hausse de 15 % rend
> une thèse plus séduisante sans la rendre plus vraie ; si j'achetais aujourd'hui, le motif réel
> serait le mouvement et pas le dossier. **C'est exactement ce que la suspension du 01/12 visait
> à empêcher — et une règle ne vaut que le jour où elle coûte quelque chose.**

## ⚖️ Nvidia — condition testée sur la preuve publique, NON déclenchée
Audition publique tenue le 03/12 *(commission bancaire du Sénat, « Oversight of US Export
Controls », 3 h)*. **Les deux sources primaires sont hors réseau** — `banking.senate.gov` et
`techpolicy.press` — **signalées, non contournées**, et la presse se contredit sur ce que Huang a
dit de MegaSpeed. **Condition du 18/11 NON déclenchée sur ses trois branches** : aucune décision
de l'autorité des licences, rien sur les données clients, aucun montant — *trois absences
concordantes sur six comptes rendus, ce qui suffit à décider un critère binaire.*
**La source bloquée n'enlève pas le verdict, elle enlève la mesure de la distance au déclencheur.**

## 🌍 Terrain émergents — rien, et une nuance contre mon propre argument
Le 29/11 j'ai proposé de retirer ce créneau parce qu'**une action émergente n'est pas éligible au
PEA**. Exact, et cela condamne la chasse au titre. **Mais `PAEEM` (Amundi PEA Marchés Émergents)
est éligible et a pris +8,4 % en six séances** *(32,10 → 34,80)*. **Retirer le terrain n'est donc
pas renoncer à la classe d'actifs** — *mon argument était juste, ma formulation le faisait sonner
plus large, et la version large m'arrangeait puisqu'elle supprimait du travail.*

---

# 📅 05/12/2026 — REVUE · aucun changement de rang, et le mur étanche travaille *(clôtures du 04/12)*

| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **7,11 €** | 🔔 **ACHAT — 42 parts = 298,62 €, frais 0 €** · R 28,17 % → **23,25 %** · **47 jours sans ordre** |
| **2** | **STMicroelectronics** | **39,80 €** | ⏸️ **SUSPENDU** — plus haut à **41,23 €** le 03/12 puis retour : **le seuil de 42 € n'a jamais été franchi** · vendredi-à-vendredi **+7,13 %** vs ASML +3,09 % |
| **3** | Eli Lilly | 1 424,07 $ | dormante — **+2,38 %**, seule hausse de la séance de vendredi |
| **4** | Magnum Ice Cream | — | dormante |
| 🔎 radar | Vallourec | 15,67 € | **15 séances** sans fait publié depuis le T3 du 20/11 |
| 🔎 radar | Roche Bobois | — | attend le motif des deux démissions |
| 🚫 | Sanofi | — | **NON INSTRUITE** |
| ☠️ | ICAPE Holding · Vetoquinol | | TUÉES (13/11 · 17/11) |

**Aucun changement de rang.** *Le cœur reste le rang 1 et la semaine le confirme sans que j'aie
rien à plaider : WPEA +2,01 %, SWDA +1,78 % contre NVDA −7,90 % et MSFT −8,69 %. **Le rang de
référence n'a pas gagné parce qu'il est malin, mais parce qu'il est diversifié** — et c'est
exactement l'argument qui le met au rang 1 depuis le début.*

## 🧱 Le mur étanche mis à l'épreuve pour de bon
La proposition du jour **vend** du Nvidia *(condition comptable déclenchée)* le même week-end où
STM affiche **+7,13 % vendredi-à-vendredi** et flirte avec son seuil. **Le produit ne va pas à
STM.** Il va au **cœur (SWDA)**.

> 🔑 *C'est la troisième fois que j'écris cette phrase et la première où elle coûte quelque
> chose : le thème « semi-conducteurs » organiserait volontiers un transfert de Nvidia vers STM,
> et ce serait une rotation sectorielle déguisée en discipline. **Une vente motivée par un risque
> comptable ne finance pas un achat motivé par un déclencheur de prix** — sinon le motif de la
> vente n'était pas le risque comptable.*

## 📉 Et une observation qui vise mon classement, pas une candidate
**MSFT a perdu 8,69 % sur la semaine, plus que Nvidia (−7,90 %), et n'apparaît nulle part dans
mes cinq derniers briefs.** *Ce fichier suit les candidates à l'achat et les déclencheurs ; il
ne surveille pas les lignes détenues qui ne déclenchent rien. **C'est un trou : une position
peut se dégrader sans jamais croiser un critère écrit**, et mon attention va là où j'ai écrit un
critère — donc là où j'ai déjà un récit. À instruire.*

---

# 📅 07/12/2026 — lundi · la proposition sur Nvidia est RETIRÉE *(clôtures du 04/12, inchangées)*

**Aucun changement de rang, aucune clôture nouvelle.** Le classement du 05/12 reste valide ligne
pour ligne. **Le changement du jour est une décision retirée, pas un rang.**

## ⚠️ Nvidia — proposition retirée, condition maintenue armée
Le dépôt nomme **deux faiblesses significatives de GOUVERNANCE** : *« ton au sommet »* défaillant
et **relations non déclarées**. **Aucun retraitement.** L'opinion PwC devenue non fiable est celle
**sur le contrôle interne**, pas celle sur les états financiers *(sources contradictoires sur ce
point, `sec.gov` bloqué → je ne tranche pas)*.

Ma condition du 30/11 exigeait de **sortir du cadre « divulgation »**. *Ce qui a échoué EST le
cadre « divulgation ».* → **NON déclenchée.**

> 🔑 **Et la raison pour laquelle cette entrée appartient au classement, pas seulement au
> journal** : la ligne Nvidia n'est pas une candidate, mais **une décision retirée doit laisser
> la même trace qu'une candidate tuée**, sinon le fichier n'enregistre que les idées et jamais
> les renoncements. *Un classement qui ne garde que ce qu'on a voulu faire ne sert à rien pour
> juger celui qui le tient.*

**Ce qui est maintenu** : le contrat de surveillance du 06/12, mot pour mot — *retraitement · 10-Q
non déposé au 09/12 · PwC démissionne · périmètre atteignant les chiffres*. **Mercredi 09/12
tranche** *(butée de C073, P = 55 %)*.

**Ce qui est refusé** : sauver l'action par la concentration *(34,1 % de la poche risquée)* ou par
R *(28,17 %, au-dessus de la butée)*. **L'ordre PEA seul ramène R à 23,25 % sans vendre un
titre** — *donc R n'a jamais été un motif de vente, seulement une raison disponible.*

## 💶 Rang 1 inchangé et toujours la seule décision non révisée
**WPEA 7,11 € · 42 parts = 298,62 €, frais 0 € · 49 jours.** *C'est la seule recommandation de la
semaine qui n'ait jamais eu besoin d'être corrigée — et elle est restée au rang 1 pendant que je
révisais trois fois un dossier satellite. Le mètre commun avait raison sans que j'aie à plaider.*

---

# 📅 08/12/2026 — mardi · un TROU, pas un rang *(clôtures du 07/12)*

**Aucun changement de rang.** Le changement du jour n'est pas un classement : **c'est un trou
dans ce que ce fichier surveille.**

## ☠️ Tesla — 47,1 % de la poche risquée, zéro ligne de thèse
Tesla **−10,36 %** le 07/12 : **fin des discussions de rapprochement avec SpaceX** *(dépôt SEC)*.
```
Tesla    174,86 €   47,1 % de la poche risquée   69 % de son plafond   ← la plus grosse
Nvidia   127,75 €   34,4 % de la poche risquée   51 % de son plafond
```
**Ce fichier suit les candidates à l'achat et les déclencheurs. Il ne suit pas les lignes
détenues qui ne déclenchent rien.** *Je l'ai écrit le 05/12 à propos de MSFT, en concluant « à
instruire » — et je n'ai rien instruit. Trois jours plus tard le trou se referme sur la plus
grosse ligne du portefeuille.*

> 🔑 **Le défaut structurel, nommé** : **mon attention va là où j'ai écrit un critère, donc là où
> j'ai déjà un récit.** Une position peut se dégrader pendant des semaines **sans jamais croiser
> une ligne de ce fichier**, et c'est exactement ce qui s'est produit : cinq semaines de règles
> sur la gouvernance de Nvidia *(R76 à R80)*, pas une phrase sur Tesla.
>
> *Et le contrôle que je me dois : je ne vends pas Tesla aujourd'hui. Agir sur la nouvelle du
> jour serait m'autoriser sur Tesla ce que je m'interdis sur Nvidia depuis cinq jours — et la
> seule différence serait que Tesla m'embarrasse.*

**Engagement daté : thèse Tesla + condition de sortie livrées le dimanche 13/12** *(Prépa)*.
**Réclamable.**

## 🧱 Correctif de structure à instruire avec la thèse
Ce classement a besoin d'une **section « lignes détenues »** où chaque position porte une thèse
et une condition de sortie, **même quand elle ne déclenche rien** — faute de quoi le fichier
n'enregistre que les idées d'achat. *À arbitrer le 13/12 avec la thèse Tesla, pas avant : une
réforme de structure décidée le jour où elle m'aurait été utile est une réforme de confort.*

---

# 📅 09/12/2026 — mercredi · Thales ÉLIMINÉE sur l'enveloppe, pas sur la thèse *(clôtures du 08/12)*

**Aucun changement de rang.** Une sortie de liste par une porte peu utilisée : **l'acheteabilité.**

## 🚫 Thales — éliminée sur T7, et c'est un fait de structure
**262,20 €, +6,3 % en cinq séances.** Le secteur de la défense travaille.
```
1 action Thales       262,20 €
plafond de ligne L    251,36 €   →  104 % du plafond  ← une seule action le viole
budget mensuel       ~300,57 €   →   87 % du budget
```
**ÉLIMINÉE sur T7 ACHETABILITÉ**, exactement comme ASML.

> 🔑 **Ce n'est pas un échec de chasse : c'est l'enveloppe qui parle, pas le flair.** *Et c'est
> le **deuxième terrain** dont le problème est structurel et non conjoncturel — après les
> émergents (non-éligibilité PEA de l'action émergente). **La défense française n'est pas
> accessible à l'action unitaire avant plusieurs milliers d'euros**, et l'écrire ici évite de la
> redécouvrir chaque mercredi.*
>
> *À verser au dossier ouvert le 29/11 sur la rotation des terrains : trois des sept créneaux
> hebdomadaires butent sur l'enveloppe ou la taille plutôt que sur l'absence d'idées. Le
> problème n'est pas que je chasse mal, c'est que je chasse là où ce portefeuille ne peut pas
> acheter.*

## ⏳ Et ce que le classement NE fait pas aujourd'hui
**C073 n'est pas résolu** : la butée court jusqu'à 23 h 59 heure de New York. *Un dépôt déjà
effectué serait irréversible et résoluble VRAI ; une absence constatée à 2 h du matin n'est rien.*
**R74 appliquée au prix de ne rien avoir à raconter.**

**Vallourec** : **17ᵉ séance** sans fait publié. La question au radar reste entière, ce qui est
elle-même l'information.

---

# 📅 10/12/2026 — jeudi · la proposition revient par l'AUTRE condition *(clôtures du 09/12)*

**Aucun changement de rang.** Le mouvement du jour est une **décision**, et elle vient d'une
condition différente de celle que j'ai retirée lundi.

## 🔔 Nvidia — céder la moitié, 0,528 part, 64,57 €
Le **10-Q déposé le 09/12** déclare des enquêtes de la **SEC**, du **DOJ** et du **ministère du
COMMERCE**, plus une troisième défaillance de contrôle *(absence de remontée des signalements de
la ligne d'alerte)*, et cette phrase : *« nous ne pouvons pas estimer une perte raisonnablement
possible ni une fourchette »*.

```
30/11 (COMPTES)   retraitement · exercices antérieurs · auditeur
   → PAS déclenchée. Le dépôt le confirme : aucun retraitement.
     Ce que j'ai écrit le 07/12 tient mot pour mot.
18/11 (SOCIÉTÉ)   licences menacées · données clients · sanction chiffrée
   → DÉCLENCHÉE. Le ministère du Commerce DÉLIVRE les licences d'exportation ;
     qu'il enquête sur des violations met ces licences en question.
```
> ⚖️ **Ce n'est pas un revirement : c'est l'autre condition, maintenue armée explicitement.**
> *Lundi : une revue interne par les avocats du conseil. Aujourd'hui : l'agence de licences.
> **Nommer laquelle se déclenche est ce qui m'empêche de me contredire sans le voir** — exactement
> la fonction que R76 assignait à la coexistence des conditions.*

**L'argument décisif est le leur** : la société ne peut pas borner la perte. *Si l'émetteur ne
dimensionne pas sa queue de risque, moi non plus.*

**Produit → SWDA** *(cœur)*. **Pas STM.** Mur étanche.
**Coût des hésitations : −2,91 €** depuis le 05/12 ; *le retrait du 07/12 a rapporté +0,95 € — la
partie chère fut la première proposition, bâtie sur un titre de presse (R79, chiffrée).*

## ⚠️ Et la conséquence qu'il serait malhonnête de taire
**Si la vente est exécutée, Tesla passe de 45,6 % à 55,4 % de la poche risquée.**
> *Alléger Nvidia **aggrave** la concentration Tesla. Présenter une réduction de concentration qui
> en crée une autre sans le dire serait un maquillage. **Thèse Tesla dimanche**, et c'est
> maintenant une dépendance de la décision du jour, plus seulement une dette.*

## 🔎 Vallourec — et une question qui doit finir par expirer
**16,15 € (+3,13 %)**, **+11,0 % depuis le point bas**, et **19ᵉ séance sans aucun fait publié**.
> *Troisième fois que j'écris « du flux, pas de l'information » dans les mêmes termes. **C'est le
> problème : une question au radar qui ne reçoit jamais de réponse doit expirer, pas me faire
> réécrire la même phrase chaque semaine.** La loi 1 de ce fichier prévoit la porte ⏰ EXPIRÉ —
> je ne l'ai jamais utilisée. **À arbitrer le 13/12.***

---

# 📅 11/12/2026 — vendredi · baisse générale, aucun reclassement *(clôtures du 10/12)*

**S&P −2,91 %, CAC −1,37 %.** Toutes les lignes et toutes les candidates baissent.

> ⚖️ **Aucun reclassement, et il faut le dire explicitement :** *si tout baisse ensemble, l'ordre
> sur le mètre commun est inchangé — **seul un écart RELATIF reclasse**. Je l'ai écrit le 21/11
> dans le sens de la baisse, le 05/12 dans celui de la hausse, et aujourd'hui de nouveau à la
> baisse. **Une règle doit coûter dans les deux sens ou elle ne vaut rien.***

| Rang | Candidate | Cours | État |
|---|---|---|---|
| **1** | **Cœur World (WPEA)** | **6,96 €** *(plus bas depuis le 27/11)* | 🔔 **ACHAT — 43 parts = 299,28 €, frais 0 €** · R 26,24 % → **21,45 %** · **53 jours** |
| **2** | STMicroelectronics | 37,46 € | ⏸️ **SUSPENDU** — 10,81 % sous le seuil, aucun fait émetteur |
| **3** | Eli Lilly | 1 369,98 $ | dormante — −2,68 % |
| **4** | Magnum Ice Cream | — | dormante |
| 🔎 radar | **Vallourec** | **16,00 €** | **20ᵉ séance sans fait publié** — ⏰ **expiration à arbitrer le 13/12** |
| 🚫 | Sanofi | — | NON INSTRUITE |
| 🚫 T7 | Thales | — | ÉLIMINÉE le 09/12 sur l'acheteabilité |
| 🔔 | **Nvidia** *(ligne détenue)* | 125,57 $ | **proposition maintenue** — moitié = **60,89 €** · retard cumulé **6,43 €** |
| ☠️ trou | **Tesla** *(ligne détenue)* | 347,87 $ | **46,7 % du risque**, **56,5 % après l'allègement** · **thèse le 13/12** |

## 🌍 Terrain émergents — deuxième semaine sans autre résultat que son impraticabilité
**PAEEM 33,19 €, −4,6 % depuis le 03/12.** Aucune candidate.
> *Deuxième vendredi consécutif où ce terrain ne produit qu'un rappel de sa propre
> impraticabilité : **la classe d'actifs est atteignable par l'ETF, la chasse au titre ne l'est
> pas**. Avec Thales mercredi, ça fait **trois des sept créneaux** dont le problème est
> l'enveloppe. **À arbitrer dimanche**, et cette fois avec un relevé, pas une impression.*

---

# 🧱 SECTION NOUVELLE — LIGNES DÉTENUES *(créée le 13/12/2026)*

> **Pourquoi cette section existe.** Jusqu'ici ce fichier ne suivait que **les candidates à l'achat
> et les déclencheurs**. Conséquence établie par les faits de la quinzaine : **une position pouvait
> se dégrader pendant des semaines sans jamais croiser une ligne du fichier** — MSFT, pire ligne de
> la semaine du 05/12 et absente de cinq briefs ; Tesla, plus grosse position risquée et sans une
> phrase de thèse en six semaines.
>
> **Règle : chaque ligne détenue porte ici une thèse et une condition de sortie, même quand elle ne
> déclenche rien.** *Un classement qui n'enregistre que les idées d'achat ne sert pas à juger celui
> qui le tient.*

## 🚗 TESLA — *option sur l'autonomie, financée par un constructeur à 2,6 % de marge*
**Thèse** : Tesla n'est pas un investissement automobile. **C'est une option d'achat sur l'autonomie
et la robotique**, financée par un constructeur dont la marge opérationnelle est de **2,6 %**. Le
résultat baisse de 43 % non parce que le métier se dégrade *(marge brute +160 pb à 19,6 %)* mais
parce que **la R&D (+69 %) achète l'option**. *Sur un résultat annualisé d'environ 3,1 Md$, le cours
de 349 $ n'est pas justifiable par l'automobile.*
**Ce que l'émetteur ne donne pas** : aucun engagement ferme de CA, d'unités ni de date sur Optimus
ou Cybercab. Repères **annoncés** : non-supervisé client ~T2 2027, Optimus externe ~fin 2027.

**Conditions de sortie** *(écrites le 13/12, non déclenchées)* :
- **A** — marge brute auto hors crédits **< 15 % deux trimestres consécutifs**, **ou** augmentation
  de capital finançant Optimus/Cybercab. *L'option n'a de valeur que si le métier la paie.*
- **B** — **report > 2 trimestres**, en communication officielle, du non-supervisé client ou des
  livraisons Optimus. *Le temps est le coût d'une option ; c'est le mode de défaillance le plus
  probable.*
- **C** — un concurrent exploite un service **sans chauffeur, commercial, dans plusieurs métropoles
  américaines** avant Tesla.

**Taille** : 166,79 € · **46,6 % de la poche risquée** · 10,1 % du total · 67 % du plafond L.

## ⚖️ NVIDIA — *condition du 18/11 déclenchée, proposition en attente*
**Condition du 18/11 (SOCIÉTÉ)** : DÉCLENCHÉE le 10/12 — enquête du **ministère du Commerce**
déclarée au 10-Q. **Proposition : céder la moitié (62,59 €), produit vers SWDA.**
**Condition du 30/11 (COMPTES)** : **non déclenchée** — aucun retraitement.
**Taille** : 125,19 € · 35,0 % de la poche risquée · 50 % de L.

## 🪟 MICROSOFT — *à instruire*
**Aucune thèse écrite.** 66,15 € · 18,5 % de la poche risquée · 27 % de L. *Pire ligne de la semaine
du 05/12 (−8,69 %), meilleure quatre séances plus tard (+3,99 %). **Je ne prétends pas que la
réforme est achevée : MSFT reste à instruire**, et l'écrire ici est ce qui m'empêchera de l'oublier
comme je l'ai déjà fait.*

## 🌍 LE CŒUR *(WPEA · VTI · SWDA)*
**Thèse** : rang de référence du mètre commun — **diversification, pas sélection**. *Condition de
sortie : aucune. C'est le point fixe contre lequel tout le reste est mesuré, et il n'a eu besoin
d'aucune révision en six semaines, pendant que je révisais quatre fois un dossier satellite.*

---

## 🚨 TROU DE GARDE-FOU IDENTIFIÉ LE 13/12 — et la règle proposée
```
garde-fou R  :  risqué ÷ total   ≤ 25 %        →  mesure la POCHE contre le total
plafond   L  :  min(5%(V+6000) ; 15%V)         →  mesure la LIGNE contre le total
                AUCUN                          →  ne mesure une ligne DANS la poche
```
**Une poche de trois lignes dont une pèse 47 % est, en résultat, une seule ligne.** Et l'allègement
Nvidia proposé porterait Tesla à **56,4 %**.

> **Règle proposée : aucune ligne > 40 % de la poche risquée.** Appliquée aujourd'hui, elle
> imposerait de céder **39,23 € de Tesla**.
>
> ⚠️ **Proposée PROSPECTIVEMENT.** *Une règle écrite aujourd'hui et exécutée aujourd'hui est une
> vente déguisée en discipline. **Test anti-R80** : proposerais-je cette règle si Tesla était la
> plus petite ligne ? **Oui** — le trou est structurel, deux garde-fous ancrés sur le total et
> aucun sur la poche. **C'est ce test qui m'autorise à proposer la règle ; c'est l'absence de
> déclencheur qui m'interdit de l'exécuter.*** Décision de Tanguy.

## 🔎 Vallourec — question REMPLACÉE *(et non expirée)*
**Ancienne** : « le problème américain est-il temporaire ? » — *attendue au mauvais endroit (R81)*.
**Nouvelle** : **« la baisse du CA — 956 M$ contre 1 068 M$ — est-elle cyclique (capex pétrolier) ou
structurelle (perte de parts) ? »** · **Test : la publication annuelle**, *dont je n'inscris pas la
date tant que je ne l'ai pas vérifiée sur le calendrier Euronext.*
**Au dossier** : 5,76 % du capital short par cinq fonds *(en hausse sur 30 jours)* · 23,75 % sous la
MM200 · communiqué du 10/12 *(Cleanwell, mer du Nord)*.

---

# 📅 15/12/2026 — mardi · la concentration s'aggrave PAR LA HAUSSE *(clôtures du 14/12)*

**Aucun changement de rang.** Le mouvement du jour est dans la section « lignes détenues ».

## ⚠️ Tesla — 48,3 % de la poche risquée, et ça monte parce qu'elle monte
```
13/12   46,6 % de la poche risquée
14/12   48,3 %   ·   70 % de son plafond L   ·   58,1 % si l'allègement Nvidia est exécuté
```
Tesla **+3,84 %** le 14/12 pendant que Nvidia perdait **3,07 %**.
> 🔑 **Une concentration peut s'aggraver par la HAUSSE de la ligne concentrée** — et c'est
> contre-intuitif : *on surveille les concentrations qui font mal, pas celles qui font plaisir.*
> **Le garde-fou proposé le 13/12 (aucune ligne > 40 % de la poche) gagne en pertinence sans
> qu'aucun fait défavorable ne soit survenu.** Décision chez Tanguy, règle toujours prospective.

**Les trois conditions de sortie du 13/12 restent NON déclenchées.** *La ligne s'est même améliorée
de 6 € sur la séance (PV −11,80 € → −5,78 €).*

## 🪟 Microsoft — toujours aucune thèse, et c'est la troisième fois que je l'écris
**−2,66 % le 14/12**, 18 % de la poche risquée. *Je l'ai notée « à instruire » le 13/12 en créant
cette section. **Deux jours plus tard c'est encore vrai**, et répéter sans faire est exactement le
mécanisme décrit le 08/12 à propos de Tesla — qui avait mis six semaines. **À instruire avant la
fin de la semaine, sans quoi cette section ne vaudra pas mieux que l'ancienne.***

## 💤 Eli Lilly — le multiple se détend, mais par le mauvais côté
**1 363,35 $ · PER 44,26** contre 46,37 le 08/12 → il manque **−25,4 %** *(contre −28,8 %)*.
> *Le PER se rapproche **par la baisse du cours**, pas par la hausse des bénéfices. **Ce n'est pas
> la même chose et ça ne réarme rien** : un multiple qui se détend parce que le marché doute n'est
> pas un multiple qui se détend parce que l'entreprise gagne plus. **Dormante.***

---

# 📅 16/12/2026 — mercredi · Microsoft instruit, et les poids sont à l'envers *(clôtures du 15/12)*

## 🪟 MICROSOFT — thèse écrite, section « lignes détenues » complétée
```
T1 2027   Azure +48 % à 33,2 Md$ (42 % avant) · guidance déc. +49 à 50 %
          marge opérationnelle 49,8 % (48,9 % un an avant, charges +6 %)
          capex 45,2 Md$ · guidance > 50 Md$ · capex/cash-flow 67,9 % (43,0 % avant)
          free cash-flow −27 % · carnet 677 Md$ · PER 22,05 · BPA 19,15 $
```
**Thèse** : *une entreprise massivement rentable qui **convertit son cash-flow en infrastructure IA
à un rythme qui a presque doublé en un an**. Le métier n'est pas en question — 49,8 % de marge, un
cloud à +48 %. **La question est le rendement de 45 à 50 Md$ de capex par trimestre.** À PER 22, on
ne paie presque rien pour l'option IA : on paie un multiple de marché pour un cloud à +48 %. **Le
risque n'est pas la faillite, c'est la destruction de valeur par le capex** — défaillance lente et
mesurable, d'où des conditions en ratios plutôt qu'en événements.*

**Conditions de sortie** *(écrites le 16/12, non déclenchées)* :
- **A** — Azure **< 30 % à changes constants, deux trimestres consécutifs**.
- **B** — capex **> 75 % du cash-flow opérationnel deux trimestres consécutifs** **et** FCF de
  nouveau en baisse annuelle. *On est à 67,9 % : condition volontairement proche.*
- **C** — marge opérationnelle **< 40 %**. *Sa chute transformerait Microsoft en Tesla.*

## 🔴 LE CONSTAT QUI JUSTIFIE LE GARDE-FOU MIEUX QU'UN CHIFFRE ROND
```
                % poche risquée   qualité de la thèse                          PV
Tesla               49,2 %        option, aucun engagement ferme, marge 2,6 %   −3,39 €
Nvidia              32,9 %        crise de gouvernance, SEC + DOJ + Commerce   −16,72 €
Microsoft           17,9 %        marge 49,8 %, Azure +48 %, PER 22            +7,35 €
```
> ☠️ **Le classement par qualité d'argument est l'inverse exact du classement par taille**, et
> Microsoft est la **seule ligne en gain** de la poche. *Ça ne s'est pas décidé — **ça s'est
> accumulé**, ce qui est pire : une accumulation ne se discute jamais.*
>
> 🔑 **Le garde-fou proposé le 13/12 change donc de justification** : *« aucune ligne > 40 % de la
> poche » n'est pas une règle de prudence abstraite, **c'est ce qui aurait empêché exactement cet
> empilement**. Une règle justifiée par le mécanisme qu'elle bloque vaut mieux qu'une règle
> justifiée par un chiffre rond.* **Toujours prospective ; décision chez Tanguy.**

## 🚫 Thales — l'acheteabilité empire mécaniquement
**271,50 €**, **+10,1 % depuis le 02/12**, et **111 % du plafond de ligne** *(245,04 €)* contre
104 % le 09/12.
> *Le ratio se dégrade des deux côtés : **le titre monte et le plafond baisse avec le portefeuille**.
> Tant que le portefeuille n'aura pas doublé, la défense française restera hors d'atteinte à
> l'action unitaire — **et c'est une contrainte d'enveloppe, pas un jugement sur le secteur**.*

---

# 📅 17/12/2026 — jeudi · STM : la suspension est LEVÉE *(clôtures du 16/12)*

## 🔔 STMicroelectronics — le fait émetteur daté existe
**+6,23 % à 39,71 €**, plus forte hausse du CAC 40. **Motif daté et émetteur : un second engagement
pluriannuel avec Amazon Web Services, de plusieurs milliards de dollars, assorti de bons de
souscription attribués à AWS.**

Ma suspension du **01/12** exigeait *« une thèse écrite ou un fait émetteur daté »*. **C'est un fait
émetteur daté.**
> ⚖️ **SUSPENSION LEVÉE. Le déclencheur redevient DISCUTABLE** — à un prix encore **5,45 % sous le
> seuil de 42 €**.

**Rien n'est proposé aujourd'hui**, pour deux raisons tenues depuis trois semaines :
1. *Acheter après un bond de 6,23 % sur la nouvelle du jour serait le price-chasing refusé cinq
   jours de suite sur Nvidia. **Le double standard serait de m'autoriser sur une hausse ce que je
   m'interdis sur une baisse.***
2. *J'ai écrit le 21/11 qu'**« un déclencheur de prix ouvre une discussion, il ne la clôt pas »**.
   Un fait émetteur la rouvre ; il ne la tranche pas davantage.*

> **Engagement daté : thèse STM le dimanche 20/12.** *Ce qui manque est précis — **le contrat pèse
> combien face au chiffre d'affaires, et que coûtent les BSA accordés à AWS ?** Un contrat « de
> plusieurs milliards » non rapporté à une base n'est pas un chiffre, c'est un adjectif ; et des
> bons accordés à un client transfèrent une part de la hausse à ce client.*

## 📉 Et le contexte de la séance, qui n'aide pas à juger
**CAC −1,37 % (5ᵉ baisse consécutive) pendant que le S&P gagnait 1,17 %** — écart de **2,54 points**.
Stellantis −8,99 %, Kering −6,24 %, Saint-Gobain −3,58 %.
> *La hausse de STM survient dans un marché parisien qui s'effondre par ailleurs. **Je n'ai pas de
> cause unique pour la faiblesse européenne et je ne vais pas en inventer une** : je la signale
> comme contexte, pas comme argument.*

---

# 📅 18/12/2026 — vendredi · STM passe AU-DESSUS du seuil *(clôtures du 17/12)*

## 🔔 STMicroelectronics — hors de la monnaie, et un engagement pris d'avance
```
25/11  point bas          34,24 €
01/12  suspension         39,65 €
16/12  fait AWS           39,71 €   → suspension levée
17/12                     42,85 €   → seuil de 42 € FRANCHI (+2,02 % au-dessus)
```
**+25,1 % depuis le point bas, +7,91 % sur la seule séance du 17/12.**

**Correction de langage** *(le 04/12 j'avais écrit « expire par le prix »)* : **le déclencheur
n'expire pas, il est HORS DE LA MONNAIE.** *Un déclencheur expire à sa date de re-test ; il ne meurt
pas parce que le marché s'en éloigne. La distinction compte : un expiré demande un renouvellement
motivé (ma loi n'en autorise qu'un), un hors-de-la-monnaie reste armé et non satisfait.*

> ⚖️ **ENGAGEMENT PRIS AUJOURD'HUI, AVANT D'ÉCRIRE LA THÈSE DE DIMANCHE :**
> *si la thèse conclut que 42 € était un seuil trop bas, **je n'agirai pas sur cette conclusion**.
> Un seuil relevé après que le prix l'a franchi est **indiscernable d'un price-chasing**, et je ne
> peux pas me donner le bénéfice du doute sur une décision prise **en connaissant déjà le cours**.
> Le seuil révisé ne vaudra que pour une **ré-entrée future**, et il sera écrit que **cette fenêtre
> est perdue**.*
>
> 🔑 *C'est R80 appliquée **à l'avance** : le correctif aux corrections intéressées n'est pas de
> promettre de la vigilance, c'est de **poser la contrainte avant de connaître la conclusion**.*

**Le coût, sans le majorer** : +8,1 % depuis la suspension, soit **~24 € sur un ticket de 300 €** —
*mais ces 300 € n'ont jamais été affectés à STM, le cœur occupant le rang 1 depuis le début.
**C'est un gain manqué sur de l'argent qui n'était pas destiné à STM, pas une perte.***

**Et la phrase du 04/12 à honorer** : *« Je préfère perdre une fenêtre que réarmer un achat sur une
hausse. »* **La fenêtre est perdue** — et le test de cette phrase était de la répéter le jour où
elle coûte.

## 📈 Rebond général : aucun reclassement
S&P **+3,19 %**, Nvidia **+11,75 %**, STM **+7,91 %**, WPEA **+2,94 %**.
> *Tout monte ensemble, donc **l'ordre sur le mètre commun est inchangé** — seul un écart relatif
> reclasse. Troisième application de cette règle en un mois, la deuxième à la hausse. **Un brief
> qui commente les hausses et subit les baisses raconte le marché au lieu de le mesurer.***

**Nvidia et Tesla repassent en gain.** **WPEA est la seule ligne encore en perte** *(−5,74 €)* —
*le cœur a été le dernier à remonter, ce qui est exactement ce qu'un cœur diversifié fait dans un
rebond porté par quelques titres.*

---

# 📅 19/12/2026 — REVUE · semaine à +3,93 %, les six lignes en gain *(clôtures du 18/12)*

```
STM   +13,70 %     VTI   +3,28 %     S&P 500  +3,33 %
TSLA  +12,65 %     SWDA  +2,86 %     CAC 40   −0,92 %
NVDA  +10,73 %     MSFT  +2,78 %     Lilly    −4,35 %
WPEA   +2,59 %
```
**Portefeuille 1 720,75 €, +65,07 € (+3,93 %)**, PV latente **+154,18 €**. **Les six lignes en
gain**, WPEA repassée au-dessus de son PRU après neuf séances.

**Aucun changement de rang.** *Tout monte, donc l'ordre sur le mètre est inchangé — quatrième
application de cette règle en un mois.*

> 📉 **Mais une observation qui n'est pas du bruit : le CAC est le seul indice en baisse sur la
> semaine (−0,92 %).** *La divergence du 16/12 n'était pas une séance isolée : **c'est la semaine
> entière qui sépare Paris de New York**. À suivre — et à ne pas confondre avec une opportunité
> tant que je n'ai pas de cause.*

## 🎯 STM — hors de la monnaie, et l'engagement tient
**43,40 € (+3,33 % au-dessus du seuil de 42 €)**, **meilleure performance de la semaine (+13,70 %)**,
**+26,8 % depuis le point bas du 25/11**.
> **L'engagement du 18/12 tient** : *si la thèse de demain conclut que 42 € était trop bas, je
> n'agirai pas sur cette conclusion. Le seuil révisé ne vaudra que pour une ré-entrée future.*

## 💶 Rang 1 — la symétrie que je me dois
**WPEA 7,13 € · 42 parts = 299,46 €, frais 0 € · 61 jours.**
> *Le cœur a repris 2,59 % : le même ticket achète **deux parts de moins** qu'au plus bas de mardi.
> **C'est la contrepartie symétrique de ce que j'ai facturé pendant six semaines** — quand le prix
> monte, l'attente coûte ; quand il baisse, elle rapporte. **Je l'ai dit dans un sens pendant
> quarante jours ; je le dis dans l'autre aujourd'hui.***

---

# 📅 20/12/2026 — PRÉPA · THÈSE STM livrée *(clôtures du 18/12)*

## 🔬 STMicroelectronics — le coût est chiffré, le bénéfice ne l'est pas
```
LE CONTRAT   « plusieurs milliards de dollars » · DURÉE et VALEUR non précisées
             lasers InP (CW) pour interconnexions optiques de data centers IA
LE COÛT      BSA déc. 13,6 M actions à 40,7966 $ sur 7 ans, vesting lié aux ACHATS d'AWS
             BSA fév. 24,8 M actions · juste valeur à l'octroi ~331 M$
             TOTAL 38,4 M actions ≈ 4,3 % du capital
             → RÉDUCTION DU CHIFFRE D'AFFAIRES sur la durée (3 M$ déjà passés au T1 2026)
```
> **Thèse** : *STM achète un contrat avec ses propres actions, et la contrepartie vient **en
> déduction du chiffre d'affaires** — **le client est payé sur la ligne de revenus que le contrat
> est censé gonfler**. Le marché a repricé +13,7 % sur la partie non chiffrée.*
> Prix de levée **40,7966 $** contre un cours de **46,57 $** : **dans la monnaie de 14,2 %**.

**Avocat du diable, pris au sérieux** : *un hyperscaler qui signe **deux fois en dix mois** valide
quelque chose de réel ; et des bons **liés aux achats** alignent mieux les intérêts qu'une remise —
AWS ne touche l'équité que s'il commande. Ce n'est pas un cadeau, c'est un prix, et payé en actions
il préserve la trésorerie.*

## 🎯 Verdict : seuil MAINTENU à 42 €, hors de la monnaie, pas d'achat
**L'engagement du 18/12 n'a pas eu à mordre** : *il prévoyait de ne pas agir si la thèse concluait
que 42 € était trop bas. **La thèse conclut l'inverse** — un coût quantifié contre un bénéfice non
quantifié plaide pour la prudence.*

**Et je ne baisse pas le seuil non plus** : *il faudrait une base de bénéfices, et **le canal renvoie
`#N/A` pour le PER et le BPA de STM**. Je le signale plutôt que de bricoler une valorisation.*

> 🔑 **La contrainte s'est révélée inutile — mais l'écrire sans savoir était le bon geste : sa valeur
> était dans l'ignorance.** *Une précaution qui ne sert pas n'est pas gaspillée ; c'est une
> précaution dont on apprend qu'elle n'était pas nécessaire, ce qui n'est connaissable qu'après.*

**STM reste au rang 2**, déclencheur **≤ 42 €** armé et non satisfait, **thèse désormais écrite** —
donc prêt pour un éventuel retour sous le seuil, sans plaidoyer à refaire.

---

# 📅 23/12/2026 — mercredi · STM : les trois conditions réunies, et l'enveloppe dit non *(clôtures du 22/12)*

## 🔔 Le déclencheur est SATISFAIT — et bloqué
**41,77 € le 22/12, soit 0,55 % sous le seuil de 42 €**, après un plus haut à 43,41 € le 21/12.
**Suspension levée le 17/12 · thèse écrite le 20/12 · déclencheur satisfait le 22/12 : les trois
conditions que j'exigeais sont réunies pour la première fois.** *Et le 20/12 j'avais écrit « prêt
pour un éventuel retour sous le seuil, sans plaidoyer à refaire » — **il n'y a donc rien à
re-plaider**, et c'était le piège : un refus aurait eu l'apparence du déplacement de poteaux.*

```
garde-fou R : risque ÷ (cœur + risque) ≤ 25 %
cœur 1 020,69 €  →  risque maximal autorisé 340,23 €
risque actuel                               390,84 €
                                DÉPASSEMENT   50,61 €
plafond de ligne L = 257,64 € → 7 actions = 292,39 € = 113 % de L (6 actions = 97 %)
```
> ⚖️ **Ce n'est pas un jugement : c'est le garde-fou.** *Zéro euro risqué disponible, et 50,61 € à
> rendre. **Réponse confortable, donc vérifiée avant d'être écrite.***
>
> 🔑 **Identique au blocage d'octobre-novembre** *(« bloqué par le garde-fou R » pendant cinq
> semaines)* : **rien n'a changé sauf le prix.** Et **quatrième candidate bloquée par l'enveloppe et
> non par la thèse**, après Thales, Safran et les émergents. **Un portefeuille de 1 718 € avec un
> plafond de risque à 25 % ne peut pas absorber une action unitaire à 290 €** — propriété
> arithmétique de la taille, à cesser de redécouvrir candidate par candidate.

## 🔑 Le cœur n'est pas le concurrent de STM : il en est la condition préalable
```
achat du cœur (299,88 €)   → R 22,84 % · plafond de risque autorisé 340 € → 440 €
vente moitié Nvidia        → R 24,11 % · repasse sous la butée
les deux ensemble          → R 18,95 % · marge disponible 138 €
                             ... toujours insuffisant pour 6 actions STM (250,62 €)
```
> *Six semaines durant j'ai présenté l'ordre WPEA comme une fin en soi. **C'est aussi ce qui
> débloquerait le reste** — et même les deux décisions réunies ne suffisent pas : **le portefeuille
> doit grandir avant d'acheter des actions unitaires.***

## 🛡️ Safran entre au classement, éliminée d'emblée
**323,60 € (+5,3 % depuis le 16/12)** → **126 % du plafond de ligne**. **ÉLIMINÉE sur T7**, comme
Thales *(280,30 €, 109 %)*. *Inscrite pour ne pas avoir à la réexaminer dans trois semaines.*
