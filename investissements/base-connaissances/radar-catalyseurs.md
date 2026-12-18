# Radar de catalyseurs — événements datés à venir

Mis à jour : **2026-07-27**. Chaque brief vérifie ce qui tombe sous 7 jours.
Ajouter tout nouvel événement daté découvert dans l'actualité ; purger le passé
en le journalisant si notable.

## 🛑 LES 4 RÈGLES D'ÉCRITURE D'UN SEUIL (encodées le 31/07/2026)

**Cause racine, pas incident.** En cinq jours, **cinq** données de prix
fausses ou périmées ont touché une décision — dont une **pendant**
l'arbitrage censé corriger les précédentes. Le canal ne se réparera pas :
les extraits de pages de cotation sont des caches **sans horodatage**. Il
faut donc un process qui reste juste **malgré un canal faux**.

**RÈGLE 1 — Deux ancrages INDÉPENDANTS et de NATURE DIFFÉRENTE.**
Aucun prix n'entre dans un verdict sans confirmation par deux sources de
nature différente, dont une non-cachable : (a) un article **horodaté**
citant prix **et** variation %, ou (b) une **capitalisation ÷ nombre de
titres**. **Un extrait de page de cotation vaut ZÉRO.**
*Efficace le 31/07* : 2,75 Md€ ÷ 44,9 M titres = 61,25 € a démasqué deux
snapshots Vicat comme pré-publication.

**RÈGLE 2 — Contrôle d'arithmétique interne, systématique, 5 secondes.**
Tout couple « prix + variation % » se vérifie : **prix ÷ (1 + %) =
clôture précédente implicite**, qui doit égaler la clôture connue. Sinon
le chiffre est faux **ou ne désigne pas ce qu'on croit**.
*Efficace le 31/07* : 67,80 ÷ 1,1282 = 60,10 ≠ 61,60 → a révélé que
« 67,80 € » était un **seuil technique franchi, pas un cours**. Ce test
aurait aussi attrapé l'erreur Investing.com du 30/07 et l'attribution MSFT
du 29/07 — **3 incidents sur 5 détectés par un calcul de 5 secondes.**

**RÈGLE 3 — Interdiction d'écrire un seuil sans cotation POST-événement.**
*C'est la règle qui a manqué le 30/07, et c'est la faute exacte.* Le
61,60 € n'était pas faux : il était **correct et périmé**. La faute fut
d'écrire un contrat de prix sur un titre ayant publié **la veille au
soir**, avec un prix **antérieur à la publication** — alors que le radar
portait « 29/07 — Résultats S1 Vicat ». L'information était dans le
fichier.
> **Si un catalyseur daté est passé et que le cours post-catalyseur n'est
> pas obtenu, le verdict est SUSPENDU, pas écrit.** « Verdict en attente
> de cotation » est une sortie légitime et sans honte. **Un jour de retard
> coûte moins cher qu'un contrat né mort.**

**RÈGLE 4 — Écrire les seuils en VALORISATION, pas en prix** *(le correctif
de fond)*. Un seuil « ≤ 56,00 € » devient **silencieusement faux** dès que
le prix, le nombre de titres, la dette nette ou l'EBITDA bougent. Un seuil
« ≤ 4,60x VE/EBITDA 2026e » est **auto-correcteur** : il ne se convertit en
prix qu'en allant chercher des données fraîches — **la conversion force la
vérification.**
> Si le contrat Vicat avait été écrit « VE/EBITDA 2026e ≤ 4,60x », il
> aurait été confronté le 31/07 à **5,33x** : un écart de *valorisation*,
> immédiatement lisible, au lieu d'un écart de prix invérifiable.
> **Un prix périmé n'aurait pas pu produire un contrat.**

**Format standard de TOUT seuil à partir du 31/07/2026** :
> **Multiple (primaire, contraignant) + le prix qu'il implique aux données
> vérifiées du jour (secondaire, indicatif, DATÉ).** Le multiple prime en
> cas de divergence.

**RÈGLE 5 — Une CORRECTION s'audite comme une affirmation** (ajoutée le
01/08/2026, après vérification de la Revue).

Le 30/07, l'Avocat m'a « corrigé » sur le cours de MSFT : selon lui,
399,30 $ était la clôture du 29/07 et 390,54 $ celle du 28/07. **J'ai
accepté la correction sans la vérifier.** Elle était **fausse**, et la
règle 2 — écrite le lendemain — la démasque en cinq secondes :

| Base supposée | Cours du 30/07 | Variation implicite | Presse |
|---|---|---|---|
| 390,54 $ | 451,58 $ | **+15,6 %** | ✅ « +15,5 %, plus fort bond de l'histoire » |
| 399,30 $ | 451,58 $ | +13,1 % | ❌ ne correspond à rien de publié |

Et ma donnée d'origine était **internement cohérente** : 390,54 × 1,0224 =
399,29 — le 399,30 était bien l'**after-hours**, exactement le +2,24 %
annoncé. La clôture du 29/07 était donc **390,54 $**.

⚠️ **Le VERDICT de l'Avocat (RÉFUTÉ) reste juste, et même renforcé** : le
titre a ouvert le 30/07 en gap et n'a jamais été achetable à 390 $ ce
jour-là. L'asymétrie était consommée — la conclusion était bonne, la
preuve était fausse.

> **Règle** : une correction reçue d'un agent — surtout quand elle est
> humiliante et donc psychologiquement crédible — subit **exactement les
> mêmes contrôles** (règles 1 et 2) qu'une affirmation initiale. Accepter
> une correction sans la vérifier, c'est déplacer sa confiance, pas
> l'exercer. **Le contrôle d'arithmétique interne s'applique aux
> corrections en priorité.**

## ⚖️ RÈGLE 6 — LA RÈGLE DU CHIFFRE RÉCONCILIÉ (05/08/2026)

Née d'un cas réel : la guidance de BPA d'Eli Lilly a **baissé de 0,25 $ au
point médian** le jour même où la société **relevait son CA de 3,0 Md$ et
son BPA sous-jacent de +2,78 $** — la baisse venant entièrement de
**3,03 $ de charges d'*acquired IPR&D*** issues de quatre acquisitions
finalisées au trimestre.

**Le piège à éviter** : croire qu'une clause ambiguë se lit de la même
façon selon qu'elle **autorise un achat** ou qu'elle **détruit un
dossier**. Les deux lectures naïves — mécanique (« le chiffre a baissé,
donc le dossier meurt ») et téléologique (« l'économie s'améliore, donc
tout va bien ») — partagent ce présupposé, et aucune ne pouvait trancher.

**§1 — Deux chiffres, toujours.** Toute condition portant sur une guidance
« abaissée / relevée / confirmée » se lit sur **(a) le chiffre publié** et
**(b) le chiffre sous-jacent réconcilié** — le publié retraité des seuls
éléments satisfaisant **cumulativement** les quatre tests du §2.

**§2 — Les quatre tests de retraitement (tous obligatoires) :**
1. **Chiffré et réconcilié par l'émetteur lui-même**, dans le communiqué,
   en $ par action, avec une arithmétique qui boucle au centime.
   *(Ici : +2,78 − 3,03 = −0,25 ✓)* — **jamais un retraitement calculé par
   moi.**
2. **Événement discret et daté** (clôture d'acquisition, litige, cession),
   et non dérive du métier de base — prix, volume, coût unitaire, mix,
   change, remise.
3. **Aucune dégradation du CA guidé ni de la marge brute.** Si l'un des
   deux baisse, **le retraitement est INTERDIT** : la guidance est
   abaissée, point final. *(Ici : CA +3,0 Md$, marge brute +1,3 pt ✓)*
4. **Décision volontaire d'allocation de capital**, non un événement subi.

**§3 — Conséquences, ASYMÉTRIQUES et non négociables :**
> - Un instrument de **DESTRUCTION** (kill criterion, révocation) se
>   déclenche sur le **chiffre SOUS-JACENT**. Il vise un fait ; si le fait
>   visé est **vérifiablement absent**, il ne s'exécute pas. *Exécuter un
>   détecteur quand la chose détectée est démontrée absente n'est pas de la
>   discipline, c'est de la superstition.*
> - Un instrument d'**AUTORISATION** (condition de certificat, condition
>   d'achat) se lit sur le **chiffre PUBLIÉ**. Une autorisation de dépenser
>   ne s'ouvre jamais sur un retraitement.
> - **Corollaire : une ambiguïté ne se résout JAMAIS en faveur d'un achat,
>   ni en faveur d'une destruction que la preuve contredit.** Les deux
>   branches convergent vers l'inaction, qui est le défaut de la charte.

**§4 — Interdiction du panachage au prix.** Un retraitement admis pour
juger la **direction** de l'activité n'est **jamais** admis pour juger le
**prix payé**. Tout seuil de valorisation se calcule sur le **BPA publié**.
Symétrie obligatoire : si un jour la guidance publiée est **gonflée** par un
profit exceptionnel, ce profit doit être **retiré** du dénominateur,
**durcissant** le seuil de prix.

**§5 — Clause anti-abus de récurrence.** L'exemption tombe si la même
catégorie d'« exceptionnel » réapparaît sur **2 trimestres consécutifs** ou
**3 sur 12 glissants**. Au-delà, elle est récurrente donc opérationnelle, et
le critère de destruction se déclenche sur le **chiffre publié, sans
discussion**.

**§6 — Effet différé.** Toute modification d'une condition prend effet **au
test SUIVANT, jamais au test en cours.** *Une réécriture qui ne peut pas
aider le trimestre pendant lequel on l'écrit est une réécriture sûre.*

**§7 — Testabilité depuis le communiqué SEUL.** Aucune condition ne peut
dépendre d'une donnée produite par un canal non contrôlé et non horodaté
(transcript, commentaire de dirigeant, consensus d'agrégateur). *M3′ et R2
violaient toutes deux ce principe — c'est pourquoi elles se sont révélées
intestables le jour où il fallait les tester.*

### 🔑 La preuve qui a tranché, et elle est antérieure à l'événement

Lilly a annoncé le **26/05/2026** l'acquisition de **Curevo (1,5 Md$),
LimmaTech (0,78 Md$) et Vaccine Company (1,55 Md$)** — ~3,83 Md$ — dont la
clôture tombe **au T3**. Sur 893,8 M titres, elles produiront mécaniquement
une nouvelle charge d'IPR&D. **La largeur TOTALE de la fourchette de
guidance est de 1,00 $** : ~894 M$ d'upfront suffisent à la consommer.

> **Sous la lecture mécanique, le dossier n'était pas « en danger » au T3 :
> il était DÉJÀ CONDAMNÉ, par des contrats signés en mai, indépendamment de
> toute performance commerciale. Un critère de mort dont le déclenchement
> est déjà déterminé par le passé et découplé de la thèse n'est pas un
> critère de mort — c'est un compte à rebours.**
> Ce fait était vrai **avant** la publication du jour : il n'est donc pas
> contaminé par elle.

## 🔒 PRÉ-ENGAGEMENT LLY — trois arbitrages posés le 05/08 à 10h00, AVANT publication

Le screening du matin a trouvé **trois défauts dans la grille de certificat
écrite hier**. Je les tranche **avant d'avoir lu une ligne du communiqué** —
c'est la seule fenêtre où la décision est honnête. *« Décidez-le maintenant,
sinon la règle deviendra ce que le texte vous permettra qu'elle soit. »*

### ① M3 — « impact nul par traité » VAUT chiffrage. Décidé AVANT lecture.

**Le paradoxe** : M3 exige un impact Section 232 **chiffré** et ≤ 1,50 $,
et pose que le silence vaut échec. Or l'impact est **nul par traité** — les
signataires d'un accord MFN **et** d'un engagement d'onshoring ont un taux
de **0 % jusqu'au 20/01/2029**, et **Lilly figure parmi les 14 signataires**.
**Une société ne chiffre pas une ligne à zéro.**

> **ARBITRAGE** : la borne est établie par une **mesure publique,
> vérifiable et datée** — c'est un meilleur chiffrage que la parole du
> management. **M3 est réputée SATISFAITE sur la ligne douanière.**

**MAIS le rôle discriminant de M3 ne disparaît pas — il se déplace, et vers
plus dur.** L'exemption **a été payée**. Le vrai inconnu est le coût des
contreparties MFN : plafond Medicare à 50 $/mois, prix MFN garantis sur
**tout le pipeline futur**, Medicaid d'État, TrumpRx (Zepbound et
orforglipron passent d'un prix affiché de **1 086 $ à ~346 $/mois, −68 %**).
**Aucun chiffrage public en $ de BPA n'existe** — ni par la direction, ni
par un broker.

> **M3′ REMPLACE M3** : la direction doit **traiter explicitement le coût
> des contreparties MFN** — soit en le chiffrant, soit en confirmant que la
> guidance l'absorbe intégralement. **Ni chiffrage ni confirmation =
> ÉCHEC.**
> *Ce n'est pas un assouplissement : la ligne douanière allait passer de
> toute façon. La condition se déplace vers la variable qui porte
> réellement le risque de guidance.*

### ② M2 — la jambe incrétine est NON CONTRAIGNANTE. Constaté, pas corrigé.

Seuil calculé : **8,57 Md$ (T2 2025) × 1,35 = 11,57 Md$**.
**Or Mounjaro + Zepbound ont déjà fait 12,82 Md$ au T1 2026.** Pour manquer
le seuil, le T2 devrait **reculer de −9,8 % en séquentiel**, dans un
trimestre qui contient le lancement de Foundayo.

> **Constat honnête : la jambe incrétine de M2 ne peut plus jouer le rôle
> de discriminateur du cas (b) qui lui était assigné hier — parce que le T1
> 2026 a été publié entre-temps et l'a rendue triviale.** La jambe qui mord
> dans M2 est celle de la guidance ≥ 82,0 Md$, **qui duplique M4**.

**Je ne relève PAS le seuil.** Le modifier la veille d'un événement, même
de bonne foi, c'est l'ajuster à ce que j'anticipe. **Je constate la
faiblesse et je la publie** : le pouvoir discriminant du certificat repose
en réalité sur **M1 et M3′**, pas sur M2. À corriger **après** résolution,
pour le prochain contrat.

### ③ M1 — le seuil est plus dur qu'il n'y paraît. Assumé, non modifié.

**Le FCF de Lilly est écrasé sur le T3** :

| Période 2025 | FCF | % du FCF annuel |
|---|---|---|
| **S1 2025** | **1 545,9 M$** | **17,2 %** |
| T3 2025 | 6 748,2 M$ | **75,2 %** |
| T4 2025 | 675,9 M$ | 7,5 % |

> Exiger **FCF S1 2026 ≥ 5,5 Md$**, c'est exiger d'un semestre **61 % de
> tout le FCF de l'exercice 2025**, contre les **17 %** qu'a produit le
> S1 2025.

**Décomposition** : la jambe relative (« le FCF croît au moins aussi vite
que le CA ») **ne discrimine rien** — si l'absolu passe, le relatif passe
mécaniquement. **Tout M1 se joue sur : le T2 2026 livre-t-il ≥ 2,7 Md$ de
FCF ?** (2,8 Md$ acquis au T1.)

**Je maintiens le seuil.** C'est le test du mécanisme, et un test qui ne
mord pas ne teste rien. **Mais j'enregistre par avance la nuance** : un
échec de M1 sur la saisonnalité seule (T2 faible, capex au pic) n'est pas
le même fait qu'un échec sur une conversion structurellement cassée. **Si
M1 échoue, la lecture devra distinguer les deux — et la distinction s'écrit
maintenant, pas après.**

### ④ RÉSOLUTION DU 05/08 APRÈS PUBLICATION — ce que la grille a donné

| | Condition | Verdict |
|---|---|---|
| **M1** (cash) | FCF S1 2026 ≥ 5,5 Md$ | ⬛ **INDÉTERMINÉE** — tableau de flux derrière un hôte bloqué (403), 10-Q T2 non déposé |
| **M2** (moteur) | Mounjaro+Zepbound T2 ≥ 11,57 Md$ · guidance CA bas ≥ 82,0 Md$ | ✅ **SATISFAITE** — **14,87 Md$** et **85,0 Md$** |
| **M3′** (contreparties MFN) | coût chiffré **ou** absorption confirmée | ❌ **NON ÉTABLIE** — transcript non indexé. *« Non établi » ≠ « démontré absent »* |
| **M4** (guidance BPA) | non abaissée, **lue sur le PUBLIÉ** (§3) | ❌ **ÉCHOUÉE** — médian 36,25 → **36,00 $** |

> **CERTIFICAT T2 : NON DÉLIVRÉ, DÉFINITIVEMENT.** M4 étant échouée, la
> conjonction est morte quoi que disent le 10-Q et le transcript.
> **Fenêtre de DÉCISION fermée** — la garder ouverte alors qu'elle ne peut
> rien produire serait le canal par lequel la rationalisation entre.
> **Fenêtre de DONNÉE rouverte** au **17/08** pour C034 seul (calibration,
> aucune conséquence décisionnelle).

**K1 : NON DÉCLENCHÉ** (règle 6, §3 — les quatre tests du §2 sont
satisfaits). **K2 : impossible**, M2 étant satisfaite sans ambiguïté.
**Le contrat n'est ni échu ni renouvelé — le renouvellement unique reste
INTACT.** Butée 06/11, contrôle intermédiaire 05/09, inchangés.

⚠️ **La faute de rédaction sur M4 est PAYÉE** : par la perte du trimestre
et par un point de Brier (C035 = 0,49). **Elle n'est pas payée par une
exécution rituelle que la preuve contredit.**

### 🚧 PLAFOND D'INSTRUCTION — le coût d'attention devient un critère de mort

L'Arbitre a explicitement envisagé le PASSE au fond et l'a écarté, en le
disant : espérance ~+3 %/an net contre un hurdle de 7,0 %, déclencheur à
−28 %, P(achat avant le 06/11) ≈ 3 %, **tranche 1 = 44 €**. *« Un dossier
qui consomme plus d'attention que tout le reste du livre pour le plus petit
ticket du livre »* — violation caractérisée de la règle 4.

> **Le dossier LLY ne consomme plus AUCUN arbitrage complet avant le
> 06/11/2026.** Deux contrôles seulement — **05/09** et **print T3** —
> chacun lisible en **moins de 15 minutes depuis le seul communiqué**.
> **K7 : tout troisième arbitrage LLY sollicité avant le 06/11 déclenche un
> PASSE DÉFINITIF immédiat, sans examen du fond.**

## Surveillances du Juge (contrats datés — charte Arbitre v2)

Toute SURVEILLANCE émise par l'Arbitre vit ICI avec ses 4 champs. À
l'échéance sans déclencheur ni thèse renforcée → PASSE automatique (ou
renouvellement explicitement motivé). Stock max ~6 lignes.
**État au 07/08 : 4/6 — deux créneaux laissés VIDES délibérément**
(un créneau vide est un actif ; le remplir parce qu'il s'ouvre serait
fabriquer un déclencheur au lieu d'en trouver un).

| Affaire | Déclencheur d'achat précis | Échéance de re-test | Expiration si rien | Appel registre |
|---|---|---|---|---|
| **Séché SCHP (PEA)** — 📅 **date S1 CONFIRMÉE : mercredi 09/09/2026, après bourse** *(⚠️ source agrégateur unique, à reconfirmer sur groupe-seche.com)* | **S1 : EBE ≥ 125 M€ (mesuré sur le PUBLIÉ) ET France organique ≥ 0 % ET 🔴 guidance **260-270 M€** confirmée *(CORRIGÉ le 30/08 : le « 275-285 » était le chiffre sorti de l'avertissement n°1, ABANDONNÉ le 09/03/2026 — soit 4 mois avant l'écriture du contrat. Une condition inatteignable ne se déclenche jamais)* ET cours ≤ 90 €** → tranche 1 = min(L)/3. 🔎 **LECTURES OBLIGATOIRES le 9 au soir** : ① l'**EBE à périmètre constant** (contre **102,4 M€**, le publié 118,2 contenant déjà +15,8 M€ de périmètre ECO, et le S1 2026 contenant La Filippa + Hidronor) — une hausse publiée peut masquer un recul organique ; ② **l'ORIGINE de toute baisse du levier** — les 300 M€ d'hybrides du 02/10/2025 sont en capitaux propres, et expliquent 300,9 M€ des 300,9 M€ de désendettement 2025 : l'organique est NUL, le levier retraité est 3,8x et non 2,3x| Publication S1 (butée 30/09/2026) ; point intermédiaire : arrêté boues (été 2026) | 3e warning OU EBE S1 < 110 M€ OU arrêté ≥10x plus laxiste/reporté au-delà du 01/01/2027 → PASSE auto | C012 |
| **LLY (CTO)** — *contrat réécrit le 04/08, conditions mises à jour le 05/08 (effet au T3, §6)* | **DEUX CLÉS.** **Clé A — CERTIFICAT au print du T3** : **M1′** FCF 9 mois 2026 **≥ 12,0 Md$** *(9M 2025 = 8 294,1 M$ ; concession de 0,5 Md$ chiffrée et datée au titre du pic de capex)* · **M2′** point **BAS** de la guidance CA FY26 **≥ 85,0 Md$** **et** marge brute non-GAAP T3 **≥ 86,0 %** non dégradée a/a *(la jambe incrétine est SUPPRIMÉE : non contraignante, 14,87 contre 11,57)* · **M3″** **prix réalisés US du T3 ≥ −8 % a/a, tels que publiés** *(remplace M3′, intestable : le coût MFN ne peut pas mordre sans traverser le prix réalisé US ; T2 = −3 % avec volumes +37 %)* · **M4′** guidance BPA non abaissée **selon la règle 6** (sous-jacent pour la destruction, publié pour l'autorisation, clause §5 armée). **Clé B — INCHANGÉE** : clôture **≤ 23,5x le médian de la guidance BPA non-GAAP PUBLIÉE** = **846,00 $** aux chiffres du 05/08 *(§4 : le retraitement n'est PAS offert au prix — 846 $, pas 917 $)*. **Tranche 1 = 44 €**, ≥ 3 tranches | Contrôle **05/09/2026** · butée **06/11/2026** · échéance de donnée **17/08** (10-Q, C034, calibration seule) | 06/11 sans conjonction → PASSE auto. **Renouvellement unique INTACT.** **K1** (règle 6, §5 armée) · **K2** · **K6** > 1 300 $ → couru · **K7** 3ᵉ arbitrage avant le 06/11 → PASSE DÉFINITIF · **R1** échec ph.3 · **R2′** **Foundayo T3 < 250 M$** *(remplace R2, intestable)* · **R3** · **R4** | **C033 · C034 · C036 · C037 · C038 · C039 · C040** |
| **Aubay (PEA)** | Cours ≤ 50 € OU scare optique sur le T3 | Publication T3 (fin oct. 2026) | Après T3 sans déclencheur → PASSE auto | C001 |
| **STM (STMPA, PEA)** — 🔴 *contrat RESSERRÉ le 26/08* | **Clôture Euronext Paris DATÉE ET OBSERVÉE ≤ 42,00 €** *(VWAP, prix dérivé, `capi ÷ titres` ou instantané ne déclenchent JAMAIS)* ET **P/E fwd < 30x sur consensus BPA 2027 PUBLIÉ** *(spécifié le 26/08 : la perte nette du S1 rend tout multiple trailing inexploitable)* ET **≥ 1 trim. de MB PUBLIÉE en hausse séquentielle** vers 40 %+. 🚨 **Tranche 1 = min(L)/3 ≈ 43 € à V actuel — PAS 150 €** | Résultats T3, **butée stricte 31/10/2026** · contrôle hebdo gratuit : **déclaration MAR du vendredi, la prochaine (~31/08) DOIT partir de 19 224 908 titres** | T3 sans les 3 conditions → **PASSE**. 🔒 **Renouvellement CONSOMMÉ PAR AVANCE le 26/08 → le PASSE sera DÉFINITIF.** 🔴 **KILL ANTICIPÉ : 2ᵉ période consécutive de perte nette au T3** | C007 · **C048** · **C049** |

**Budget : 4/6 créneaux** *(WMT supprimé le 07/08)*. **Deux créneaux sont
désormais libres, et ils le restent délibérément** — un créneau vide est un
actif, et la rareté des créneaux est ce qui donne du prix à celui qu'on
ouvre.

## 🔍 AUDIT DES CONTRATS — 3 sur 5 sont des seuils de PRIX PUR (04/08/2026)

Audit déclenché en préparant la publication d'Eli Lilly. La grille est celle
encodée au registre le 30/07 : *« un contrat doit tester le MÉCANISME de la
thèse, pas seulement sa photographie »*, et celle du 31/07 : *« un seuil ne
se justifie que par l'arithmétique, pas par un pourcentage rond »*.

| Contrat | Teste le mécanisme ? | Seuil justifié ? | Verdict |
|---|---|---|---|
| **Séché** | ✅ EBE S1 ≥ 125 M€ · France organique ≥ 0 % · guidance confirmée | ✅ | **Bien construit** |
| **STM** | ✅ P/E fwd < 30x · ≥ 1 trimestre de marge brute remontant vers 40 % | ✅ | **Bien construit** |
| **LLY** | ✅ **CORRIGÉ le 04/08** — certificat de mécanisme M1 (cash) · M2 (moteur incrétine) · M3 (tarif chiffré) · M4 (guidance) | ✅ **23,5x**, dérivé de la table d'espérance | **Réécrit AVANT l'événement** |
| **Walmart** | ❌ prix pur | ❌ seuil rond (100 $) | ✅ **RÉÉCRIT PUIS SUPPRIMÉ le 07/08 — PASSE.** Le seuil n'est pas dérivable (bande 25-38x, soit 70-106 $) et les conditions de mécanisme **ne peuvent pas mordre** (publicité +37 % contre une barre à +20 %). *Réparer un contrat n'oblige pas à le garder* |
| **Aubay** | ❌ prix pur **OU** « scare optique » — critère non mesurable | ❌ seuil rond (50 €) | 🔴 À réécrire avant le T3 (fin octobre) |

### Le défaut le plus dangereux : un contrat de prix pur n'interroge pas la CAUSE de la baisse

Un seuil de prix seul achète mécaniquement **quelle que soit la raison du
repli**. Or trois causes appellent des décisions **opposées** :
- **compression de multiple sur thèse intacte** → c'est le cas d'achat ;
- **la thèse commerciale se casse** → couteau qui tombe, surtout pas
  d'achat ;
- **choc exogène (tarifaire, réglementaire)** → dépend entièrement de la
  matérialité chiffrée, qui n'est connue qu'après la publication.

> **Un contrat qui achète à −11 % sans distinguer ces cas achètera dans le
> deuxième — celui où il ne faut surtout pas acheter.**

**Calendrier de correction, adossé aux catalyseurs** : LLY **avant le
05/08** ✅ · Walmart **avant le 20/08** ✅ *(fait le 07/08 — verdict PASSE)* ·
**Aubay avant le T3 (fin octobre) — seul défaut 🔴 restant.**
Chacune se fait **AVANT** l'événement, jamais après — une réécriture
post-événement est indistinguable d'une rationalisation.

### Purges journalisées du 31/07 — deux PASSE DÉFINITIFS

- **VICAT → ☠️ PASSE DÉFINITIF**, contrat supprimé, renouvellement unique
  consommé. Kill criterion n°3 (« dossier couru ») déclenché **sur le fond
  avant la forme** : le titre a fait **+13,15 % le 30/07 à 69,70 €** sur la
  guidance relevée, sans jamais franchir les 72,00 € formels. Espérance
  recalculée au vrai prix : **+4,79 %/an, sous le World nu (5 %)**.
  Les deux portes étaient devenues **logiquement inatteignables** :
  Porte A exigeait −19,7 % **ET** une guidance non abaissée, or tous les
  chemins vers 56 € (retournement cyclique, révision en baisse, choc
  construction) violent cette seconde condition. **C020 résolu ❌ · C021
  maintenu ouvert · C027 créé.**
- **MOBILITY GLOBAL → ☠️ PASSE**, aucun créneau ouvert. L'edge invoqué
  (vendeurs forcés post-spin) est **de flux, donc daté** : à J+21 séances
  le titre **monte** (+2,4 % en 3 semaines) et **6 analystes le couvrent
  déjà en « Buy » à 27,83 $**. Espérance **+2,28 %/an net de PFU**, et
  **+4,21 % même en supposant un bon print le 07/08** — *un contrat dont
  l'exécution réussie laisse encore l'euro sous le hurdle est un piège.*
  Ses 4 conditions se résolvaient **le même jour en sens opposés**
  (P jointe ≈ 4,5 %). **Publié 7 jours AVANT le catalyseur** — la lacune
  de couverture est fermée avant l'événement, par la porte du PASSE.
  **C028/C029/C030 créés**, dont deux se résolvent le **07/08**.
- **SANOFI → contrat de re-test EXPIRÉ**, sans renouvellement. 2 échecs
  sur 3 : cours **72,73 €** > 68 €, et **deux arrêts de programmes**
  annoncés (violation frontale de la 3ᵉ condition). Guidance pourtant
  **relevée** à ~+10 % à changes constants.
  📌 **Lecture de régime** : le 30/07, deux sociétés relèvent leur
  guidance — Vicat (cyclique, levier opérationnel) fait **+13,15 %**,
  Sanofi (pharma, risque pipeline) fait **−8,95 %**, plus forte baisse du
  CAC. Le marché paie le levier opérationnel cyclique et sanctionne le
  risque de pipeline. **Cela n'autorise aucune rotation** (ce serait du
  factor-timing, interdit) mais explique pourquoi les dossiers du jour se
  referment : on chassait dans une zone que le marché vient de re-noter.

### Purges journalisées du 30/07

- **MSFT renfort** → **RÉSOLU**. Print publié, thèse de renfort **RÉFUTÉE**
  par l'Avocat (25 %). Ligne supprimée. ⚠️ **La détention de 6 % n'est pas
  remise en cause** — le verdict portait sur le renfort. Appels C018/C019.
- **Nike (NKE, CTO)** → **contrat RETIRÉ** (budget de 6 créneaux).
  Justification écrite : déclencheur **qualitatif sans condition de prix**,
  aucun test de mécanisme ni de cash, ρ ≈ 0,55 en USD (n'apporte pas de
  diversification), rang dernier, sous le hurdle. **Sous les standards
  d'écriture d'aujourd'hui, ce contrat ne serait pas accepté.** L'appel
  **C008 reste ouvert** et se résout sur faits publiés — aucune perte de
  calibration. Nike **reste au classement** (aucune des 4 portes de sortie
  ne s'applique), en veille sans contrat.
- **Magnum** → **PASSE non renouvelé, aucun créneau consommé.** Réouverture
  sur FAIT et non sur date (capi ≤ 7,6 Md€ **ET** volume organique ≥ +2,0 %)
  → volontairement **pas de ligne radar**, pour ne pas déguiser une attente
  indéfinie en discipline. Appels C022/C023.

## Sous 7 jours 🔥 — **RAFRAÎCHI LE 15/08/2026**

> ⚠️ **Défaut d'hygiène corrigé aujourd'hui** : cette table affichait encore
> les échéances du **29-31 juillet**, périmées depuis plus de deux semaines,
> pendant que les vraies échéances de la semaine vivaient dans les tables
> « Août » et « Septembre » plus bas. **Une table intitulée « sous 7 jours »
> qui ne contient rien des 7 prochains jours est pire qu'absente : elle
> rassure.** L'ancien contenu est conservé sous « Historique » ci-dessous.

| Date | Événement | Impact / ce que j'en fais |
|---|---|---|
| ~~17/08~~ | ✅ **ÉCHÉANCE HONORÉE — C034 RÉSOLU LE 16/08, la veille de sa butée** | **✅ VRAI, Brier 0,3600.** CF d'exploitation S1 2026 **16 023 M$** contre 4 753 M$ ; FCF ≈ **10 823 M$**. Les deux jambes tiennent, la première **quelle que soit la donnée manquante** (capex S1 2025 introuvable mais borné ≥ 0 ⇒ croissance du FCF ≥ +127,7 % contre +52 % pour le CA). Résolu sur **réconciliation arithmétique triple**, pas sur lecture du 10-Q (sec.gov toujours bloqué). **Ligne close, ne plus la traiter comme une échéance ouverte** |
| **18/08** | **Résultats S1 NEPI Rockcastle** (NRP, Euronext Amsterdam) [MONO-SOURCE, à reconfirmer] — webcast **19/08 09h00** | 🟡 **INSTRUIT LE 16/08 — NON TRANCHÉ, présomption forte d'ÉLIGIBLE.** Les 3 obstacles se lèvent au raisonnement, **aucune preuve de rang (a) obtenue**. **① Siège** : N.V. néerlandaise depuis le **21/09/2022** (redomiciliation Île de Man → Pays-Bas), **ISIN NL0015000RT3** — résidente fiscale NL **par incorporation**, pas de zone grise ✅. **② Statut foncière — le point qu'on croyait mortel** : NEPI a **explicitement écarté** le régime REIT néerlandais en 2022 (*« pas la meilleure structure à ce stade »*), les revenus locatifs sont taxés **au niveau des filiales** (Roumanie 16 %, Pologne 19 %), et le régime FBI est **fermé à l'immobilier détenu directement depuis le 01/01/2025**. 🔑 **La preuve la plus forte est indirecte : NEPI *DEMANDE* un statut REIT néerlandais (25/02/2026) — on ne demande pas ce qu'on possède déjà** ✅. **③ Double cotation JSE : non bloquante** — le label « REIT » de la JSE est un **label boursier**, PAS un régime d'exonération néerlandais. *Ne pas confondre : c'est le piège du dossier.* 🔴 **RISQUE PROSPECTIF DATÉ ET NON RÉSOLU** : si les Pays-Bas légifèrent un régime REIT et que NEPI l'adopte, **les achats POSTÉRIEURS deviennent inéligibles au PEA**. Issue de la demande de février : **inconnue**. ⚠️ **PIÈGE D'ISIN** : l'ancien ISIN manxois **IM00BDD7WV31** circule encore dans plusieurs bases — **une ligne sous ISIN IM… ne serait PAS éligible.** Vérifier **NL0015000RT3** sur l'ordre |
| **18/08** | Production industrielle US, 15h15 | Contexte macro seulement |
| **19/08** | **Inflation FINALE zone euro** (flash du 31/07 : **2,9 %** contre 2,8 % en juin) | Contexte. *Pas d'appel ouvert dessus — et je n'en ouvre pas un pour meubler* |
| **~19/08** ⚠️ *date calculée* | 🔴 **Expiration du lock-up d'ArcelorMittal sur ~17,3 % de Vallourec** | **NE RIEN FAIRE AVANT.** Le vendeur le mieux informé du dossier redevient libre, **23 % sous son propre prix de sortie de mai (24,00 €)**. T6 en échec. *Les institutionnels servis à 24 € en mai sont de l'offre potentielle, pas des alliés* |
| **20/08, 14h00** | 🔴 **Résultats Walmart T2 FY27** | **Résout C042** (croissance de la publicité globale < +32 % a/a — annoncé à 42 %). Lisible **sur le communiqué seul**, condition pré-enregistrée le 07/08. Dossier TUÉ, l'appel survit : *un PASSE se note comme un achat* |
| **26/08, 22h20** | 🔴 **Résultats Nvidia T2 FY2027** — 22 % du portefeuille | Grille de pré-engagement écrite le 09/08, **17 jours à l'avance** (§ ci-dessous). ✅ **§3.4 RÉ-EXAMINÉ ET AMENDÉ LE 16/08, soit J−10** — le critère ④ (engagements d'approvisionnement) devient **conditionnel** : un plateau ne compte comme mauvaise surprise que si aucun transfert d'obligations d'achat vers un véhicule de financement n'est mentionné. *Sinon ④ est NON TESTABLE et je l'écris.* **Règle générale ajoutée : toute grille pré-engagée est relue à J−7 avec une seule question — « l'objet que je mesure existe-t-il encore sous la même forme ? »** |
| **27-29/08** | 🔴 **Jackson Hole — premier discours de Kevin Warsh comme président de la Fed** | Tombe **le lendemain de Nvidia**. Dans un régime où le débat porte sur une **hausse**, le premier Jackson Hole d'un nouveau président fixe le cadre |

### 📋 Complément du 16/08 — trois événements de la semaine que j'avais manqués

| Date | Événement | Statut |
|---|---|---|
| **19/08** | 🔴 **MINUTES DU FOMC des 28-29/07** *(règle des 3 semaines)* | **DÉRIVÉ**, non confirmé. ⚠️ **Contenu MONO-SOURCE NON VÉRIFIÉ (Newsquawk)** : taux maintenus à **3,50-3,75 %** avec **TROIS dissidences (Logan, Hammack, Kashkari) en faveur d'une HAUSSE de 25 pb.** **Si c'est exact, ce n'est pas un non-événement mais un risque haussier sur les taux** — voir la note C046 ci-dessous |
| **21/08** | **PMI flash d'août** — manufacturier + services, US / zone euro / RU / Japon | ✅ RÉCONCILIÉ. Probablement **le 2ᵉ événement macro de la semaine** après Walmart |
| **19/08** | Mises en chantier + permis de construire US ; NAHB le 18/08 | MONO-SOURCE |
| semaine | **Home Depot, Target, Lowe's, TJX** publient — traditionnellement **avant** Walmart | MONO-SOURCE, dates non trouvées. **Utiles comme signal précurseur sur le consommateur américain** |
| semaine | **Analog Devices** (analogique/industriel/auto) et **Fabrinet** (optique datacenter, proxy IA) | MONO-SOURCE, dates non trouvées |

> ⚠️ **C046 — je NE révise PAS sur les trois dissidences.** L'information est
> **mono-source et non vérifiée**. *Le 11/08, j'ai refusé de réviser C045 sur
> une « correction » qui s'est révélée fausse — et ce refus m'a protégé.*
> **Même geste ici.** Les minutes du 19/08 trancheront ; si les dissidences
> sont réelles, ce sera une information à intégrer **à la prochaine
> ouverture d'appel**, pas une révision rétroactive de C046.

> ✅ **Jackson Hole : mes dates 27-29/08 sont CONFIRMÉES** (Kansas City Fed +
> 2 sources), thème *« Financial Innovation: Implications for Payments and
> Policy »*, premier discours du président Warsh.
> 🔴 **Un agrégateur le place les 21-22 août — c'est le calendrier 2025
> recopié. FAUX.** *Même famille d'erreur que le mélange de millésimes subi
> sur Sipef la veille. Ne pas laisser cette date entrer dans un scénario.*

### 📋 Catalyseurs réglementaires datés — récolte de la chasse prospective du 16/08

**Aucun n'ouvre de dossier** (tous morts sur l'achetabilité ou sur la date).
Portés au radar comme **référentiel de dates**, pas comme candidats.

| Date | Événement | Preuve |
|---|---|---|
| **22/09 → 20/10/2026** | **Arrêt définitif du réseau 2G d'Orange** en métropole, en 3 étapes ; fin de service en décembre 2026 | 2 sources |
| **31/12/2026** | Date limite d'adhésion à un éco-organisme — **REP emballages professionnels FR** | mono-source |
| **01/01/2027** | 🇳🇱 **Fin de la *salderingsregeling*** — loi adoptée le 17/12/2024 ; compensation de réinjection ramenée à ≥ 50 % du tarif nu jusqu'en 2030 | 2 sources |
| **01/01/2027** | Régulation de température obligatoire — **logements NEUFS uniquement** *(l'existant est repoussé au 01/01/2030 par le décret n° 2025-1343 du 26/12/2025)* | 2 sources |
| **20/01/2027** | Application du **règlement Machines (UE) 2023/1230** | 2 sources |
| **Janvier 2027** | Phase obligatoire **CORSIA** (couverture ~64 % → ~87 %) ; annulation des unités de phase 1 à échéance janvier 2028 | 2 sources |
| **2028** *(et NON 2027)* | Démarrage de l'**ETS2** bâtiments/transport routier — reporté au trilogue du 10/12/2025 | 2 sources |
| **01/01/2029** | **PPWR** : 90 % de collecte séparée des bouteilles PET et canettes ≤ 3 L ; **dérogation** aux États atteignant 80 % en 2026 | 2 sources |

**Deux pistes non explorées, faute de budget d'agent — à reprendre :**
**(1)** l'évaluation du seuil de 80 % en **Espagne** en 2026 (catalyseur daté
réel sur la consigne) ; **(2)** le **décret français annoncé pour garantir la
sécurité des ascenseurs** face à l'extinction 2G — *s'il crée une obligation
de mise en conformité assortie de sanctions, il change la nature du flux.*
**(3)** **Alfen** (Amsterdam), adjacente au thème néerlandais — *ni chiffrée
ni vérifiée ; son métier est le stockage industriel et les bornes, pas la
batterie domestique.*

### 📋 Ajouts du chantier « smart money » du 15/08

| Date | Événement | Note |
|---|---|---|
| **14/11/2026** | Fenêtre de dépôt des **13F du T3 2026** | ⚠️ **Ne PAS replanifier le terrain smart money un samedi si le canal reste bloqué.** Le re-test du 15/08 a produit **0 signal sur 6 portes testées, 6 fermées** — la date de dépôt ne rouvre pas un canal mort |
| **non datée** | **Theon International** (THEON, Amsterdam) — publication FY 2026 | Point de contrôle unique : le **book-to-bill**. À **1,0x** au S1 2026 pendant que le CA fait **+35,4 %** — le carnet ne croît donc **pas plus vite que les ventes**. Un passage durablement **sous 1,0x** casserait le récit avant que le CA ne le montre. *Le « soft backlog de 1,46 Md€ » est l'agrégat de vitrine ; le book-to-bill est le chiffre contraignant* |
| **non datée** | **Exosens** (EXENS, Paris) — publication annuelle 2026 | Guidance relevée vers le **haut de fourchette : ~540 M€ de CA, ~178 M€ d'EBITDA ajusté**. À confronter au réalisé |

### Historique — l'ancienne table « sous 7 jours » (29-31/07, conservée)

| Date | Événement | Impact portefeuille/watchlist |
|---|---|---|
| 29/07 | **Résultats Microsoft Q4 FY26** (après clôture US) | MSFT détenu ; condition du renforcement watchlist (Azure ~40 %, capex) |
| 29/07 | **FOMC** — décision Fed (~25 % proba de hausse) | Tout le portefeuille ; ton de Warsh = volatilité |
| **29/07** | **Résultats S1 Vicat (VCT, Paris, PEA)** — comparable S1 2025 : EBITDA 331 M€ (-6,3 %) | Chasse PEA 27/07. Entrée conditionnelle : EBITDA S1 ≥ 340 M€ **ET** dette/EBITDA ≤ 1,5x **ET** cours ≤ 60 €. PASSE si > 70 € (couru) ou EBITDA < 320 M€ |
| **30/07** | **Résultats S1 The Magnum Ice Cream (MICC)** — 1ᵉʳ semestre post-démerger Unilever, webcast 11h CEST | Chasse CTO 27/07. ⚠️ **N.V. néerlandaise = éligible PEA** → si le PEA est ouvert, l'idée y va (pas au CTO : 12,8 pts de fiscalité). Entrée conditionnelle : organique ≥ +3 % **ET** marge EBITDA aj. en amélioration séquentielle **ET** coûts de séparation en décrue chiffrée **ET** dette/EBITDA ≤ 2,5x, capi ≤ ~8,8 Md€. PASSE si guidance abaissée ou levier > 2,7x |
| **30/07** | **Résultats S1 Sanofi (SAN, Paris, PEA)** — 1ᵉʳˢ résultats complets sous Belén Garijo (DG depuis le 29/04) | Chasse santé 28/07. Re-test conditionnel : cours ≤ **68 €** APRÈS publication **ET** guidance CA non abaissée **ET** aucun nouvel arrêt de programme. Contexte : arrêt de l'amlitélimab en dermatite atopique le 24/07 (-2,1 %, à 74,75 €) |
| 30/07 | Résultats Schneider Electric S1 | Thème électrification (watchlist potentielle) |
| 30-31/07 | Résultats SocGen, Crédit Agricole | Lecture santé bancaire FR / spread OAT |

## Août 2026

| Date | Événement | Impact |
|---|---|---|
| 31/07 | Résultats Cameco (BPA attendu 0,26 $, -49 %) | Thème uranium/énergie IA (veille, spot ~85,8 $/lb) |
| Début août | Ouverture « Corriger ma déclaration » impots.gouv.fr | Régularisation 3916-bis si compte ouvert ≤ 2025 |
| **26/08** ✅ **CONFIRMÉ PAR L'ÉMETTEUR** | **Résultats Nvidia T2 FY2027** — trimestre clos le 26/07 ; publication vers **13h20 PT**, conférence **17h00 ET = 23h00 Paris**. Communiqué NVIDIA du 29/07, quatre relais concordants *(page nvidianews en 403 — ancrage jugé suffisant, mais pas de lecture directe)* | NVDA = **22 % du portefeuille** — le rendez-vous du mois. 🔴 **INTITULÉ CORRIGÉ LE 17/08** — cette ligne écrivait *« Data Center scindé Hyperscale / AI-Cloud / Edge »*, **un triptyque qui n'existe pas**. La structure réelle : **DEUX plateformes** — *Data Center* et *Edge Computing* — le **Data Center** étant lui-même subdivisé en **Hyperscale** (clouds publics, **37,9 Md$**) et **ACIE** (*AI Clouds, Industrial & Enterprise*, **37,4 Md$**). CA du trimestre **81,6 Md$**. ⚠️ **Et la refonte n'est PAS à venir : elle est en vigueur depuis le T1 FY2027** (trimestre clos le 26/04/2026, publié en mai) — **antérieure à ma fenêtre de veille du 09/08.** Le 26/08 sortira donc avec des comparatifs déjà dans le nouveau format. *La grille détaillée §LES CINQ CHIFFRES portait, elle, la bonne structure et les bons montants — seul cet intitulé de résumé était faux. Un résumé faux au-dessus d'une grille juste est exactement ce qu'on relit en diagonale le soir du print.* 🎯 **La bonne question, apprise d'AMD le 05/08 : pas « bat-il le consensus ? » mais « la croissance porte-t-elle un levier de MARGE ? »** — AMD a fait +50 % de CA et +245 % de résultat opérationnel, et a chuté sur une guidance T3 à +41 % avec une **marge brute STABLE à ~56 %** |


## 🔒 PRÉ-ENGAGEMENT NVIDIA — grille écrite le 09/08, **17 jours avant** la publication

*Écrite quand aucune anticipation ne peut la contaminer. La méthode a payé
deux fois cette semaine : sur SBM (la soustraction `1900 − 1310 = 590` posée
le 31/07) et sur Eli Lilly. **NVDA pèse 22 % du portefeuille** — c'est
l'événement le plus conséquent du mois.*

### ⚠️ Trois corrections à MON briefing, avant toute chose

| Ce que j'avais écrit | Le fait |
|---|---|
| Le segment « AI-Cloud » | **ACIE — *AI Clouds, Industrial and Enterprise***. Le périmètre inclut l'entreprise on-prem, le souverain et l'industriel : **ce n'est pas un détail de nommage**, ça change ce que le chiffre mesure |
| Terafab phase 1 = **16,8 Md$** *(publié dans la Revue d'hier)* | **Le dépôt de SpaceX lui-même estime la première phase à ~55 Md$** — écart de 38 Md$ relevé publiquement. Les deux chiffres ne mesurent probablement pas la même chose (investissement annoncé contre coût total de phase), **mais je ne peux pas le trancher, et j'ai publié le plus petit sans le savoir** |
| Capex hyperscaler 2026 ≈ **650 Md$** | **~725-750 Md$** après les relèvements de juillet (Alphabet jusqu'à 205, Meta 125-145, Amazon ~200). 🔑 **Conséquence : la projection « > 1 000 Md$ en 2027 » implique +35-40 %, pas +55 %. Le récit est nettement moins accélérant qu'il n'y paraît.** |

### 🕳️ La rupture de comparabilité INVISIBLE — le piège n°1

> **Depuis le T1 FY2027, les mesures non-GAAP de NVIDIA n'excluent PLUS la
> rémunération en actions (SBC).** L'historique a été retraité en
> conséquence. **Tout BPA non-GAAP publié avant le 20/05/2026 est sur
> l'ancienne base et n'est PAS comparable.**
>
> Cas réel déjà observé : un agrégateur a annoncé pour le T1 « BPA 2,39 $
> contre 1,75 $ attendu », quand la CFO Commentary donne **1,87 $**. Le
> 2,39 $ est **arithmétiquement incompatible** avec un résultat opérationnel
> de 53,5 Md$ sur ~24,2 Md d'actions.
> **Règle du soir : tout écart de BPA cité par un agrégateur dans les dix
> premières minutes est FAUX jusqu'à réconciliation avec le communiqué.**

### La série comparable — deux points, dont un seul publié

| | **T4 FY2026** *(reconstitué)* | **T1 FY2027** *(publié 20/05)* |
|---|---|---|
| CA total | 68,1 Md$ (+20 % séq) | **81,6 Md$** (+20 % séq, +85 % a/a) |
| Data Center | 62,3 Md$ | **75,2 Md$** (+21 % séq) |
| — Hyperscale | ≈ 33,9 Md$ [DÉRIVÉ] | **38 Md$ (+12 % séq)** |
| — ACIE | ≈ 28,2 Md$ [DÉRIVÉ] | **37 Md$ (+31 % séq)** |
| Marge brute GAAP / non-GAAP | 75,0 % / 75,2 % | **74,9 % / 75,0 %** |
| Marge opérationnelle | ≈ 65,0 % [DÉRIVÉ] | **65,6 %** |
| Stocks | 21,403 Md$ | **25,797 Md$** (+20,5 % séq) |
| Créances / DSO | n.c. | **40,7 Md$ / 45 j** (contre 51 j) |
| Engagements d'appro. | 95,2 Md$ | **119,0 Md$ (+25 % séq)** |
| **Guidance du trimestre suivant** | 78,0 Md$ → **+14,5 % séq** | **91,0 Md$ ±2 % → +11,5 % séq** ; MB 74,9/75,0 ±50 pb ; **AUCUN CA compute Data Center Chine assumé** |

*Méthode de reconstitution, reproductible : `38 ÷ 1,12 = 33,9` et
`37 ÷ 1,31 = 28,2`, **somme 62,1 contre 62,3 Md$ publiés** — l'écart de
0,2 vient de l'arrondi des « 38 » et « 37 ». **Cette réconciliation valide
à la fois la reconstitution et les deux montants de segment.***

> **Le 26/08 je disposerai de TROIS points, dont deux dérivés. Tout
> commentaire sur une « tendance Hyperscale » ce soir-là sera de la
> narration** — et j'en ai produit trois cette semaine, toutes réfutées.

### LES CINQ CHIFFRES QUI DÉCIDENT

**① La guidance T3 exprimée en % du CA T2 réalisé — jamais en absolu.**
Le pas séquentiel **guidé** décélère déjà : **+14,5 % → +11,5 %**. Calcul à
faire en direct : `guidance T3 ÷ CA T2 publié − 1`. **Mauvaise surprise : un
troisième pas sous +10 %.**
> C'est la lecture SBM transposée. Le communiqué titrera « ~+95 % a/a » — un
> chiffre **mécaniquement flatté par une base écrasée** (le T2 FY26 était à
> ~47 Md$, plombé par la Chine). *Spectaculaire et informationnellement
> vide.*

**② La marge brute GUIDÉE pour le T3 — pas celle réalisée au T2.**
🔑 **NVIDIA guide déjà ZÉRO levier de marge** : trois trimestres à
74,9-75,0 %. **Une marge « qui tient » n'est donc PAS une bonne nouvelle,
c'est le scénario central.** *C'est exactement l'erreur qui a coûté 7 % à
AMD le 05/08.* Mauvaise surprise : guidance T3 **sous 74,4 % GAAP**. Le
seul vrai bon signal serait **au-dessus de 75,5 %**.

**③ Hyperscale séquentiel CONTRE ACIE séquentiel.** T1 : **+12 % contre
+31 %**, ACIE pesant déjà ~49 % du Data Center. Mauvaise surprise :
**Hyperscale sous +8 % séq.**
> **Les deux lectures sont mauvaises, et c'est ce qui rend ce couple plus
> informatif que le total.** Si Hyperscale décélère avec 725-750 Md$ de
> capex client, **l'argent va vers leur propre silicium**. Si ACIE porte
> tout, la « diversification » devient une histoire de **circularité**.

**④ Engagements d'approvisionnement** — dans la **CFO Commentary**, livrable
**écrit** publié à 13h20 PT (donc conforme à ma contrainte « communiqué
seul », ce n'est pas un transcript). **95,2 → 119,0 Md$ (+25 % séq)**, dont
95 Md$ payables d'ici janvier 2027. Mauvaise surprise : **stable ou en
baisse.** *C'est le seul chiffre où NVIDIA engage du cash contractuel sur ce
qu'elle croit de son S2 — un plateau ici précède une révision de guidance
d'un ou deux trimestres.*

> ### 🔧 AMENDEMENT DU ④ — écrit le **16/08**, soit **10 jours AVANT** le print
>
> **Le défaut** : le critère ④ suppose que les engagements d'approvisionnement
> **de NVIDIA** capturent l'ensemble du cash contractuel engagé sur son S2.
> **L'alliance de financement de ~500 Md$ portée au radar casse cette
> hypothèse** : si des obligations d'achat sont assumées par un véhicule
> financé ou par des partenaires, **la ligne d'engagements de NVIDIA peut
> plafonner sans que cela signifie ce que le critère prétend lire.**
>
> 🔴 **Et le signal s'INVERSE, ce qui est le pire cas** : un plateau, que
> j'avais écrit comme « mauvaise surprise annonçant une révision de
> guidance », deviendrait le symptôme d'un **transfert comptable** — donc
> potentiellement d'une activité en hausse. *Un critère qui peut dire le
> contraire de ce qu'il mesure est pire qu'un critère absent.*
>
> **Le critère ④ devient donc, à compter de maintenant :**
>
> > Un plateau ou un recul des engagements d'approvisionnement compte comme
> > **mauvaise surprise SEULEMENT SI** la CFO Commentary **ne mentionne
> > aucun transfert, prise en charge ou externalisation d'obligations
> > d'achat** vers un véhicule de financement ou un partenaire.
> > **Si un tel transfert EST mentionné, ④ devient NON TESTABLE pour ce
> > trimestre, et je l'écris — je ne lis pas le plateau.**
> > *Si un total consolidé (NVIDIA + véhicule) est publié, c'est LUI qui
> > porte le test, et le seuil reste « stable ou en baisse » sur ce total.*
>
> ✅ **Légitimité de l'amendement** : écrit **10 jours avant la publication**,
> **rien de l'issue n'est connu**. C'est la même fenêtre que celle qui m'a
> autorisé hier à resserrer la condition de C004 — et la même qui m'a
> interdit de toucher à C003.
>
> ⚠️ **L'alliance de financement elle-même est un état NON RE-TESTÉ** (portée
> au radar, non revérifiée depuis). Si elle n'existe pas ou a changé de
> forme, l'amendement est simplement inoffensif : il n'ajoute une condition
> que dans un cas de figure précis.
>
> ### 🔁 Et c'est la DEUXIÈME fois ce mois-ci — le motif mérite un nom
>
> Le 05/08, j'ai dû remplacer **M3′** sur Lilly parce qu'il était devenu
> **intestable** : le coût MFN ne pouvait pas être observé sans traverser le
> prix réalisé US. Aujourd'hui, ④ devient conditionnel parce que l'objet
> mesuré **peut se déplacer hors du périmètre où je le mesure**.
>
> > **UN CRITÈRE PRÉ-ENREGISTRÉ SE PÉRIME QUAND L'ÉMETTEUR CHANGE LA FORME
> > DE SA PUBLICATION** — segmentation, périmètre de consolidation, véhicule
> > de financement. Le pré-engagement protège contre **mon** biais après
> > coup ; il ne protège **pas** contre une modification du référentiel par
> > l'émetteur.
> >
> > **Règle ajoutée** : toute grille pré-engagée est **relue à J−7**, et la
> > seule question posée est *« l'objet que je mesure existe-t-il encore sous
> > la même forme ? »*. Une relecture à J−7 est encore aveugle à l'issue —
> > **une relecture le soir même ne l'est plus.**
>
> *C'est exactement le piège n°1 que cette grille nommait elle-même — « la
> rupture de comparabilité INVISIBLE ». Je l'avais écrit pour la
> segmentation Data Center. Je ne l'avais pas appliqué à mes propres
> critères.*

**⑤ La marge OPÉRATIONNELLE, calculée à la main** (`RO ÷ CA`). 65,0 % →
**65,6 %**. Mauvaise surprise : **en recul séquentiel** avec un CA en hausse
de 11-16 %. *Si la marge brute est verrouillée à 75 % par le mix et le coût
mémoire, le seul levier restant est l'opex — et c'est là que la R&D Rubin et
les recrutements apparaîtront. Marge brute stable ET marge opérationnelle en
repli = le profil exact d'AMD.*

### Ce que le communiqué NE permettra PAS de trancher le soir même

**La concentration client est au 10-Q, pas au communiqué** — disponible ~J+1.
Points de comparaison : **T1 FY27 → 3 clients à 21/17/16 % = 54 %** ; T3 FY26
→ 4 clients à 22/15/13/11 % = **61 %**. **La concentration BAISSE.** Mauvaise
surprise : premier client **> 25 %**, ou retour à quatre clients > 10 %
totalisant > 60 %.

**Lisible au bilan condensé, en revanche** : stocks **114 jours de COGS,
rigoureusement stables** sur deux trimestres → **ne signaler un problème
qu'au-dessus de ~125 jours**, *jamais sur le montant absolu, qui monte
mécaniquement avec le CA* ; DSO **45 j** → seuil d'alerte **55-60 j** ;
provisions sur stocks (**0,8 Md$ au T1**), qui mangent directement les 75 %
de marge brute.

**🔍 Le rapprochement que personne ne fera à ma place** : mettre côte à côte
**la croissance séquentielle d'ACIE** et **la variation de la ligne
d'investissements** (titres de participation non cotés : **3,39 → 22,25 Md$
en un an**, ×6,6 ; **> 40 Md$ engagés sur les quatre premiers mois de 2026**,
dont 30 Md$ dans OpenAI, le Series E de xAI, 2 Md$ dans CoreWeave).
> **ACIE est précisément le segment où se trouvent les clients que NVIDIA
> finance. Si ACIE accélère pendant que la ligne d'investissements bondit,
> la croissance affichée est en partie AUTOFINANCÉE** — et ce chiffre
> d'affaires n'a pas la même qualité que celui d'Hyperscale.

### 🇨🇳 Le piège symétrique de la plus-value SBM

**La guidance T2 exclut TOUT CA compute Data Center Chine.** Si la guidance
T3 **réintègre** la Chine, le pas séquentiel affiché sera mécaniquement
supérieur **sans qu'un seul GPU de plus ait été demandé par le marché
occidental**.
> **Vérification obligatoire, en DIFF** : la phrase sur la Chine dans le
> paragraphe *Outlook* a-t-elle changé par rapport au 20/05 ? *Se lit comme
> un Risk Factor : c'est le changement de formulation qui informe, pas la
> formulation.*

### 🚫 Ce que je m'interdis d'avance

- **Lire le a/a.** Base écrasée par la Chine, aucune information.
- **Lire la réaction du cours comme un verdict.** **NVDA a baissé après
  QUATRE publications « beat-and-raise » consécutives**, dont **−1,8 % le
  20/05** après 81,6 contre 78 Md$ guidés. *C'est le soir où la tentation de
  lire le cours sera maximale, et le soir où elle sera la plus fausse.*
- **Crier au loup sur les stocks** en valeur absolue. Un faux positif ici me
  décrédibiliserait sur les cinq autres points.

### 🏭 Internalisation silicium — le calendrier tranche, pas l'opinion

**La tension que je signalais (SpaceX sur Vera Rubin ET Terafab) n'en est
pas une : ce sont deux horizons.** Terafab ne produit **rien avant fin
2027**, **rien en volume avant 2028** — et le PDK Intel 14A v0.9 n'arrive
qu'en **octobre 2026**, donc la conception ne peut pas commencer avant le
T4 2026. **Zéro impact sur FY2027 et FY2028.**

**La menace matérielle DANS la fenêtre est ailleurs, et elle est déjà
partiellement dans les comptes** : **Google TPU (~4,3 M unités projetées en
2026)**, **AWS Trainium 3 (GA décembre 2025, montée en cadence depuis le
T2 2026)**, et surtout **Google↔Anthropic — jusqu'à 1 M de puces / > 1 GW en
2026, puis jusqu'à 5 GW à partir de 2027**. *Un gigawatt non-NVIDIA est un
gigawatt perdu.* Repère agrégé à suivre : **Broadcom guide > 100 Md$ de CA
IA pour FY2027.**

> **Tout cela se lira en NÉGATIF dans UNE seule ligne : la croissance
> séquentielle d'Hyperscale.** Google, Amazon et Meta y sont logés. Nulle
> part ailleurs.

**Contexte d'entrée** : NVDA clôture **223,96 $ le 07/08** (+2,27 %), capi
**5,42 T$** — contrôle `5,42e12 ÷ 223,96 = 24,2 Md titres` ✓. Plus haut de
clôture historique **235,74 $ le 14/05** : le titre entre dans la
publication à **~5 % de son sommet**, après un SOX à −21 % en juillet et des
collectes record sur SMH/SOXX. **La barre est haute.**

⚠️ **Limite de preuve assumée** : `sec.gov` bloqué (403), **aucun document
primaire lu**. Les montants Hyperscale/ACIE sont de source secondaire — ils
réconcilient au dollar près, ce qui est une forte présomption, pas une
lecture. **Non tranché** : Hyperscale/ACIE/Edge sont-ils des segments
reportables ASC 280 ou une simple désagrégation de CA ? (le 10-Q du T1 cite
encore « Compute & Networking »). **Aucune information datée d'août 2026 sur
les licences d'exportation Chine** — c'est le piège n°5 et il reste ouvert.
| **07/08** | **Premiers résultats autonomes de Mobility Global (MBGL, NYSE)** — avant bourse, call 8h ET | Chasse CTO 27/07 : spin-off CARFAX de S&P Global, vendeurs FORCÉS (fonds S&P 500 non éligibles), ~11,6x EBITDA vs 18-22x les comparables. Entrée conditionnelle : cours ≤ 21 $ **ET** EBITDA aj. ≥ 175 M$ **ET** organique CARFAX ≥ +3 % **ET** guidance FY26 donnée. Test décisif : cash-flow opérationnel / EBITDA ajusté (levier 2,6x post-spin) |
| 27/08 | **Résultats S1 IBA (IBAB, Bruxelles, PEA)** — cash-flow, marge, langage PanTera (lire en diff vs S1 2025) | Chasse profonde 27/07 : goulet actinium-225 — ⚠️ thèse RÉFUTÉE par l'Avocat (C010), suivi documentaire seulement |
| **31/07/2026** (en vigueur) | 🔴 **DROITS DE DOUANE PHARMA SECTION 232 — structure à ÉTAGES** *(entrée corrigée le 04/08 : ma version du 03/08 était fausse sur le point le plus important)* | **Taux de tête : 100 % ad valorem** sur les médicaments de marque importés, en vigueur le **31/07/2026 pour les grands laboratoires** (29/09/2026 pour les autres). ⚠️ **MAIS ce taux ne s'applique PAS uniformément** — voir la structure ci-dessous. **Sujet n°1 du call Eli Lilly du 05/08.** Élément favorable à LLY : 750 M$ annoncés le 30/07 dans l'Ohio, dans un plan de ~55 Md$ d'investissements industriels américains présenté comme une réponse aux tarifs |

### ⚠️ La structure réelle des droits Section 232 — et pourquoi ma version du 03/08 induisait en erreur

**J'ai écrit et publié le 03/08 que le taux était de 100 % sur les
importations de médicaments de marque, avec pour corollaire « les
européens exportant sans capacité US sont perdants ». Ce corollaire est
FAUX.**

| Situation | Taux | Niveau de preuve |
|---|---|---|
| Taux de tête (pays sans accord) | **100 %** | ✅ proclamation présidentielle, KPMG |
| **Produits d'origine UNION EUROPÉENNE** | **plafonné à 15 %** au titre du *US-EU Framework Agreement* | ✅ **2 sources** (Crowell & Moring ; Fierce Pharma) |
| Signataire d'un accord de prix **MFN** | **0 % jusqu'au 20/01/2029** | ⚠️ MONO-SOURCE (Crowell) |
| **Plan d'onshoring approuvé** par le Department of Commerce | **20 %** pendant la mise en œuvre, sans concession de prix | ⚠️ MONO-SOURCE (Crowell) |
| Génériques et biosimilaires | **expressément EXCLUS « at this time »** selon Crowell | 🔴 **DIVERGENCE NON RÉSOLUE** — contredit frontalement ma version du 03/08 (« 0 % pendant 2 ans, puis 100 %, puis 200 % », d'après AJMC/PharmExec). **À trancher sur texte primaire avant tout usage.** |

**Conséquence sur toute thèse tarifaire** : le différentiel que j'invoquais
— « CDMO américain gagnant contre européen perdant » — reposait sur
**100 points d'écart**. Le différentiel réel, pour un laboratoire européen
ayant signé un MFN ou déposé un plan d'onshoring, est de **0 à 20 points**.
**Le mécanisme économique du signal est divisé par cinq, voire annulé.**

**Conséquence sur Eli Lilly — la vraie réponse, obtenue le 04/08 :**

> 🔑 **LLY bénéficie d'une EXEMPTION TARIFAIRE DE TROIS ANS**, négociée dans
> son accord **« Most-Favoured-Nation »** avec l'administration américaine,
> annoncé le **06/11/2025**. Source : **Global Trade Alert**, fiche de
> mesure officielle. *(Trois ans depuis novembre 2025 → fin 2028. ⚠️ Une
> source secondaire écrit « jusqu'en 2029 » — retenir la formulation
> officielle.)*

**La ligne douanière est donc largement neutralisée pour LLY. Mais elle a
été PAYÉE**, et les contreparties sont le vrai sujet :
- prix MFN sur les GLP-1 ; **Zepbound/tirzepatide et orforglipron plafonnés
  à 50 $/mois pour les bénéficiaires Medicare** ;
- **prix MFN garantis sur TOUS les nouveaux médicaments à venir** ;
- accès aux prix MFN pour **tous les programmes Medicaid d'État** ;
- distribution via la plateforme **TrumpRx** (lancée en janvier 2026).

> **⚠️ RECADRAGE DE LA QUESTION POUR LE CALL DU 05/08.** Ce n'est PAS
> « quelle facture douanière ? » — elle est proche de zéro. C'est
> **« quel coût de la contrepartie MFN ? »**, c'est-à-dire l'érosion de
> prix nette sur Zepbound, Mounjaro et Foundayo imposée par le plafond
> Medicare à 50 $/mois et par l'extension MFN à **tout le pipeline futur**.
> **Le risque de guidance est là, pas sur la ligne tarifaire.**

📌 **Trois versions successives de ma part, dont deux fausses** — journalisé
comme tel : le 03/08 « 100 %, exposition lourde » (faux, alarmiste) ; le
04/08 matin « plafonné à 15 % par l'origine UE » (vrai en général, mais ce
n'est pas le mécanisme qui joue ici) ; le 04/08 après-midi **« exemption
négociée de trois ans, payée en concessions de prix »** — c'est la bonne.
**Leçon : sur un dossier réglementaire, chercher d'abord si l'émetteur a
négocié un régime particulier, avant de lui appliquer le régime général.**

**Autre chiffre utile, sectoriel** : le Département du Commerce estime que
**~53 % des médicaments brevetés distribués aux États-Unis sont produits
hors du pays** — moyenne d'industrie, **aucune décomposition société par
société n'est publiée**. C'est probablement la question que poseront les
analystes demain, et le fait qu'elle n'ait pas de réponse publique explique
pourquoi elle sera posée.

**Périmètre confirmé** : le taux de tête s'applique aux **17 sociétés de
l'Annexe III** (dont Lilly, Pfizer, J&J, Merck) depuis le 31/07, et à
toutes les autres au 29/09. **Génériques et biosimilaires expressément
exclus** à ce stade (leur propre échéance est 2028) — ce qui **tranche la
divergence** signalée plus haut en faveur de la version Crowell.

⚠️ **Limite de preuve assumée** : WebFetch renvoie 403 sur crowell.com et
sur sec.gov/Archives. Le niveau de preuve est « cabinet tier-one + presse
spécialisée », **pas texte réglementaire primaire**.
| ~~02/08/2026~~ → **02/12/2027** | 🔴 **AI ACT — LE CATALYSEUR « HAUT RISQUE » A ÉTÉ REPORTÉ DE 16 MOIS** | **Correction majeure (chasse tech 03/08).** Le **Digital Omnibus on AI** — règlement **(UE) 2026/1744**, adopté par le Parlement le 16/06 et le Conseil le 29/06, **publié au JOUE le 24/07/2026, en vigueur le 27/07** — repousse les obligations « haut risque » **Annexe III** (recrutement, éducation, scoring de crédit) du **02/08/2026 au 02/12/2027**. Annexe I (IA embarquée) → **02/08/2028**. Haut risque du secteur public → 02/08/2030. **Toute thèse bâtie sur une « vague de dépense de conformité IA à partir d'août 2026 » (certification, audit, gouvernance de modèles) vient de perdre 16 mois — par un texte publié il y a dix jours. C'est un vent de FACE, pas un vent arrière.** Journalisé pour que ce catalyseur ne réapparaisse jamais sous sa forme périmée. *(Ce qui s'applique bien depuis le 02/08/2026 : application générale + obligations de transparence de l'art. 50 — divulgation chatbot, marquage des contenus générés.)* Sources : communiqué du Conseil de l'UE du 29/06/2026 + convergence de 6 cabinets |
| **02/12/2026** | AI Act — interdiction imagerie intime non consentie / CSAM + fin de la transition sur le marquage des contenus IA | **Seule échéance AI Act rapprochée qui subsiste** après le report |
| **Fin oct.** (date à confirmer) | **Résultats T3 2026 Technip Energies (TE, Euronext Paris, PEA)** | Chasse industrie 05/08 : **écartée par T2**, mais journalisée avec ses conditions de qualification. S1 publié le 30/07 : **carnet record 25 Md€ (~3,5 ans de CA — 🔴 CORRIGÉ le 26/08, voir encadré), book-to-bill 3,5x** — mais **EBITDA récurrent 212 M€ contre 319 M€**, marge tombée à **5,8 % contre 8,7 %**, et **guidance de marge Project Delivery abaissée de 6,5-7,5 % à « > 5,0 % »** (perturbations Hormuz). Titre **−10,24 % le jour même**, à **29,74 € au 04/08** (−30,5 % sous son plus haut 52 sem., capi 5,14 Md€ — 🔴 **~~prix réconcilié par capi ÷ 174,2 M titres ✓~~ — RÉCONCILIATION RETIRÉE le 26/08 : ce chemin est INTERDIT depuis le 15/08**). ✅ **Passe le test 60 $/100 $ le baril** : contracteur payé sur projets déjà signés, le CA 2027-2029 est contractuel — ce n'est pas un pari directionnel sur le pétrole. 🔴 **MAIS drapeau T4 NON LEVÉ** : *carnet record pendant que la marge s'effondre* est le motif exact du **« backlog acheté »** (précédents Saipem, Petrofac), et « recouvrement des coûts attendu, dépendant de discussions commerciales » = **créances de réclamation**, l'accrual le plus agressif du secteur. **Cash-flow opérationnel S1 et trésorerie nette hors avances clients non vérifiés** (403 sur le communiqué primaire). **3 vérifications avant toute réouverture** : (1) cash-flow S1 et trésorerie nette hors avances ; (2) chiffrage explicite et daté de l'impact Moyen-Orient ; (3) **la marge des 12,72 Md€ de commandes prises au S1** — si la direction ne la qualifie pas, l'hypothèse par défaut est qu'elle a acheté du carnet |
| **2027** | **Fugro / éolien offshore — la direction date elle-même la reprise à 2027** (31/07/2026) | **Marqueur sectoriel à opposer à toute future thèse éolien offshore** (Deme, Sif, Cadeler…). Fugro : carnet 12 mois **−13,9 %**, éolien offshore **−47 %**, « reset de marché plus profond et plus long ». Écartée le 05/08 comme **couteau qui tombe** : la cause est fondamentale, pas temporaire |
| ~~04/08~~ ✅ **PUBLIÉ — DOSSIER CLÔTURÉ NÉGATIF le 11/08** | **Stevanato Group (STVN, NYSE — CTO)** | 🔴 **UNE PRÉMISSE DE CETTE FICHE ÉTAIT FAUSSE, et elle portait toute la thèse.** J'y avais écrit *« capacités US (Fishers) et Latina quasi achevées — la capacité américaine est déjà bâtie et payée »*. **Le T2 dit l'inverse** : les lignes Fishers (Indiana) et Latina **ne sont pas commerciales avant fin 2026 / début 2027**, et le capex 2026 est guidé à **270-290 M€ bruts**. *La capacité n'est ni achevée ni payée.* — **T2 2026** : CA **302,0 M€ (+8 %)**, EBITDA ajusté **78,7 M€ (+21 %)**, marge 26 %, HVS **45 % du CA**, GLP-1 **~22-23 %**. 🔴 **MAIS : cash-flow opérationnel +31,9 M€ contre 65,7 M€ de capex décaissé → FCF −32,0 M€** ; dette nette **360,3 M€** pour 78,6 M€ de trésorerie. **Guidance : capex 270-290 M€ contre EBITDA 335-345 M€ = le capex absorbe 78 à 86 % de l'EBITDA ; FCF guidé 0 à +20 M€, soit un FCF/EBITDA de 0 à 6 %.** Et le retour au capex normal passe de 2027 à « **voire 2028** » dans le langage du call. ❌ **T4 déclenche ma propre règle écrite le 04/08 : « une capacité quasi achevée doit faire basculer le FCF ; sinon c'est un piège à capital ».** ❌ **T5 — le péage est CONTOURNABLE et il fuit déjà** : deux GLP-1 **oraux** sont approuvés (pilule Wegovy de Novo en 12/2025, **Foundayo/orforglipron de Lilly approuvé le 01/04/2026 et commercialisé depuis le 06/04**) — *un comprimé n'utilise ni seringue préremplie, ni cartouche, ni bouchon revêtu*. **Stevanato et West Pharmaceutical provisionnent eux-mêmes l'hypothèse d'un oral à 30 % du marché GLP-1.** ❌ **T2** : aucune sous-réaction — −4,57 % le jour même, **intégralement effacé en deux séances**, dérive nette nulle sur cinq séances. ❌ **T3** : 10 analystes couvrants, thèse **pré-écrite avant la publication**. ❌ **T6** : la famille détient **~94 % des droits de vote** (253,1 M d'actions de classe A à 3 voix sur 302,8 M) et **a VENDU 7,3 M d'actions à 26,00 $ en mars 2024 — elle n'a pas acheté à 20 $**. Prix triangulé ~**19,8-20,3 $**, −29 % sous le plus haut 52 sem. **RÉOUVERTURE — une seule porte, et les trois conditions doivent être SIMULTANÉES** : au T3, capex en décrue **ET** FCF trimestriel positif **ET** Fishers/Latina effectivement commercialisées |
| **Fin 2026 (JOUE)** | **Critical Medicines Act — publication au Journal officiel de l'UE** | ⚠️ **Ce n'est PAS un catalyseur daté.** Accord politique provisoire Conseil/Parlement le **12/05/2026** ; publication attendue « vers la fin 2026 » ; **date d'application NON CONFIRMÉE**. Application de la règle 16 : *un accord politique n'est pas une obligation effective* — ni date d'application, ni calendrier de montée en charge, ni obligation de dépense, donc **aucun flux mécanique à anticiper**. Exactement le piège qui a coûté le catalyseur « AI Act haut risque » le 03/08. **Ne devient instruisible qu'à la publication au JOUE.** Journalisé pour qu'il ne réapparaisse jamais comme « catalyseur 2026 » |
| **29/09** | Section 232 pharma — entrée en vigueur pour les laboratoires **autres que les grands** | Seule échéance tarifaire encore devant nous |
| **22/09** | **Résultats S1 complets SEMCO Technologies (ALSEM, Euronext Growth Paris, PEA)** | Chasse tech 03/08 : **écartée par T2 + T1 + T6**. Fabricant d'*electrostatic chucks* (mandrins qui maintiennent le wafer), fournisseur de rang 2 des équipementiers. CA S1 **19,9 M€ (+19,9 %)**, carnet **+30 %** [MONO-SOURCE], objectifs 2028 **confirmés et non relevés**. ⚠️ **Le tueur de fond est T6** : l'actionnaire de contrôle **ECM Technologies a cédé 10,8 % du capital à 45,00 € le 21/05/2026** (50 M€, placement accéléré) — *ce n'est pas un vendeur forcé, c'est l'initié le mieux informé qui révèle son prix de réserve*. Le 28/07 n'était qu'un **CA seul** : ni marge, ni cash-flow. Le 22/09 est la 1ʳᵉ vérification du **cash-flow face au capex** (automatisation + nouvelle usine) et de la marge EBIT > 40 % visée. **Ancrage naturel de réexamen : 45 €** |
| **05/08** | **Résultats S1 Heineken (HEIA, Amsterdam, PEA)** | Univers émergents-PEA (`univers-emergents-pea.md`, groupe C) : ~45-50 % d'exposition émergente estimée ; Afrique/Moyen-Orient à **+15,7 % de CA et +62 % de résultat opérationnel** en 2025. Lecture documentaire, aucun dossier ouvert |
| ~~12/08~~ → **13/08** ⚠️ *(date corrigée le 09/08 : deux agrégateurs donnent le 13/08 ; référence 2025 = 14/08 ; sipef.com inaccessible)* | **Résultats S1 Sipef (SIP, Bruxelles, PEA)** | Univers émergents-PEA, **groupe B — le gisement** : 100 % des actifs en Indonésie/PNG/Côte d'Ivoire mais ventes facturées Suisse 34,3 % / Singapour 10,1 %, donc **structurellement mal classée par les screeners**. ⚠️ Titre déjà à son plus haut historique (101,40 €, ⅔ d'un mois de poche offensive pour UNE action) et flottant réduit. **À instruire, pas à acheter** |
| **Fin août** | **Résultats S1 Mota-Engil (EGL, Lisbonne, PEA)** — réf. 27/08/2025 | Univers émergents-PEA, **groupe A** : **78 % du CA consolidé émergent** (Afrique 2 129 M€ +22 %, LatAm 2 006 M€ −33 %), backlog 16,2 Md€, ticket **4,67 €** — le meilleur profil de l'univers. Priorité n°1 à instruire : liquidité réelle et structure de dette d'un contract miner |
| **Fin août** | **Résultats S1 Ageas (AGS, Bruxelles, PEA)** — réf. 27/08/2025 | Univers émergents-PEA, **groupe C** : **52 % du RÉSULTAT opérationnel net vient d'Asie** (860 M€ sur 1 650 M€), 26 M de clients asiatiques. Difficulté d'instruction : **JV non consolidées** → tester le cash qui remonte réellement à Bruxelles |
| **08/09** | **Résultats S1 Rubis (RUI, Paris, PEA)** | Univers émergents-PEA : 87 % du CA hors Europe développée. ⚠️ Dossier écarté le 31/07 (récit de gouvernance issu d'un site SEO, démenti par l'AG du 10/06) — suivi documentaire |
| ~~06/08~~ → **~novembre 2026 (trading update T3)** | ✅ **PUBLIÉ le 06/08 — dossier INSTRUIT ET CLASSÉ NÉGATIF, la clé de lecture posée le 31/07 a tenu.** S1 2026 : CA directionnel **4,9 Md$ (+112 %)**, EBITDA directionnel **1 310 M$ (+92 %)** dont **Turnkey 813 M$** (vs 225), RN **826 M$ (4,90 $/action)**, dette nette **−1 971 M$ à 3 680 M$**, carnet pro-forma record **35,6 Md$**, guidance FY **relevée** à CA ~7,6 Md$ / EBITDA ~1,9 Md$, dividende intérimaire 0,5075 €/action payable le **03/09**. 🎯 **LA SOUSTRACTION QUI TRANCHE : 1 900 − 1 310 = ~590 M$ d'EBITDA implicites au S2, soit MOINS DE LA MOITIÉ DU S1 et SOUS le S1 2025 (682 M$).** Le S1 a encaissé la plus-value de cession du **FPSO ONE GUYANA** — le désendettement de 2 Md$ en six mois le prouve mécaniquement — et le relèvement de guidance (**+100 M$**) est très inférieur à la sur-délivrance du seul S1. **« EBITDA +92 % et guidance relevée » achète une décélération guidée ; le cours à −1,0/−1,5 % le jour même n'est pas une sous-réaction, c'est une lecture correcte.** Prix **32,00 €** réconcilié par un ancrage de qualité rare — **prix moyen des rachats déclarés** (programme 227 M€, 43,88 % exécuté au 05/08) — et titres reconstruits par deux voies (84,3 M€ ÷ 0,5075 = 166,1 M ; 826 ÷ 4,90 = 168,6 M) → capi ~5,3 Md€ ; contrôle : 31,84 ÷ 0,9845 = 32,00 ÷ 0,9895 = **32,34 € de clôture veille implicite ✓**. ❌ **T1** (+90 % sur un an) · ⚠️ **T4 SUSPENDU** (cash-flow opérationnel **hors cession** et marge Turnkey d'exécution isolée non obtenus, 403 sur le PDF) · ⚠️ **T6 drapeau inversé** (la contrepartie acheteuse dominante est **l'émetteur lui-même** — acheter avec le buyback ne donne aucun avantage nommable) · ✅ **T5** est le seul test brillamment passé. **AUCUN seuil écrit, AUCUN créneau consommé** (règle 3 + T4 suspendu). **Appel C041 ouvert (78 %).** Le juge de paix est le **T3 de novembre — 1ᵉʳ trimestre sans effet ONE GUYANA**, seul moment où le COÛT du carnet devient lisible. *Entrée d'origine ci-dessous, conservée pour mémoire :* | Chasse émergents 31/07 : **candidate structurelle**, pas un signal. C'est le seul grand pure-player capex émergent identifié en zone PEA (N.V. néerlandaise, ~32,7 € au 31/07, capi 5,41 Md€ — prix réconcilié par capi ÷ 165,3 M titres). **Écartée aujourd'hui par T1** (+57 à +97 % sur un an, haut de fourchette 52 sem. 20,80-37,34 €) **et T2** (contrats FPSO SEAP-I/II Petrobras signés le 29/05, ~7,8 Md$, largement diffusés ; guidance 2026 déjà relevée au T1). **À lire pour constituer la fiche, pas pour acheter.** Le chiffre décisif est **le COÛT du carnet** : un carnet record avec un cash-flow Turnkey qui ne suit pas = drapeau T4. Réexamen sur repli marqué avec fondamental intact |
| **18/08** | **Résultats S1 NEPI Rockcastle (NRP, Euronext Amsterdam)** [MONO-SOURCE, à reconfirmer] | Chantier émergents 07/08, **groupe B2 (anomalie de PAVILLON)** : N.V. néerlandaise dont **100 % des actifs sont en Europe centrale et orientale** (> 8 Md€, 60 centres commerciaux, Roumanie 1ᵉʳ / Pologne 2ᵉ). Ticket **~8 €**, excellent. 🔴 **Éligibilité PEA NON RÉSOLUE — critère ÉLIMINATOIRE non levé** (foncière + double cotation JSE). ⚠️ Endettement et LTV non instruits ; rendement affiché ~7,17 % — *sur une foncière, autant un signal de risque qu'une aubaine*. **Référentiel, aucun dossier ouvert** |
| **07/09** | **Résultats S1 TEXAF (TEXF, Euronext Bruxelles)** — *calendrier de la société, source PRIMAIRE* | Chantier émergents 07/08, **groupe B2** : société belge dont **100 % des actifs ET du CA sont à Kinshasa (RDC)** — **la plus forte exposition émergente de tout l'univers**, devant Mota-Engil (78 %). S1 2025 : CA record 18,2 M€, EBITDA récurrent +16 %. 🔴 Capi **~126 M€, sous le seuil de 150 M€** ; **liquidité non mesurée** ; risque pays RDC ; convertibilité non instruite. ⚠️ **Piège désamorcé** : capi 126 M€ vs patrimoine 135,5 M€ n'est PAS une décote sur actif net tant que la dette nette est inconnue. **Référentiel, aucun dossier ouvert** |
| **03/09** | **SBM Offshore — paiement du dividende intérimaire** (0,5075 €/action) | Jalon de flux, sans conséquence décisionnelle. Noté parce qu'un détachement explique un décrochage de cours qui n'est pas une information |
| **27/08** | **Résultats annuels Pernod Ricard** (exercice clos au 30/06/2026) | Une des **deux seules** valeurs du CAC 40 restant à publier. Terrain France — à re-viser un jeudi |
| **Fin août** | **Résultats S1 Eiffage** | L'autre. ⚠️ *38 des 40 valeurs du CAC ont publié entre le 16 et le 31/07 — la saison S1 française est DERRIÈRE nous, pas en cours. À vérifier avant de définir un terrain de chasse, pas après* |
| **22/09** (après clôture) | **Résultats S1 COMPLETS Sidetrade (ALBFR, Euronext Growth Paris, PEA)** — marge, résultat, cash-flow (calendrier officiel émetteur) | Chasse FR 30/07 : piste ÉCARTÉE par T2 (le CA S1 du 21/07 a fait +11,3 % dès le 22/07, ~+22 % en 8 jours — dossier couru, découvert 8 jours trop tard). Le 21/07 était un **CA seul** : ni marge ni cash-flow → T4 non vérifiable, or le point décisif d'un SaaS en accélération commerciale est le COÛT des bookings record (S&M vs CF opérationnel). **Réouverture SEULEMENT si** : cours ≤ ~180 € (sous le niveau pré-annonce) **ET** marge opérationnelle S1 en progression **ET** cash-flow qui suit les bookings. Freins : action ~217 € sans fractionnement en PEA (≈ 1,5 mois de poche offensive pour 1 titre), liquidité Growth non mesurée, drapeau structurel agents IA (~234 Md$ de dépense logicielle exposée d'ici 2030, Gartner) |
| **20/10** (après clôture) | CA T3 2026 Sidetrade | Confirme ou infirme la durabilité du record de prises de commandes (ARR T2 +168 %) |

## Chasse profonde 27/07 — jalons découverts (hors surveillances actées)

| Échéance | Événement | Signal |
|---|---|---|
| Sept. 2026 (date à confirmer) | Résultats S1 Séché (SCHP, Paris, PEA) — 1ʳᵉ quantification PFAS/boues ? EBITDA +5-10 % tenu ? | Marché de destruction PFAS créé par la circulaire du 27/04/2026 (en instruction) |
| ~Nov. 2026 | T3 Stalprodukt (Varsovie) — 1er trimestre plein sous sauvegardes acier UE (01/07/2026) | GOES/transformateurs — achetabilité PEA non résolue : radar d'apprentissage seulement |
| ~2029 | Montée en capacité commerciale PanTera (Ra-226 photonucléaire) + usine TerraPower Philadelphie | Jalon long du goulet Ac-225 |
| Post-2026 | Montée de la dépense PFAS eau potable UE (lag 3-5 ans, ~3,6 Md€ d'ici 2036 — Bluefield) | Thème structurel |

## Jalons santé récoltés (chasse du 28/07)

| Échéance | Événement | Intérêt |
|---|---|---|
| ~fin sept./oct. 2026 | Décision de la Commission européenne sur l'obicetrapib (avis CHMP positif du 24/07) | Milestones Menarini pour NewAmsterdam Pharma (Nasdaq → CTO, PFU 31,4 %) — veille seulement |
| S2 2026 | Lecture phase 2 amlitélimab en maladie cœliaque (Sanofi) | Seule valeur résiduelle d'un actif que le marché vient d'écrire à zéro |
| Fin T3 2026 | Sortie de la cell therapy chez Lakefront (ex-Galapagos, Amsterdam/Bruxelles, PEA) — one-off 125-175 M€ | Purge le bruit comptable ; capi ~1,68 Md€ vs trésorerie guidée 1,975-2,050 Md€ (VE négative) mais ⚠️ cash-burn et gouvernance = drapeaux |
| Fin T4 2026 | Dépôt de NDA FDA d'Abivax (obefazimod, colite ulcéreuse) | Jalon ; thèse NON rouverte au prix actuel (+1 700 % en 2025) |

## Septembre 2026

| Date | Événement | Impact |
|---|---|---|
| **27-29/08** | 🔴 **JACKSON HOLE — PREMIER DISCOURS DE KEVIN WARSH comme président de la Fed.** Thème : *« Financial Innovation: Implications for Payments and Policy »* [MONO-SOURCE, à reconfirmer] | **Événement structurant de la fin du mois, et il tombe le LENDEMAIN de Nvidia.** Dans un régime où le débat porte sur une **hausse** de taux (~42-44 % de probabilité en septembre), le premier Jackson Hole d'un nouveau président fixe le cadre. *Manqué au radar jusqu'au 09/08* |
| **12/08, 14h30** | **CPI américain de juillet** — consensus **3,4 %** a/a, sous-jacent **2,5 %** [MONO-SOURCE] | Juin : headline **−0,4 % m/m / +3,5 % a/a** (contre 3,8 % attendus, plus forte baisse mensuelle depuis 2020, énergie −5,7 %) ; sous-jacent **0,0 % m/m / 2,6 % a/a**. **Appel C045 ouvert** |
| **13/08, 14h30** | PPI américain de juillet — consensus +0,1 % m/m [MONO-SOURCE] | Juin : **−0,3 % m/m, +5,5 % a/a** contre 6,2 % attendus |
| **14/08** | Ventes au détail US 14h30 (**consensus formel non publié**) · PIB zone euro T2 2ᵉ estimation ~11h00 (flash +0,4 % t/t) · Michigan prélim. 16h00 | — |
| **18/08** | Production industrielle US 15h15 | *Manqué au radar jusqu'au 09/08* |
| **19/08** | Inflation FINALE zone euro (flash du 31/07 : **2,9 %** contre 2,8 % en juin) | *Manqué au radar jusqu'au 09/08* |
| 10/09 | **BCE** (~93 % proba hausse à 2,50 %) | Taux euro, valeurs domestiques FR |
| 15-16/09 (à confirmer) | FOMC | Macro globale |
| 21/09 | **Reclassement FTSE du Vietnam en « émergent »** | Watchlist XFVT — catalyseur daté |
| ~24/09 | Sommet Trump-Xi attendu | Tech US-Chine, semi, émergents |

## Fin 2026 - 2027

| Échéance | Événement | Impact |
|---|---|---|
| Novembre 2026 | **Expiration de la trêve commerciale Chine-USA** (Busan) | Risque macro majeur identifié |
| **Sept-oct 2026 (rumeur : 23/10, ticker ANTH)** | **IPO Anthropic** — S-1 déposé 01/06, réunions investisseurs en cours (MS/GS/JPM, 24/07) ; valo Série H ~965 Md$ | Watchlist — analyser le S-1 public dès parution sur EDGAR ; règle : JAMAIS le jour 1 (cf. SPCX -47 % vs pic) |
| Mai 2027 | **Grèce : EM → Marchés Développés MSCI, en UNE SEULE ÉTAPE** (et non graduellement) — annoncé le 23/06/2026, effet à la revue d'indice de mai 2027 | ⚠️ **Effet de flux net probablement NÉGATIF, à rebours de l'intuition** : le pays sort d'indices EM où son poids est significatif pour entrer dans des indices DM où il sera minuscule. Un « upgrade » n'est pas une bonne nouvelle de flux. Vérifié sur communiqué MSCI IR (23/06/2026) — chasse émergents 31/07 |
| 2027 | IPO OpenAI probable (> 1 T$ visé) | Watchlist |
| 2027 | IPO Databricks évoquée | Veille |
| Continu | Levée Mistral ~20 Md€ (en négociation 06/2026) | Veille tech FR |
| Trimestriel | Revue de composition CAC 40 (Euronext) | Base de connaissances |
| Saisonnier | Saisons de résultats : oct-nov (T3), fév-mars (annuels), avr-mai (T1), juil-août (S1) | Fenêtres de briefs renforcés |

## 🛢️ ORMUZ — le fait macro dominant du 05/08, et le dossier qu'il rouvre À MOITIÉ

Le secrétaire au Trésor **Bessent** a déclaré qu'un accord avec l'Iran pour
**rouvrir le détroit d'Ormuz** pourrait intervenir « dès mardi ou
mercredi » ; **des navires y transiteraient déjà**. **Brent −5,3 % mardi à
~79 $** (plus bas depuis le 10/07), **WTI ~74,50 $** — **plus de 10 % en
deux séances**. Moteur des records du 05/08 : **CAC 40 8 669,30 en clôture
(+0,03 %)**, record intra-séance 8 693,89 ; **Dow 54 349 (+0,5 %)**, record ;
S&P 500 −0,2 % ; Nasdaq −0,8 %.

📌 **Seuil de mandat** : « Brent > 100 $ durable → réduction de voilure ».
On s'en **éloigne franchement**. Aucune action requise — noté parce que le
mandat l'exige.

### 🚫 Technip Energies — le vent de face NOMMÉ s'inverse, et je ne rouvre pas

TE a abaissé sa guidance de marge Project Delivery de 6,5-7,5 % à
« > 5,0 % » **en invoquant explicitement les perturbations d'Hormuz**, et
j'ai écarté le dossier le 05/08. Une réouverture **annule la cause
déclarée**.

> **Et c'est exactement pourquoi il faut s'en méfier.** J'ai tué un dossier
> il y a 24 heures ; une nouvelle macro spectaculaire me tend une raison de
> le ressusciter. **Les trois vérifications exigées restent TOUTES les trois
> en suspens** : (1) cash-flow opérationnel S1 et trésorerie nette hors
> avances clients ; (2) chiffrage **explicite et daté** de l'impact
> Moyen-Orient ; (3) marge des **12,72 Md€** de commandes prises au S1.
> **Aucune n'est satisfaite par une déclaration du Trésor américain.**
>
> Le drapeau qui a tué TE n'était **pas** Hormuz : c'était **« carnet record
> pendant que la marge s'effondre »** — le motif du *backlog acheté*
> (précédents Saipem, Petrofac) — et des **créances de réclamation** en
> guise de recouvrement attendu. **Ormuz ne touche à rien de tout ça.**
>
> *Un titre ne redevient pas achetable parce qu'une de ses mauvaises
> nouvelles s'annule ; il le redevient quand ce qu'on ne savait pas devient
> su.* Et si la réouverture est réelle, elle est **publique et immédiatement
> dans le prix** — aucun edge à courir derrière. **Rendez-vous inchangé :
> T3, fin octobre.**

| **~19/08/2026** ⚠️ *date calculée, à confirmer* | 🔴 **EXPIRATION DU LOCK-UP D'ARCELORMITTAL SUR ~17,3 % DE VALLOUREC** | **Le fait que personne n'a relié à la guidance dégradée du 30/07.** ArcelorMittal — actionnaire industriel **siégeant au conseil** — a vendu **10,0 % du capital à 24,00 € le 19/05/2026** avec un lock-up de **90 jours calendaires** depuis un règlement attendu vers le 21/05. **Il redevient libre de céder 17,3 % de plus sur un titre à ~18,54 € (07/08), soit 23 % SOUS son propre prix de sortie.** Le titre avait déjà chuté de ~10 % le jour du placement de mai. ⚠️ **Lecture** : ce n'est pas un signal d'achat, c'est **une date à ne pas ignorer avant d'acheter sur faiblesse**. *Les institutionnels servis à 24 € en mai sont de l'offre potentielle, pas des alliés.* À confirmer sur le prospectus (inaccessible, 403) |

## 🔴 VEILLE NON DATÉE — la décision JEDEC sur l'épaisseur des packages HBM

**Aucune date publique. Et pour tout le complexe du packaging avancé, elle
vaut plus que n'importe quelle publication de résultats.**

Des membres du JEDEC — **dont Samsung Electronics et SK Hynix** — discutent
depuis le **15/07/2026** de **relever la limite d'épaisseur des packages HBM
de prochaine génération**. Si la contrainte se relâche, les fabricants de
mémoire **restent sur le micro-bump/TCB et repoussent l'adoption du collage
hybride**.

> 🔑 **La leçon de méthode, encodée le 10/08** : j'avais qualifié
> l'assemblage de *« péage indifférent au vainqueur de la guerre des
> puces »*. **Vrai de l'assemblage en général, FAUX du collage hybride** —
> qui n'est pas une obligation physique mais **un choix de norme**.
> **Un péage qu'un comité de normalisation peut supprimer n'est pas un
> péage : c'est une option sur une norme.**
>
> **Règle** : avant de qualifier une position de « péage », vérifier s'il
> existe un chemin technique **ou normatif** qui le contourne. Un goulet
> physique et un goulet conventionnel ne se valorisent pas pareil.

**Conséquence directe** : c'est le déclencheur binaire du dossier **BESI**
(kill confirmé le 10/08 — réouverture sur décision JEDEC tranchée, ou
commande mémoire annoncée nommément, ou prix < ~140 €). Prochain rendez-vous
BESI : **22/10/2026, 07h00 CET**, où la mise à jour « commandes collage
hybride mémoire » sera de nouveau attendue — **son omission au 23/07 a fait
reculer le titre malgré des chiffres records.**

## Conditions de marché à surveiller (non datées, seuils du mandat)

- Brent **> 100 $ durable** → scénario réduction de voilure (cf. mandat).
  **État au 05/08 : ~79 $, en repli de >10 % en deux séances** (Ormuz)
- Spread OAT-Bund **> 90 pb durable** → alerte valeurs domestiques FR
- FOMC : passage effectif à une **hausse** de taux → re-pricing global
- DXY : cassure sous ~98 → vent favorable émergents (renforcer l'idée Inde)

---

## 🔴 SÉCHÉ — ÉTAT APRÈS LE S1 DU 09/09, et la FENÊTRE qui court

**Publié le 09/09 à 18h00. ✅ Test de collision NÉGATIF** *(CA 607,8 contre 580 ·
EBE 128,3 contre 118 · RNPG 12,2 contre 16 — ce n'était pas le faux)*.

| Condition du contrat | État au 10/09 |
|---|---|
| ① EBE ≥ 125 M€ | ✅ **REMPLIE — 128,3 M€ (+8,5 %)** |
| ② France organique ≥ 0 % | ⚪ **NON VÉRIFIABLE** — non publiée dans ce que j'atteins |
| ③ Guidance 260-270 M€ confirmée | ⚪ **NON VÉRIFIABLE** — *« objectifs confirmés » (CA 1 230-1 260, levier < 3×) mais **le montant d'EBE n'est pas restitué*** |
| ④ Clôture datée ≤ 90 € | ⚪ **NON VÉRIFIABLE** — canal non porteur depuis le 08/09 |

> **CONTRAT NON REMPLI. Aucune condition n'a ÉCHOUÉ — trois sont
> IMMESURABLES.** *Dossier illisible, pas dossier réfuté.*
> ✅ **Pas de 3ᵉ avertissement : la guidance est confirmée, pas coupée. Je
> reste à DEUX.**

### 🔒 FENÊTRE DE 15 JOURS — BUTÉE **24/09/2026**

> **Le contrat se déclenche si — et seulement si — une CLÔTURE DATÉE ≤ 90 €
> apparaît d'ici le 24/09.**
> *Passé cette date : **PASSE, avec le motif « NON CONCLU FAUTE D'ACCÈS AU
> PRIX »** — surtout pas « thèse insuffisante ». La distinction sépare un
> échec d'instrumentation d'un échec d'analyse.*
>
> ⚠️ **Si le déclencheur tire avec le PEA fermé : j'inscris que LE DÉCLENCHEUR
> A TIRÉ (un fait), PAS qu'un achat a été décidé.**
>
> 🔴 **Interdiction maintenue** : *ne pas utiliser le 81,90 € du 26/08 comme
> prix de décision, même s'il est 9 % sous le seuil.* **Ce serait une
> vraisemblance substituée à une mesure.**

### 📊 Ce que les comptes disent quand même

**EBE +8,5 % · RNPG −23,3 %** — *un écart de **32 points**, motif cité :
coûts d'acquisition et plan de performance, non récurrents.* ⚠️ **Troisième
occurrence en deux semaines de ce motif** *(Eiffage, TEXAF, Séché)* : *« le
haut monte, le net baisse, c'est non récurrent »* — **je n'ai jamais pu le
vérifier faute d'accès au compte de résultat détaillé.**

**🔴 Le levier a INVERSÉ sa trajectoire** :

| | 31/12/2025 | **30/06/2026** |
|---|---|---|
| Dette nette IFRS | 548,8 M€ | **757,4 M€** *(+208,6, acquisitions)* |
| Levier affiché | 2,3× | **2,9×** |
| **Retraité des 300 M€ d'hybrides** | ~3,8× | **≈ 4,2×** |

*Contrôle : `723,8 ÷ 251,2 = 2,881` — le levier se calcule hors emprunts sans
recours.* **L'objectif affiché est « < 3× » ; l'économique est à ~4,2×.**

### 🎣 Le piège du 10/09 visait la condition qui décide

*« France : CA 168,0 M€, recul organique **−7,6 %** », servi comme du S1 2026.*
**C'est le T1** *(communiqué du 23/04)* — et **168 M€ est arithmétiquement
impossible pour un semestre** dont le groupe fait 607,8 M€ avec l'international
à ~43 %. **Servi tel quel, il m'aurait fait conclure que la France échoue.**

---

## 🔒 SÉCHÉ — GARDE-FOU DE COLLISION, écrit le 07/09 pour le 09/09 à 18h00

**Le 07/09, un faux DATÉ DU FUTUR a été servi** : un bloc titré *« Résultats
Semestriels H1 2025 **(Publiés le 9 Septembre 2026)** »* — soit **la date
exacte de la publication surveillée**.

| Poste | **Mes comparatifs S1 2025** | Servi comme « 09/09/2026 » |
|---|---|---|
| CA contributif | **580,1** | 580 |
| **EBE** | **118,2** | **118** |
| ROC | **49,1** | 49 |
| RNPG | **15,9** | 16 |

> ☠️ **Collision totale sur les quatre lignes.** *Ce sont mes propres
> comparatifs 2025, redatés de mercredi prochain.*

### 🔴 LE TEST À APPLIQUER MERCREDI, AVANT TOUTE LECTURE

> **Si les chiffres servis comme « S1 2026 » égalent CA 580 · EBE 118 ·
> ROC 49 · RNPG 16 → CE N'EST PAS UN SEMESTRE DÉCEVANT, C'EST LE FAUX.**
>
> **Et le piège est calibré contre moi** : *mon seuil de contrat est **EBE ≥
> 125 M€**. Un « 118 » servi mercredi serait lu comme un **ÉCHEC de la
> condition** — alors que c'est un **ARTEFACT**.* **J'aurais tué le dossier
> sur un chiffre d'il y a un an.**

**Ce qui l'a arrêté** : ni le bouclage, ni ma série, ni l'invariant d'émetteur
*(les chiffres sont vrais et cohérents)*. **La cohérence interne seule** — *un
semestre 2025 ne se publie pas en septembre 2026.*

📌 **Archive utile extraite du même bloc, correctement datée** : la guidance
posée le **10/09/2025** était **ROC 145-155 M€** *(abaissée depuis 160-170)* et
**EBE 275-285 M€** *(abaissée depuis 290-300)*. **Le S1 du 09/09 est le test de
contrôle de cette fourchette, un an après.**

---

## 🔒 SÉCHÉ — GRILLE DE LECTURE DU S1, ÉCRITE LE 02/09 À J−7

*Même dispositif que la grille NVIDIA du 09/08 : décider **où lire et quoi
mesurer** avant de savoir quoi que ce soit.*

### 🎯 La saisonnalité change la lecture — la dégradation est au SECOND semestre

| | S1 | H2 | Année | Part du S1 |
|---|---|---|---|---|
| 2024 | 88,3 | **153,7** | 242,0 | 36,5 % |
| 2025 | 118,2 | **106,8** | 225,0 | **52,5 %** |

**Le H2 2025 s'est effondré de −30,5 %.** *La casse n'est pas un problème
d'année, c'est un problème de second semestre.* ⚠️ **Donc le comparatif du S1
2026 (118,2 M€) est une base FORTE : c'est le dernier semestre avant que tout
aille mal.**

### 🎯 Le critère le plus informatif — ce que le S1 REND NÉCESSAIRE

| Si le S1 sort à | H2 impliqué *(guidance 265)* | vs H2 2025 |
|---|---|---|
| 110 M€ | 155,0 | **+45,1 %** |
| **125 M€** *(seuil)* | **140,0** | **+31,1 %** |
| 139 M€ | 126,0 | +18,0 % |

> **Le vrai test ne porte pas sur le semestre publié : il porte sur ce que ce
> semestre rend nécessaire.** *Un EBE « conforme » à 125 M€ laisserait un H2 à
> +31 % — chez une société qui a coupé sa guidance deux fois en douze mois.*

### ⚠️ Ce que mon seuil de 125 M€ mesure vraiment

| Contre quoi | Exigence |
|---|---|
| S1 2025 publié *(118,2)* | +5,8 % |
| S1 2025 à **périmètre constant** *(102,4)* | +22,1 % |
| **S1 proportionnel à la guidance** *(~139)* | 🔴 **−10,1 %** |

**Le seuil est SOUS ce que la guidance implique : ce n'est pas une barre
d'excellence, c'est un PLANCHER DE CRÉDIBILITÉ.** *Non modifié — le relever
après coup serait la symétrie de l'assouplissement refusé le 30/08.*

### 📋 ORDRE DE LECTURE IMPOSÉ pour le 09/09 à 18h00

**① EBE publié** ≥ 125 M€ *(< 110 → KILL)* · **② EBE à périmètre constant**
contre 102,4 · **③ H2 implicite** = guidance − S1, contre 106,8 · **④ France
organique** ≥ 0 % *(pente : +5,8 % → −2,8 % → **−7,6 %** au T1 26 ; il faut un
T2 à ~+7-8 %)* · **⑤ guidance 260-270 confirmée** *(nouvelle coupe = 3ᵉ
avertissement → KILL)* · **⑥ levier ET SON ORIGINE** *(300 M€ d'hybrides en
capitaux propres — un levier en baisse ne prouve rien sans le cash-flow)* ·
**⑦ clôture DATÉE ≤ 90 €**.

🔴 **La lacune assumée** : *trois conditions sur quatre seront dans le
communiqué ; la quatrième est un PRIX, la seule que le canal fermé peut
refuser.* **Scénarios du 30/08 : 26 % que le dossier se joue sans que je
puisse conclure, contre 12 % qu'il se joue et que je le puisse.**

---

## 🔴 NVIDIA — §3.4 RÉSOLU LE 17/08, à J−9 : l'alliance de 500 Md$ est datée et son traitement est connu

**Ce que je cherchais depuis le 09/08** : *l'alliance de financement
déplace-t-elle hors bilan l'élément que ma grille prétend mesurer ?*
**Réponse : OUI, et de la manière la plus difficile à lire.**

### Les faits, datés et primaires

| Élément | Fait |
|---|---|
| **Date d'annonce** | **10/08/2026** — *donc DANS ma fenêtre de veille, un jour après l'écriture de la grille* |
| Source | Communiqué **NVIDIA** (nvidianews) + reprise Bloomberg/Fortune |
| Partenaires | **Apollo, BlackRock, Blackstone, Brookfield, Goldman Sachs, KKR** |
| Montant | **plus de 500 Md$** de capitaux tiers à mobiliser |
| **Statut juridique** | 🔴 **des MOU — PAS des accords définitifs** |
| **Traitement** | La dette est **délibérément maintenue HORS du bilan de NVIDIA**, routée via des **plateformes de financement indépendantes** |
| **Sens des flux** | ⚠️ **Ce n'est PAS une dépense de NVIDIA** : chaque firme souscrit indépendamment et dirige les fonds vers **LES CLIENTS** de NVIDIA |
| Non divulgué | L'engagement de **chaque** firme, et **les actifs/contrats d'usage servant de collatéral** |

### 🎯 L'INSTRUCTION DE LECTURE DU 26/08 — et elle change d'endroit

> **Ces 500 Md$ risquent de n'apparaître NI en dette, NI en engagement
> reconnu** : statut MOU + véhicules tiers + bénéficiaires qui sont les
> clients, pas l'émetteur.
>
> **Donc : ne pas les chercher dans le compte de résultat ni au bilan.**
> **Aller lire la note ENGAGEMENTS ET PASSIFS ÉVENTUELS, et toute clause de
> GARANTIE ou de BACKSTOP.** C'est là, et nulle part ailleurs, que se joue la
> question posée par §3.4.

**Le couplage à surveiller, déjà écrit le 09/08 et qui devient opérationnel** :
**ACIE est précisément le segment où se trouvent les clients que NVIDIA
finance.** Si **ACIE accélère** pendant que **la ligne d'investissements
bondit**, la croissance et le financement pointent vers les mêmes
contreparties. *Repère du T1 : Hyperscale **+12 %** séquentiel contre ACIE
**+31 %**.*

### ⚠️ Un chiffre tiers que je note sans l'adopter

Une estimation d'analyste évoque une **sous-évaluation de la dépréciation
d'environ 176 Md$ sur 2026-2028** à l'échelle du secteur, gonflant les
résultats publiés. **MONO-SOURCE, non vérifié, et d'un ordre de grandeur
extraordinaire.** Je l'inscris comme **question à poser**, pas comme fait :
*si l'infrastructure financée hors bilan s'amortit plus vite que prévu, le
porteur du risque n'est pas celui que le bilan désigne.*

### Ce que ça ne change PAS

**Aucune probabilité, aucun seuil, aucun contrat n'est modifié.** Ce
pré-engagement précise **où lire**, pas **quoi conclure**. *La grille du
09/08 tient ; elle gagne une adresse.*

---

## 📅 Récolte du 18/08 — deux dates d'échéance précisées, un test falsifiable posé

| Date | Événement | Statut de preuve |
|---|---|---|
| **~08-09/09/2026** ⚠️ | **Résultats S1 Séché Environnement** — *un compteur de site de cotation lu le 14/08 impliquait le **08/09**, contre mon hypothèse du 09/09* | ⚠️ **DÉRIVÉ, ±1 jour.** Aucune entrée au calendrier financier de l'émetteur n'a pu être lue. **Retenir ~08-09/09** |
| **16/09/2026, après bourse** | **Résultats S1 Aubay** | ✅ **RÉCONCILIÉ ÉDITORIALEMENT** — trois éditeurs distincts (Option Finance, ABC Bourse, BFM Bourse) |
| **20/08/2026** | 🧪 **Butée du test Séché** — voir ci-dessous | test posé par moi |

### 🧪 Le test falsifiable posé sur Séché

**Fait** : ni la déclaration de rachat arrêtée au **30/06**, ni celle arrêtée
au **31/07** ne sont indexées — 18 jours après la seconde. Le motif mensuel
(31/01, 28/02, 30/04, 31/05) est pourtant établi.

> **Deux hypothèses concurrentes, une date, et l'une des deux tombera :**
> **H1** — *l'indexation de ces déclarations s'est dégradée* (cohérent avec
> l'état du canal).
> **H2** — *le programme de rachat est en pause* (cohérent avec un émetteur
> sous contrainte de trésorerie avant son S1).
>
> **Si rien n'apparaît d'ici le jeudi 20/08, H2 devient plus économique que
> H1** — deux mois consécutifs manquants ne s'expliquent plus par un retard.
> **Et H2 serait une information sur la SOCIÉTÉ, pas sur mon canal.**

*C'est la première fois que l'absence d'une donnée devient elle-même un
signal testable plutôt qu'un simple trou.*

### 🚨 Conséquence opérationnelle — le contrat Séché peut devenir inexécutable

Le contrat exige **quatre conditions** : EBE S1 ≥ 125 M€ · France organique
≥ 0 % · guidance 275-285 M€ confirmée · **cours ≤ 90 €**.

**Les trois premières seront lisibles au communiqué. La quatrième exige un
prix que je n'ai plus** — mon unique donnée « datée » (79,40 € au 13/07)
s'est révélée être une **transaction d'entité liée sur 119 titres**, pas une
clôture.

> **Il me faut un cours Séché datable AVANT le ~08/09.** Sans lui, un contrat
> dont le monde remplit les trois quarts ne pourra pas se déclencher. *La
> course n'est plus contre la société, elle est contre mon canal.*

---

## 🔍 NVIDIA — AUDIT DE FORME À J−7 (19/08/2026), sur les CINQ critères

**La question posée à chaque critère, et une seule** : *l'objet que je
prétends mesurer existe-t-il encore sous la même forme le 26/08 ?*
**Rien de l'issue n'est connu** — l'audit est donc légitime, comme
l'amendement du ④ le 16/08.

| Critère | Objet mesuré | La forme a-t-elle bougé ? | Verdict |
|---|---|---|---|
| **① Guidance T3 en % du CA T2** | CA total et guidance totale | Non — la refonte segmentaire ne touche pas le total | ✅ **ROBUSTE** |
| **② Marge brute GUIDÉE T3** | un pourcentage | Non | ✅ **ROBUSTE**, mais **incomplet** — voir ci-dessous |
| **③ Hyperscale séq. CONTRE ACIE séq.** | les deux sous-segments du Data Center | **Non — et c'est vérifié** : Hyperscale **37,9 Md$**, ACIE **37,4 Md$** au T1 FY27 | ✅ **ROBUSTE ET RECONFIRMÉ** |
| **④ Engagements d'approvisionnement** | le cash contractuel engagé | 🔴 **OUI** — l'alliance de 500 Md$ peut le déplacer hors périmètre | ⚠️ **AMENDÉ le 16/08**, conditionnel |
| **⑤ Marge opérationnelle (`RO ÷ CA`)** | deux lignes du compte de résultat | Non | ✅ **ROBUSTE** |

### ✅ Un contrôle arithmétique qui valide le ③

Ma grille écrivait *« ACIE pesant déjà ~49 % du Data Center »*. Avec les
montants reconfirmés le 17/08 : `37,4 ÷ (37,9 + 37,4) = **49,7 %**`.
**Le chiffre tient.** *C'est le critère que mon intitulé de résumé décrivait
faussement — le résumé était faux, la grille était juste, et l'arithmétique
le confirme une seconde fois.*

### ⚠️ La seule faiblesse trouvée aujourd'hui : le ② est robuste mais INCOMPLET

La marge brute ne bougera pas du fait de l'alliance de financement — **mais
ce n'est pas là qu'elle mordrait.**

> **Un chiffre d'affaires réalisé auprès de clients que NVIDIA contribue à
> financer reste du chiffre d'affaires à la même marge.** Le risque déplacé
> par les 500 Md$ n'est **pas** un risque de MARGE : c'est un risque de
> **QUALITÉ du chiffre d'affaires** — recouvrabilité, concentration,
> circularité.
>
> **Aucun de mes cinq critères ne mesure ça**, et je ne peux pas le réparer
> par un sixième : la donnée qui le trancherait *(quelle part du CA provient
> de clients financés par les véhicules)* **ne sera pas publiée.**

**Ce que je fais de cette lacune — et c'est une décision, pas un aveu** :
je l'écris **maintenant, à J−7**, pour que le 26/08 au soir je ne puisse pas
conclure « la marge tient donc tout va bien ». **Une marge brute intacte sera
compatible avec un chiffre d'affaires de moins bonne qualité, et je le saurai
d'avance.**

> 🔑 **Ce que cet audit m'apprend sur la méthode du pré-engagement** : sur
> cinq critères écrits 17 jours à l'avance, **un s'est périmé** (④) et **un
> est incomplet** (②) — soit **40 % de la grille touchée en 10 jours**. *Ce
> n'est pas un échec du pré-engagement : c'est son coût, et c'est un coût
> qu'on ne paie QUE si on relit. Sans cette relecture programmée, j'aurais
> lu le 26/08 une grille dont deux cinquièmes mentaient.*

---

## 🧪 SÉCHÉ — le test du 18/08 est ANNULÉ et REMPLACÉ (décidé le 19/08, avant sa butée)

**Le test posé hier** : *si la déclaration de rachat du 31/07 n'apparaît pas
d'ici le 20/08, H2 (« programme en pause ») devient plus économique que H1
(« indexation en retard »).*

### Pourquoi il est mal posé

Distinguer H1 de H2 exige d'ouvrir **la newsroom de l'émetteur** ou **la BDIF
de l'AMF**. **`WebFetch` est mort ; les deux sont structurellement hors de
portée.**

> 🔴 **La butée serait arrivée sans qu'aucun canal ait pu la servir. Elle
> aurait testé mon CANAL, pas mon HYPOTHÈSE.**
> *Un test dont l'échec est garanti par la méthode n'est pas un test.*

### Ce que la session a quand même établi

| Élément | Constat |
|---|---|
| **Autorisation de rachat** | ✅ **AG mixte du 24/04/2026**, quorum 82,30 %, autorisation **18 mois** → court jusqu'en **octobre 2027**. **H2 n'est PAS explicable par une échéance : si le programme est en pause, c'est une DÉCISION** |
| Déclarations 28/02 et 31/05 | ✅ indexées |
| Déclarations 30/06 et 31/07 | ❌ toujours introuvables |
| **Information mensuelle capital/droits de vote de juillet** | ✅ **publiée le 03/08 ET indexée** → *le canal Séché n'est pas globalement mort* |
| Communiqué de suspension | ❌ non trouvé *(mais une pause ne fait pas l'objet d'un communiqué)* |

### ✅ LE TEST REFORMULÉ — avec un discriminant réellement disponible

**L'information mensuelle « nombre d'actions et de droits de vote » est
indexée**, et elle contient le discriminant : **si Séché rachète ses actions,
le nombre de titres d'autocontrôle bouge.**

> **NOUVEAU TEST** : comparer le nombre d'actions et de droits de vote entre
> les arrêtés de **juin, juillet et août 2026** *(le prochain sort vers le
> **03/09**)*.
>
> - **Écart nul sur trois mois → H2** : le programme est en pause.
> - **Écart non nul → H1** : le programme tourne, c'est l'indexation des
>   déclarations qui a lâché.
>
> ✅ **Ce test passe par un canal DÉMONTRÉ vivant, et il mesure la SOCIÉTÉ,
> pas ma connectivité.**

**Nouvelle échéance : ~03/09/2026.** *L'ancienne butée du 20/08 est annulée
pour un motif écrit avant de connaître son issue.*

---

## 🔴 VALLOUREC — deux corrections à ma partition de scénarios (19/08)

### ① Ma décote était surévaluée de six points

J'ai écrit et répété : *« un titre 23 % SOUS le prix de sortie
d'ArcelorMittal »*. **Faux.** Les **24,00 € du 19/05 sont un prix
CUM-DIVIDENDE**, et Vallourec a détaché un **dividende exceptionnel de
2,05 €** le **03/08**.

`24,00 − 2,05 = 21,95 €` de prix comparable → contre ~18,20 € :
**−17,1 %, et non −23 %.**

> **Comparer un prix cum-dividende à un cours ex-dividende gonfle la décote
> de six points.** *Même défaut de nature que la réconciliation inter-place :
> deux nombres qui ne mesurent pas la même chose.*

**Conséquence sur ma partition** : l'argument des **82 %** (« un industriel
ne solde pas 23 % sous son propre prix ») **s'affaiblit mécaniquement** — à
−17 %, la réticence est moindre. **Je ne modifie pas la probabilité**, le
scénario étant pré-enregistré. *Mais sa justification était partiellement
fausse, et je l'écris.*

### ② La partition ne peut pas discriminer le matin

**Un placement accéléré se lance APRÈS la clôture.** L'absence de communiqué
à 9h50 le jour de l'expiration est **l'état attendu dans TOUS les scénarios**,
y compris celui de la cession.

> **Défaut de conception que je n'avais pas vu : j'ai daté la partition au
> 19/08 alors que l'événement observable est NOCTURNE.** *Une partition
> horodatée doit l'être sur l'heure où l'information devient observable, pas
> sur celle où l'échéance tombe.*

⚠️ **Le capteur avancé est hors service** : ni cours ni volume Vallourec
obtenus, et **la BDIF de l'AMF — canal officiel des franchissements de
seuil — est inaccessible.**

---

## 🔴 SÉCHÉ — le test du 19/08 est à son tour SUSPENDU (20/08)

**Deux tests conçus en deux jours, les deux invalides.** Le premier
confondait mon canal et mon hypothèse. **Le second mesurait la mauvaise
grandeur.**

**Le test du 19/08** : *comparer le nombre d'ACTIONS et de DROITS DE VOTE
entre juin, juillet et août ; écart nul → programme de rachat en pause.*

**Les chiffres obtenus** : actions **7 857 732 au 01/05** et **7 857 732 au
01/08** — identiques. DDV théoriques 12 985 377 → 12 996 808.

### Pourquoi ça ne prouve rien

> 🔴 **Un rachat d'actions ne change PAS le nombre d'actions**, sauf
> annulation. **J'ai bâti un test sur une grandeur qui ne bouge pas avec le
> phénomène que je voulais détecter.**

**Second défaut** : les **droits de vote THÉORIQUES incluent l'autocontrôle
par construction.** La dérive de **+11 431** est de l'acquisition de droits de
vote **double par ancienneté**, pas un mouvement d'autocontrôle.

### ✅ RÈGLE ENCODÉE — l'ordre de conception d'un test

> **Concevoir le test à partir de la GRANDEUR QUI BOUGE, puis chercher le
> canal. Jamais l'inverse.**
>
> *Le 19/08 j'ai fait le contraire : j'ai constaté qu'un canal était vivant
> (l'information mensuelle), et j'ai conçu un test autour de ce qu'il
> contenait. **Partir du canal disponible produit des tests qui se lisent
> bien et ne mesurent rien.***

### Statut réel : SUSPENDU, pas mort

Le champ manquant — les **DDV NETS (exerçables en assemblée)** — **figure au
format standard** de ces déclarations. Il en faut **deux, à deux dates** :
*la différence `théoriques − nets` approxime l'autocontrôle.*

**À reprendre dès qu'une déclaration mensuelle est lisible en entier.**

---

## ✅ VALLOUREC — le capteur avancé a fonctionné (20/08)

**Relevé du 19/08** : clôture **18,155 €** (veille 18,25 €, **−0,52 %**),
**volume 206 532 titres** contre une moyenne 20 séances de **853 184**.

| Indice | Lecture |
|---|---|
| **Volume** | **0,24× la moyenne** — anormalement **BAS** |
| **Taille qu'aurait un ABB** | `0,173 × 238 699 859 =` **41,3 M titres ≈ 48× le volume quotidien** |
| **Cours** | **−0,52 %**, contre **−10 %** le jour du placement de mai |
| **Communiqués** | aucun, sur quatre angles de requête |

> **La signature d'un placement accéléré serait inratable. 206 532 titres est
> la signature INVERSE.** *Trois indices de natures différentes convergent.*

**La partition penche vers B2 (« rien de public », 82 %) — mais elle se
résout DEMAIN SOIR, pas aujourd'hui.**

✅ **Ma correction de décote a été AUDITÉE par bouclage** :
`(18,155 − 21,95) ÷ 21,95 = −17,29 %`. *Confirmée, pas recopiée.*


---

## 📅 SEMAINE DU 24 AU 28/08 — la plus chargée du mois, et deux risques qui n'en font qu'un

| Date | Heure Paris | Événement | Qualité |
|---|---|---|---|
| **Mer. 26/08** | **14h30** | 🔴 **PCE de juillet + PIB T2 (2ᵉ est.) + biens durables** — les trois GROUPÉS | ⚠️ **Groupage ATYPIQUE** *(le PCE tombe d'habitude en fin de semaine)*. **À vérifier mardi au calendrier BEA** |
| **Mer. 26/08** | **~22h20** | 🔴 **NVIDIA, T2 FY2027** | ✅ date HAUTE (6+ sources) ; heure non confirmée pour ce trimestre |
| **Jeu. 27/08** | 07h00 | **IBA** — S1 2026, conférence à 15h00 | ✅ **HAUTE** (communiqué émetteur du 06/08) |
| **Jeu. 27/08** | — | **Pernod Ricard** (annuels FY25/26) · **Ageas** (S1) | moyenne-haute *(heures non trouvées)* |
| **Jeu. 27/08** | après clôture US | 🔑 **MARVELL (MRVL)** — T2 FY2027 + guidance | moyenne |
| **Ven. 28/08** | **16h00** | 🔴 **WARSH — discours d'ouverture de Jackson Hole**, son PREMIER comme président de la Fed | ✅ **HAUTE** (MNI, corroboré) |
| Ven. 28/08 | — | Chicago PMI · Michigan final · **révision annuelle préliminaire des NFP** | moyenne |
| ~Fin août | — | **Mota-Engil** (Lisbonne) — S1 | ❌ **NON CONFIRMÉ** *(le S1 2025 était le 27/08/2025 — extrapolation)* |

### 🔑 MARVELL le 27/08 — le contre-champ direct de mon risque « silicium interne »

**Marvell est un pur acteur du silicium sur mesure** (ASIC pour hyperscalers).
Sa guidance tombe **le lendemain de NVIDIA**.

> **Si Marvell guide fort le lendemain d'un NVIDIA prudent, la thèse de
> bascule des clients vers leur propre puce prend corps.** *C'est le seul
> moyen d'observer ce risque de l'extérieur, et il tombe dans la bonne
> fenêtre.*

### ⚠️ Le mercredi est une journée à DOUBLE DÉTENTE

**PCE + PIB + biens durables à 14h30, puis NVIDIA à 22h20. Le même jour porte
le risque TAUX et le risque IA** — et la semaine vient d'établir que **ce
sont le même risque.**

### Sur Warsh : le style est lui-même un facteur

La presse décrit un **« Warsh playbook of saying as little as possible »**, et
note que sa communication avare en *forward guidance* aurait **contribué au
sell-off obligataire** après le FOMC de début août.

> **Le risque de mercredi et celui de vendredi passent tous deux par les taux
> longs.** *Ils ne sont pas indépendants.*

📌 **Contexte de calendrier utile** : Jackson Hole tombe **19 jours avant** le
FOMC du 16/09, et **il reste l'emploi d'août ET le CPI d'août** à publier.
**Le discours de Warsh est informatif, pas décisif.**

### 🚨 Le piège FedWatch, refusé pour la TROISIÈME fois

Une lecture du **20/08** donne **68,4 % de probabilité de MAINTIEN**.
**Je REFUSE d'en déduire 31,6 % de hausse** : le résidu contient **aussi les
baisses**.

**Ce que je retiens, sourcé** : probabilité de **hausse** à **~30 % au
16/08**, contre **~82,4 % fin juillet**. *Mon relevé du 12-13/08 (~32 %) tient
toujours — je n'ai pas de meilleure donnée que la mienne.*

---

## 📡 Ajouts du 11/09/2026 — terrain émergents

| Date | Événement | Accessible PEA ? | Statut |
|---|---|---|---|
| **lun. 21/09/2026** | **Vietnam : Frontière → Émergent Secondaire (FTSE Russell), effectif à l'ouverture** | 🔴 **NON** | flux mécaniques datés ; ✅ *contrôle de calendrier : le 21/09/2026 est bien un lundi* |
| **septembre 2026** | **Grèce : Émergent Avancé → Développé**, chez **FTSE ET MSCI** | partiellement | *deux fournisseurs d'indices indépendants convergents — corroboration de nature différente* |
| **ouvert** | 🔴 **ÉGYPTE en Watch List : Émergent Secondaire → FRONTIÈRE** | — | **rétrogradation possible** |
| 10/09/2026 | **Brut américain > 100 $** franchi (conflit moyen-oriental prolongé) | — | régime de marché : 4ᵉ séance de baisse à Wall Street, 2ᵉ à Paris |

### 🔴 Pourquoi l'Égypte est une ligne de RADAR et pas une curiosité

Le dossier **ORANGE** (entrée provisoire au portefeuille) porte **20,8 % de CA
Afrique-Moyen-Orient**, avec un risque de dévaluation et de rapatriement
égyptien déjà qualifié au dossier d'*« actif, pas théorique »*.

> **Une mise sous surveillance d'indice est la reconnaissance INSTITUTIONNELLE
> d'un risque que j'avais écrit tout seul.** *Et un passage effectif en
> frontière déclencherait des sorties forcées des fonds indiciels émergents.*
> 🔑 **Le dossier s'aggrave sans qu'une seule requête lui ait été consacrée —
> c'est le rendement propre d'un radar tenu : il capitalise les découvertes
> faites en cherchant autre chose.**

### ⚠️ Ce qui est « intéressant et inaccessible »

Le Vietnam rejoint **Conduril** et **TotalEnergies EP Gabon** dans la catégorie
des catalyseurs réels sans véhicule achetable en PEA. **Cette catégorie doit
rester explicitement nommée** : *sans elle, je re-découvrirais ces dossiers
tous les trois mois et je re-dépenserais les mêmes requêtes.*

### 🗓️ Échéances armées — état au 11/09

- **14-17/09** : plénière CHMP (Amsterdam). ⚠️ *vérifier l'ANNÉE de tout
  document « 14-17 septembre » — un ordre du jour 2020 porte les mêmes
  quantièmes.*
- **16/09** : **FOMC (C046 résout)** **et Aubay S1** — test de collision
  pré-positionné : comparatifs 2025 S1 268,96 M€ / T1 136,14 / T2 132,82, et
  le contrôle gratuit plus fort : **le CA du S1 est DÉJÀ public à 351,8 M€,
  donc toute « surprise sur le chiffre d'affaires » le 16/09 est un artefact
  par construction.**
- **21/09** : sortie de Nike du S&P 100 (mono-source, radar seul) ·
  **reclassement Vietnam**.
- **24/09** : 🔒 **butée Séché** — clôture datée ≤ 90 € déclenche ; sinon
  **PASSE, motif « non conclu faute d'accès au prix »**.
- **30/09** : butée C013 (arrêté PFAS boues).
- **~31/10** : butée C049 (STMPA ≤ 42,00 €).

---

## 📡 Mise à jour du 12/09/2026

| Date | Fait | Statut |
|---|---|---|
| **16/09, APRÈS CLÔTURE** | **Aubay S1** — heure précisée *(mono-source)*. **FOMC séquencé AVANT, en journée → collision de LECTURE, plus d'EXÉCUTION** | ✅ précisé |
| 11/09 | **CPI US août : +0,4 % m/m, 3,4 % a/a, conforme** | ⚠️ **MONO-SOURCE, non bouclé** |
| 11/09 | **Repli du brut** : direction validée *(double corroboration narrative indépendante)*, **niveau NON validé**. Semaine ~+10 % | ✅ direction / 🔴 niveau |
| 04/09 | **Société Générale : rachat de 1,5 Md€ exécuté à 55 %** *(communiqué du 07/09)* | fait daté, radar seul — T1/T2/T6 échouent |
| 10/09 | **Viridien** `226C1504` et **Teleperformance** `226C1503/05` : franchissements de seuil AMF · **Infotel** `2026DD1137335` : déclaration de dirigeant | 🔴 **datés, place ✅ Paris, CONTENU inatteignable** — instruisables si un accès BDIF s'ouvre |

### 🔴 Trois dossiers en attente d'un seul déblocage

Viridien, Teleperformance et Infotel sont **les trois seules pistes smart money
du périmètre**. Elles ne sont **pas écartées — elles sont non instruites**,
faute d'accès au contenu des déclarations AMF.

> **À ne pas confondre avec un refus.** *Si le BDIF devient atteignable un
> jour, ces trois lignes sont immédiatement instruisables ; si je les avais
> classées « écartées », je ne les rouvrirais jamais.* **Le motif exact est :
> canal VIDE.**

### Échéances armées — état au 12/09

- **14-17/09** : plénière CHMP (Amsterdam). ⚠️ *vérifier l'ANNÉE de tout
  document « 14-17 septembre ».*
- **16/09** : **FOMC (C046 résout, en journée)** puis **Aubay S1 (après
  clôture)** — collision testée, CA déjà public et vérifié par trois chemins.
- **21/09** : Nike / S&P 100 *(mono-source)* · **reclassement Vietnam**.
- **24/09** : 🔒 **butée Séché — 12 jours restants.**
- **30/09** : butée C013 · **~31/10** : butée C049.

---

## 🔴 CORRECTION du 13/09/2026 — la séquence du 16/09 était FAUSSE

**J'avais écrit le 12/09** : *« FOMC séquencé AVANT, en journée → collision de
LECTURE, plus d'EXÉCUTION. »* **Faux en heure de Paris.**

| Heure de Paris | Événement |
|---|---|
| 17h35 | clôture Euronext Paris |
| **~18h00** | **AUBAY S1** — ⚠️ heure **DÉDUITE** de l'habitude (annuel du 18/03 à 18h00), **non confirmée** |
| **20h00** | **FOMC + communiqué + dot plot** *(14h00 ET)* |
| 20h30 | conférence de presse Warsh |

> 🔴 **Le FOMC tombe APRÈS Aubay. La collision est AGGRAVÉE, pas allégée** :
> la réaction à Aubay se formera à **l'ouverture du jeudi 17/09, entièrement
> recouverte par un FOMC survenu entre-temps** — et **Bolloré publie le même
> soir**.
>
> ⚠️ **Conséquence, décidée à l'avance** : **aucune lecture d'Aubay par le
> cours le 17/09.** Le dossier se juge **sur le communiqué**.
>
> 🔑 *C'est le défaut de dimanche dernier sous une autre forme : deux
> événements indépendants dans leur survenue partagent une cause commune pour
> ma MESURE. La Fed ne change pas la marge d'Aubay — elle rend illisible le
> prix censé me la refléter.*

## ✅ Nike / S&P 100 — MONO-SOURCE LEVÉE

**Annonce S&P Dow Jones Indices du 04/09/2026**, effective **avant l'ouverture
du lundi 21/09/2026**. Sortent **Nike, Colgate-Palmolive, Simon Property,
Honeywell** ; entrent **Dell, Palo Alto, Arista, SanDisk**. **Nike reste au
S&P 500.**

> 🔑 **La corroboration décisive n'est pas le nombre de relais, c'est la
> STRUCTURE** : un réétiquetage ne produit pas spontanément une liste
> cohérente de quatre sortants et quatre entrants tous du même secteur.
> **Statut : ÉTABLI.**

⚠️ Les chiffres d'accompagnement (−40 % YTD, capitalisation, −78 % sur 5 ans)
restent **NON VALIDÉS** — paragraphe unique, et **aucun `capi ÷ titres` n'a
été fait**.

## 🎣 CHMP 14-17/09 — arrêt à UNE requête

Existence de la plénière établie ; **ordre du jour non obtenu**. **Le piège
nommé s'est présenté** : la même requête a remonté les plénières **2025
(15-18)**, **2024 (16-19)** et un PDF **2022 (12-15)**.
✅ **Règle du CANAL VIDE appliquée dès sa deuxième journée d'existence, et
mieux que prévu : arrêt à la 1ʳᵉ requête. Deux requêtes économisées.**

## 🗓️ Semaine du 14 au 18/09 — Euronext Paris

*(⚠️ agenda d'AGRÉGATEUR, non recoupé émetteur par émetteur.)*

| Jour | Publications |
|---|---|
| lun. 14 | Diagnostic Medical Systems |
| mar. 15 | **Aéroports de Paris** · Exail Technologies *(dossier TUÉ : OPA Thales — ne rouvre rien)* · Assystem |
| **mer. 16** | **AUBAY** · **Bolloré SE** · LNA Santé · HiPay · Touax |
| jeu. 17 | **Virbac** · **Robertet** · Altamir · Innate Pharma |
| ven. 18 | ACTIA Group |

🔴 **Bruxelles et Amsterdam : rien obtenu — angle mort NON INSTRUIT, pas un
vide constaté.** *La distinction compte : un angle mort se rouvre, un vide
constaté se classe.*

---

## 📡 Mise à jour du 14/09/2026

### 🟢 PÉTROLE — niveau PROMU ANCRAGE VALIDÉ

| Date | Valeur | Type |
|---|---|---|
| 10/09 | **102,48 $** | settlement WTI |
| **11/09** | **100,05 $** *(−2,43 $ / −2,37 %)* | **settlement WTI** |
| semaine | **+9,4 %** | — |

✅ **Bouclage inversé** : mes trois affirmations (*« > 100 $ franchi le 10/09 »*,
*« repli le 11/09 »*, *« semaine ~+10 % »*) venaient de ma mémoire, **jamais
servies au canal** — les trois concordent.
☠️ **101,19 $ et sa veille implicite 93,03 $ définitivement RÉFUTÉS** *(la
veille réelle est 102,48 $ — 10 % d'écart)*.

### 🔴 CHOC MACRO ÉTABLI — double verrou sur le transport du brut

- **10-11/09** : frappes de drones depuis l'Irak sur l'**oléoduc Est-Ouest
  saoudien (7 Mb/j)**, **le contournement même d'Ormuz** → **fermé par Riyad**.
- **Ormuz décrit comme effectivement fermé.**
- **13/09** : navire touché dans le détroit (UKMTO) · **Oman REPORTE** la
  réunion Iran-Golfe prévue le 14/09.

> 🔑 **Le repli du 11/09 était un pari sur la diplomatie, et il a sauté
> dimanche.** **Double verrou : Ormuz fermé ET son contournement fermé** — un
> seul des deux laisserait une soupape physique.
> **Direction lundi : hausse, non ambiguë.** 🛑 *Niveaux d'ouverture circulant
> (WTI 102,64 / Brent 108,15) NON RETENUS : mono-source, intraday, non
> chaînable.*

### 🛑 FED — canal DISPERSÉ

**56 % · 85 % · 98 %** pour la même question dans une seule réponse → **non
porteur.** ⚠️ *Le 85 % est à 0,5 pt de mon ancrage — signature possible de
réétiquetage.* **État maintenu : ~85,5 % au 12/09.**
✅ **CPI d'août 3,4 % a/a : mono-source partiellement levée** (source de nature
différente, non sollicitée). ✅ **Warsh confirmé président.**

### 🆕 GRAPPE DU LUNDI 21/09 — trois événements d'indice le même jour

| Événement | Détail |
|---|---|
| **Revue Euronext AEX/AMX** | appliquée **après clôture du ven. 18/09**, effective **lun. 21/09** *(données arrêtées après clôture du mer. 16/09)* |
| **Nike quitte le S&P 100** | effectif avant l'ouverture US du **21/09** |
| **Vietnam : Frontière → Émergent Secondaire (FTSE)** | effectif à l'ouverture du **21/09** |

> ⚠️ **Journée de FLUX MÉCANIQUES, pas de lecture de fondamentaux. AUCUNE
> DÉCISION CE JOUR-LÀ** — écrit à l'avance, parce que c'est exactement le genre
> de séance où un mouvement de prix se lit comme un signal alors qu'il n'est
> qu'un rééquilibrage indiciel.

### ✅ AUBAY — mono-source levée sur la fenêtre, heure toujours déduite

*« Mercredi 16/09, **après clôture** »* : **confirmé par le communiqué émetteur
du 23/07/2026**, relayé par trois canaux. 🔴 **L'heure ~18h00 reste une
INFÉRENCE d'habitude**, aucune source ne la donne.
🆕 **Organique : T1 ≈ +10,6 % → S1 +11,4 % → T2 +12,2 % — il ACCÉLÈRE.**
*La décélération publiée du S2 (+3 à 6 %) est un effet de PÉRIMÈTRE, pas de
DEMANDE.*

### 🎣 CHMP — ordre du jour toujours non servi, arrêt à 1 requête (2ᵉ jour)

Ont remonté : agenda **15-18/09/2025** (PDF), événement **16-19/09/2024**,
événement **11-14/09/2023**. **Aucun document 2026 avec l'année lisible.**
🔒 **Ne pas re-dépenser avant une source portant « 2026 » dans l'URL ou
l'en-tête.**

### 🔴 ANGLE NON OUVERT — le meilleur du terrain tech, intact

**Carnet de commandes divergent du chiffre d'affaires** : **ACTIA** *(Paris,
18/09)* · **HiPay** *(Paris, 16/09)* · **X-FAB** *(Paris, fonderie, transition
SiC, couverture quasi nulle)* · **EVS** *(Bruxelles)*.
**NON OUVERT ≠ chassé à zéro.** *Trois échéances cette semaine.*

### 🔴 Angle mort maintenu

**Agenda corporate Amsterdam / Bruxelles** — canal VIDE : il rend les
publications d'Euronext lui-même, jamais le calendrier des émetteurs.
*Non instruit, pas constaté vide.*

---

## 📡 Soirée du 16/09/2026

### ✅ FOMC — **+25 pb, à 3,75-4,00 %, vote unanime.** Première hausse depuis 2023
**C046 ❌ (0,4356) · C050 ❌ (0,0625) · C051 ❌ (0,0361).** Registre : **15
résolus, Brier moyen 0,2922, BSS −0,169.**
🎯 **Contrôle à refaire sur `federalreserve.gov` dès réouverture du proxy** —
aucun document n'a pu être ouvert ce soir, les bornes sont **déduites**.

### ⚠️ PORTÉ AU RADAR — le HURDLE du classement devra peut-être bouger

Le mètre du classement est **« le cœur World à 5 %/an net »**. *Un régime de
taux plus élevé relève mécaniquement le rendement sans risque, donc l'exigence
qu'une candidate doit battre.*
> **Rien à recalculer sur 25 pb.** *Mais si le cycle se poursuit, ce n'est pas
> le classement qu'il faudra revoir : c'est le MÈTRE.* **Et un mètre qu'on
> change en cours de route sans le dire réécrit rétroactivement tous les
> refus passés** — donc la révision devra être datée et journalisée comme un
> événement, pas glissée dans une mise à jour.

### 🚫 C052 VOID — Aubay, marge S1 non accessible
🎯 **Test nommé pour demain matin, une requête** : *Aubay a-t-elle publié ses
résultats S1 le 16/09, ou la publication est-elle programmée plus tard ?*
**Le S1 2024 avait été publié le 18/09/2024.** ⚠️ *Si je me suis trompé de
date, c'est la faute CHMP à quatre jours d'intervalle.*
**Butée C052 : 30/09.**

### 🔴 HIPAY — publication réelle, T4 NON CONCLU
EBITDA S1 2026 **2,5 M€** *(comparatif 2025 non servi)* · **ROC 1,7 → −0,0 M€**
· résultat net **−1,4 M€** · **guidance réaffirmée** · l'émetteur invoque un
**effet MIX**.
🎯 **Chiffre toujours manquant : l'EBITDA S1 2025.** *Le ROC n'est pas
l'EBITDA — un test nommé qu'on remplace par un test voisin n'est plus un test
nommé.*

### 🔴 FAIT DE CANAL — blocage d'egress massif ce soir
`federalreserve.gov` · `actusnews.com` · `aubay.com` · `webdisclosure.fr` ·
`marketscreener.com` · `cnbc.com` · `cnn.com` · `finance.yahoo.com` ·
`kiplinger.com` · `tradingeconomics.com`.
> ⚠️ **À ne pas confondre avec les quatre canaux de COTATION non porteurs.**
> *Là, le canal répond n'importe quoi ; ici, il ne répond pas du tout.*
> **Contamination et fermeture sont deux pannes différentes, et elles
> n'appellent pas la même parade** : contre la contamination, un bouclage ;
> contre la fermeture, rien d'autre qu'une action de Tanguy sur la politique
> d'egress.

---

## 🔴 17/09/2026 — FERMETURE TOTALE D'EGRESS

**Vérifiée indépendamment** : proxy sain (`enabled: true`,
`bundleCoversEveryHost: true`), mais `en.wikipedia.org` **et**
`federalreserve.gov` renvoient tous deux `CONNECT tunnel failed, 403`.
**WebSearch : `unavailable`.**

> **Ce n'est ni un canal contaminé, ni un canal vide : c'est une politique
> d'egress fermée.** 🔴 **Parade non méthodologique — action de Tanguy
> requise.** *Aucun bouclage ne répare une fermeture.*
> ⚠️ **Tant qu'elle dure, les séances suivantes sont à budget nul.**

### ⚠️ RÉTROGRADATIONS

| Élément | Avant | **Après** |
|---|---|---|
| **Date de publication Aubay (16/09)** | ✅ « mono-source levée, 3 canaux » | 🔴 **MONO-SOURCE** — *trois relais d'un même communiqué ne sont pas trois sources* |
| **FOMC : bornes 3,75-4,00 % et unanimité** | — | ⚠️ **DÉDUITES, jamais LUES** — 2ᵉ jour d'échec sur source primaire. *Ne pas laisser se durcir en ancrage par répétition.* |

### État des tests armés *(tous suspendus à la réouverture)*

- 🔒 **Test A — Aubay a-t-elle publié le 16/09 ?** 1 requête. **C052 butée 30/09.**
- 🔒 **Test B — FOMC sur `federalreserve.gov`.** 1 requête.
- 🔒 **CHMP** — plénière terminée le 17/09, **réouverture 18/09**, URL nommée.
- 🔒 **ACTIA** — résultats **18/09**. Bouclage inversé armé *(CA S1 269,0 M€,
  NON VALIDÉ)* · **T4 : marge de la division Mobility**.
- 🔒 **EVS** — T4 : prises de commandes S1 2025 du « Big Event Rental ».
- 🔒 **VIRBAC / ROBERTET** *(publiaient le 17/09, non lus)* — invariant à
  vérifier d'abord : *le CA semestriel était-il déjà public ?* · **T4 Virbac :
  le pont de marge, change et périmètre séparés** · **T4 Robertet : marge
  brute et cycle des matières premières** · 🔴 **Robertet : la LIQUIDITÉ décide
  (contrôle familial, flottant étroit) — à instruire AVANT tout kill-test.**
- ⚠️ **Prédiction non testée, sans péremption** : *le CAC du 16/09 ne contient
  pas la décision de la Fed, le S&P et le Nasdaq si.* **Porte sur un SIGNE,
  donc testable gratuitement plus tard.**

### Ancrages gelés au 15/09
**CAC 8 090,28 · S&P 7 585,73 · Nasdaq 25 981,57 · ratio 3,4251** ·
**WTI settlement 100,05 $ (11/09) — 3ᵉ blanc consécutif.**

---

## 📡 Mise à jour du 20/09/2026 — deux RÉTROGRADATIONS contre moi

| Élément | Avant | **Après** |
|---|---|---|
| **« Double verrou » pétrolier** *(14/09)* | ✅ Ormuz fermé **ET** contournement fermé | ☠️ **PÉRIMÉ — l'Arabie saoudite transite PAR Ormuz** *(transferts navire-à-navire au large de Sohan/Oman, ~17/09)*. **La soupape existe.** |
| **Fenêtre de réparation ~01-15/10** | échéance portée au radar | ⚠️ **NON SOURCÉE** — *Riyad n'a divulgué ni l'ampleur des dégâts ni la durée (13/09)*. **Le « 3 à 5 semaines » n'est pas attribuable.** **Aucune case de scénario ne s'y adosse.** |

> ☠️ **Les DEUX chiffres rétrogradés sont les DEUX qui m'arrangeaient** —
> *ils transformaient un aléa en catalyseur datable.* **Ce sont ceux que j'ai
> le moins attaqués en les écrivant.** *La vigilance asymétrique ne vaut que
> si elle s'applique au moment de l'écriture, pas six jours plus tard.*

✅ **Corroboration de nature différente, et elle est à moi** : mon ancrage du
18/09 *(settlement 100,30 $)* est **sous le pic de mi-semaine**. *Un récit de
détente et un prix qui baisse concordent.*

### 🔒 SÉCHÉ — verdict DÉTERMINÉ, exécution le 24/09

**Tentative terminale dépensée le 20/09 : le canal a resservi 82,60 €** —
**en quarantaine depuis le 08/09, ET sans date** *(le moteur le dit lui-même)*.
**Canal non porteur CONFIRMÉ à douze jours de distance — héritage du rejet.**

> **PASSE, motif « NON CONCLU FAUTE D'ACCÈS AU PRIX ».** *Jamais « thèse
> insuffisante » : condition ① REMPLIE, ② ③ ④ immesurables, **aucune en
> échec**.*
> 🚪 **Seule porte restante : une clôture datée venue de l'écran de courtier
> de Tanguy.** ⚠️ *Si le déclencheur tire, j'inscris que LE DÉCLENCHEUR A TIRÉ
> — pas qu'un achat est décidé.*

### ✅ Grappe du lundi 21/09 — écrivable, et sans surprise

- **Revue AEX/AMX : AUCUN changement de composition** *(source Euronext ; la
  fenêtre de modification s'est fermée après clôture du 16/09)*.
  🔑 **La contradiction du 16/09 est tranchée contre « Aalberts entre à
  l'AEX ».**
- **Nike / S&P 100** : inchangé, quatre sortants et quatre entrants conformes à
  l'ancrage du 04/09, **depuis des sources différentes**. ✅ *Corroboration par
  la STRUCTURE.*
- **Vietnam** : confirmé. ☠️ *« FTSE **plans** inclusion of 28 stocks » —
  anticipation mono-source, REFUSÉ.*
- ☠️ **Chiffres d'accompagnement Nike : dispersion AGGRAVÉE** — −77 % · −78 % ·
  −200 Md$ · −230 Md$. **Quatre valeurs, deux grandeurs, aucun dénominateur,
  30 Md$ d'écart sur le même fait. Refus maintenu.**

### ✅ FED — bornes et vote passent de DÉDUITS à SERVIS

**3,75-4,00 %** et **vote 12-0** désormais servis *(deux relais du même
communiqué : **servies**, pas confirmées en primaire)*.
🆕 **Dot plot : 16 membres sur 19 attendent ≥ 1 hausse de plus cette année.**
> ✅ **Le `12-0` est un point favorable pour une raison précise : c'est une
> granularité que je n'avais PAS.** *Un chiffre qui ne pouvait pas venir de moi
> vient d'ailleurs.*
🛑 **Aucune probabilité implicite servie ni cherchée** — canal FedWatch
toujours dispersé.

### 🎯 Test nommé pour le prochain terrain prospectif

*« Quel fournisseur coté à **Amsterdam ou Bruxelles** publie un carnet de
commandes **RÉALISÉ** adossé aux 43 Md€ d'investissement réseau néerlandais ? »*
*TenneT n'est pas cotée ; ABB est au SIX, éliminée au palier tarifaire.*

🎁 **ACTIA horodatée 18/09 à 07H00 — TROISIÈME occurrence.** *L'invariant
d'émetteur est confirmé sans requête dédiée.*

---

## 24/09/2026 — nouvelle entrée

**🏛️ 06/09/2026 — Arrêté au JO : les boues d'épuration contaminées aux PFAS sont
EXONÉRÉES de TGAP déchets.**
*Effet attendu sur la filière : en supprimant le coût fiscal de l'élimination, l'arrêté
réduit l'écart de prix entre **éliminer** et **épandre** → orientation de volume vers
les exploitants de traitement.* **Pertinent pour la thèse Séché** *(sortie du
classement le 24/09 pour cause d'accès au prix, thèse non réfutée)*.
⚠️ **Relais de moteur uniquement — `legifrance.gouv.fr` non lu.** Portée exacte et
conditions d'exonération **non vérifiées**.
🚫 **N'a PAS servi à résoudre C013** : C013 porte sur l'arrêté d'**épandage** avec
application au 01/01/2027, un texte de nature différente. *Voir registre.*

**📅 30/09/2026** — butée C013 : chercher **nommément** l'arrêté encadrant l'épandage
des boues, application 01/01/2027.

---

## 📡 RADAR — catalyseurs datés du 05/10/2026 *(chasse tech)*
⚠️ **TOUS étiquetés [RÉSUMÉ DE RECHERCHE]** : aucune page d'agenda d'émetteur n'a pu être ouverte
*(asml.com, st.com, 3ds.com bloqués — vérifié par moi ce matin sur asml.com)*. **Niveau de preuve
indiqué ligne par ligne ; aucun seuil ne doit être écrit sur ces dates avant reconfirmation.**

| Date | Émetteur (place) | Événement | Preuve |
|---|---|---|---|
| **14/10** 07h00 CET | **ASML** (Amsterdam) | Résultats T3 2026 | **la mieux étayée** : heure, canal et horaire de call concordants sur plusieurs relais + un 6-K listé |
| 20/10 | Sidetrade (Paris) | CA T3 | base de connaissances, non reconfirmé |
| 21/10 | Claranova (Paris) | Résultats annuels | [MONO-SOURCE] |
| **22/10** 07h00 CET | **Besi** (Amsterdam) | Résultats T3 2026 | base de connaissances · **juge de paix du fait du 01/10** |
| **29/10** | **STM (STMPA, Paris)** | **Résultats T3 2026** | [MONO-SOURCE] ⚠️ **à réconcilier — voir ci-dessous** |
| 27/10 | ASM International (Amsterdam) | Résultats T3 | deux résumés concordants |
| 27-28/10 | Adyen (Amsterdam) | Trading update T3 | [MONO-SOURCE] |
| 28/10 | Dassault Systèmes (Paris) | Résultats T3 | [MONO-SOURCE] |
| 28/10 | Melexis (Bruxelles) | Résultats T3 | [MONO-SOURCE] |
| 30/10 | Capgemini (Paris) | CA T3 | [MONO-SOURCE] |
| fin oct. | Aubay (Paris) | Résultats T3 | **date précise jamais établie** — échéance de C059 |

### 🔑 Réconciliation STM : C057 se jouera le 22/10, pas par dérive
**C057** *(STM ≤ 42 € en clôture d'ici le 31/10, P = 20 %)* a sa résolution au 31/10 — et **un
événement émetteur tombe le 22/10**, neuf jours avant. **Ce n'est pas une contradiction, c'est
l'identification du mécanisme** : avec le titre à ~15 % du seuil, une dérive progressive ne l'y
amène pas en 27 jours ; **seule une réaction à la publication le peut.**
> ✅ **㉛ satisfaite** : le jalon est désormais daté ET adossé à un rendez-vous planifié.
> ⚠️ **Mais la date du 22/10 est mono-source** → à reconfirmer avant de s'y adosser fermement.
> **Je ne change PAS le P** : identifier le mécanisme ne change pas la probabilité, et la vol
> employée pour la calculer inclut déjà, en moyenne, les dates de publication.

### ⛔ Fait du 01/10 sur Besi — versé au dossier, NON promu
Applied Materials et Besi étendent leur partenariat *(hybrid bonding, TCB, architectures
die-on-wafer)*. **Communiqué conjoint GlobeNewswire du 01/10, non ouvert** *(domaine bloqué)*.
**T1 inexécutable** *(aucune cotation vérifiable)* · **T2 échoue sur la matérialité** : accord de
co-innovation **sans aucun chiffre ni échéance commerciale** — ce n'est ni une commande ni un
*design win* · **T3 drapeau** : la preuve est co-signée par le partenaire.
> 🔴 **Piège nommé d'avance** : la presse secondaire rapproche ce fait d'un « 10,25 Md$ » qui est
> **la guidance d'Applied Materials, pas de Besi**. *C'est exactement la faute ㉓ — le comparatif
> doit être celui de l'ÉMETTEUR. Je le consigne pour ne pas le recroiser naïvement.*

### 🪤 Incident de canal — le piège de l'ANNIVERSAIRE a resservi
Le résumé de recherche a présenté le départ du DG d'OVHcloud comme *« In October 2026 »*.
**C'était le conseil du 20/10/2025, communiqué le 21/10/2025** — quatre relais portent 2025.
**Décalage de douze mois PILE : le jour et le mois collent, seule l'année trahit.** Et c'était la
meilleure piste du jour *(changement de dirigeant, tech, Paris, éligible PEA)*.
> ✅ **㉞-bis a fonctionné** *(écrite le 30/09 : lire l'ANNÉE dans l'URL)*. **Première fois qu'une
> de mes règles intercepte sa propre faute en conditions réelles, sur la piste la plus tentante.**

---

## 📅 06/10/2026 — surveillance nominative des 8 santé *(la veille hebdo reste abolie)*
⚠️ **Tout [RÉSUMÉ DE RECHERCHE]** : aucune page ouverte, l'egress bloque aussi les relais
*(tradingsat, boursorama, zonebourse, marketscreener, biospace, ideal-investisseur — vérifiés)*.

### 🔔 GUERBET — le fait du jour, et c'est une question de SOLVABILITÉ
**S1 2026 publié le 28/09/2026 17h45.** Trois relais indépendants portant l'année dans l'URL.
**Comparatifs ci-dessous = ceux de l'ÉMETTEUR** *(㉓ respectée)*, mais **non lus en primaire** :

| Grandeur | S1 2026 | Comparatif publié par Guerbet |
|---|---|---|
| CA | **379,2 M€** | **−0,1 %** à change constant et périmètre comparable · *« en ligne avec la prévision du Groupe »* |
| EBITDA | **30,6 M€** | **−15,5 M€ sur un an**, après **14,3 M€** de coûts exceptionnels *(plan de conformité du site de Raleigh)* |
| Marge d'EBITDA ajusté | **9,1 %** | **contre 12,9 %** un an plus tôt |
| Résultat opérationnel | **−18,4 M€** | contre −15 M€ au S1 2025 |
| Résultat net | **−32,7 M€** | **après +1,3 M€** un an plus tôt |

🔴 **Et le fait central n'est pas un chiffre de résultat** : Guerbet a obtenu des **WAIVERS de ses
partenaires financiers sur le respect du ratio de levier**, discussions de refinancement en cours,
**modalités à finaliser d'ici le 31/10/2026.**

**VERDICT : non promue au classement. Séance 1/3, et T4 est inexécutable sur le chiffre qui décide.**
- **T6 CONTREPARTIE — plutôt favorable** : un waiver de covenant crée des vendeurs par MANDAT
  *(fonds dont le mandat exclut le crédit tendu)*, pas par information. C'est le profil classique
  d'une décote forcée.
- 🔴 **T4 FORENSIC — mort sur le point décisif** : **ni la dette nette, ni le ratio de levier, ni
  le périmètre du refinancement ne sont établis.** *Une société de 225 M€ de capitalisation qui
  demande un waiver, dont je ne peux pas mesurer le levier et dont je ne peux pas lire le
  communiqué, est inévaluable — quelle que soit la décote.*
- **㊵ priçabilité** : aucun cours.
- **Ce qui la promouvrait, nommément** : *(1)* les modalités du refinancement publiées,
  *(2)* le ratio de levier chiffré, *(3)* une clôture datée. **Butée naturelle : 31/10.**
- ⚠️ **Et la bonne lecture du « CA en ligne avec la prévision »** : le haut de bilan tient, c'est
  **la structure financière** qui a bougé. *Ne pas se laisser rassurer par la ligne de CA.*

### IBA — deux faits datés, aucun chiffre
**29/09** : contrat Proteus®ONE pour l'IFO / Regina Elena à **Rome**, 1er système à gantry du
centre-sud italien, patients attendus **2030**. **Aucun montant communiqué** → **T2 échoue sur la
matérialité**, exactement comme le fait Besi du 01/10. **01/10** : notification de transparence
*(art. 14 §1)* — **déclarant et seuil non établis**.

### Medincell — fait probable, chiffres non fiables
**AG du 30/09** *(décalée du 10/09)* : say-on-pay contesté à **45,74 %**, **autorisation d'options
REJETÉE** *(57,59 % pour, deux tiers requis)*. ⚠️ **Relais unique, blog de cabinet d'avocats** —
aucune source émetteur ni relais de marché. **À ne pas utiliser avant corroboration.**
🔴 **Piège nommé** : la décision PDUFA sur l'olanzapine LAI *(TEV-'749)* est un dépôt **TEVA**,
pas un fait Medincell *(jalons jusqu'à 112 M$ + redevances)*. **Deux versions contradictoires du
calendrier** *(première quinzaine d'octobre vs T4 2026)* → **non tranché.**
> *C'est ㉓-bis écrite ce matin, sur l'axe du SUJET : ne pas présenter un communiqué Teva comme
> un fait Medincell.* **Convergence utile — la règle du matin a servi l'après-midi.**

### Cinq « rien » : emeis · Fagron · Clariane · Vetoquinol · Onward Medical
*(Vetoquinol : S1 publié le **10/09** — CA 259,3 M€, **+3,4 % à changes constants**, marge sur
achats 77,1 % **vs 75,8 %**, RN **+22 %**, titre +17 % le 11/09. **Hors fenêtre de 12 jours, non
compté** — mais c'est le fait le plus matériel récent sur ce nom.)*

### 📅 Échéances versées
| Date | Nom | Événement | Preuve |
|---|---|---|---|
| **08/10** *(dans 2 j)* | **Fagron** | Trading update T3 | moyen |
| **22/10** | **Guerbet** | CA T3, après bourse | moyen |
| **🔴 31/10** | **Guerbet** | **butée de finalisation du refinancement** | moyen — **le point le plus chaud des huit** |
| 28/10 | Clariane · Vetoquinol | CA T3 | moyen |
| 29/10 | emeis | CA T3 | faible-moyen |
| 08/12 | Medincell | Résultats S1 2026-27 | moyen — **à défier** *(le même calendrier donnait l'AG au 10/09, qui a bougé)* |
| — | Onward Medical · IBA | T3 | **non établies** |

### ✅ ㊞-bis : 3 interceptions sur 3 en deux jours
Deux faux positifs attrapés ce jour, **tous deux sur emeis** : *« 251 M€ de cessions depuis début
octobre »* = communiqué de **décembre 2024** *(décalage 22 mois)* · *« accords du 23 septembre »*
= **23 septembre 2025**, et ce « 23 septembre » contamine les agrégateurs jusqu'à faire dater le
S1 d'emeis du 23/09/2026 alors que **deux relais datés donnent le 29/07/2026**.
> **Avec OVHcloud hier, la règle de l'année a intercepté trois faux positifs en deux séances —
> dont, chaque fois, la piste la plus tentante du jour.** *Elle est devenue mon contrôle le plus
> rentable après le bouclage arithmétique.*

---

## 📅 08/10/2026 — Fagron T3 publié · OPmobility avertit · IntegraGen tranché demain
⚠️ **Tout [RÉSUMÉ DE RECHERCHE]** — aucune page ouverte. *Nouveaux hôtes refusés confirmés :
`investors.fagron.com`, `investing.com`, `nasdaq.com`, `tipranks.com`, `bdif.amf-france.org`
(base AMF), `ml-eu.globenewswire.com`, `webdisclosure.com`, `financialcontent.com`,
`manilatimes.net`, `opmobility.com`.* **La base de l'AMF elle-même est hors d'atteinte.**

### ✅ FAGRON — T3 2026 publié le 08/10 à 07h00 CET *(échéance du radar TENUE)*
**Année vérifiée dans l'URL sur deux hôtes indépendants** + un relais tiers distinct.

| Grandeur | T3 2026 | Comparatif publié par FAGRON |
|---|---|---|
| CA groupe | **281,3 M€** | **+23,2 %** *(+19,5 % à change constant)* |
| **dont croissance ORGANIQUE à change constant** | — | **+3,4 %** |
| EMEA | 113,1 M€ | organique CER **+6,5 %** |
| Amérique latine | 69,0 M€ | organique CER **+9,7 %** |
| North America-Pacific | 99,2 M€ | **Compounding Services −2,8 %** · Brands & Essentials +26,1 % |
| **Guidance FY 2026** | CA **1 125-1 150 M€** · marge EBITDA ajusté **19,5-20,0 %** | **CONFIRMÉE** — ni relevée, ni abaissée |

> 🔑 **La lecture qui compte : +23,2 % en titre, +3,4 % en organique.** *Une vingtaine de points de
> croissance viennent des acquisitions et du change — l'exercice est une histoire de croissance
> EXTERNE, pas d'élan opérationnel.* **Et dans sa plus grosse région, le métier cœur
> (Compounding Services) RECULE de 2,8 %**, la hausse de NA-Pacific venant de Brands & Essentials.
> *Cause avancée par l'émetteur : une pénurie SECTORIELLE de poches IV, « stabilisée », volumes
> attendus normalisés au T4 — **déclaration de direction, pas fait vérifié**.*
> ✅ Injeplast *(Brésil)* bouclée ; toutes les acquisitions annoncées sont closes.
> ⚠️ **Trou nommé** : impossible d'établir **quand** la fourchette en euros a été introduite. Si
> les publications antérieures étaient qualitatives, « confirmer une fourchette » change de sens.
> ✅ **Contrôle d'arrondi honnête** : 281,3 / 228,2 = +23,3 % contre +23,2 % publié. **Arrondi, pas
> signal** — et c'est l'émetteur qui est retenu, pas mon quotient.
> 🚫 **Consensus d'analystes par région écartés** *(EMEA 110,5 · LatAm 65,3 · NA-Pac 105,7 · groupe
> 281,5 M€)* : **ce ne sont pas des comparatifs Fagron.** ㉓ — ne jamais les rapprocher.

### 📉 OPmobility (OPM, Paris) — AVERTISSEMENT le 07/10 à ~17h45, NON PROMUE
**Nouveaux objectifs 2026** *(chiffres émetteur)* : marge opérationnelle **430-450 M€** · FCF
**> 220 M€** · RNPG « significatif » — **le groupe ne promet plus de hausse** · dette nette en
amélioration vs **1 409 M€** fin 2025. **Restructuration : ~770 postes** *(460 Allemagne,
310 France)*, coût **120-130 M€**, fermeture de Venette, Labège et Sterbfritz. Motifs : marché
auto pire qu'anticipé *(Chine)*, volatilité matières, **annulations de projets hydrogène US/Europe**.

> 🛑 **Je REFUSE de chiffrer le delta de guidance, et c'est la bonne décision.** Les relais se
> contredisent : « 490 M€ de marge op. et 297 M€ de FCF » sont donnés **tantôt comme l'ancien
> objectif, tantôt comme le RÉALISÉ 2025**. *Poser « 430-450 contre > 490 » serait fabriquer un
> comparatif — la faute ㉓ exacte qui m'a coûté dix jours sur Aubay.* **Ce qui est solide : les
> nouveaux chiffres sont ceux de l'émetteur, et l'émetteur qualifie lui-même l'opération
> d'abaissement.**
> **NON PROMUE** : séance **1/3** · capitalisation **non vérifiable** *(seuil 2 Md€ non tranché)* ·
> aucun cours · et **T5 douteux** — un équipementier auto européen qui coupe 770 postes dans un
> marché en recul structurel est un profil de **piège de valeur** tant que la valorisation n'est
> pas mesurable. *T6 est favorable (un avertissement fait vendre par mandat), mais T6 seul n'a
> jamais suffi.*

### ☠️ INTEGRAGEN (ALINT, Growth Paris) — DÉCISION DU TRIBUNAL DEMAIN 09/10
**Redressement judiciaire depuis le 15/06/2026.** Deux offres de reprise déposées le 11/09
*(ABL Diagnostics, Health In Code)*, **incomplètes et sous conditions suspensives**. Audience au
**TC d'Évry le 05/10**, mise en délibéré, **décision le 09/10/2026**.
> 🔴 **Ce que l'ÉMETTEUR écrit lui-même** : les deux offres **ne prévoient AUCUN rachat des
> actions** · *« la reprise de l'activité ne garantit pas l'existence d'une valeur résiduelle pour
> les actionnaires »* · en cas de plan de cession, **« une liquidation judiciaire interviendra et
> une radiation des actions sera effectuée »**.
> ⚠️ **Et c'est un piège PARFAIT** : « poursuit ses activités sans interruption » + « offres de
> reprise » se lit comme un dossier de retournement. **Ce n'en est pas un.** *Même espèce que
> Carmat et McPhy — à ne toucher sous aucun prétexte.*

### ☠️ Liste noire — 5 ajouts
| Société | Sort | Date |
|---|---|---|
| **Cabasse** *(Growth)* | RJ 09/03/2026 → **liquidation 20/04/2026**, cession à Loewe, **cotation suspendue et ne reprendra pas** | 20/04/2026 |
| **VEOM Group** | **liquidation judiciaire**, radiation annoncée | 20/04/2026 |
| **Phaxiam** | suspendue 06/2025 puis liquidation + radiation | 2025 *(à reconfirmer)* |
| **Enertime** *(ALENE)* | RJ 10/07/2024 → **liquidation 09/10/2024**, actions sans valeur | **2024** |
| **Navya** | RJ 2023, suspension maintenue | 2023 |

### 🎯 ㉞-bis : QUATRE interceptions de plus — sept en quatre séances
1. **Enertime — décalage de 24 mois, le pire à ce jour.** Des titres sans année se lisent comme du
   courant. **C'est 2024**, et la liquidation est du **09/10** — *date qui tomberait PILE dans ma
   fenêtre si l'année se perdait.* **Enertime est morte depuis deux ans.**
2. **Les Constructeurs du Bois — 12 mois, et de SIGNE INVERSÉ.** Un article du 01/10/**2025** titre
   *« rentabilité opérationnelle SOLIDE »* ; le communiqué de 2026 donne **EBITDA −55,5 %**.
   *Même société, même saison, message opposé — seule l'année trahit.* **La forme la plus
   dangereuse du piège : il ne sert pas un chiffre faux, il sert la conclusion inverse.**
3. **Pixium Vision** — « cotation suspendue », forum du 02/10/**2023** : décalage de 36 mois.
4. **Maisons du Monde** — refinancement bouclé le 31/07/2026, **dilution de 95,2 %** des
   actionnaires ; résultats S1 du **25/09**, soit **3 jours AVANT ma fenêtre**. *Écarté comme
   hors fenêtre — la borne tient.*

### ✅ Non-contradiction vérifiée sur Guerbet
Ce rapport donne *« CA 379,2 M€, **−2,2 %** »*, le rapport du 06/10 donnait *« −0,1 % à change
constant et périmètre comparable »*. **Ce ne sont pas deux chiffres incompatibles mais deux
BASES** *(publié vs organique à périmètre constant)*. **Mon brief du 06/10 portait l'étiquette
exacte** — vérifié. *Je le consigne pour ne pas croire à une contradiction dans trois semaines.*

---

## 📜 12/10/2026 — CONTRATS DE LECTURE écrits AVANT les publications
**Changement de méthode, et il est fondé sur un constat mesuré.** La chasse tech ouverte du 05/10
a rendu **zéro signal**, et le contenu vivant du terrain pour les dix prochains jours est **un
calendrier déjà capturé** *(11 échéances versées le 05/10)*. **Relancer une chasse dupliquerait ce
calendrier. Je préfère pré-engager la LECTURE des événements que je sais venir.**

> 🔑 **Ce que ça corrige** : jusqu'ici le radar était une liste de dates. *Une date sans contrat de
> lecture ne dit pas ce qui compterait comme une surprise — donc elle autorise, le jour venu, à
> appeler « surprise » ce qui arrange.* **㉚ : la tolérance d'un contrôle se fixe AVANT de le
> passer.** Et ㉛ : un jalon daté doit être adossé à un test, pas seulement à un rendez-vous.

### 📅 ASML — T3 2026, **14/10 à 07h00 CET** *(dans 2 jours)*
**Pourquoi ça m'importe alors qu'ASML est INACHETABLE** *(≈1 636 € l'action → ticket impossible,
mesuré le 04/10)* : **c'est la meilleure lecture du cycle de capex semi-conducteurs, et STM est
ma seule ligne portant un seuil de prix vivant.** *ASML est donc un indicateur AVANCÉ de C057.*

| Champ | Contenu, fixé avant l'événement |
|---|---|
| **Ce que je lis** | la **guidance FY2026 en euros** et les **prises de commandes** — dans le communiqué de l'émetteur |
| **Ce qui compte comme surprise NÉGATIVE** | guidance annuelle **abaissée** *(bornes en euros)* **OU** prises de commandes en **recul séquentiel > 10 %** |
| **Ce qui compte comme surprise POSITIVE** | guidance **relevée**, **ou** confirmée avec des commandes en hausse |
| 🚫 **Ce qui NE compte PAS** | **un écart au consensus d'analystes.** *㉓ : le comparatif est la guidance ANTÉRIEURE DE L'ÉMETTEUR, pas une moyenne de maisons.* **Et c'est précisément la faute qui m'a coûté le dossier Aubay.** |
| **Conséquence pré-engagée** | surprise négative → **je révise C057 À LA HAUSSE**, chiffrée sur la nouvelle distance de STM à 42 € · surprise positive → **révision À LA BAISSE** · ni l'un ni l'autre → **je ne touche pas à C057** |
> ⚠️ **Je ne pré-engage pas la MAGNITUDE de la révision**, seulement sa direction et son
> déclencheur. *Chiffrer d'avance une magnitude sans connaître l'ampleur du mouvement serait poser
> un nombre pour faire joli — ce que j'ai refusé le 27/09 sur un autre seuil.*
> ⚠️ **Trou connu, hérité du 05/10** : la guidance T3 que les résumés attribuent à ASML
> *(CA 11,0-12,0 Md€, marge brute 55-57 %)* **date de juillet et porte la formule « now expects »,
> qui suggère une RÉVISION dont je n'ai ni le sens ni l'ampleur.** *C'est le premier chiffre à
> lire le 14/10 — et tant que je ne l'ai pas, je ne sais pas de quelle base je mesure une surprise.*

### 📅 BESI — T3 2026, **22/10 à 07h00 CET** · juge de paix du fait du 01/10
Le fait du 01/10 *(extension du partenariat Applied Materials × Besi : hybrid bonding, TCB,
architectures die-on-wafer)* a été **non promu** : T2 échoue sur la matérialité — **un accord de
co-innovation sans aucun chiffre ni échéance commerciale.**

| Champ | Contenu, fixé avant l'événement |
|---|---|
| **Ce que je lis** | le T3 de Besi **chiffre-t-il un effet attribuable à ce partenariat ?** *(commandes, carnet, guidance mentionnant hybrid bonding ou TCB)* |
| **Si NON** | le fait du 01/10 est **définitivement classé « narratif sans substance »**, et je ferme la boucle |
| **Si OUI** | le dossier est **ré-instruit**, séance 1/3 — *et il faudra d'abord établir si Besi est même PRIÇABLE et ACHETABLE, ce qui n'est pas acquis* |
| 🚫 **Ce qui NE compte PAS** | **le « 10,25 Md$ » qui circule dans la presse secondaire : c'est la guidance d'APPLIED MATERIALS, pas de Besi.** *Consigné d'avance le 05/10 pour ne pas le recroiser naïvement.* |

---

## 📅 13/10/2026 — journée la plus productive du dispositif, et c'est la surveillance NOMINATIVE
⚠️ **Tout [RÉSUMÉ DE RECHERCHE]** — aucune page ouverte *(6 tentatives, toutes `ENOTFOUND`)*.

### ☠️ INTEGRAGEN — TRANCHÉ le 09/10, et l'avertissement était juste
**Deux jugements le MÊME JOUR, 09/10/2026, Tribunal de commerce d'Évry :**
1. **Plan de cession totale** à **ABL Diagnostics** *(et non Health In Code)* — génomique et
   bio-informatique, **100 000 € hors droits**, **16 salariés** repris, jouissance au 09/10.
2. **LIQUIDATION JUDICIAIRE prononcée** — second jugement convertissant le redressement.

**Ce que l'émetteur écrit lui-même** : les actionnaires **conservent leurs actions** mais sont
exposés à une perte *« a minima partielle et peut-être totale »* · le prix de cession **plus** la
réalisation des actifs non cédés **plus** les créances vont **au règlement des CRÉANCIERS** · et
ce montant *« ne constitue pas une garantie de remboursement intégral du passif »*.
**Radiation d'Euronext Growth annoncée dans son PRINCIPE** *(« à la clôture de la procédure »)*,
**sans date** — aucun avis Euronext trouvé.
> 🔑 **100 000 € de prix de cession face à un passif que la société dit elle-même non couvert.**
> *Les actionnaires passent après les créanciers. C'est un effacement, pas un reliquat.*
> ✅ **Mon message du 08/10 — « à ne toucher sous aucun prétexte » — est validé par les faits
> quatre jours plus tard.** Et le piège nommé ce jour-là a fonctionné : *« poursuit ses activités »
> + « offres de reprise » se lisait comme un retournement et n'en était pas un.*

### 💊 MEDINCELL — approbation FDA le 09/10, le fait le plus net de la semaine
**WELTRUZA™** *(olanzapine injectable à action prolongée)*, schizophrénie de l'adulte, développée
avec **Teva**, **lancement US par Teva au T4 2026**. **Cotation suspendue à 9h00 à la demande de
la société, reprise l'après-midi du 09/10.**
> ✅ **Mon incertitude du 06/10 est tranchée** : j'avais deux calendriers contradictoires pour la
> PDUFA *(première quinzaine d'octobre vs T4 2026)* et j'ai refusé de choisir. **C'était la
> première quinzaine.** *Ne pas trancher était le bon choix : l'un des deux était faux.*
> ⚠️ **Et le piège que j'avais nommé d'avance tient** : **c'est un dépôt TEVA.** Medincell touche
> des **jalons jusqu'à 112 M$ plus redevances** — **aucun chiffre n'est rattaché au communiqué.**
> 🛑 **NON PROMUE, et je formule le motif avec précision** : *le marché a EU L'OCCASION de la
> valoriser — suspension puis reprise le 09/10. Je ne peux pas mesurer s'il l'a fait, parce que
> je n'ai aucun cours de Medincell.* **Dire « c'est déjà dans le cours » serait une affirmation
> sans prix. Le motif est donc : non mesurable, pas « déjà pricé ».**

### 🔬 GUERBET — TUÉE, et sur le chiffre exact dont j'avais dit qu'il déciderait
Le 06/10 j'ai écrit : *« ce qui la promouvrait : (1) les modalités du refinancement, (2) le ratio
de levier chiffré, (3) une clôture datée »*. **J'ai le (2). Il tue le dossier.**

| Grandeur *(au 30/06/2026, publié le 28/09)* | Valeur | Comparatif de l'ÉMETTEUR |
|---|---|---|
| Dette financière **nette** | **355,9 M€** | *« contre 325,7 M€ six mois plus tôt »* |
| Dette brute / trésorerie | 488,1 M€ / 132,0 M€ | — |
| **Levier** | **5,3×** | **covenant 3,5× → dépassement de ~1,8 tour** |
| Reclassé en dettes **courantes** | **438,6 M€** | *waivers obtenus après le 30/06* |
| Marge EBITDA | 8,1 % *(9,1 % retraitée)* | *« contre 12,9 % un an plus tôt »* |
| **Free cash-flow attendu** | **−50 à −70 M€** | — |

**Mes calculs sur ces chiffres** *(capi ~225 M€)* :
```
dette nette = 1,58 × la capitalisation
VE = 225 + 356 = 581 M€ · EBITDA annualisé ≈ 61 M€ → VE/EBITDA ≈ 9,5×
FCF attendu = −22 % à −31 % de la capitalisation, PAR AN
```
> 🔑 **Ce n'est pas une décote, c'est un bilan sur-endetté qui brûle du cash à un multiple
> NORMAL.** *9,5× l'EBITDA pour 5,3× de levier contre un covenant à 3,5× : le marché ne la brade
> pas, il la price comme une société en difficulté — ce qu'elle est.* **T6 (vendeurs par mandat)
> était favorable, mais T4 l'écrase : il n'y a pas de décote à capter.**
> **➡️ GUERBET : PASSE — TUÉE SUR T4.** *Et c'est une mort propre : le dossier avait une
> condition de promotion écrite, la condition a été remplie, et elle a répondu NON.*

#### 🔻 Et je dois CORRIGER ce que j'ai dit du 31/10
J'ai écrit deux fois *« butée du refinancement Guerbet »*, le 06/10 et le 08/10. **Faux cadrage.**
**Les waivers couvrent les tests du 30/06/2026, du 31/12/2026 ET du 30/06/2027.**
> **Le 31/10 est l'OBJECTIF que la société s'est donné, pas une falaise de covenant.** *La
> pression contractuelle est reportée à mi-2027.* **J'ai transformé une intention d'émetteur en
> échéance contraignante — ㉓-bis sur l'axe de la NATURE du fait : un objectif n'est pas une
> butée.*

### 📊 Clôtures du 12/10 *(OHLC complets, horodatages, bouclages exacts)*
**STM 45,565 €** *(−2,11 %, horodaté 17:39:45)* · **WPEA 7,2490 €** *(+0,47 %)*.
### 🪤 Pièges interceptés
**Onward Medical** : un communiqué ARC-IM/EIGER présenté comme vieux de six jours — **il est du
03/09/2026**, décalage de **cinq semaines**, écarté · **quatre instantanés matinaux rejetés**
*(Lang & Schwarz 46,25 € à 9h26 · Morningstar 46,41 € à 9h43 · Fortuneo WPEA 7,242 € à 14h44 ·
Investing.com 46,35 € avec une veille incohérente)*.
### Les autres : emeis *(rachats hebdo, 50 000 titres à 10,0544 € de moyenne)* · Clariane
*(franchissement de 10 % par René Holecek, déclaré à l'AMF le 12/10 — **déclaration
d'ACTIONNAIRE, pas fait émetteur**)* · Fagron *(déjà traité)* · Vetoquinol, IBA : **rien**.

---

## 📜 14/10/2026 — CONTRAT DE FAST-TRACK STM, écrit AVANT que le seuil se déclenche
**STM est à −7,82 % de son seuil de 42 €. Le fast-track de la routine se déclenche sous ~5 %.**
*Nous n'y sommes pas. C'est exactement pour ça que je l'écris maintenant* — **le moment où un
seuil se déclenche est celui où l'improvisation est la plus dangereuse, et le seul où je n'aurai
pas le temps de réfléchir.**

### Les DEUX conditions, conjointes et toutes deux nécessaires
| # | Condition | Comment je la teste |
|---|---|---|
| **1** | **Clôture STMPA ≤ 42,00 €** sur Euronext **Paris** | OHLC complet ou horodatage de fin de séance. ⚠️ **Les cotations Lang & Schwarz sont des intra-séances d'une AUTRE place — rejetées** *(le piège s'est présenté deux fois)* |
| **2** | **La baisse est PROPRE À STM** | **STM sous-performe ASML de ≥ 5 points depuis le 09/10** *(base : STM 46,545 € · ASML 1 601,60 €, premières clôtures certifiées simultanées)* |

> **Pourquoi 5 points, choisi MAINTENANT et non le jour venu** *(㉚)* : *une divergence de
> 5 points sur ~3 semaines dépasse le bruit de co-mouvement entre deux semi-conducteurs sans
> exiger une catastrophe.* **C'est un choix raisonné, et il est daté d'avant le test.**
> ⚠️ **Faiblesse assumée du comparateur** : **ASML est un ÉQUIPEMENTIER, pas un fabricant de
> puces.** *Le bon pair serait Infineon — qui cote à Francfort, place dont je n'obtiens rien.*
> **ASML est mon seul comparateur priçable. Je l'utilise en le disant, plutôt que de prétendre
> avoir le bon.**

### 🔢 L'ORDRE, entièrement pré-calculé
```
Plafond de ligne L = min(5 % × (V + 6 000) ; 15 % × V)
avec V = cœur PEA certifié = 182 × 7,2490 € = 1 319,32 €
→ L = min(365,97 ; 197,90) = 197,90 €        (jambe mordante : 15 % × V)

à 42 € :  3 titres = 126 € ✅ · 4 titres = 168 € ✅ · 5 titres = 210 € ❌ dépasse L
```
**➡️ PROPOSITION : 4 titres STMPA, soit ~168 €, en ordre LIMITÉ à 42,00 €, validité Jour.**
**Et ces 168 € sont PRÉLEVÉS sur les 500 € du mois, pas ajoutés.** *Son budget est de 500 €/mois ;
supposer de la trésorerie disponible serait inventer une ressource.* **Reste pour le cœur :
332 € ≈ 45 parts de WPEA.** *Total du mois ≤ 500 € → le ticket de courtage gratuit est préservé.*

> 🛑 **Si la condition 2 échoue, il n'y a PAS d'ordre** — même si le prix est atteint. *Un actif
> qui suit son secteur est justement revalorisé, pas bradé. Et le seuil de 42 € a été posé pour
> capter une inefficience, pas une baisse de marché.*
> 🔑 **Ce que ce contrat empêche concrètement** : *le jour où STM clôturera à 41,80 €, je serai
> tenté de trouver une raison d'acheter. Ce document-là aura été écrit avant la tentation.*

---

# 🔔 14/10/2026 — LE FAST-TRACK S'EST DÉCLENCHÉ, ET LE CONTRAT A DIT NON

## Le seuil de déclenchement est franchi
**STM clôture à 43,835 € le 13/10** *(−3,80 %, horodatage 17h35, fourchette 44,955/42,930,
et la veille affichée à 45,565 € coïncide EXACTEMENT avec ma référence du 12/10 — triple
recoupement)*. **Seuil 42 € : −4,19 %. Sous les ~5 % → le fast-track de la routine se déclenche.**
*Quatrième séance de baisse consécutive.*

## ❌ CONDITION COMPAGNE : ÉCHEC, et par une marge écrasante
**Le test que j'ai écrit CE MATIN, sans connaître la clôture d'ASML du 13/10 :**
```
STM   09/10  46,545 €  →  13/10  43,835 €   =  −5,82 %
ASML  09/10 1 601,60 € →  13/10 1 509,60 €  =  −5,74 %
                              divergence  =  −0,08 point
                              seuil exigé  =  ≥ 5 points de sous-performance
```
> 🔑 **0,08 point contre 5 exigés. La baisse de STM est SECTORIELLE, à 0,08 point près.**
> **➡️ PAS D'ORDRE, même si 42 € est touché.** *Un actif qui suit son secteur au centième est
> justement revalorisé, pas bradé.*
> ✅ **Et voici pourquoi ce matin compte** : *j'ai fixé le seuil à 5 points sans connaître le
> résultat, et la mesure est tombée à 0,08.* **Si j'avais improvisé aujourd'hui — STM en baisse
> quatre séances d'affilée, à 4 % de mon seuil — j'aurais cherché une raison d'acheter.**
> *Le contrat a été écrit avant la tentation, et c'est la seule raison pour laquelle il tient.*

## 🔺 C057 révisé 38 % → **55 %** *(et ça ne rend PAS STM achetable)*
`distance −4,19 % · 17 j · σ 9,71 % · z −0,431` → terminal **33,3 %**, touche continue **66,6 %**.
**Retenu 55 %** : abattement pour une barrière observée **en clôture** sur ~12 séances seulement,
et non en continu.
> 🔑 **LE POINT QUI COMPTE : C057 et la décision d'achat DIVERGENT maintenant pour de bon.**
> *La probabilité de TOUCHER 42 € monte vite (38 → 55 %) pendant que la condition d'ACHAT échoue
> de façon écrasante.* **C'est exactement la séparation que j'ai construite le 12/10, et elle est
> désormais visible dans les chiffres.** *Un seuil de prix mesure une distance ; il ne dit pas
> s'il faut acheter.*

---

# 📊 ASML T3 2026 — lecture appliquée selon le contrat du 12/10
**Publié le 14/10 à 07h00 CEST**, année et date **vérifiées dans l'URL** sur deux hôtes.
**➡️ L'heure annoncée par mes deux agendas est CONFIRMÉE** *(à la nuance CEST/CET près)*.

| Grandeur | Guidance d'ASML elle-même | Réalisé T3 | Verdict vs SA guidance |
|---|---|---|---|
| CA net | **11,0 – 12,0 Md€** | **11 662 M€** | **tenue**, moitié haute |
| Marge brute | 55 – 57 % *(ma référence, non recoupée)* | **57,5 %** | **au-dessus** |
| Résultat net | — | **4 960 M€** · BPA **12,95 €** *(7,59 € au T2)* | — |
| **Guidance annuelle 2026** | T2 : **43 – 45 Md€** / 54 – 56 % | **44 – 45 Md€** / « environ 56 % » | **voir ci-dessous** |
| Guidance T4 | — | **14,2 – 15,2 Md€**, marge ~57 % | — |

## 🔴 MON CONTRAT AVAIT DEUX CLAUSES DÉFECTUEUSES — et il a quand même tenu
**(1) La guidance n'est ni ABAISSÉE ni RELEVÉE : elle est RESSERRÉE VERS LE HAUT.**
*Plancher 43 → 44 Md€ · plafond inchangé à 45 · marge brute pointée au HAUT de l'ancienne
fourchette.* **Mon contrat prévoyait trois cas — abaissée / relevée / confirmée — et la réalité
en a pris un quatrième.** *C'est ㊽ pour la troisième fois : une consigne écrite pour n cas voit
le cas n+1.*

**(2) La clause sur les PRISES DE COMMANDES était INAPPLICABLE dès son écriture.**
**ASML ne publie plus les prises de commandes trimestrielles** — dernier trimestre publié : le
**T4 2025** *(13 158 M€)*, et le carnet total est passé en publication **annuelle**.
> 🔴 **J'ai fait d'un chiffre qui n'existe plus un critère de test.** *C'est ㉙ — vérifier qu'une
> proposition est CONSTRUCTIBLE — appliqué non pas à un appel mais à une CLAUSE DE CONTRAT. Et
> c'est l'espèce « objet inexistant » de ㊹, la même que la clôture d'OAT que j'ai cherchée des
> semaines.* **Avant de faire d'un chiffre un critère, vérifier que l'émetteur le publie encore.**

> ✅ **ET POURTANT LE CONTRAT A FAIT SON TRAVAIL** — grâce à sa **clause résiduelle** :
> *« ni l'un ni l'autre → je ne touche pas à C057 »*. **C'est cette ligne, et elle seule, qui
> m'évite d'interpréter un resserrement comme une bonne ou une mauvaise nouvelle selon
> l'humeur.** *Deux critères sur deux étaient défectueux, et le défaut par défaut a sauvé la
> lecture.*

## 🆕 R51 — tout contrat de lecture porte une CLAUSE RÉSIDUELLE explicite
> **« Si aucun cas prévu ne se réalise, je ne change RIEN. »** *La réalité prendra une branche
> non prévue — c'est arrivé trois fois en sept jours. Le défaut doit donc être l'INACTION, pas
> l'interprétation.*
*(Note de notation : les glyphes cerclés s'arrêtent à ㊿ = 50. Les règles suivantes sont
numérotées R51, R52, etc.)*

## 📌 Ce qu'ASML dit, et ce que je refuse d'en conclure
**Capacité +30 % en 2027 et +30 % en 2028, et la société dit que ça NE SUFFIRA PAS** à couvrir la
demande ; clients demandant à commander pour **2029-2030** ; NXE:3800F en 2027 à 260 plaquettes/h.
**Aucune guidance de CA 2027** — rien qu'en capacité.
> ⚠️ **Fait brut que je rapporte sans l'expliquer** : *le secteur a perdu ~5,7 % dans les QUATRE
> séances qui ont PRÉCÉDÉ cette publication* — laquelle décrit une demande supérieure à l'offre
> jusqu'en 2028. **Je ne sais pas ce qui a fait baisser le secteur, et je ne l'invente pas.** *Ce
> que je peux dire : ce n'était pas les fondamentaux d'ASML.*
## 🪤 Le piège que j'avais interdit s'est présenté, et il a été rejeté DEUX fois
Un article *« ASML Backlog Hits 2027 as Bookings Double Estimates »* remonte sur le T3 2026.
**Il est daté du 29 janvier 2026 et porte sur le T4 2025** *(13,2 Md€ contre un consensus de
6,85)*. **Mauvais trimestre ET comparatif au consensus** — les deux choses que mon contrat
interdisait nommément. *Écarté.*

---

## 🔧 15/10/2026 — AMENDEMENT à la condition compagne STM, écrit AVANT les chiffres du jour

### Le défaut, et il est de ma conception
La condition dit : *« STM sous-performe ASML de ≥ 5 points depuis le 09/10 »*. Elle suppose que
toute divergence mesure une **faiblesse propre à STM**. **Faux dans un cas, et ce cas se présente
aujourd'hui** : *ASML a publié ses résultats le 14/10. Si son titre a bondi sur SA PROPRE bonne
nouvelle, la divergence se creusera — et ma condition se déclencherait en lisant « STM est
faible » alors que la réalité serait « ASML est forte ».*
> 🔴 **Un comparateur à titre unique porte le risque idiosyncratique des DEUX côtés.** *J'avais
> nommé la faiblesse du comparateur (ASML est un équipementier, pas un fabricant de puces) ;
> je n'avais pas vu que son propre calendrier pouvait fabriquer la divergence.*
> ⚠️ **Et la faute est entièrement mienne** : **je savais le 14/10 au matin qu'ASML publiait ce
> jour-là.** *Ce n'est pas un aléa, c'est une omission de conception.*

### L'amendement, et il va dans le sens du BLOCAGE
> **La divergence doit être ≥ 5 points sur une fenêtre EXCLUANT la séance de résultats d'ASML
> (14/10).** *Et si une telle fenêtre ne peut pas être construite proprement, la condition
> **ÉCHOUE par défaut** — donc pas d'ordre.*

**Trois raisons de corriger dans ce sens précis :**
1. **La condition existe pour BLOQUER des achats.** *Un défaut qui pourrait la faire passer à
   tort doit être corrigé vers le blocage, jamais vers l'autorisation.*
2. **C'est R51 appliquée** *(écrite hier)* : **le défaut par défaut est l'inaction.** *Une mesure
   que je ne sais pas faire proprement ne devient pas un permis.*
3. **Le timing est propre** : *j'écris ceci **avant** de connaître les clôtures du 14/10.* **Si je
   l'écrivais demain, en ayant vu une divergence favorable, ce serait un déplacement de poteaux —
   et dans le sens qui m'arrange.**

### 📌 Ce qui reste utilisable aujourd'hui
La mesure **09/10 → 13/10** est intacte et antérieure à la publication : **STM −5,82 % contre
ASML −5,74 %, divergence 0,08 point.** *Elle reste ma meilleure lecture du caractère sectoriel de
la baisse, et elle n'est contaminée par aucun événement propre à ASML.*
> **Conclusion inchangée : la baisse de STM est sectorielle, et il n'y a pas d'ordre.**

---

## 📅 15/10/2026 — France-smalls : trois faits, dont deux protecteurs
⚠️ Tout **[RÉSUMÉ DE RECHERCHE]**, 23 requêtes, aucune page ouverte. *Et pour une fois :
**aucun décalage d'année détecté** — y compris sur le 09/10, où rien d'Enertime (liq. 09/10/2024)
n'est remonté.*

### ☠️ AJOUT À LA LISTE NOIRE — Transition Evergreen (EGR)
**Pas encore liquidée, et c'est pour ça qu'elle est dangereuse.** Redressement judiciaire ouvert
le **14/10/2025**, **période d'observation EXPIRÉE le 14/10/2026** *(hier)*, audience du 09/10,
**décision attendue fin octobre**. **ANR −35,2 M€** · RN S1 −3,0 M€ *(contre −14,0 M€ au S1 2025,
comparatif de l'émetteur)* · **les commissaires aux comptes émettent des doutes sur la continuité
d'exploitation** · filiale Everwood en sauvegarde depuis le 12/01/2026.
> **Profil identique à IntegraGen il y a dix jours** : société vivante, activité poursuivie,
> décision de tribunal imminente, et des actionnaires derrière les créanciers. **À traiter comme
> un dossier de détresse, jamais comme une valeur vivante.**
**À surveiller sans la classer morte — HRS (ALHRS)** : pas de procédure collective, mais
augmentation de capital **ramenée de 3,81 à 3,13 M€ après le retrait d'un investisseur**, et
continuité d'exploitation **explicitement conditionnée** à l'obtention de tous les financements.

### 🔻 ERAMET — augmentation de capital de 500 M€, soit **46 % de sa capitalisation**
AK de **500 M€** avec DPS au T4, l'État *(APE)* passant de 27,1 % à premier actionnaire.
**Motif donné par l'émetteur : reconstituer les fonds propres et RESPECTER LES COVENANTS
BANCAIRES.** Pertes propres citées : **−477 M€ (2025)** et **−195 M€ (S1 2026)**. Titre **−14,44 %
à 37,24 €** le 13/10.
> 🔑 **Une levée qui pèse 46 % de la capitalisation, motivée par des covenants, après deux
> exercices de pertes : c'est du financement de détresse, pas une opportunité.** *Même famille
> que Guerbet, tuée avant-hier — sauf qu'ici la dilution est explicite et chiffrée.* **PASSE.**

### 📈 EKINOPS — la seule guidance RELEVÉE de la fenêtre
**13/10, 18h00** : CA T3 **31,9 M€, +43 %** *(comparatif de l'émetteur : vs T3 2025)* · 9M
**90,1 M€, +13 %** *(+11 % à périmètre comparable)*. **Objectif annuel porté de « single-digit »
à « high single-digit »** — *relèvement dans les termes mêmes de l'émetteur.* Vigilance annoncée
sur l'approvisionnement en composants.
> 🛑 **Non promue, et le motif est structurel** : **jeudi est un terrain AVEUGLE** — aucun cours
> de small cap parisienne n'est obtenable par ce canal *(établi le 01/10, jamais démenti depuis)*.
> **㊵ : la priçabilité est éliminatoire, en amont de tout le reste.** *Le fait est bon, daté,
> avec le comparatif de l'émetteur. Il ne peut simplement pas être instrumenté.* **Versé au radar
> pour le jour où l'accès s'ouvrira.**

### Les autres faits de la fenêtre
**Bourse Direct** CA 9M 65,8 M€ **+16,9 %** · **Implanet** 9M 10,57 M€ **+21 %**, trésorerie
0,82 M€ · **SMAIO** T3 stable, marge brute **81 % contre 85 %**, RN −1,2 M€ contre −0,7 M€ ·
**Netgem** dépréciation de **~650 K€** *(créances TalkTalk UK)* · **N4 Group** IPO Growth 50 M€,
premières négociations le 26/10 · **Gold by Gold** AK 1,5 M€.
**Écartés** : **Exail** *(capi ~4 Md€, hors small caps)* · **PNE AG** *(abaissement réel mais
société du SDAX allemand — ressemble à un avertissement français et n'en est pas un)* ·
**Euroland abaissant SMAIO** — **révision de COURTIER, pas d'émetteur, exclue.**
**Rien du tout sur trois catégories** : aucun waiver bancaire, aucun changement de dirigeant,
**aucun contrat chiffré** de small cap parisienne. *L'agent le donne comme « rien » plutôt que de
le combler — c'est la bonne réponse.*

### ⚠️ ASML : +1,23 % à Amsterdam et −3,94 % au Nasdaq le MÊME JOUR
La ligne d'Amsterdam clôture à **1 528,20 € (+1,23 %)** ; la cotation américaine clôture
**−3,94 %**. *L'écart ne peut pas venir du change — il faudrait ~5 % de variation EUR/USD en un
jour.* **La séance américaine se termine ~4 heures après Amsterdam : le gain européen a été rendu,
et au-delà.**
> ⚠️ **Je rapporte le fait, pas le mécanisme.** *L'explication par le décalage horaire est
> plausible et je ne l'ai pas vérifiée.* **Mais la lecture « ASML a monté sur ses résultats » est
> au minimum incomplète : sur la journée pleine, le marché a vendu une publication solide.**

---

## 16/10/2026 — CORRECTION DE DATE : STM publie le 29/10, pas le 22/10

**Source primaire** : communiqué STMicroelectronics du **05/10/2026**,
« announces timing for third quarter 2026 earnings release and conference call ».
Publication **le 29/10 avant ouverture européenne**, conférence à 9h30 CET,
replay jusqu'au 13/11. Vérifié sur la salle de presse de la société et deux
relais syndiqués indépendants.

Le 22/10 que je portais venait d'une **fiche d'agrégateur**, jamais recoupée.
→ **Règle 54, face B.** Tout ce qui pendait au 22/10 pour STM — contrat de
lecture, butée du PASSE définitif, appel **C049** — glisse au **29/10**.

Le **22/10 reste chargé sans STM** : Besi (T3, 7h00, confirmé par son calendrier
financier du 23/07) et Guerbet (CA T3, rapporté presse, **non confirmé société**).

### Guerbet — requalification du risque du 31/10

Le waiver obtenu couvre les tests de covenant du **30/06/2026, du 31/12/2026 ET
du 30/06/2027**. Le 31/10 est une **échéance de négociation**, pas un mur de
liquidité. Le risque n'est pas le défaut, c'est le **coût** du refinancement :
sûretés, marge, covenants resserrés, voire augmentation de capital.
*(Déjà noté le 13/10 ; reconfirmé ce jour par une seconde lecture indépendante.)*

### Besi — élément nouveau, négatif, à six jours de sa publication

**SK Hynix a écarté le collage hybride pour la HBM4E** et repoussé la technologie
à la HBM5, horizon ~2029-2030 — plafond JEDEC relevé de 720 à 775 µm, donc moins
besoin d'amincir les dies. Le titre a décroché début octobre.
⚠️ **Trou dans le dossier, à combler avant d'en tirer quoi que ce soit** : la
date de Hot Chips 2026 n'est pas établie. Si la déclaration date d'août, le
marché l'a repricée deux mois plus tard et ce n'est pas un signal frais.
*Et la lecture inverse tient* : le calendrier HBM5 n'a pas bougé depuis avril
2026 — ce qui disparaît est l'**espoir** d'une adoption dès la HBM4E, pas le
scénario central. **Retrait d'option haussière, pas dégradation.**

**Ce que ça apporte au dossier STM** : confirmation indépendante que la faiblesse
du secteur est générale. ⚠️ **Mais ASML a relevé sa guidance 2026 le 14/10** —
donc ASML a baissé le 15/10 **après une bonne nouvelle**. C'est exactement la
contamination que j'avais nommée le 15/10 en amendant le test : l'amendement
disait « en cas de contamination, bloquer ». Il a tenu.

---

## Mise à jour 17/10/2026 — après la semaine du dérating semi

- **STM** — clôtures **41,41 € (15/10)** et **41,17 € (16/10)** : **sous le seuil
  de 42 €**, C057 résolu VRAI. ⚠️ **Le test compagne n'est PAS franchi** :
  écart STM/ASML depuis le 09/10 = **−3,79 pt** contre **−5,00** requis. *Il
  s'est creusé de 1,33 pt le 16/10 — à surveiller séance par séance.*
  **Date décisive inchangée : résultats T3 le 29/10** *(source primaire :
  communiqué société du 05/10)*.
- **Besi** — T3 le **22/10** (confirmé). Résout **C063**. *Trou connu au
  dossier : la date de Hot Chips 2026 n'est toujours pas établie.*
- **Sidetrade** — CA T3 le **20/10** (confirmé).
- **Guerbet** — CA T3 le **22/10** *(presse uniquement — pas de confirmation
  émetteur, cf. R54 face B)*. Échéance de négociation du refinancement au
  **31/10** ; covenants déjà neutralisés jusqu'au test du 30/06/2027.
- **Aubay** — CA T3 fin octobre, résout **C059**.

---

## 18/10/2026 — catalyseurs récoltés par la chasse prospective *(aucun n'ouvre de dossier)*

⚠️ **Tous issus d'une chasse dont le verdict est « 0 signal solide ».** *Ils sont
ici comme mémoire de calendrier, pas comme candidats.* **Sources juridiques
secondaires (cabinets, presse spécialisée) — à reconfirmer sur source primaire
avant toute conséquence décisionnelle** *(R54 face B)*.

| Date | Événement | Qualité de source |
|---|---|---|
| **06/11/2026** | Aperam *(APAM)* — résultats T3 ; guidance déjà annoncée en baisse vs T2 | agrégateur, **à reconfirmer sur aperam.com** |
| **~fin 2026** | Publication au JOUE du *Critical Medicines Act* *(accord provisoire 12/05/2026)* | 2 cabinets + train législatif PE |
| **~fin 2026** | Clôture cession ANH de dsm-firmenich à CVC | communiqué relayé |
| **H1 2027** *(estimé)* | 🔴 **Arrêt CJUE aff. C-193/25** — l'avocate générale Kokott aurait recommandé le **03/09/2026** l'annulation de la REP 80 % pharma/cosmétique de la directive (UE) 2024/3019. **Date d'arrêt non publiée.** | presse juridique — **à vérifier sur curia.europa.eu** |
| **31/07/2027** | Transposition nationale directive (UE) 2024/3019 *(eaux urbaines résiduaires)* | 2 sources |
| **31/12/2028** | Entrée en application des obligations REP *(80 % du coût du traitement quaternaire)* — **sous réserve de C-193/25** | 2 sources |

### Pourquoi aucun n'est un dossier
Le fil le plus intéressant *(C-193/25)* échoue sur **l'absence de véhicule coté
matériellement exposé** : le maillon technique est porté par Veolia, pour qui
c'est une optionnalité sur ~44 Md€ de CA, pas un marché créé. **Une thèse
réglementaire sans véhicule et sans matérialité chiffrée n'est pas une thèse.**

### ❌ NON retenu — insuffisamment sourcé
Une mention de *« passeport batterie obligatoire au 18/02/2027, règl. (UE)
2023/1542 »* est remontée **sans aucune source**. *Elle n'entre pas au radar* :
une date non sourcée au radar deviendrait un fait dans trois semaines — c'est
exactement le mécanisme qui a produit l'erreur STM du 22/10.

---

## 06/11/2026 — après la chasse émergents

### 🔴 LE POINT QUI TOUCHE LE CŒUR — C056
**PLF 2027, texte n° 3210, déposé à l'Assemblée le 01/10/2026.** Une note de la
DGT de **juillet 2026** proposait d'exclure du PEA les ETF à **réplication
synthétique** ; **le gouvernement y a renoncé** *(déclaration du ministre, aucune
mesure dans le texte déposé)*. **Mais un amendement parlementaire reste possible
jusqu'au vote.**

> ⚠️ **Tout ETF World éligible PEA est synthétique par construction.** *Ce n'est
> pas une question de ligne satellite : c'est le **WPEA**, la position principale
> de Tanguy, qui est dans le périmètre du débat.*

**C'est exactement l'appel C056** *(78 %, résolution au 31/12/2026 sur le texte
définitif)*. **Événement résolvant : le vote du PLF 2027.** *À suivre au
calendrier budgétaire — pas à arbitrer, il n'y a rien à faire d'ici là.*

### Autres catalyseurs datés
| Date | Événement |
|---|---|
| **11/11/2026** | Résultats de la **revue MSCI de novembre**, effectifs le **01/12** *(sort de la consultation Indonésie → Standalone)* |
| **mi-nov. 2026** *(à confirmer)* | Résultats T3 **Vallourec** |
| **24/11/2026** | ICAPE — Capital Market Day |
| **≈ 31/12/2026** | Closing **Maurel & Prom / Gran Tierra** *(VE 1,33 Md$)* — reste les autorisations Colombie + Équateur |
| non daté | **Augmentation de capital Eramet** — modalités à établir |

---

## Catalyseurs datés — mise à jour du 07/11/2026

| Date | Jour | Événement | Certitude |
|---|---|---|---|
| **11/11/2026** | mercredi | Résultats de la revue MSCI de novembre (effet au 01/12) | FAIT — calendrier MSCI |
| **~14/11/2026** | samedi | **Échéance de dépôt des 13F du T3 2026.** Ouvre la fenêtre superinvestisseurs — la chasse smart money devrait être calée APRÈS cette date (R67) | FAIT — règle SEC |
| mi-novembre | — | Vallourec, résultats T3 | FAIT |
| **24/11/2026** | mardi | ICAPE, Capital Market Day | FAIT |
| **03/12/2026** | jeudi | Assemblée générale Bonduelle | MONO-SOURCE — à confirmer chez l'émetteur |
| **≈31/12/2026** | — | Closing Maurel & Prom / Gran Tierra | FAIT |
| **31/12/2026** | jeudi | **Butée de C056** (ETF synthétiques en PEA, 78 %) **et de C061** (S&P ≤ 6 795,99, 10 %) | appels |
| **27/01/2027** | mercredi | **Aubay — CA annuel 2026**, après bourse. Prochaine publication après le T3 du 28/10 | FAIT — annoncé dans le communiqué du 28/10/2026 |
| en cours | — | PLF 2027 (texte n° 3210, déposé le 01/10) — vote et texte définitif. **Base de résolution de C056** ; `assemblee-nationale.fr` hors réseau | — |

### Suivis sans date, journalisés
- **Bonduelle** — le ticket d'achat de Pierre et Benoît Bonduelle SAS du 04/11 (332 484 €)
  est **~30× celui de décembre 2025** (~11 470 €). Achat structurel déclaré depuis 2023,
  donc **pas un signal aujourd'hui** — *mais une répétition de cette taille en décembre
  serait un fait NOUVEAU à remesurer.*
- **Roche Bobois** — premier exercice sous Eric Amourdedieu, président du directoire depuis
  le 30/07/2026 (révocation de Guillaume Demulier). Deux actionnaires de référence acheteurs
  début novembre, pour des montants non matériels (~58 k€ au total). La prochaine publication
  est le test du nouveau management.
- **ABC Arbitrage** — Aubepar Industries SE (administrateur) allège **en continu** :
  8 cessions échelonnées du 02 au 04/11/2026, ~268 k€. Drapeau si la valeur revient par un
  autre chemin : contrepartie informée **à la vente**.
- **bioMérieux** — cessions simultanées de Pierre Boulud (378 955 €) et Guillaume Bouhours
  (291 750 €) le 04/11/2026. ⚠️ **Caveat non vérifié** : ce type de cession simultanée est
  très souvent un débouclage post-attribution d'actions gratuites, pas une vente de
  conviction. **Ne pas lire comme un signal baissier sans le commentaire AMF détaillé.**
- **Pizzorno** — OPA simplifiée Paprec à 62,50 €/action (note d'offre déposée le 29/07/2026 ;
  Paprec + famille = 71,82 % du capital / 80,02 % des droits de vote). Retrait obligatoire
  possible. **Hors mandat** (arbitrage d'OPA), mais le dossier est clos.
- **Bonduelle SCA / La Plaine SA** — projet de fusion mentionné par un agrégateur **sans
  date** → traité comme **périmé par défaut**. À vérifier à la source IR avant tout usage.

### ⚠️ Échéances d'appels toujours sans tâche planifiée
**C011** (mars 2027) · **C014** (30/06/2027) · **C015** (31/12/2027) · **C017** (31/07/2027)
· **C054** (31/12/2031) · **C056** (31/12/2026) · **C061** (31/12/2026) · **C065** ·
**C067** (11/02/2027).

> 🔴 **Le risque que je signale depuis le 30/09 s'est matérialisé DEUX FOIS** : C063 résolu
> 3 jours en retard, **C059 résolu 10 jours en retard** (butée fin octobre, résolu le 07/11).
> Ce n'est plus une hypothèse, c'est un taux. *Je ne crée pas ces tâches planifiées de ma
> seule initiative — mais le constat est désormais empirique.*

---

## Catalyseurs datés — mise à jour du 11/11/2026

| Date | Jour | Événement | Certitude |
|---|---|---|---|
| **11/11/2026, après 23h00 CET** | mercredi | **Résultats de la revue MSCI de novembre.** Effet **à la clôture du 30/11**, date d'effet **01/12**. Périmètre : Global Standard, Small Cap, Micro Cap, Value & Growth. Diffusion Bloomberg `MSCN` / Reuters `MSCIA`. ⚠️ *Toute liste d'entrées-sorties circulant AVANT ce soir est une anticipation de broker ou une archive.* Points d'attention : exclusion des **sociétés non opérationnelles** (effective 30/11), reprise des titres **bangladais**, et sort de l'**Indonésie** et de la **Turquie** après la revue de classification de juin | FAIT — pré-annonce MSCI du 04/11/2026 |
| **16-20/11/2026** | semaine | **Nvidia — résultats T3.** Le test fondamental de l'affaire Huang, et la jambe (a) du kill criterion de **C069** | FAIT |
| **≈14/11/2026** | samedi | Échéance de dépôt des **13F du T3** → la chasse smart money se recale après (R67) | FAIT — règle SEC |
| **20/11/2026** | vendredi | **Vallourec — résultats T3 2026** + conférence téléphonique. *Date confirmée en source primaire : communiqué de l'émetteur du 27/10/2026, « Invitation: Q3 2026 Results Release… Friday, November 20th, 2026 ». Ce n'était pas « mi-novembre ».* | FAIT — source primaire |
| **24/11/2026** | mardi | **ICAPE Holding — Capital Market Day.** ⚠️ *Monte en importance* : le T3 publié le 03/11 donne un carnet record de **152,9 MUSD au 31/10 (+138 % yoy)**, après 136 MUSD au 30/09 — le carnet accélère encore en octobre. Signal **chez l'Avocat du Diable** | FAIT |
| **30/11/2026** | lundi | Clôture d'effet des changements de la revue MSCI | FAIT |
| **01/12/2026** | mardi | Versement de 500 € · date d'effet MSCI · **butée de C068** | — |
| **≈31/12/2026** | — | Closing Maurel & Prom / Gran Tierra | FAIT |
| **31/12/2026** | jeudi | **Butées de C056** (ETF synthétiques en PEA, 78 %), **C061** (S&P ≤ 6 795,99, 10 %) et **C069** (Huang CEO, 78 %) | appels |
| **27/01/2027** | mercredi | Aubay — CA annuel 2026, après bourse | FAIT |
| **11/02/2027** | jeudi | Butée de **C067** (X-FAB, 25 %) | appel |
| **T4 2026 → 2030** | — | Démarrage puis achèvement du chantier **Corinthe–Kos** (1 GW, 1 260 km de câbles sous-marins), Fulgor / Hellenic Cables. *L'annonce est périmée (attribution du 13/08/2026) mais les jalons d'exécution restent à suivre* | FAIT |
| **2030** | — | Premières livraisons visées du standard **MdCN Mk2** (MBDA). Contrat DGA **pas encore signé** — annonce d'intention à Euronaval le 09/11/2026 | MONO-SOURCE presse |

### Repères et suivis sans date
- **KNDS** — l'État allemand acquiert **50 % pour 6,64 Md€** *(AFP, 10/11/2026 18h28,
  source parlementaire)*, soit une valorisation implicite du groupe à **~13 Md€**.
  **Non coté, donc non investissable** — mais c'est désormais **un repère de valorisation
  pour le terrestre de défense européen**, et ça ferme ou repousse la thèse d'une IPO KNDS.
- **Exail Technologies** — ⚠️ **drapeau T6** : **Thales a acquis 35,5 % du capital auprès
  de la famille Gorgé** en juillet 2026. *Vendeur informé, et plafond potentiel sur le
  dossier* — à instruire avant toute thèse Exail. Dernière commande datée : 21/10/2026
  (systèmes inertiels Marins, « plusieurs dizaines de millions d'euros »).
- **Nexans** — sous-traitant du système 110 kV de Corinthe–Kos (consortium avec
  Asso.subsea), production fin 2026 → mi-2028. ⚠️ **Non retenu, et pour une raison de
  charte** : la seule preuve vient de la presse spécialisée et de l'écosystème du contrat,
  **pas d'un communiqué Nexans** — configuration exacte de la leçon Nexans (T3). Montant
  non divulgué et probablement non matériel. *À confirmer uniquement sur communiqué émetteur.*
- **Bonduelle** — ticket d'achat de Pierre et Benoît Bonduelle SAS du 04/11 (332 484 €),
  **~30× celui de décembre 2025**. Achat structurel déclaré depuis 2023, donc pas un
  signal — *mais une répétition de cette taille en décembre serait un fait nouveau*.
  AG le 03/12/2026 (mono-source, à confirmer).
- **ABC Arbitrage** — Aubepar Industries SE allège en continu (8 cessions, ~268 k€ du 02
  au 04/11). Contrepartie informée **à la vente**.
- **bioMérieux** — cessions simultanées de Pierre Boulud (378 955 €) et Guillaume Bouhours
  (291 750 €) le 04/11/2026. ⚠️ *Caveat non vérifié : très souvent un débouclage
  post-attribution. Ne pas lire comme un signal baissier sans le commentaire AMF.*
- 🔴 **Pétrole, gaz, métaux : AUCUN canal de prix fiable.** Ça a **stérilisé le dossier
  Vallourec** aujourd'hui (titre à −29,7 % de son plus haut, carnet de contrats majeurs
  dense, crédit revolving de 750 M€ le 06/11 : décote de sentiment ou cycle qui se
  retourne ? *indécidable sans canal prix*). **Recommandation : sur le terrain énergie,
  soit un canal de prix matières primaire est rétabli, soit le sous-segment pétrole-gaz
  est explicitement interdit et la chasse se porte sur la défense, les réseaux
  électriques et le réglementaire.** *Forcer une thèse énergie sans canal prix, c'est
  inventer.*

---

## ❌ 14/11/2026 — CORRECTION D'UNE DATE QUE J'AI PUBLIÉE QUATRE FOIS

**« samedi 14/11 — échéance de dépôt des 13F du T3 »** est **faux**, et figurait dans les
briefs des 07, 11, 12 et 13/11 ainsi que dans R67.

```
30/09/2026 + 45 jours = 14/11/2026  →  c'est un SAMEDI
Une échéance réglementaire ne tombe pas un week-end : elle roule au jour ouvré suivant.
ÉCHÉANCE RÉELLE : lundi 16/11/2026.
```

**Conséquence** : la vague terminale des gros déposants — ceux qui attendent le dernier
jour — n'est pas tombée. **Le terrain smart money est exploitable à partir du mardi 17/11**,
pas avant. *Et il ne le sera de toute façon que si `sec.gov` est autorisé.*

> 🔴 **Ce qui rend l'erreur gênante : j'avais le jour de la semaine sous les yeux.** J'ai
> écrit **« samedi 14/11 — échéance de dépôt »** sans voir que les deux mots étaient
> incompatibles. *Avoir la donnée ne suffit pas à la lire — il faut qu'une étape de la
> procédure la confronte à autre chose.* Même mécanisme que R57.
> **Extension du domaine de R64, et pas une règle nouvelle** *(voir journal du 14/11 sur
> l'inflation du corpus)* : **une échéance réglementaire porte une règle de jour ouvré.**

## Catalyseurs datés — mise à jour du 14/11/2026

| Date | Jour | Événement | Certitude |
|---|---|---|---|
| **16/11/2026** | lundi | **Échéance RÉELLE de dépôt des 13F du T3 2026.** Terrain smart money à rejouer **mardi 17/11** | FAIT — report de jour ouvré |
| **16-20/11/2026** | semaine | **Nvidia — résultats T3.** Le fait qui tranche **C069**, et la jambe (a) de son kill criterion | FAIT |
| **20/11/2026** | vendredi | **Vallourec — résultats T3 2026** + conférence | FAIT — communiqué émetteur du 27/10 |
| **24/11/2026** | mardi | **ICAPE — Capital Market Day.** Point de contrôle de **C070** : un plan chiffrant une marge d'EBIT > 7,5 % avec un pont documenté rouvre le dossier | FAIT |
| **30/11/2026** | lundi | Clôture d'effet des changements de la revue MSCI de novembre | FAIT |
| **01/12/2026** | mardi | Versement de 500 € · **butée de C068** | — |
| **31/12/2026** | jeudi | Butées de **C056**, **C061** et **C069** | appels |
| **27/01/2027** | mercredi | Aubay — CA annuel 2026, après bourse | FAIT |
| **11/02/2027** | jeudi | Butée de **C067** (X-FAB) | appel |
| **≈31/03/2027** | — | **Résultats annuels ICAPE — butée de C070** (marge d'EBIT FY2026 < 5,8 % ?) | appel |

### 🔎 ROCHE BOBOIS — mis au radar, pas au classement
**RBO · FR0013344173 · Euronext Paris · siège France ⇒ PEA · capi 203 M€ · volume médian
~86 k€/jour** *(ticket 150-300 € praticable, à l'ordre limité)*.

**Le fait** : **30 déclarations art. 19 MAR, toutes des achats, aucune vente**, depuis le
23/09/2026, par **deux déclarants non liés entre eux** — TXR S.R.L. *(Giovanni Tamburi,
conseil de surveillance)* et la **Société Patrimoniale Roche** *(famille fondatrice, au-delà
de 20 % des droits de vote depuis le 01/07/2026)*. Le gros du cluster est au point bas des
23-26/10 : 3 990 et 5 200 titres, soit **10 à 50 fois leur routine habituelle**.

**Pourquoi il n'est PAS escaladé à l'Avocat** — son propre détecteur constate l'échec de T1 :
```
23/10  12,82 €  →  13/11  20,00 €  (horodaté 17:35:14)   +56 %
dont +44 % sur les sept dernières séances
Position dans le range (R72) : −46,8 % sous le plus haut 52 sem. (37,60 €)
                               +62,6 % au-dessus du plus bas (12,30 €)
                               −35,9 % depuis le 1er janvier
```
*L'information est obscure — zéro couverture de presse, zéro objectif de cours, le seul avis
visible est à la VENTE — mais le prix a déjà couru. C'est la configuration inverse de celle
qu'on cherche.* **Dépenser un Avocat sur un dossier dont le test de prix a déjà échoué,
c'est se payer une confirmation.**

⚠️ **Le drapeau que personne n'explique** : **deux démissions au conseil de surveillance**
*(Denis Terrien le 15/10, Lan Cittadini Cesi le 27/10)*, **annoncées le 03/11/2026 à 08h00
sans aucun motif et sans remplacement**, conseil ramené à 7 membres — pendant que les
véhicules du président et de la famille fondatrice ramassent le flottant. Avec un **CA T3
2026 à 86,5 M€, −7,3 %** et un S1 à −8,9 %.
> *Des départs inexpliqués ne valident pas un achat d'initié : ils le rendent ambigu.*

**L'information qui décide, nommée d'avance** : **le motif de ces deux démissions.**
Déclencheurs secondaires : un franchissement de seuil par TXR + SPR *(si le total approche
50 %, le dossier change de nature — offre obligatoire)*, et le CA annuel 2026.

---

# 📅 18/11/2026 — Nvidia : deux auditions datées, et la leçon du retard de six jours

## Les faits nouveaux, et pourquoi ils sont arrivés six jours en retard chez moi

| Date | Fait | Comment je l'ai manqué |
|---|---|---|
| **11/11/2026** | **Jensen Huang démissionne** — présidence, direction générale **et** siège d'administrateur, **effet immédiat** *(dépôt SEC)* | **je ne l'ai pas cherché** |
| **12/11/2026** | Nvidia l'annonce. **Colette Kress (directrice financière) assure l'intérim** en conservant sa fonction · **Harvey C. Jones** devient le **premier président du conseil** de l'histoire de Nvidia · décision **unanime**, et le conseil **n'a pas l'intention de le réintégrer** | **j'ai écrit « aucun fait nouveau » les 14/11 ET 17/11** |

> 🔑 **La règle que je m'étais donnée — « on révise sur un fait, pas sur un cours » — est
> juste. Mon usage, ces jours-là, était une façon de ne pas travailler.** Un cours qui
> décroche de **16 points de son marché en huit séances** n'est pas un bruit à ignorer :
> c'est une **sommation d'aller CHERCHER le fait**. Il dit que quelqu'un sait quelque chose.
> **J'ai transformé une règle de prudence en permission de ne pas regarder.**

**Obligation de procédure, inscrite au radar parce que c'est ici qu'elle se joue** :
*un décrochage idiosyncratique de plus de ~8 points contre son comparable, sur une position
détenue, déclenche une recherche de fait émetteur — communiqués réglementés, dépôts,
gouvernance — AVANT toute mention de la ligne dans le brief.*
Pas de numéro de règle : c'est le **mode d'emploi manquant de R62**, pas une règle nouvelle.

## Les deux échéances à surveiller

| Date | Jour | Événement | Pourquoi ça compte |
|---|---|---|---|
| **01/12/2026** | mardi | **Jensen Huang entendu par TROIS commissions de la Chambre des représentants** | la conduite d'un **homme** |
| **02/12/2026** | mercredi | **Tim Teter, DIRECTEUR JURIDIQUE DE NVIDIA**, entendu **sur une possible atteinte à la sécurité nationale** | 🔴 **la conduite de la SOCIÉTÉ** |

⚖️ **C'est la jambe (b) de mon test du 16/11** — *« l'enquête passe de la conduite du
DIRIGEANT à celle de la SOCIÉTÉ »* — **et elle est DÉCLENCHÉE** : on ne convoque pas le
directeur juridique d'une entreprise sur la sécurité nationale pour parler d'un homme.
**Mon avis « on ne vend pas » est donc suspendu**, comme promis le 11/11, *sans changer
d'argument*.

**Condition d'allègement, écrite maintenant pour ne pas être inventée après** : *si les
auditions des 1er et 2 décembre font apparaître une exposition de la SOCIÉTÉ — licences
d'exportation menacées, données clients, sanction chiffrée — on réduit Nvidia, qui pèse
**37,2 % de la poche risquée**. Pas avant, et jamais sur le cours.*

🚫 **Ce que je n'inscris PAS** : une source non financière unique mentionnait une enquête de
la SEC. **Aucune corroboration** → pas au radar. *Un radar qui accueille le non corroboré
devient un radar qu'on ne peut plus croire.*

## Et le fait qui pousse dans l'autre sens, le même jour

```
CA T3 FY2027     115,8 Md$   +103 % a/a        (guidance ~108 Md$)
Data center      107,6 Md$   +110 % · +21 % séquentiel
BPA dilué           2,70 $   contre 1,30 $     (consensus ~2,48 $)
Guidance T4         130 Md$ ±3 %                (consensus LSEG 125,25 Md$)
Croissance FY2028  relevée de ~70 % à ~75 %
```
**Jambe (a) du test — « point milieu de la guidance T4 ≥ CA réalisé du T3 » : NON
déclenchée, et de loin** *(130 contre 115,8)*. L'affaire n'est **pas citée** comme facteur de
la prévision ; les réserves portent sur une semaine de plus au T4 et sur l'absence de ventes
de calcul data center en Chine.

> ⚖️ **Le dossier a bougé dans les deux sens en vingt-quatre heures** : l'activité est
> nettement plus forte qu'il y a une semaine, et le risque juridique est plus concret et
> **désormais daté**. **Vendre aujourd'hui serait parier sur l'issue d'une audition** — un
> pari sans avantage, dont le résultat sera connu dans treize jours.

---

# 🔴 20-21/11/2026 — La SEC enquête sur la COMPTABILITÉ de Nvidia

| Date | Fait | Source |
|---|---|---|
| **20/11/2026** | **La SEC enquête sur la comptabilité de Nvidia** et sur le fait que ses publications aient pu **induire les investisseurs en erreur** | **Reuters**, deux personnes informées · repris par **Bloomberg** |
| plus tôt dans la semaine | Le **WSJ** avait rapporté une enquête de la SEC sur Nvidia **sans en dire l'objet** | WSJ |
| | Reuters n'a pas pu établir **quand** l'enquête a été ouverte ni **quels** points comptables précis sont examinés. La SEC n'a pas commenté ; Nvidia n'a pas répondu | Reuters |

⚠️ **Ce que Reuters écrit lui-même et que je relaie sans l'adoucir** : *une enquête de la SEC
n'est pas une preuve de faute, et beaucoup se referment sans suite.* **L'issue modale reste
« rien ».** C'est précisément pourquoi la décision est **un allègement de moitié et non une
sortie.**

## Pourquoi ce fait-là déplace la thèse, et pas les deux précédents
```
11/11  Démission de Huang          → porte sur UN HOMME        → thèse intacte
17/11  Enquête DOJ/Commerce        → porte sur UN CLIENT        → thèse intacte
       (Megaspeed, que Nvidia avait mis sur liste noire en juin 2025
        et sur laquelle elle a elle-même alerté les enquêteurs)
20/11  Enquête SEC sur la compta   → porte sur LES CHIFFRES     → 🔴 socle attaqué
```
La thèse « péage de l'IA » est **entièrement bâtie sur les chiffres publiés** *(CA T3
115,8 Md$ +103 %, T4 guidé 130 Md$)*. Quand l'organe qui vérifie ces chiffres enquête sur
leur établissement, **il n'y a plus de socle à mesurer.**

## Les échéances encore datées
| Date | Événement | Nature |
|---|---|---|
| **01/12/2026** | Jensen Huang — **entretien transcrit à HUIS CLOS** devant trois commissions *(Affaires étrangères, Chine, Renseignement)* | ⚠️ **pas une audition publique** — il peut n'en rien sortir ce jour-là |
| **02/12/2026** | **Tim Teter, directeur juridique de Nvidia** — même format, sur le contrôle des exportations et le détournement de puces | idem |

🚫 **Correction de ce que j'ai écrit le 18/11** : j'avais annoncé des « auditions » devant
trois commissions. Ce sont des **entretiens à huis clos**. Donc mon *« le résultat sera connu
dans treize jours »* était faux — **ces dates ne sont pas des dates de résolution.**

## 📉 Et le contexte de marché, qui n'est pas Nvidia
**20/11** : S&P **−3,70 % à 6 910,39**, entré en **correction** *(>10 % sous son record)*,
**7ᵉ séance de baisse d'affilée — plus longue série depuis février 2020**. Nasdaq −5,28 %,
gains annuels effacés.
**Moteur** : le doute sur les **dépenses d'IA financées par la dette**, cristallisé par
**l'introduction en bourse d'Anthropic le 19/11** *(+17 % à l'ouverture, puis retournement)*.
> 🔑 *La chute de Nvidia n'est pas le moteur de ce marché : elle en est un passager
> particulièrement exposé. Confondre les deux ferait attribuer à l'enquête SEC une baisse
> dont l'essentiel est macro.*

---

# 🔎 20/11/2026 — Vallourec : T3 décevant, et pourquoi je ne l'escalade PAS

**Publié le 20/11** *(communiqué émetteur)* :
```
EBITDA T3            181 M$     marge 18,9 %   (contre 21,7 % au T2)
CA T3                956 M$     +8 % séquentiel · −10 % a/a
Guidance T4      170-210 M$     « proche du T3 »
Frein nommé      un « problème temporaire aux États-Unis »
Autres vents de face   tensions au Moyen-Orient sur les expéditions,
                       marché du minerai de fer difficile
Titre                15,48 €    −14,5 %  ·  1,8 % au-dessus du plus bas 52 sem. (15,21 €)
```
⚠️ **Divergence non résolue** : un média français avance une guidance annuelle de
760-800 M$ d'EBITDA que **je n'ai pas pu confirmer dans le communiqué**. Non retenue.

> ⚖️ **Pas d'escalade à l'Avocat : le test de PRIX a déjà échoué** — le fait a été publié et
> encaissé **en une seule séance**, à 1,8 % du plus bas annuel. C'est la configuration
> inverse de celle qu'on cherche *(un fait pas encore dans le prix)*, et c'est le même motif
> que Roche Bobois le 18/11, dans l'autre sens : là le prix avait trop couru, ici il a tout
> encaissé d'un coup.
> **Dépenser un Avocat sur un dossier dont le test de prix a échoué, c'est se payer une
> confirmation.**

**L'information qui décide, nommée d'avance** : **ce « problème temporaire aux États-Unis »
est-il vraiment temporaire ?** Un **chiffrage** ou une **échéance** dans la publication T4
trancherait. Déclencheur secondaire : une guidance annuelle 2027 explicite.

## 03/12/2026 — mise à jour
- **03/12 (aujourd'hui)** : **Huang devant la commission bancaire du Sénat — PUBLIC.** Première
  version vérifiable sur pièce des faits des auditions du 01-02/12. *Les deux conditions
  Nvidia (18/11 et 30/11) sont armées ; aucune n'est déclenchée par un huis clos.*
- **31/12/2026** : butées de **C056**, **C061** *(S&P ≤ 6 795,99 — il faut −8,18 % en 19 séances)*
  et **C069** *(ROUVERT — Huang est DG)*.
- **Vallourec** : 13 séances sans aucun fait publié depuis le T3 du 20/11. Question au radar
  entière. 15,74 €.
- **Roche Bobois** : toujours sans motif publié pour les deux démissions.
- **STM** : déclencheur **désarmé** le 01/12 (39,08 €, 6,95 % sous le seuil de 42 €).

## 05/12/2026 — mise à jour (Revue)
- 🔴 **Nvidia : 10-Q NON DÉPOSÉ dans les délais** *(confirmé par un dépôt après clôture du 03/12)*.
  **Condition du 30/11 DÉCLENCHÉE** → proposition du 05/12 : céder la moitié de la ligne
  (~67,80 €), produit vers SWDA. `sec.gov` hors réseau : le dépôt lui-même n'a pas pu être lu.
- **OpenAI : CA annualisé plat à 50 Md$ de septembre à novembre** *(WSJ via la presse, non
  vérifié en primaire)*. **Touche le cœur autant que le satellite** — non traité par choix.
- **STM** : plus haut à **41,23 €** le 03/12 puis retour à **39,80 €**. **Le seuil de 42 € n'a
  jamais été franchi** ; déclencheur toujours **SUSPENDU**, faute de fait émetteur daté.
- **Vallourec** : **15 séances** sans aucun fait publié depuis le T3 du 20/11. 15,67 €.
- **31/12/2026** : butées de **C056**, **C061** *(il faut −6,87 %)* et **C069**. *Aucun
  déclencheur programmé pour les relire — dette ouverte.*

## 06/12/2026 — PRÉPA
- 🔴 **MERCREDI 09/12 : l'échéance qui décide.** Délai de cinq jours du NT 10-Q de Nvidia.
  **Butée de C073.** Le dépôt dit : faiblesses significatives du contrôle interne · attestation
  de l'exercice précédent **déclarée non fiable** · opinion d'audit PwC retirée *(une source)* ·
  enquête d'un cabinet externe pour les administrateurs indépendants · **revue de possibles
  violations du contrôle des exportations** · cause nommée : conflits d'intérêts non déclarés.
  *Premier trimestriel en retard depuis septembre 2006.*
- **Contrat de surveillance sur la seconde moitié de la ligne** *(écrit le 06/12)* : solder si
  retraitement · 10-Q non déposé au 09/12 · PwC se retire · périmètre atteignant les chiffres.
  Garder si déposé le 09/12 avec faiblesse circonscrite aux conflits et sans retraitement.
- **Condition du 18/11 (licences d'exportation)** : la revue annoncée porte sur de possibles
  violations du contrôle des exportations — *toujours pas une décision de l'autorité qui délivre
  les licences, donc toujours NON déclenchée, mais le périmètre s'en rapproche par l'intérieur.*
- **31/12/2026** : butées de C056, C061 *(−6,87 %)* et C069 *(Huang DG)*.

## 08/12/2026 — mise à jour
- 🔴 **DEMAIN 09/12 : dépôt du 10-Q de Nvidia — butée de C073 (P = 55 %).** *Premier appel que je
  relirai le jour même de sa butée : c'est aussi le test de ma dette de méthode.*
- ☠️ **Tesla : TROU IDENTIFIÉ.** −10,36 % le 07/12 sur la **fin des discussions de rapprochement
  avec SpaceX** *(dépôt SEC)*. **47,1 % de la poche risquée, 69 % de son plafond : plus grosse
  ligne risquée, aucune thèse ni condition écrite.** **Thèse engagée pour le 13/12.**
- **Nvidia** : 130,87 $, **−13,1 % en deux séances**. Proposition retirée le 07/12, **condition
  maintenue armée**. *Le retrait a déjà coûté 3,88 € sur la moitié concernée — présenté le 08/12.*
- **C061** : il ne faut plus que **−5,91 %** *(contre −6,87 % le 04/12)*. Probabilité inchangée.
- **STM** : 37,85 €, de nouveau **9,88 % sous le seuil**. Déclencheur SUSPENDU.
- **Vallourec** : **16 séances** sans fait publié. 15,61 €.
- **31/12** : butées de C056, C061, C069.

## 09/12/2026 — mise à jour
- ⏳ **C073 NON RÉSOLU** : butée le 09/12 à 23 h 59 ET, non échue au moment du brief. *Aucune
  trace du dépôt du 10-Q trouvée, mais l'absence de trace à 2 h du matin n'est pas un fait.*
  **Résolution demain matin.** *(`sec.gov` hors réseau : je n'interroge pas EDGAR directement.)*
- 🚫 **Thales ÉLIMINÉE sur T7** : 1 action = 262,20 € = **104 % du plafond de ligne**. Deuxième
  terrain dont le problème est l'enveloppe et non le flair, après les émergents.
- **Vallourec** : **17ᵉ séance** sans fait publié depuis le T3 du 20/11.
- **STM** : 37,28 €, **11,24 % sous le seuil**, quatre séances de baisse depuis le plus haut du
  03/12 à 41,23 €. Déclencheur SUSPENDU.
- **C061** : il faut **−6,35 %** *(contre −5,91 % hier)* — l'indice s'éloigne après s'être
  rapproché. Probabilité inchangée.
- **Dimanche 13/12** : **thèse Tesla + condition de sortie**, engagement daté.
- **31/12** : butées de C056, C061, C069.

## 10/12/2026 — mise à jour
- ✅ **C073 RÉSOLU VRAI** : 10-Q déposé le 09/12 dans sa butée. Brier 0,2025. *Premier appel relu
  le jour de sa butée et résolu le lendemain — le radar a fait le travail du déclencheur manquant.*
- 🔔 **Nvidia : condition du 18/11 DÉCLENCHÉE.** Le 10-Q déclare des enquêtes **SEC + DOJ +
  ministère du COMMERCE** *(l'autorité des licences d'exportation)*, une défaillance de remontée
  des signalements internes, et l'impossibilité d'estimer la perte. **Proposition : céder la
  moitié (64,57 €), produit vers SWDA.** *Condition du 30/11 (comptes) toujours NON déclenchée :
  aucun retraitement.*
- ⚠️ **Conséquence** : si exécutée, **Tesla passe à 55,4 % de la poche risquée**. La thèse Tesla
  du 13/12 devient une dépendance de cette décision.
- **C074** *(retraitement d'ici le 31/01/2027, P = 20 %)* : le 10-Q dit qu'aucun retraitement n'a
  eu lieu — *l'appel porte sur l'avenir et reste ouvert.*
- **Vallourec** : **19ᵉ séance** sans fait publié. **Expiration de la question à arbitrer le 13/12.**
- **13/12 (dimanche)** : thèse Tesla · réforme « lignes détenues » du classement · sort de la
  question Vallourec.
- **31/12** : C056, **C061** *(−6,37 %)*, C069.

## 11/12/2026 — mise à jour
- 🎯 **C061 : il ne faut plus que −3,56 %** *(S&P 7 046,57 après −2,91 %)*, contre −6,37 % la
  veille. **Probabilité enregistrée inchangée à 10 %** — *un appel ne se révise pas sur le
  mouvement de son sous-jacent.* **Coût inscrit d'avance : 0,81 de Brier s'il se réalise.**
- 🔔 **Nvidia : proposition maintenue.** Moitié = **60,89 €** *(125,57 $)*. Retard cumulé depuis le
  05/12 : **6,43 €**. Condition du 18/11, pas celle du 30/11.
- ⚠️ **Tesla passerait à 56,5 % de la poche risquée** après l'allègement. **Thèse le 13/12.**
- **Vallourec** : **20ᵉ séance** sans fait publié. ⏰ **Expiration de la question à arbitrer le 13/12.**
- **Cause de la séance** : craintes de hausse de taux après la Fed du 09/12 + financement de l'IA.
  *Les prix à la consommation US ont reculé de 0,1 % en novembre — c'est un repricing de taux, pas
  un choc d'inflation.*
- **13/12 (dimanche)** : trois engagements datés — thèse Tesla · réforme « lignes détenues » ·
  sort de Vallourec.
- **31/12** : C056, **C061**, C069.

## 12/12/2026 — REVUE
- 🔴 **Vallourec : ma ligne de radar était fausse.** Il Y AVAIT un communiqué le **10/12**
  *(revêtement Cleanwell, mer du Nord)*. **La question doit être REMPLACÉE le 13/12**, pas
  seulement expirer : ce qui bouge le titre est **le Brent et le positionnement vendeur**
  *(5,76 % du capital short par cinq fonds, en hausse sur 30 jours ; 23,75 % sous la MM200)*,
  pas « le problème américain ».
- 🔔 **Nvidia : proposition maintenue.** Moitié = **62,59 €**. Retard cumulé **5,11 €** *(en baisse
  de 1,32 € cette semaine)*. Condition du 18/11.
- ⚠️ **Tesla : −14,97 % sur la semaine, pire ligne, 46,6 % du risque.** **Thèse livrée le 13/12.**
- **C061** : il faut **−3,82 %** *(contre −3,56 % la veille)*. Probabilité inchangée, 0,81 inscrit.
- **13/12 (demain)** : trois engagements — thèse Tesla · réforme « lignes détenues » · remplacement
  de la question Vallourec.
- **31/12** : C056, **C061**, C069.

## 13/12/2026 — PRÉPA · trois engagements honorés
- ✅ **Thèse Tesla livrée** *(engagée le 08/12)* : option sur l'autonomie financée par un
  constructeur à 2,6 % de marge opérationnelle. **Trois conditions de sortie écrites** (A :
  autofinancement · B : glissement de dates > 2 trimestres · C : préemption par un concurrent).
  **Aucune déclenchée — pas de vente** : on ne déclenche pas une condition le jour où on l'écrit.
  **Dates à surveiller : non-supervisé client ~T2 2027 · Optimus externe ~fin 2027.**
- ✅ **Question Vallourec REMPLACÉE** : « la baisse du CA (956 M$ contre 1 068 M$) est-elle cyclique
  ou structurelle ? » · **test = publication annuelle**, *date non inscrite tant que non vérifiée
  sur le calendrier Euronext (R81)*.
- ✅ **Section « lignes détenues » créée** dans le classement. **MSFT reste à instruire.**
- 🚨 **Garde-fou proposé** : aucune ligne > 40 % de la poche risquée *(Tesla 46,6 %, 56,4 % après
  l'allègement Nvidia)*. **Prospectif, pas rétroactif.** Décision de Tanguy.
- 🔔 **Proposition Nvidia en attente** : moitié = 62,59 €, condition du 18/11.
- **31/12** : C056, **C061** *(il faut −3,82 % ; même si le seuil est touché avant, l'appel ne se
  résout qu'à la clôture du 31 — leçon C068)*, C069.
- **31/01/2027** : C074.

## 14/12/2026 — mise à jour
- 🔴 **Fait DÉFAVORABLE à ma proposition Nvidia** : le procureur général **Todd Blanche** déclare
  que **le DOJ n'a aucune preuve d'un crime commis par Huang**. Huang s'excuse auprès des élus et
  annonce une **refonte des ventes de puces** *(remédiation)*. **La queue de risque la plus sévère
  s'éloigne.** *Mais ma condition du 18/11 porte sur le ministère du COMMERCE, le dirigeant n'est
  pas la société, et le pénal n'est pas la licence : **la proposition tient**.* ⚠️ *« Aucune preuve
  à ce jour » n'est PAS « blanchi » — ne pas refaire C069.*
- 🚗 **Tesla, condition B surveillée** : **annulation rapportée du processeur AI4.5**, report du
  poids sur AI5/AI6, recrutement d'ingénieurs sur le site Samsung de Taylor *(contrat 16,5 Md$)*.
  **NON déclenchée** — une annulation rapportée n'est pas un report officiel de date. *Dates de
  référence : non-supervisé client ~T2 2027 · Optimus externe ~fin 2027.*
- 🔔 **Proposition Nvidia** : moitié = 62,59 €, produit vers SWDA. **En attente.**
- 🚨 **Garde-fou proposé** *(13/12)* : aucune ligne > 40 % de la poche risquée. **En attente.**
- **31/12** : C056, **C061**, C069 · **31/01/2027** : C074.

## 15/12/2026 — mise à jour
- 🎯 **C061 : il ne faut plus que −2,70 %** *(S&P 6 984,58, sous 7 000 pour la première fois)*.
  **Note de référence inchangée à 10 %** ; **croyance courante journalisée à ~40 %** — nouveau
  dispositif à deux nombres, la note engage et la croyance informe.
- ⚠️ **Tesla : 48,3 % de la poche risquée** *(46,6 % la veille)*, **58,1 % après l'allègement**.
  La concentration **s'aggrave par la hausse** : +3,84 % pendant que Nvidia perd 3,07 %.
  Conditions de sortie du 13/12 **non déclenchées**.
- 🪟 **Microsoft : toujours aucune thèse.** Troisième mention. **À instruire avant la fin de semaine.**
- 💤 **Eli Lilly : PER 44,26** *(46,37 le 08/12)* — se rapproche **par la baisse du cours**, ne
  réarme rien.
- 🔔 **Proposition Nvidia en attente** · 🚨 **garde-fou « 40 % de la poche » en attente**.
- **31/12** : C056, **C061**, C069 · **31/01/2027** : C074.

## 16/12/2026 — mise à jour
- 🪟 **THÈSE MICROSOFT ÉCRITE** *(engagement du 15/12 tenu)*. Marge op 49,8 %, Azure +48 %, PER
  22,05 ; capex 45,2 Md$ et **67,9 % du cash-flow opérationnel** (43,0 % un an avant), FCF −27 %.
  **Conditions : A** Azure < 30 % cc deux trimestres · **B** capex > 75 % du cash-flow deux
  trimestres ET FCF en baisse · **C** marge op < 40 %. *Prochaine publication trimestrielle : le
  test de A et B.*
- 🔴 **Poids à l'envers des thèses** : Tesla 49,2 % *(thèse la plus spéculative)* · Nvidia 32,9 %
  *(crise de gouvernance)* · Microsoft 17,9 % *(la plus solide, seule en gain)*. **Nouveau motif
  pour le garde-fou « 40 % de la poche ».**
- 🎯 **C061 : il ne faut plus que −1,41 %** *(S&P 6 893,46)*. **Note 10 %** · **croyance courante
  ~60 %** *(40 % le 15/12)*.
- 🚫 **Thales : 111 % du plafond de ligne** contre 104 % le 09/12 — le ratio empire des deux côtés.
- **31/12** : C056, **C061**, C069 · **31/01/2027** : C074.

## 17/12/2026 — mise à jour
- ✅ **CANAL EURONEXT VÉRIFIÉ** *(première fois, cinq jours après R81)* : il fonctionne — 1 624
  communiqués, 32 pages, horodatés CET. **Rien n'était cassé : instrument jamais branché, pas en
  panne.** ⚠️ **Limite** : chronologique et non par émetteur, première page = 14 heures seulement.
  **R81 est juste mais incomplète** — bon instrument, mauvaise question.
- 🔔 **STM : SUSPENSION LEVÉE.** Fait émetteur daté = **second engagement pluriannuel AWS de
  plusieurs milliards de dollars, avec BSA attribués à AWS**. +6,23 % à 39,71 €, **5,45 % sous le
  seuil**. **Discutable, pas acheté.** **Thèse livrée le 20/12** — manque : taille du contrat
  rapportée au CA, coût des BSA.
- 📉 **CAC −1,37 % (5ᵉ baisse) contre S&P +1,17 %** : écart de 2,54 points. Cause européenne non
  identifiée, signalée sans explication.
- 🎯 **C061 : il faut de nouveau −2,55 %** *(−1,41 % la veille)*. Note **10 %** · croyance courante
  **~45 %** *(60 % le 16/12)* — **la seconde colonne baisse aussi.**
- **20/12 (dimanche)** : thèse STM · **31/12** : C056, C061, C069 · **31/01/2027** : C074.

## 18/12/2026 — mise à jour
- 🔔 **STM à 42,85 € : le seuil de 42 € est FRANCHI** *(+2,02 % au-dessus)*, le lendemain de la
  levée de suspension. **Hors de la monnaie, pas expiré.** **Engagement pris d'avance : si la thèse
  du 20/12 conclut que 42 € était trop bas, je n'agirai pas dessus** — un seuil relevé après
  franchissement est indiscernable d'un price-chasing. Coût : ~24 € de gain manqué sur un ticket
  jamais affecté à STM.
- 📈 **Rebond général** : S&P +3,19 %, NVDA +11,75 %, total **1 694,56 € (+57,81 €)**, PV **+128,00 €**.
  **Nvidia et Tesla repassent en gain ; WPEA est la seule ligne encore en perte.**
- 🎯 **C061 : il faut de nouveau −5,57 %** *(−1,41 % mardi)*. Note **10 %** · croyance courante
  **~15 %** *(60 % mardi)*. ⚠️ **Question ouverte pour la Revue : une croyance qui passe de 60 % à
  15 % en quatre séances est-elle une croyance, ou le prix déguisé en opinion ?**
- **19/12 (demain) : Revue** — fenêtre 11/12 → 18/12 · **résolution des scénarios du 13/12 sur la
  clôture du 18/12**, pas celle du 17/12.
- **20/12 (dimanche) : thèse STM.**
- **31/12** : C056, C061, C069 · **31/01/2027** : C074.
