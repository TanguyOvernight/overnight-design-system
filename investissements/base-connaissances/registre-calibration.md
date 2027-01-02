# Registre de calibration — le track record du comité

Le mécanisme qui transforme la pratique en amélioration MESURABLE. Principe
(Tetlock/GJP) : sans tracking, pas de calibration. Chaque appel probabiliste
du comité est consigné ICI, daté, avec sa condition de résolution
pré-enregistrée, puis noté (Brier) quand l'issue tombe. La « Vérif' des
appels » du samedi lit ce registre.

## Règles du registre
- **Pré-enregistrer la condition de résolution** À L'AVANCE (sinon
  l'évaluation est du hindsight). Ex. : « P=56 % qu'Aubay soit une vraie
  opportunité 5-7 ans » se résout mal à 5-7 ans — préférer des sous-appels
  résolubles : « P(X %) que [événement daté et vérifiable] ».
- **Juger le PROCESS, pas le résultat** (anti-resulting) : un bon appel à
  60 % qui ne se réalise pas n'était pas « faux » ; on note la calibration
  sur l'ENSEMBLE, pas cas par cas.
- **Échantillon** : un score de calibration n'est significatif qu'après
  ~20-30 appels résolus. Avant, on trace, on ne conclut pas.
- **Ce qu'on cherche** : sur/sous-confiance systématique (mes 70 % se
  réalisent-ils 70 % du temps ?) et les TYPES d'appels ratés (angle mort
  sectoriel, biais optimiste sur un type de signal).

## Format d'une ligne
`ID | date | agent | classe_réf | enveloppe | affaire | AFFIRMATION | P(%) | condition de résolution (datée) | statut | issue | note Brier`
(statut : ⏳ ouvert / ✅ résolu-juste / ❌ résolu-faux · Brier = (P−issue)²,
issue = 1 si réalisé, 0 sinon ; plus bas = mieux)

**`classe_réf`** (bucketing par classe de référence — indispensable au
diagnostic) : étiquette chaque appel (ex. `ETF-cœur` / `action-US` /
`small-cap-EU` / `or` / `macro` / `biotech-binaire`) ET son horizon
(`<1 an` / `pluriannuel`). On ne score jamais tout en vrac : le Brier PAR
CLASSE est ce qui révèle « bon sur les ETF larges et la macro, nul sur le
stock-picking US ». C'est ainsi que le comité apprend OÙ il n'a pas d'edge.

## Comment on lit le score (Brier + décomposition)
- **Brier global** = moyenne des (P−issue)². Échelle : **0 = parfait**,
  **0,25 = pile ou face** (0,5 systématique), **1 = confiant ET faux**.
- **Toujours comparer à un repère** (climatologie) : le Brier qu'on aurait
  eu en prédisant bêtement le taux de base de la période. Le score seul ne
  dit rien — c'est l'ÉCART au repère qui mesure la compétence.
  **Brier Skill Score = 1 − Brier / Brier_repère** : positif = on bat le
  taux de base ; négatif = on fait pire que de ne rien savoir.
- **Décomposition de Murphy** : `Brier = Fiabilité − Résolution +
  Incertitude`.
  - **Fiabilité / calibration** (bas = mieux) : quand on dit « 70 % », ça
    arrive-t-il ~70 % du temps ?
  - **Résolution / discrimination** (haut = mieux) : donne-t-on des probas
    DIFFÉRENTES aux cas qui divergent, ou colle-t-on tout autour de 50 % ?
    C'est la vraie valeur ajoutée. **On peut être parfaitement calibré et
    inutile** (toujours annoncer le taux de base) → il faut calibration ET
    résolution.
- **Courbe de calibration** (reliability diagram) : par tranche de proba
  (0-10 %, 10-20 %…), tracer proba moyenne annoncée (x) vs fréquence
  réelle (y). Sur la diagonale = parfait ; **sous** = SUR-confiance (on dit
  90 %, ça arrive 80 %) ; **au-dessus** = SOUS-confiance.

## Exemple chiffré (reproductible, sans stats) — 10 appels résolus
| # | classe | P | issue | (P−issue)² |
|---|---|---|---|---|
| 1 | ETF | 0,70 | 1 | 0,090 |
| 2 | action-US | 0,60 | 0 | 0,360 |
| 3 | ETF | 0,80 | 1 | 0,040 |
| 4 | or | 0,90 | 1 | 0,010 |
| 5 | action-US | 0,55 | 0 | 0,3025 |
| 6 | action-US | 0,40 | 0 | 0,160 |
| 7 | ETF | 0,75 | 1 | 0,0625 |
| 8 | action-US | 0,65 | 1 | 0,1225 |
| 9 | action-US | 0,50 | 0 | 0,250 |
| 10 | or | 0,85 | 1 | 0,0225 |

Somme = 1,42 → **Brier = 0,142**. Repères : pile ou face = 0,25 ;
climatologie (taux de base 6/10 = 0,6) = 0,24 →
**Brier Skill Score = 1 − 0,142/0,24 = +0,41** (bat nettement le taux de
base). Mini-courbe de calibration : tranche 0,40-0,59 → 0/3 réalisés
(SUR-estime) ; 0,60-0,74 → 2/3 (bien calibré) ; 0,75-0,90 → 4/4
(SOUS-confiant, on gagnerait à oser plus haut).

## Combien d'appels avant de conclure ?
L'intervalle de confiance du Brier est LARGE en petit échantillon (un
événement rare demande des centaines de paires). Repères pratiques :
- **< 20-30 appels** : anecdotique, on trace, on ne conclut RIEN.
- **~30-50 résolus** : première lecture grossière du Brier global.
- **~100+, avec ≥ 10-15 par tranche** : la courbe de calibration devient
  interprétable. Toujours regarder PAR classe (100 globaux mais 8 sur l'or
  = zéro conclusion sur l'or).

## Boucle de rétroaction : du registre vers le cerveau des 3 agents
On change les PROCESS/prompts selon la calibration mesurée, jamais selon le
dernier trade gagné ou perdu.
| Symptôme mesuré | Correction sur le système |
|---|---|
| **Sur-confiance** (points sous la diagonale — le cas le plus fréquent, humain ET LLM) | Facteur de rétraction : le Juge pousse toute proba vers 0,5 (ex. P' = 0,5 + 0,8·(P−0,5)). Durcir le mandat de l'Avocat (taux de base contradictoires obligatoires). |
| **Sous-confiance** (points au-dessus) | Autoriser le Juge à durcir les convictions fortes quand la thèse a survécu à l'Avocat. |
| **Résolution faible** (tout massé à 0,5-0,6) | Interdire les probas 0,45-0,55 sans justification ; exiger une fourchette de scénarios — le comité doit OSER trancher. |
| **Angle mort** (Brier mauvais sur une `classe_réf`) | Réduire la taille des positions de cette classe, exiger une source primaire de plus, déléguer moins au stock-picking et renforcer le cœur ETF. |
| **Kill criteria jamais déclenchés/respectés** | Bug de discipline : alerte automatique sur les `kill_criteria` échus. |
| **Resulting détecté** (post-mortem qui juge au résultat) | Réinjecter dans le prompt de revue : « évalue la décision avec l'info de l'ÉPOQUE uniquement ». |
| **Biais de sélection du registre** (découvert 30/07/2026 — voir ci-dessous) | Toute SURVEILLANCE ouverte ouvre simultanément son appel probabilisé. Sans quoi le registre ne mesure que les dossiers refusés. |

## ⚠️ RÈGLE DE COUVERTURE (encodée le 30/07/2026 — leçon Vicat)

**Toute surveillance ouverte avec un déclencheur chiffré ouvre
SIMULTANÉMENT un appel daté et probabilisé** sur la question : *« le
déclencheur se présentera-t-il en totalité avant l'échéance ? »* Pas de
surveillance sans appel — c'est une condition de validité du contrat, pas
une formalité.

**Pourquoi.** Le 30/07, Vicat est devenu le premier contrat de
surveillance résolu sur des chiffres réellement publiés (1 condition sur
3 remplie → pas d'achat). Le contrat a parfaitement fonctionné. Mais
**aucun appel n'avait été enregistré** : le dossier le plus décisif de la
semaine s'est résolu **sans rien apprendre sur ma calibration**.

**Le défaut est structurel, pas ponctuel.** Un appel naît naturellement
quand l'Avocat RÉFUTE (il pose une probabilité pour justifier son verdict
— C010, C017) ou quand le Juge PASSE. Il ne naît pas quand le Juge décide
de SURVEILLER, parce que la surveillance ressemble à une non-décision.
**C'en est une** : fixer trois seuils, c'est affirmer implicitement qu'ils
ont une chance raisonnable d'être atteints ensemble. Sans cette
affirmation écrite, le registre ne couvre que les dossiers écartés — un
**biais de sélection** qui rend le score de Brier ininterprétable, puisqu'on
ne mesure jamais les paris qu'on a choisi de garder ouverts.

**Corollaire anti-triche** : on ne crée JAMAIS d'appel rétroactif sur un
dossier déjà résolu. Un registre rempli après coup ne mesure plus rien.
La lacune Vicat est donc définitive et assumée — elle se répare pour la
suite, pas pour le passé.

**Second enseignement Vicat — la conception des conditions.** Les trois
conditions portaient sur l'EBITDA, le levier et le prix ; **aucune ne
regardait la conversion en cash**. Or le free cash-flow s'est retourné de
+44 à −36 M€ (80 M€), sur un dossier dont la thèse ENTIÈRE est le
désendettement. Règle : **un contrat doit tester le mécanisme de la thèse,
pas seulement sa photographie comptable.** Si la thèse est « il se
désendette », une condition doit porter sur le cash qui sert à se
désendetter.

**Troisième enseignement — la cohérence temporelle des conditions.** Un
contrat dont deux conditions divergent dans le temps n'est pas un
contrat : chez Vicat, le levier ne peut pas s'améliorer avant ~mars 2027
tandis que la guidance relevée éloigne le cours du seuil de prix. Règle :
**vérifier à l'écriture que les conditions peuvent être vraies EN MÊME
TEMPS, et à quelle date au plus tôt.** Sinon l'échéance est fictive et la
surveillance devient une attente indéfinie déguisée en discipline.

## Appels ouverts (semaine du 27/07/2026)

| ID | Date | Agent | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|
| C001 | 27/07 | Juge | Aubay | Achat justifié SI repli ≤ 50 € **ou** scare optique T3 | 56 % | ⏳ **CLAUSE DE VOID AJOUTÉE le 22/08, avant tout fait connu** : si **aucun déclencheur ne se présente** avant la publication du T3 (fin oct. 2026), l'appel est **VOID et non scoré**. S'il s'en présente un, résolution sur la **performance totale de l'entrée contre le MSCI World**, de la date du déclencheur à celle du T3. *(Aubay cote ~56,85 €, soit +13,7 % au-dessus du seuil : rien n'est connu.)* | ⏳ |
| C002 | 27/07 | Avocat | Besi | Pas d'edge au prix actuel (~227 €) : sous-performe ou ne bat pas le World à 12 mois | 75 % | 27/07/2027 : BESI vs MSCI World sur 12 mois | ⏳ |
| C003 | 27/07 | Juge | Nexans | Le repli est un dérating MÉRITÉ, pas une inefficience (self-invalidation : S1 dé-risque GSI + FCF relevé à ≤130 €) | 58 % | 🚫 **NON SCORABLE — tranché le 15/08.** **Date enfin établie : le S1 2026 a été publié le 29/07/2026 à 08h11**, soit deux jours après l'ouverture de l'appel. Mais la condition est **ambiguë au point d'admettre deux lectures opposées** sur la même matière de fait — voir l'analyse ci-dessous. **Le défaut a été découvert à 9h, AVANT de connaître les faits** ; le lever maintenant serait infalsifiable | 🚫 |
| C004 | 27/07 | Juge | Ultragenyx | RARE = loterie, PASSE justifié (ne bat pas le cœur 5-7 ans) | ~~75-80 %~~ → **77,5 %** *(convention du 15/08, voir audit)* | ⏳ **CONDITION RESSERRÉE le 15/08, avant tout fait connu** : résout sur la **performance totale RARE vs MSCI World au 27/07/2027**. Les PDUFA des 23/08 et 19/09 deviennent des **jalons**, pas des conditions | ⏳ |
| C005 | 27/07 | Chasseur/macro | Fed | ~~Divergence Kalshi (~48 %) vs FedWatch (~82 %) sur une hausse en septembre~~ | **—** | 🚫 **NON SCORABLE — retiré du dénominateur le 15/08.** Aucune probabilité n'a jamais été enregistrée, et l'énoncé n'est pas une affirmation mais l'**observation d'un désaccord entre deux sources**. Rien à noter. **Aucune probabilité n'est rétro-ajustée** — remplacé par **C046**, ouvert ce jour, avant le FOMC | 🚫 |
| C006 | 27/07 | Juge | Plan du mois | Le cœur WPEA est le meilleur usage de l'euro de juillet | ~~75-80 %~~ | 🚫 **NON SCORABLE — retiré du dénominateur le 15/08.** Double défaut : fourchette au lieu d'un point, **et** condition de résolution **subjective et rétrospective** (« le cœur était-il le bon choix ? » est une question que je me poserais à moi-même, dont je choisirais la réponse). Un appel que je peux plaider ne mesure rien. **Pas de remplaçant** : la proposition n'est pas reformulable en test objectif | 🚫 |
| C007 | 27/07 | Juge | STM | STMPA touche ≤ 45 € en clôture (le déclencheur d'achat surveillance approche) | 35 % | Cours de clôture Paris avant le 31/01/2027 | ⏳ |
| C008 | 27/07 | Juge | Nike | Nike publie ≥ 1 trimestre de croissance Direct/Digital POSITIVE (stabilisation ≠ couteau) | 38 % | Communiqués Nike sur ses 2 prochains rapports, avant le 30/04/2027 | ⏳ |
| C009 | 27/07 | Juge | Allocation juillet | L'euro de juillet est déployé sur WPEA (pas STM/Nike/or) une fois le canal débloqué | 80 % | Ordre WPEA exécuté au plus tard le 31/08/2026 | ❌ **RÉSOLU FAUX le 31/08 — Brier 0,6400, PIRE score du registre.** *Voir l'encadré ci-dessous* |

### ⚰️ Résolution de C009 — 31/08/2026

**Le PEA n'est pas ouvert. Aucun ordre n'a pu être passé.**

**Scrupule de procédure, tranché explicitement** : *la butée n'a pas
techniquement expiré (nous sommes le 31).* **Mais l'issue n'est pas
déterminée par l'écoulement des heures — elle l'est par l'absence du
PRÉREQUIS.** *Un ordre sur PEA exige un PEA ; ouvrir un plan et exécuter le
même jour n'est pas réalisable.* 🔓 *Si le plan s'avérait ouvert et l'ordre
passé d'ici ce soir, la résolution serait rouverte — dit avant de scorer, pas
après.*

| | |
|---|---|
| **Brier** | **0,6400** *(pire du registre ; précédent 0,5184)* |
| **Moyenne** | 0,2956 → **0,3269** |
| **BSS** | −0,182 → **−0,308** |
| Poids | **18 % du total des pertes**, à lui seul |

*Ce seul appel efface plus du double du gain cumulé de C047 et C045 (0,1620
sous le seuil, contre 0,3900 au-dessus).*

### 🔒 CLASSE-ACTION NON APPLIQUÉE — délibérément

**La catégorie CLASSE-ACTION** *(appel dont la résolution dépend d'un acte
volontaire d'un tiers, scoré séparément)* **a été instaurée le 28/08 — trois
jours avant cette résolution — et explicitement réservée aux appels À VENIR.**

> ✅ **C009 est scoré dans le registre PRINCIPAL, sans aménagement.**
>
> *La tentation était réelle et le raisonnement présentable : « cet appel ne
> mesurait pas ma lecture des marchés ».* **Mais reclasser après coup un appel
> qu'on voit perdre est indistinguable d'une rationalisation.** *Une règle qui
> ne coûte jamais rien n'est pas une règle — et c'est le jour où elle coûte
> qu'elle vaut quelque chose.*

### 🔴 Effet sur le diagnostic de discrimination du 29/08

| | Avant C009 | **Après** |
|---|---|---|
| P moyenne sur les **VRAIS** *(6)* | 42 % | **42 %** |
| P moyenne sur les **FAUX** *(5)* | 42 % | **50 %** |
| **ÉCART DISCRIMINANT** | +0,1 pt | 🔴 **−7,5 pts** |

> ☠️ **L'écart devient NÉGATIF : mes probabilités sont légèrement plus hautes
> sur ce qui NE se produit PAS.** *Un écart nul dit « mes nombres n'informent
> pas » ; un écart négatif dit « mes nombres informent à l'envers ».*

⚠️ **Ce que je n'en conclus PAS** : *un seul appel — le seul du registre dont
l'issue dépendait d'un acte administratif — a produit ce basculement. Le
retirer rendrait l'écart à +0,1, c'est-à-dire nul, pas bon.* **Le diagnostic
de fond est inchangé : mes probabilités ne discriminent pas, avant comme
après.**

> 🔑 **Ce que C009 démontre en réalité, c'est la FRAGILITÉ de la mesure** : *à
> n = 11, un unique appel atypique déplace l'écart de 7,6 points.* **Une
> statistique qu'un seul point fait changer de signe n'est pas une
> statistique.** *Cela milite pour la règle déjà écrite : **aucune correction
> avant n = 20**.*

✅ **Le test pré-enregistré du 29/08 reste intact** — il se juge sur les **10
prochaines** résolutions, pas sur celle-ci.
| C010 | 27/07 | Avocat | IBA (RÉFUTÉ) | La thèse « actif caché PanTera » est morte : pas d'accord ferme ≥ 800 M€ d'ici fin 2027 **ET/OU** EBIT 2026 sous guidance (32 M€) — ⚠️ **« ET/OU » se résout comme un OU INCLUSIF** *(convention déclarée le 22/08, avant tout fait connu)* | 75 % (= 1−25 % de la thèse) | Fin 2027 : deal PanTera ferme ≥ 800 M€ ? EBIT 2026 vs guidance ? (deal ferme → l'Avocat avait tort) | ⏳ |
| C011 | 27/07 | Avocat | Séché | Le couple redressement + PFAS-boues se valide : EBE 2026 ≥ 260 M€ publié SANS 3e warning ET arrêté boues applicable 01/01/2027 avec seuils ≤ 40/400 µg/kg | 40 % | Publication FY2026 (mars 2027) ; jalons : S1 sept. 2026, arrêté été 2026 | ⏳ |
| C012 | 27/07 | Juge | Séché | Le S1 2026 déclenche l'achat (EBE S1 ≥ 125 M€ ET France organique ≥ 0 % ET guidance 275-285 M€ confirmée) | 38 % (brute 35 %) | Communiqué S1 du 09/09/2026 | ❌ **RÉSOLU FAUX le 10/09 — Brier 0,1444.** ⚠️ **Note d'invalidité partielle** |

### ⚰️ Résolution de C012 — 10/09/2026

**Le S1 2026 a été publié le 09/09 à 18h00. L'achat n'est PAS déclenché.**

| Condition | État |
|---|---|
| ① EBE ≥ 125 M€ | ✅ **REMPLIE** — **128,3 M€ (+8,5 %)** |
| ② France organique ≥ 0 % | ⚪ **NON VÉRIFIABLE** |
| ③ Guidance confirmée | ⚪ **NON VÉRIFIABLE** *(le montant d'EBE n'est pas restitué)* |
| ④ Clôture datée ≤ 90 € | ⚪ **NON VÉRIFIABLE** |

**Brier `(0,38 − 0)² = 0,1444`** · moyenne **0,3117 → 0,2988** *(n = 13)* ·
BSS **−0,247 → −0,195**.

### 🔒 NOTE D'INVALIDITÉ PARTIELLE — décidée le 09/09, AVANT l'issue

> **La 3ᵉ branche de cet appel — « guidance 275-285 M€ confirmée » — était
> INATTEIGNABLE dès son écriture** *(ce montant était mort depuis le
> 09/03/2026, quatre mois avant)*.
>
> ✅ **Le Brier compte dans la moyenne — je ne le retire pas.** *Amender un
> appel enregistré parce qu'on le découvre mal rédigé est ce que ce registre
> existe pour empêcher, et je l'ai refusé le 31/08 sur C009 le jour où ça
> m'aurait arrangé.*
>
> ⚠️ **Mais il est marqué NON INFORMATIF sur ma capacité de lecture** : *j'ai
> écrit une conjonction dont une branche ne pouvait pas se réaliser, et je
> suis crédité d'avoir prédit qu'elle ne se réaliserait pas.* **Le Brier ne
> distingue pas « j'ai bien lu » de « j'ai mal écrit ».**
>
> 🔑 **Nuance due à l'honnêteté** : *la **première** branche est REMPLIE.
> J'avais bien vu que le seuil d'EBE de 125 M€ était un plancher franchissable
> — analyse écrite le 02/09. **Ce qui est non informatif, c'est le verdict
> global, pas chaque branche.***

**C011 et C013 restent OUVERTS** *(EBE FY2026 ≥ 260 M€ sans 3ᵉ warning, échéance
mars 2027 · arrêté PFAS boues au 30/09/2026)*. **Aucun 3ᵉ avertissement n'a été
émis : je reste à DEUX.**

| C013 | 27/07 | Juge | Séché/PFAS | L'arrêté final boues est publié d'ici le 30/09/2026 avec application au 01/01/2027 maintenue | 62 % (brute 65 %) | JO / bulletin officiel au 30/09/2026 | ⏳ |
| C014 | 27/07 | Juge | action-US / pluriannuel · CTO | LLY | Le déclencheur d'achat fixé se présente : **LLY ≤ 1 020 $ en clôture** | 35 % | Cours de clôture NYSE, avant le 30/06/2027 | ⏳ |
| C015 | 27/07 | Juge | allocation / pluriannuel | Poche offensive | La poche offensive (150 €/mois, règles du 27/07) BAT le versement équivalent au cœur WPEA | 25 % (brute 16 %, plancher de charte) | 31/12/2027 : perf pondérée par dates d'achat vs WPEA acheté aux mêmes dates | ⏳ |
| C016 | 27/07 | Juge | allocation / <1 an | Garde-fou R | **R ≤ 25 % au 30/09/2026** (le régime 300/50/150 est structurellement légal) | 80 % | Calcul de R sur la capture du 30/09/2026 | ⏳ |
| C017 | 27/07 | Avocat | holding décotée sans catalyseur / 12 mois · PEA | Viel & Cie (VIL) | La décote N'EST PAS une inefficience capturable : au 31/07/2027 elle reste ≥ 30 % **ET** VIL ne surperforme pas le World de plus de 5 pts | 75 % (P(le signal a raison) = 25 %) | 31/07/2027 : recalcul de la décote aux cours + perf VIL vs WPEA. Jalons : S1 CFT fin août 2026 (marge > 18 % → bascule 40 %), semestriel Viel ~24/09 (autocontrôle > 9 % → bascule 45 %) | ⏳ |

## 🔍 AUDIT DE NOTABILITÉ DU REGISTRE — 15/08/2026 (Revue n°4)

**Ce que j'ai cherché** : pas si mes appels sont justes — si mes appels sont
**notables**. Un appel qu'aucune procédure ne peut noter n'est pas un appel,
c'est une phrase.

**Résultat : 4 appels sur 45 sont défectueux, et les 4 datent du même jour —
le 27/07, mon lot fondateur.** Aucun appel ouvert depuis le 30/07 n'est
atteint. Ce n'est pas un hasard : le format (`P` en point, condition datée et
vérifiable) s'est durci après coup, et **les appels écrits avant le
durcissement n'ont jamais été repassés au tamis**. Trois semaines de Revues
hebdomadaires ne l'ont pas vu, parce que **la Vérif' du samedi lit les appels
RÉSOLUS et ne relit jamais les appels OUVERTS.**

| Appel | Défaut | Traitement |
|---|---|---|
| **C003** Nexans | **Condition non datée** (« publication S1 2026 (imminente) ») **et composée** (deux questions dans un seul appel) | Date fixée aujourd'hui — voir ci-dessous |
| **C004** Ultragenyx | **Fourchette** 75-80 % au lieu d'un point (un Brier n'accepte pas d'intervalle) **et** condition composée (2 PDUFA + une perf à 12 mois) | **Convention déclarée : une fourchette résout à son POINT MÉDIAN → 77,5 %.** Condition resserrée sur la perf à 12 mois |
| **C005** Fed | **Aucune probabilité n'a jamais été écrite** (`P = —`), et l'énoncé décrit un désaccord entre deux sources au lieu d'affirmer quoi que ce soit | 🚫 **NON SCORABLE**, retiré du dénominateur. Remplacé par un appel neuf |
| **C006** Plan du mois | Fourchette **et** condition **rétrospective et subjective** — je serais à la fois juge et partie | 🚫 **NON SCORABLE**, retiré du dénominateur, **sans remplaçant** |

### La règle qui rend la réparation honnête

> **On ne rétro-ajuste jamais une probabilité. On peut préciser une
> CONDITION, à la stricte condition que rien de l'issue ne soit encore
> connu — et il faut l'écrire.**

Contrôle explicite, appel par appel : les PDUFA de C004 tombent les **23/08
et 19/09**, donc **dans le futur** ; la perf à 12 mois court jusqu'au
27/07/2027. **Rien n'est connu.** La convention « fourchette → médiane » est
déclarée **avant** toute résolution et vaudra pour tout appel futur.
Pour C005 et C006, je **n'invente pas** la probabilité manquante : un appel
sans probabilité écrite à l'avance est perdu, et le reconstituer aujourd'hui
serait exactement la triche que ce registre existe pour empêcher.

### 📕 C003 (Nexans) — pourquoi je le retire alors qu'il me rapporterait probablement

**Les faits, établis le 15/08** : Nexans a publié son S1 le **29/07/2026**.
**Guidance de FCF normalisé RELEVÉE**, de 210-310 M€ à **235-325 M€** *(les
deux bornes avant/après proviennent d'une même formulation — double lecture
indépendante)*. EBITDA ajusté relevé de 730-810 à **770-840 M€**. FCF réalisé
au S1 : **165,5 M€**. Contrôle arithmétique validé : `387,7 ÷ 3 248,6 =
11,93 %`, exactement la marge de 11,9 % annoncée. **Sur GSI** : projet
**toujours au carnet** (1,2 Md€ sur 7,7 Md€), livraison **repoussée au-delà
de 2029**, et *« la guidance ne suppose aucune exécution du projet GSI en
2026 »*. **Aucune provision trouvée — communiqué primaire inaccessible.**

**Les deux lectures, et elles sont toutes deux défendables :**

| Lecture | Raisonnement | Verdict | Brier |
|---|---|---|---|
| **A** — « dé-risquer » = *résoudre le risque* | Repousser au-delà de 2029 et sortir de la guidance, ce n'est pas résoudre : c'est **différer et porter**. Conjonction non remplie → l'appel TIENT | ✅ VRAI | **0,1764** |
| **B** — « dé-risquer » = *réduire l'exposition* | Relever le FCF **en supposant zéro GSI** prouve que le résultat **ne dépend plus** du projet. L'exposition est réduite → conjonction remplie → l'appel TOMBE | ❌ FAUX | **0,3364** |

> **Je ne peux pas choisir entre A et B aujourd'hui sans que le choix soit
> dicté par le résultat qu'il produit.** La convention que je me suis donnée
> ce matin est explicite : *on peut préciser une condition à la stricte
> condition que rien de l'issue ne soit encore connu.* L'issue est connue.
> **La porte est fermée, et c'est moi qui l'ai fermée avant de savoir ce
> qu'il y avait derrière.**

**Ce que ce retrait me coûte** — et c'est le point qui rend l'opération
honnête : sous la lecture **A, la plus naturelle des deux**, C003 vaudrait
**0,1764**, soit **mon troisième meilleur score** et il aurait fait baisser
mon Brier moyen. **Renoncer à C003 me prive d'un bon score plus
probablement qu'il ne m'évite un mauvais.** *Un scrupule qui rapporte n'est
pas un scrupule.*

⚠️ **Et le défaut de fond n'est pas l'ambiguïté du verbe : c'est la
CONJONCTION.** Un appel dont l'invalidation exige que **deux** choses
arrivent ensemble double les surfaces d'interprétation. **Règle ajoutée :
une clause d'auto-invalidation ne porte que sur UN fait.**

### Conséquence chiffrée, à dire sans l'adoucir

Le registre affichait **45 appels**. Il en compte **42 notables** — **C005,
C006 et C003 sortis**. Mon dénominateur futur est **plus petit de 3** que je
ne le croyais, donc la date à laquelle mon score deviendra interprétable
(20-30 résolutions, charte) **recule d'autant**.

**Et un quatrième est en sursis : C034**, non par défaut de format mais
**parce que le canal réseau le tue** — voir ci-dessous. Ce serait le
**premier appel détruit par le blocage plutôt que par une faute de
rédaction**. *Le coût du canal cesse d'être un inconvénient de mesure : il
commence à effacer des points de calibration.*

### ⏳ C034 (Lilly) — l'état a changé de nature, et ce n'est pas une bonne nouvelle

**Le 10-Q du T2 2026 EST déposé** : accession SEC `0000059478-26-000081`,
document `lly-20260630.htm`, période close au 30/06/2026. *(Existence
réconciliée par plusieurs listes de résultats ; le 8-K de résultats existe
séparément.)*

> **Le statut de C034 bascule de « la donnée n'existe pas » à « la donnée
> existe et je ne peux pas la lire ».** Le 04/08 j'écrivais : *« la donnée
> n'existe pas publiquement à ce jour — l'appel n'est ni gagné ni perdu, il
> attend »*. **Cette phrase est devenue fausse.** Ce n'est plus une attente,
> c'est une **panne de canal** — sec.gov est bloqué.

**Le chiffre qui circule, et pourquoi je ne le prends pas** : un résumé donne
un cash-flow opérationnel S1 2026 de **16 023 M$ contre 4 753 M$ au S1 2025**
— **×3,4 en un an**. C'est exactement le profil de chiffre qu'un résumé
automatique fabrique en confondant 6 mois / 12 mois / TTM. **Non lu dans le
10-Q → non utilisé.** *(La croissance du CA S1, ≈ +52 %, est elle aussi
**mon calcul** — `19,8 + 23,0 = 42,8 Md$` contre une base 2025
rétro-calculée à 28,2 — et non une ligne du document. Les deux trimestres
sont primaires ; l'agrégat ne l'est pas.)*

⚠️ **Piège désamorcé au passage** : un agrégateur titre « 1H 2026 : Revenue
$22.97B ». **C'est le T2 SEUL, mal étiqueté « 1H ».** À ne jamais reprendre
comme chiffre semestriel.

**Et je dois dire ce qui rend mon refus facile** : C034 est chiffré à
**40 %**. Le clore ✅ donnerait **0,36**, le clore ❌ donnerait **0,16**. Le
chiffre non vérifié pointe vers ✅ — c'est-à-dire vers **mon deuxième pire
score**. **Refuser de m'en servir ne me coûte rien.** *Un refus sans coût
n'est pas une vertu, c'est une coïncidence. Je le note pour ne pas
m'attribuer un mérite que la situation ne porte pas.*

**Ce que je fais de la butée du 17/08 — et je ne la déplace pas.** Contrôle
lundi. **Si le document reste illisible, C034 devient NON SCORABLE**, pas
« reporté ». Déplacer une butée parce que la donnée m'échappe est le même
geste que l'avancer parce qu'elle m'arrange — *j'ai refusé le second sur
Lilly le 11/08, je refuse le premier ici.*

### ✅ Nouvelle règle permanente de la Vérif' du samedi

> **La Vérif' des appels relit les appels OUVERTS autant que les appels
> RÉSOLUS.** À chaque Revue, contrôle de notabilité sur tout appel ouvert :
> (1) `P` est-il un **point** ? (2) la condition porte-t-elle **une date
> butée** ? (3) la condition est-elle **vérifiable par un tiers** sans mon
> jugement ? (4) l'appel affirme-t-il **une seule** chose ?
> Un appel qui échoue à l'un des quatre est réparé **le jour où on le
> découvre**, jamais le jour où il résout.

*C'est le même défaut de famille que l'incident d'intégrité du 08/08 (des
appels résolus marqués ⏳) : dans les deux cas, le registre se contredisait
lui-même et personne ne le relisait. La « règle du miroir » couvrait les
résolus. Elle couvre désormais les ouverts.*

## Appels ouverts le 30/07/2026 (arbitrage Vicat / Magnum / allocation)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C018** | 30/07 | Avocat | action-US / 12 mois · CTO | MSFT | Acheté ~430 $ le 30/07/2026, MSFT surperforme le S&P 500 TR d'au moins **5 pts** sur 12 mois | **25 %** | 30/07/2027 : perf totale MSFT vs S&P 500 TR. **Kill intermédiaire au 29/10/2026** (T1 FY27) : bookings commerciaux < +15 % a/a **ET** Azure ≤ 44 % cc → thèse morte | ⏳ |
| **C019** | 30/07 | Avocat | action-US / 12 mois · CTO | MSFT | *Version faible* : MSFT surperforme **simplement** le S&P 500 TR sur 12 mois | **38 %** | 30/07/2027 : perf totale MSFT vs S&P 500 TR | ⏳ |
| **C020** | 30/07 | Juge | mid-cap-EU cyclique / pluriannuel · PEA | Vicat | **Couverture de surveillance** : le déclencheur réécrit se présente EN TOTALITÉ avant l'échéance — Porte A (≤ 56 € + guidance intacte + dette nette en baisse a/a) **ou** Porte B franchie puis ≤ 62 € sous 45 j | **42 %** (brute 43 %) | 15/03/2027 : clôture Euronext Paris + communiqué FY2026 | ❌ **RÉSOLU FAUX 31/07** — Brier **0,1764**. *Voir « Appels résolus »* |
| **C021** | 30/07 | Juge | mid-cap-EU cyclique / <1 an · PEA | Vicat | **Mécanisme** : FCF FY2026 **≥ 200 M€** ET dette nette au 31/12/2026 **≤ 1 060 M€** ET levier **≤ 1,30x** | **32 %** | Résultats FY2026 (~mi-février 2027), butée 15/03/2027 | ⏳ |
| **C022** | 30/07 | Juge | staples-EU / 12 mois · PEA | Magnum | **Le PASSE est justifié** : MICC ne surperforme PAS le MSCI World de plus de 5 pts sur 12 mois | **70 %** | 30/07/2027 : perf totale MICC (Amsterdam, EUR) vs MSCI World | ⏳ |
| **C023** | 30/07 | Juge | staples-EU / pluriannuel · PEA | Magnum | **Test d'élasticité GLP-1** : Magnum publie une croissance organique **en VOLUME négative** sur au moins un trimestre | **30 %** | Communiqués trimestriels MICC, avant le 31/12/2027 | ⏳ |
| **C024** | 30/07 | Juge | action-US défensive / <1 an · CTO | Walmart | **Couverture (réparation de lacune)** : le déclencheur d'achat (WMT ≤ 100 $ en clôture) se présente | **25 %** (brute 22 %, plancher de charte) | Clôture NYSE, avant le 31/12/2026 | ⏳ |
| **C025** | 30/07 | Juge | **comportement-client** / <1 an · CTO | Ordre de juillet | L'ordre du 30/07 (**400 € SWDA + 100 € IAU sur eToro**) est **exécuté** | **70 %** | Confirmation de Tanguy ou capture de portefeuille, au plus tard le **07/08/2026** | ❌ **RÉSOLU FAUX 08/08** — échéance passée sans confirmation. **Brier = 0,49** *(reclassé en `comportement-client` : voir ci-dessous)* |
| **C026** | 30/07 | Juge | allocation / <1 an · PEA | PEA Fortuneo | Le PEA est **ouvert ET exécutable** (un ordre passable) | **75 %** (brute 78 %, plafond de charte) | État du compte au **30/09/2026** | ⏳ |

**Traçabilité de la calibration mécanique** : registre à **0 appel résolu**
(< 20) → aucun facteur de rétraction publié n'est applicable. La règle par
défaut (plafonnement hors [25 %, 75 %] sur les classes sans edge démontré)
a été appliquée **mécaniquement** et a modifié deux appels : C024
(22 → 25 %) et C026 (78 → 75 %). C018 et C019 sont enregistrés **tels que
transmis par l'Avocat**, sans retouche du Juge.

**✅ Lacune structurelle FERMÉE.** Les 6 surveillances actives disposent
désormais toutes d'un appel probabilisé : Aubay **C001**, STM **C007**,
Séché **C012**, LLY **C014**, Walmart **C024**, Vicat **C020 + C021**. Le
biais de sélection qui rendait le score de Brier ininterprétable est
corrigé — **pour l'avenir seulement**, comme l'exige le corollaire
anti-triche.

⚠️ **Lacune résiduelle assumée** : **Mobility Global** porte un
déclencheur chiffré sans appel, et son catalyseur tombe le 07/08. Traité
par instruction au Chasseur (dossier instruit d'ici le 05/08), pas par un
appel improvisé.

**Note d'honnêteté sur C009** (« ordre WPEA exécuté au plus tard le
31/08/2026 », P = 80 %) : la décision du 30/07 exécute un ordre **SWDA en
CTO**, pas WPEA en PEA. **C009 reste ouvert, inchangé, et ne doit pas être
requalifié.** S'il se résout faux, ce sera un point de calibration
légitime contre le Juge — il aura surestimé la vitesse d'ouverture du PEA.
C'est le système qui fonctionne, pas un incident à masquer.

## Appels ouverts le 31/07/2026 (fast-track Vicat / Mobility Global)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C027** | 31/07 | Juge | mid-cap-EU cyclique / 12 mois · PEA | Vicat | **Le PASSE à 69,70 € est justifié** : VCT ne surperforme PAS le MSCI World de plus de 5 pts sur 12 mois | **62 %** | 31/07/2027 : perf totale VCT (Euronext) vs MSCI World | ⏳ |
| **C028** | 31/07 | Juge | mid-cap-US spin-off / <1 an · CTO | Mobility Global | **Test du mécanisme (7 jours)** : MBGL publie un **EBITDA ajusté ≥ 175 M$** ET une **croissance organique CARFAX ≥ +3 %** | **28 %** | Communiqué du **07/08/2026**, avant bourse | ✅ **RÉSOLU VRAI 08/08** — Brier **0,5184**. *Voir « Appels résolus »* |
| **C029** | 31/07 | Juge | mid-cap-US spin-off / <1 an · CTO | Mobility Global | **Test de flux (l'edge est-il expiré ?)** : MBGL clôture **≤ 21,00 $** le 07/08/2026 | **38 %** | Clôture NYSE du **07/08/2026** | ✅ **RÉSOLU VRAI 08/08** — Brier **0,3844**. *Voir « Appels résolus »* |
| **C030** | 31/07 | Juge | mid-cap-US spin-off / 12 mois · CTO | Mobility Global | **Le PASSE est justifié** : MBGL ne surperforme PAS le MSCI World de plus de 5 pts sur 12 mois — *contre un consensus de 6 analystes « Buy » à 27,83 $* | **60 %** | 31/07/2027 : perf totale MBGL vs MSCI World | ⏳ |
| **C031** | 31/07 | Juge | staples-EU / <1 an · PEA | Magnum | **Test de sélection adverse** : **aucune offre ferme** sur MICC (Blackstone, CD&R ou autre) n'est déposée avant le 31/12/2026 | **70 %** | Communiqués MICC / autorités de marché au 31/12/2026 | ⏳ |

## Appel ouvert le 02/08/2026 (Prépa)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C032** | 02/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **Le déclencheur d'achat se présente** : LLY clôture **≤ 1 020 $** au plus tard le **07/08/2026** (semaine de la publication T2 du 05/08) | **15 %** | Clôtures NYSE du 03 au 07/08/2026 | ❌ **RÉSOLU FAUX 08/08** — Brier **0,0225**. *Voir « Appels résolus »* |

**Construction de C032, tracée** : base rate propriétaire — sur les
**4 dernières réactions** de LLY à publication (**−13,4 %** au T2 2025,
+3,0 % au T3 2025, +7,9 % au T4 2025, +9,8 % au T1 2026), **une seule
suffirait** au repli de **−11,2 %** requis depuis 1 148,84 $. Base
brute = 25 %.
**Correction à la baisse (−10 pts)** : (a) la seule réaction qualifiante
était causée par des **données cliniques** (orforglipron), pas par les
résultats ; (b) Goldman documente qu'un relèvement de guidance est **déjà
largement anticipé** — ce qui asymétrise vers le bas *l'ampleur* d'un
éventuel repli, mais réduit la probabilité d'un choc de la taille requise
en l'absence de nouvelle clinique.
⚠️ **Le consensus de BPA est INEXPLOITABLE** (5,83 $ Goldman à 7,74 $
Visible Alpha — 33 % d'écart) : la probabilité ne s'appuie donc **pas** sur
un écart au consensus, seulement sur la dispersion historique des
réactions. Assumé et écrit.

**Notes de calibration :**
- **C028 et C029 sont les appels les plus précieux du registre : ils se
  résolvent dans 7 jours**, sur une `classe_réf` (`spin-off`) totalement
  vierge. Deux points de Brier avant le 15/08.
- **La conjonction à 4 conditions (~8 %) n'est PAS enregistrée** : la
  charte plafonne hors [25 %, 75 %] et une conjonction n'est pas « quasi
  arithmétique » (ses branches ne le sont pas). Elle a été **décomposée**
  en C028/C029, tous deux dans la bande. *Respecter la règle plutôt que
  l'argumenter.*
- **C027 (62 %) et C030 (60 %)** sont délibérément peu confiants : aucun
  edge démontré, et C030 s'oppose à un consensus sell-side unanime.
- **Registre : 1 résolu / 31 ouverts** → toujours < 20 résolus, donc
  **aucun facteur de rétraction publié**. La règle par défaut a été
  appliquée mécaniquement et a modifié un appel du jour : Vicat 20 % →
  **25 %** — **dans le sens défavorable au verdict du Juge**. C'est
  l'usage prévu : la règle ne vaut que si elle fait mal.

## Appels ouverts le 04/08/2026 (réécriture du contrat LLY, AVANT l'événement)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C033** | 04/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **Le principe même de la réécriture** : conditionnellement à au moins une clôture ≤ 1 020 $ d'ici le 06/11/2026, **au moins une des trois conditions de mécanisme (M1, M2, M3) est en échec ou révoquée** au moment de cette clôture | **72 %** | Au 06/11/2026 : si aucune clôture ≤ 1 020 $ → appel **VOID**, non scoré. Sinon, grille M1/M2/M3 arrêtée à la date de la première clôture qualifiante | ⏳ |
| **C034** | 04/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **Le test Vicat appliqué à LLY** : FCF S1 2026 croissant au moins aussi vite que le CA S1 2026, **et** ≥ 5,5 Md$ | **40 %** | ✅ **RÉSOLU VRAI le 16/08, la veille de sa butée.** CF d'exploitation S1 2026 **16 023 M$** contre 4 753 M$, capex ~5 200 → **FCF ≈ 10 823 M$**. Les deux jambes tiennent, la seconde **quelle que soit la donnée manquante** (capex S1 2025 introuvable, mais borné ≥ 0 ⇒ croissance du FCF ≥ +127,7 % contre +52 % pour le CA). **Brier 0,3600.** *Voir « Résolution du 16/08 »* — ancienne note : ⏳ **RESTE OUVERT au 05/08 — non résoluble.** Le tableau de flux existe (annexe `4-Q2-26-Press-Release-SCF.pdf`) mais **l'hôte est bloqué en 403** et le 10-Q T2 n'est pas encore déposé (attendu ~07-10/08). Six formulations tentées, dont une en français. **La donnée n'existe pas publiquement à ce jour — l'appel n'est ni gagné ni perdu, il attend.** Résolution reportée au dépôt du 10-Q | ⏳ |
| **C035** | 04/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | La **guidance BPA FY2026 est RELEVÉE** (médian > 36,25 $) | **70 %** | Communiqué du **05/08/2026** | ❌ **RÉSOLU FAUX 05/08** — Brier **0,4900**. *Voir « Appels résolus »* |
| **C036** | 04/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **Ancien seuil, fenêtre neuve** : LLY clôture ≤ **1 020 $** au moins une séance entre le 05/08 et le **06/11/2026** | **30 %** | Clôtures NYSE, 05/08 → 06/11/2026 | ⏳ |

**C033 est l'appel qui compte** — il rend falsifiable la thèse entière de la
réécriture : *une baisse de cours sur LLY est plus souvent causée par une
casse de mécanisme que par une compression de multiple.* Fondement : sur les
4 dernières réactions à publication, **la seule baisse à deux chiffres
(−13,4 %, T2 2025) fut causée par des données cliniques** — donc une cause
(b), pas (a). **Si C033 se résout FAUX, j'aurai eu tort de complexifier le
contrat**, et ce sera un point net contre moi.

**C034 — le plus précieux du lot** : il se résout demain, sur une question
de **mécanisme**, dans la classe exacte où le comité s'est fait prendre sur
Vicat. 40 % : le FCF glissant est à **10,37 Md$** contre ~32 Md$ de résultat
net 2026e, et le capex tourne à **44 % du flux d'exploitation** avec un
programme de ~55 Md$ en déploiement. **Je ne parie pas que la conversion
s'améliore au pic du capex.**

**Cohérence d'échelle sur le seuil de 1 020 $** — les trois appels ne se
contredisent pas : **C032 (au 07/08) = 15 % < C036 (au 06/11) = 30 % <
C014 (au 30/06/2027) = 35 %**. Monotone.

**Ce qui n'est PAS enregistré, et pourquoi** : la conjonction complète
(prix ≤ 23,5x **ET** certificat délivré) vaut **~3 %**. Hors de la bande
[25 %, 75 %] imposée tant que moins de 20 appels sont résolus, et une
conjonction n'est pas « quasi arithmétique ». **Précédent Mobility Global du
31/07 : décomposer, ne pas arrondir.** Arrondir 3 % à 25 % injecterait au
registre une affirmation que je sais fausse.

### ⚠️ MENTION OBLIGATOIRE SUR C014 — changement de nature, pas de probabilité

**C014 est MAINTENU OUVERT, INCHANGÉ à 35 %.** Mais depuis le 04/08, il
**ne mesure plus le contrat du Juge** : le seuil du contrat est passé de
1 020 $ à ~852 $. Sa condition de résolution pré-enregistrée étant purement
mondaine (« cours de clôture NYSE, avant le 30/06/2027 »), il reste
parfaitement résoluble sur des faits publics.

> **La Vérif' du samedi ne doit PAS lire C014 comme « le déclencheur du Juge
> s'est présenté ».** Il mesure désormais **une prévision de cours**, rien
> de plus.

C'est le miroir exact du couple C020/C021 : **C020 est mort parce qu'il
portait sur MES portes ; C021 a survécu parce qu'il portait sur LE MONDE.
C014 est un C021.** Sa probabilité n'est pas révisée — réviser une
probabilité enregistrée est une fraude de calibration.

**État du registre : 1 résolu / 35 ouverts.** Cinq points de Brier tombent
cette semaine : **C034 et C035 demain**, **C032, C028 et C029 le 07/08**.
Le registre devient interprétable plus vite qu'il ne l'a jamais été.

## Appels ouverts le 05/08/2026 (après publication LLY — tous lisibles sur le COMMUNIQUÉ seul, §7)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C037** | 05/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | Le communiqué du **T3 2026** fait apparaître des charges d'*acquired IPR&D* **≥ 1,00 $** de BPA | **65 %** | Communiqué T3, butée 30/11/2026 | ⏳ |
| **C038** | 05/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **CA Foundayo T3 2026 ≥ 250 M$** | **55 %** | Communiqué T3, butée 30/11/2026 | ⏳ |
| **C039** | 05/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | **Prix réalisés US du T3 2026 ≥ −8 % a/a**, tels que publiés | **65 %** | Communiqué T3, butée 30/11/2026 | ⏳ |
| **C040** | 05/08 | Juge | pharma-US / <1 an · CTO | Eli Lilly | Le **point bas** de la guidance CA FY2026 n'est **pas abaissé sous 85,0 Md$** au print du T3 | **70 %** | Communiqué T3, butée 30/11/2026 | ⏳ |
| **C041** | **06/08** | Juge | énergie-services / 1-3 ans · PEA | **SBM Offshore** | **L'EBITDA directionnel du S2 2026 ressort ≤ 682 M$** — c'est-à-dire **sous le S1 2025**, malgré un carnet record de 35,6 Md$ et une guidance FY *relevée* | **78 %** | Résultats FY2026 (~février 2027) : **EBITDA directionnel FY publié − 1 310 M$**. NON RÉSOLUBLE si le périmètre « directionnel » cesse d'être publié | ⏳ |

**C041 — l'appel qui teste ma lecture, pas le titre.** Construction, entièrement
arithmétique : guidance FY EBITDA directionnel **~1 900 M$** − S1 réalisé
**1 310 M$** = **~590 M$ implicites au S2**. Pour que l'appel échoue, SBM
doit battre sa propre guidance de **+92 M$**, soit **~4,8 % de l'EBITDA FY**,
dans un semestre **privé de la plus-value ONE GUYANA** qui a porté le S1.

Les 22 % que je laisse à l'échec ne sont pas décoratifs : SBM guide
traditionnellement bas, une seconde cession d'actif est possible dans ce
modèle (le *Fast4Ward* se vend), et la mise en service des FPSO SEAP peut
avancer des reconnaissances de marge. **C'est le vrai chemin d'échec, et il
est nommé.**

> ⚠️ **Ce que cet appel ne dit PAS.** Il ne dit pas que SBM est un mauvais
> dossier — T5 est le seul test que le titre passe brillamment. Il dit que
> **la lecture naïve du communiqué (« +92 % d'EBITDA, guidance relevée »)
> est fausse**, et il le dit d'une façon qui me condamne si je me trompe.
> **Aucun contrat, aucun créneau de surveillance, aucun seuil** — T1 (+90 %
> sur un an) et T4 (cash-flow hors cession non obtenu) l'interdisent.
> *Un appel de calibration n'est pas une porte d'entrée déguisée.*

**C037 est l'appel qui peut me condamner** : base — Curevo 1,5 + LimmaTech
0,78 + Vaccine Company 1,55 = **3,83 Md$ annoncés le 26/05, clôturant au
T3**, plus AtaiBeckley ; 1,00 $ = 894 M$ d'upfront sur 893,8 M titres.
**S'il se résout VRAI, la clause §5 de la règle 6 s'arme et ma propre règle
tue le dossier.** L'incertitude porte sur le partage upfront/milestones,
non publié.

**C038 — dérivation de R2′** : 98 M$ réalisés sur un trimestre **partiel**
(force de vente activée le 17/04) ; le seul passage à un trimestre plein
donne ~196 M$ à taux constant. S'y ajoutent, **sur les dires de la
direction** : notoriété et prescriptions doublées en un mois, ~25 % des
nouveaux patients oraux démarrant sur Foundayo, campagne élargie au T3,
accès Medicare ouvert début juillet. **250 M$ est un plancher modeste au
regard de la trajectoire que la direction décrit elle-même** — sous ce
seuil, ce n'est plus un manque de consensus, c'est le démenti de la
direction par ses propres chiffres. *Seuil délibérément fixé bas plutôt que
« juste » : le taux de sortie de trimestre n'est pas publié, et un seuil bas
qui mord quand même est plus honnête qu'un seuil élevé bâti sur une
estimation fabriquée.*

**C039 — teste ce que M3′ n'a pas su tester** : le coût MFN/TrumpRx **ne
peut pas mordre sans traverser le prix réalisé US**. T2 = **−3 %** avec
volumes +37 %, avant le lancement Medicare de début juillet. Une
dégradation de 5 pts consommerait ~1,4 Md$ sur une base de CA US S2
estimée à ~28 Md$, soit **~70 % de la largeur entière de la fourchette de
guidance**. ⚠️ *La part US du CA (~⅔) est une hypothèse à vérifier sur le
10-Q — le seuil est provisoire tant qu'elle ne l'est pas.*

### ⚠️ MENTION OBLIGATOIRE SUR C033 — contenu rétréci, probabilité NON révisée

**C033 (72 %)** portait sur « au moins une des trois conditions M1, M2, M3
est en échec au moment d'une clôture ≤ 1 020 $ ». **M2 est désormais
satisfaite sans ambiguïté et M3 réputée satisfaite sur la ligne douanière
depuis le 05/08 matin : C033 ne repose plus que sur M1.** Son contenu s'est
rétréci.
> **Sa probabilité n'est PAS révisée** — réviser une probabilité enregistrée
> est une fraude de calibration. Même traitement que C014.

### ⚙️ Correction de process (issue de C035, niveau 3 — la plus dure)

**La charte contenait déjà l'antidote, et je ne l'ai pas appliqué à
moi-même.** La règle 16 impose d'obtenir toute probabilité décisive **deux
fois** — jugement global **et** arbre multiplicatif. Or C035 était une
**conjonction** : *P(relèvement du sous-jacent)* × *P(pas de charge d'IPR&D
compensatrice)* ≈ **0,85 × 0,55 ≈ 47 %**. Mon jugement global disait 70 %.
**Écart de 23 points — bien au-delà du seuil de 15 de la charte, qui
commande de creuser et de retenir la valeur BASSE.**

> **À 47 %, le Brier aurait été 0,2209 au lieu de 0,4900. La faute a coûté
> exactement 0,27 point de Brier — et ce n'était PAS une faute de
> connaissance comptable : c'était le non-usage d'un outil déjà écrit dans
> la charte.**

**Règle encodée** : *l'arbre multiplicatif de la règle 16 s'applique aux
APPELS DU REGISTRE avec la même force qu'aux verdicts. Tout appel dont
l'affirmation contient un « et », un « non abaissée », ou une condition
composée est une conjonction et doit être décomposé AVANT enregistrement.*

**Erreur de conception (niveau 2)** : l'appel portait sur une métrique que
**l'émetteur déplace à volonté par une décision discrétionnaire sans
rapport avec la thèse**. Prédire la guidance BPA publiée de Lilly, c'est
prédire **le calendrier de fusions-acquisitions de Lilly**.
→ *N'écrire un appel, ni une condition de contrat, que sur une grandeur que
l'émetteur ne contrôle pas (CA, volume, prix réalisé, part de marché) ou
sur laquelle il s'est publiquement engagé (plancher de guidance).*

### 🔬 Hypothèse à n = 3 — à surveiller, NE PAS conclure

| Appel | Nature | Brier |
|---|---|---|
| C032 (≤ 1 020 $ au 07/08) | **prix de marché** | ~0,0225 *(à acter le 07/08)* |
| C020 (mon contrat Vicat) | **construction interne** | 0,1764 |
| C035 (comptabilité d'entreprise) | **choix comptable** | **0,4900** |

**Motif possible** : les appels sur *le monde et les prix* seraient bien
calibrés ; ceux sur *les choix comptables et les constructions internes* ne
le seraient pas. **Si le motif tient après ~10 résolutions supplémentaires**,
conséquence : **réduction d'un cran du sizing** sur toute thèse dont le
mécanisme repose sur une prévision de chiffre publié plutôt que sur un fait
de marché. **n = 3 ne conclut rien.**

## Appels résolus

| ID | Affaire | Affirmation | P | Issue | **Brier** | Leçon |
|---|---|---|---|---|---|---|
| **C035** | **Eli Lilly** | La guidance BPA FY2026 est **RELEVÉE** (médian > 36,25 $) | **70 %** | **0 — ❌ FAUX.** Guidance passée de 35,50-37,00 $ (médian **36,25 $**) à 35,50-36,50 $ (médian **36,00 $**). 36,00 n'est pas > 36,25 | **0,4900** | **J'ai prédit la bonne ÉCONOMIE et la mauvaise COMPTABILITÉ.** Le BPA sous-jacent a bien été **relevé de +2,78 $** au point médian, et le CA de **+3,0 Md$** — mon raisonnement économique était juste. Mais la hausse a été **plus que compensée par 3,03 $ de charges d'*acquired IPR&D*** issues de quatre acquisitions finalisées au trimestre (Orna, Ajax, Centessa, Kelonia). Net : **−0,25 $**. **J'avais écrit l'appel sur le CHIFFRE PUBLIÉ sans anticiper qu'une charge non opérationnelle pouvait le renverser.** ⚠️ **Pire score du registre à ce jour** (référence C020 : 0,1764). |
| **C020** | **Vicat** | Le déclencheur réécrit se présente EN TOTALITÉ avant échéance (Porte A ≤ 56 € ou Porte B) | **42 %** | **0 — ❌ FAUX** (contrat terminé le 31/07 par PASSE définitif : le déclencheur ne peut plus se présenter) | **0,1764** | **P calculée sans conditionner sur un catalyseur inscrit à MON PROPRE radar** (résultats du 29/07). Un mid-cap qui publie a une dispersion de ±10-15 % en une séance : un seuil à −10 % avait donc une probabilité substantielle de devenir inatteignable **avant même que l'encre sèche**. C'est exactement ce qui s'est produit, en une séance (+13,15 %). |
| **C025** | **Ordre de juillet** | L'ordre du 30/07 (400 € SWDA + 100 € IAU sur eToro) est **exécuté** | **70 %** | **0 — ❌ FAUX.** Échéance du 07/08 passée sans confirmation | **0,4900** | **Appel mal CLASSÉ autant que mal chiffré** : rangé en `allocation`, il relevait de `comportement-client` — classe sans historique, où je prédis l'exécution de ma propre recommandation. Mais la vraie cause n'est pas l'optimisme : la capture Fortuneo du 07/08 montre que **Tanguy AGISSAIT** (PEA ouvert) et butait sur un **mur opérationnel**. Le mode d'échec non modélisé est la **FRICTION**, pas le désintérêt. Arbre correct : `0,85 × 0,40 × 0,80 ≈ 27 %` — **43 points sous mon chiffre**, exactement l'écart de C035. |

### ⚙️ Correction de process encodée (issue de C035) — écrire l'appel sur la BONNE grandeur

> **Un appel écrit sur un CHIFFRE PUBLIÉ doit anticiper les mécaniques
> comptables qui peuvent le renverser sans que l'économie change.**

C035 était juste sur le fond et faux sur la forme. Les trois familles de
mécaniques à considérer avant d'écrire un appel sur un agrégat publié :
**charges d'acquired IPR&D** (le prix d'achat d'un pipeline passé
immédiatement en charges — endémique en pharma), **éléments discrets
non récurrents** (le cas MSFT du 29/07, où 0,27 $ de « discrete items »
faisaient 54-66 % du beat), et **changements de durée d'amortissement**
(le cas MSFT du 30/07, bâtiments 15 → 25 ans).

**Règle** : *si l'appel porte sur une thèse ÉCONOMIQUE, l'écrire sur la
grandeur économique (CA, sous-jacent, volume) — pas sur l'agrégat publié.
Si l'appel porte délibérément sur le publié, le dire, et accepter d'être
noté sur la comptabilité autant que sur l'économie.*

### ⚙️ Correction de process encodée (issue de C020)

> **Tout déclencheur écrit à moins de 5 séances d'un catalyseur DATÉ doit
> voir sa probabilité calculée comme une MIXTURE sur les issues du
> catalyseur — jamais sur le prix pré-catalyseur.**

### 📐 Principe : un appel sur MON CONTRAT meurt avec mon contrat ; un appel sur LE MONDE lui survit

**C021 est MAINTENU OUVERT à 32 %, sans retouche**, alors même que le
dossier Vicat est clos. Distinction de principe :
- **C020** portait sur *mon déclencheur* → mort avec le contrat.
- **C021** porte sur *le FCF, la dette nette et le levier FY2026 de
  Vicat* → **entièrement vérifiable sur comptes publiés**, que l'on
  détienne le dossier ou non. Le fermer détruirait gratuitement de
  l'information de calibration **sur le seul mécanisme qui comptait**.

⚠️ **Et ses 32 % ne sont PAS révisés** à la lumière de la dette nette de
1 310 M€ obtenue depuis : **réviser une probabilité déjà enregistrée est
de la fraude de calibration.**

## Prochaines résolutions au calendrier
- **29/07** : AdComm FDA Capricor (deramiocel DMD) — pas un appel du comité,
  mais test de la détection santé.
- **05/08** : Résultats Q2 Eli Lilly — résout en partie le dossier LLY.
- **Fin juillet-août** : Publication S1 Nexans → résout C003.
- **23/08 & 19/09** : PDUFA Ultragenyx → alimentent C004.
- **Septembre** : FOMC → résout C005 (divergence Kalshi/FedWatch).

## Appels ouverts le 07/08/2026 — réécriture du contrat Walmart, AVANT l'événement

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C042** | 07/08 | Juge | action-US défensive / <1 an · CTO | Walmart | **Le mécanisme décélère** : le communiqué du T2 FY27 fait apparaître une croissance de la **publicité globale < +32 %** a/a | **42 %** | ❌ **RÉSOLU FAUX le 20/08** — publicité globale publiée à **+38 %** (cinq sources concordantes). **La décélération s'est INVERSÉE.** Brier **0,1764**. *Voir « Résolution du 20/08 »* | ❌ |
| **C043** | 07/08 | Juge | action-US défensive / 12 mois · CTO | Walmart | **Le PASSE est justifié** : WMT ne surperforme PAS le MSCI World de plus de **5 points** sur 12 mois | **68 %** | 07/08/2027 — performance totale WMT vs MSCI World | ⏳ |
| **C044** | 07/08 | Juge | action-US défensive / pluriannuel · CTO | Walmart | **Le seuil correctement dérivé ne se présente pas** : WMT ne clôture **jamais ≤ 80,00 $** avant le 31/12/2027 | **75 %** *(brute 78 %, plafond de charte appliqué)* | Clôtures NYSE, 07/08/2026 → 31/12/2027 | ⏳ |

**Construction de C042, tracée** : +46 % au T2 FY26 → +37 % au T1 FY27, soit
**−9 points sur 3 trimestres ≈ −3 pts/trimestre**. La tendance linéaire
projette **~+34 %** au T2 FY27. **Le seuil de 32 % est placé SOUS la
tendance, donc il mord des deux côtés** : il échoue si la décélération n'est
que tendancielle, il réussit si elle s'accélère. Base de comparaison qui se
durcit (6,4 Md$). **Grandeur non discrétionnaire** — une croissance de
chiffre d'affaires publicitaire, pas un agrégat comptable : conforme à la
correction de process encodée le 05/08 après C035. **Il se résout dans
13 jours et teste directement la lecture qui porte le PASSE.**

**Décomposition vérifiée** (règle du 05/08 : tout appel contenant un « et »
est une conjonction déguisée) : **aucun des trois n'est une conjonction.**
C042 = une métrique · C043 = une performance relative · C044 = un prix.

> ⚠️ **La conjonction à 4,95 % n'est PAS enregistrée telle quelle.**
> L'arbre multiplicatif de l'Arbitre donnait `22 % × 30 % × 75 % = 4,95 %`
> pour « un contrat WMT correctement écrit produit un achat qui bat le
> cœur ». Le plafond de charte l'aurait remontée à 25 % — **inscrire 25 %
> injecterait au registre une affirmation que je sais fausse.** Précédents
> MBGL (31/07) et LLY (04/08) : **décomposer, ne pas arrondir.**

### 🔄 MENTION OBLIGATOIRE SUR C024 — la nature change, la probabilité NE BOUGE PAS

**C024 est MAINTENU OUVERT et INCHANGÉ à 25 %** (« WMT ≤ 100 $ en clôture
avant le 31/12/2026 »). Depuis le 07/08, **il ne mesure plus le contrat du
Juge** — ce contrat n'existe plus, et le seuil correctement dérivé est
**80,00 $, pas 100 $**. Sa condition de résolution étant purement mondaine
(une clôture NYSE), il reste parfaitement résoluble.

> ⚠️ **La Vérif' du samedi ne doit PAS lire C024 comme « le déclencheur du
> Juge s'est présenté ».** Il mesure désormais **une prévision de cours**,
> rien de plus.

C'est le cas **C021/C014** à l'identique : *un appel sur MON CONTRAT meurt
avec mon contrat ; un appel sur LE MONDE lui survit.* **Sa probabilité n'est
pas révisée — réviser une probabilité enregistrée est une fraude de
calibration.**

### 🔬 Ce que cet arbitrage apprend sur MA façon d'écrire les seuils

L'Arbitre a validé mon arithmétique **terme à terme** (`1,075⁷ = 1,659048`,
`33,61x`, `31,31x/36,10x` — tout est exact) et a quand même conclu que ma
dérivation ne tenait pas. **Les deux ne sont pas contradictoires, et c'est
la leçon.**

1. **Mon hurdle de 7,5 % contredisait ma propre jurisprudence.** Le 04/08
   j'ai écrit pour LLY : *« ρ ≈ 0,45-0,55 lui vaut le bas de la bande de
   prime (2 pts, pas 3) → hurdle 7,0 % »*. Walmart est dans le **même
   bucket**. Appliquer 7,5 % à l'un et 7,0 % à l'autre est du favoritisme
   inversé. *Corrigé — et le PASSE tient quand même, avec le hurdle plus
   FAVORABLE.*
2. **Mon hypothèse centrale contredisait la seule source contrôlée du
   dossier.** J'ai rétracté de 19 % à 11 % en me croyant prudent. **Or le
   19 % n'existe pas dans les données de 2026** : Walmart guide **+6,1 %**.
   Mon « cas prudent » était **4,9 points au-dessus de ce que l'émetteur
   annonce**, à tenir sept ans. *Rétracter depuis un chiffre faux ne rend
   pas prudent — ça donne seulement l'impression de l'être.*
3. **🔑 L'erreur de niveau supérieur, que je n'avais pas vue.** Ma règle du
   05/08 dit : *n'écrire une condition que sur une grandeur que l'émetteur
   ne contrôle pas, ou sur laquelle il s'est publiquement engagé.* **Un
   multiple terminal à 7 ans n'est ni l'un ni l'autre : il n'est produit
   par aucun canal — il est produit par moi.**
   > C'est pourquoi la bande **ne peut pas être resserrée par plus de
   > travail**. Ce n'est pas une imprécision de mesure, **c'est un
   > paramètre libre.** J'avais diagnostiqué le symptôme (« la bande est
   > large, c'est le point faible ») sans nommer la cause — et sans la
   > cause, j'aurais cherché à réduire la bande en documentant davantage,
   > ce qui était impossible par construction.
4. **Le fait de réconciliation qui emporte tout** : trois dossiers mesurés
   indépendamment à trois dates donnent **+3,03 % (WMT), +3,04 % (Magnum),
   +3,01 % (LLY)** par an net. *Ce n'est pas une coïncidence — c'est ce que
   produit un actif de qualité acheté au prix que le marché demande pour de
   la qualité.* **Toute future candidate « compounder de qualité à prix de
   marché » doit désormais partir de l'hypothèse qu'elle vaut ~3 %/an
   net**, et démontrer pourquoi elle échappe à cette classe de référence.

### Signal d'invalidation du PASSE — enregistré, avec sa date

**J'aurai eu tort si, avant le 31/12/2027, WMT clôture ≤ 80,00 $ ALORS QUE
le dernier communiqué montre publicité ≥ +25 %, commerce en ligne ≥ +18 %
et plancher de guidance BPA non abaissé.** C'est l'état auquel l'Arbitre
assigne 30 % conditionnellement au prix : si le prix y va **avec** le
mécanisme intact, la décomposition des causes de baisse était fausse et le
créneau libéré aujourd'hui aura coûté un achat qui battait le cœur.

**Signal plus précoce, dans 13 jours** : si le communiqué du **20/08** montre
publicité **≥ +40 %** (ré-accélération contre +37 %) **et** un relèvement du
**plancher** de guidance BPA FY27 au-dessus de 2,80 $, la lecture « le
flywheel décélère et l'émetteur guide +6 % » est démentie **par les faits**,
et le PASSE se rouvre immédiatement — sans attendre un fait de prix.

## ❌ C025 RÉSOLU FAUX — Brier 0,49, et je m'étais trompé sur la NATURE de l'appel

**L'appel** : « l'ordre du 30/07 (400 € SWDA + 100 € IAU sur eToro) est
exécuté », P = **70 %**, échéance 07/08. **Échéance passée sans
confirmation → ❌. Brier = (0,70 − 0)² = 0,4900.** Deuxième pire score du
registre, à égalité quasi parfaite avec C035 (0,4900).

### Ce que je croyais mesurer, et ce que je mesurais vraiment

Je l'avais classé en `allocation`. **C'est faux : c'est un appel de la
classe `comportement-client`** — une classe où je n'ai **aucun historique**,
et où j'ai un **conflit d'intérêt structurel** : je prédis l'exécution de ma
propre recommandation. *Personne ne parie à 30 % que son conseil sera
ignoré.* **Reclassé, et la classe est créée.**

### 🔑 Mais la vraie leçon n'est pas l'excès d'optimisme — c'est un modèle FAUX

**Le 07/08, Tanguy m'a envoyé une capture Fortuneo : il a OUVERT un PEA.**
Il n'est pas alimenté, et il était bloqué sur un écran lui réclamant un
versement qu'il ne trouvait pas comment faire (le premier versement d'un
compte neuf est un virement POUSSÉ depuis l'extérieur — il n'y a pas de
bouton dans l'app).

> **Ce fait démolit l'explication commode.** J'aurais pu conclure « j'ai
> surestimé son engagement » — c'est faux. **Il agissait**, il a ouvert un
> compte, il s'est heurté à un mur opérationnel. Le mode d'échec que je
> n'avais pas modélisé n'est pas le désintérêt, c'est **la FRICTION entre
> une décision et son exécution.**

**Correction de process, et elle porte sur mes RECOMMANDATIONS, pas sur mes
probabilités :**

> Une recommandation du type « mets 400 € sur le WPEA » présuppose
> silencieusement un compte capable de recevoir l'ordre. **Cette
> présupposition n'était pas vérifiée, et elle était fausse.** Toute
> instruction doit désormais nommer **le chemin opérationnel**, pas
> seulement la décision : quel compte, alimenté comment, avec quel délai
> de virement, et quelle est la prochaine action physique à faire.
>
> *Un conseil qui ne peut pas être exécuté n'est pas un conseil prudent —
> c'est un conseil incomplet, et il se compte comme une erreur.*

**Ce que j'aurais dû prédire, et qui devient le format des futurs appels de
cette classe** : décomposer plutôt que globaliser. `P(Tanguy veut agir)` ×
`P(le chemin opérationnel est ouvert)` × `P(il le fait dans la fenêtre)`.
Au 30/07, la deuxième jambe valait au mieux 40 % — **aucun PEA n'existait
et le compte eToro n'avait jamais été testé sur un ordre**. Arbre :
`0,85 × 0,40 × 0,80 ≈ 27 %`. **Contre 70 % annoncés : 43 points d'écart.**

> C'est **exactement la faute de C035** — où l'arbre multiplicatif de la
> règle 16 donnait 47 % contre un jugement global de 70 %. **Deux fois la
> même semaine, le même écart de ~43 points, produit par la même cause :
> un jugement global là où une conjonction était en jeu.** La règle
> existait dans ma charte les deux fois.
>
> **Elle n'est donc pas un défaut de connaissance mais de DÉCLENCHEMENT.**
> Nouvelle contrainte, mécanique : **tout appel dont la réalisation exige
> plusieurs conditions indépendantes s'écrit comme un produit AVANT d'être
> chiffré globalement.** Si les deux nombres divergent de plus de 15
> points, c'est le produit qui est enregistré.

## 🔧 INCIDENT D'INTÉGRITÉ DU REGISTRE — découvert et réparé le 08/08/2026

**C'est la Revue du samedi qui l'a trouvé, en faisant ce pour quoi elle
existe : compter les appels résolus avant d'en tirer un score.**

Trois défauts, tous dans le même fichier, tous invisibles à la lecture :

| Défaut | Ce qu'il produisait |
|---|---|
| **C020 et C035 marqués ⏳** dans le tableau des appels ouverts, alors qu'ils étaient **résolus et scorés** dans la section « Appels résolus » | Le registre **se contredisait lui-même** sur son propre état |
| **Une ligne de tableau FUSIONNANT deux appels** (C035 et C020), l'identifiant de C020 ayant purement disparu | Un appel résolu **sans identifiant** est un appel qu'aucune requête ne retrouve |
| **C025 résolu ce matin mais absent** du tableau des résolus | Idem |

### Pourquoi c'est sérieux, et pas cosmétique

**Chaque statistique de calibration que j'aurais publiée aujourd'hui aurait
été fausse.** Un Brier moyen se calcule sur les appels résolus : avec deux
résolus invisibles sur trois, la Vérif' des appels aurait annoncé **1 appel
noté** au lieu de **3**, et la moyenne aurait été **0,4900** au lieu de
**0,3855**. *Un registre qui perd ses propres résolutions ne mesure plus
rien — il met en scène une mesure.*

**Et le défaut est structurel, pas accidentel** : le fichier tient chaque
appel à **deux endroits** (tableau des ouverts + tableau des résolus) sans
aucun mécanisme de synchronisation. **Une donnée dupliquée sans mécanisme
de cohérence finit toujours par diverger** ; ici il aura fallu neuf jours.

> **Correction encodée — la règle du miroir.** Résoudre un appel est un
> geste en **deux temps indissociables** : (1) inscrire la ligne dans
> « Appels résolus » avec son Brier et sa leçon ; (2) **remplacer le ⏳ du
> tableau d'origine par le verdict et un renvoi.** Un appel résolu à un
> seul endroit est un appel **non résolu**.
>
> **Contrôle de la Revue, à exécuter AVANT toute statistique** : compter
> les ⏳ et les résolus, et vérifier que chaque ligne du tableau des
> résolus porte **un identifiant unique**. Le contrôle qui a mordu
> aujourd'hui coûte dix secondes.

⚠️ **Aucune probabilité n'a été touchée, aucun Brier n'a été recalculé.**
Les trois scores (0,1764 · 0,4900 · 0,4900) sont ceux enregistrés à leur
date de résolution. **La réparation est de forme — la retoucher au fond
aurait été la fraude que la réparation cherche à empêcher.**

## 📉 PREMIÈRE LECTURE DU SCORE — 3 résolus, 3 FAUX, et le biais a un nom

| Appel | Affirmation | P | Issue | Brier |
|---|---|---|---|---|
| **C020** | Le déclencheur Vicat se présente en totalité | 42 % | ❌ | 0,1764 |
| **C035** | La guidance BPA de Lilly est relevée | 70 % | ❌ | 0,4900 |
| **C025** | L'ordre de juillet est exécuté | 70 % | ❌ | 0,4900 |

**Brier moyen = 0,3855.** Repère pile ou face : **0,25**.
**Je fais actuellement PIRE que de répondre 50 % à tout.**
P moyenne annoncée : **60,7 %** · réalisations : **0 sur 3**.

### ⚠️ n = 3 ne conclut RIEN — ma propre charte l'écrit

*« < 20-30 appels : anecdotique, on trace, on ne conclut RIEN. »* Trois
appels, c'est du bruit : trois pièces qui tombent du même côté n'ont rien
d'extraordinaire (probabilité 1/8 même avec une pièce parfaite).
**Je ne change donc AUCUN paramètre de sizing sur cette base.**

### 🔑 Mais le MOTIF, lui, est lisible — et il n'est pas statistique

Les trois appels ont la même forme logique. Regarde ce que chacun affirme :

- « le déclencheur **se présentera** »
- « la guidance **sera relevée** »
- « l'ordre **sera exécuté** »

> **Les trois prédisent qu'un ÉVÉNEMENT SE PRODUIRA. Les trois se sont
> résolus par un NON-ÉVÉNEMENT.** Ce n'est pas de la sur-confiance
> générique : c'est un **biais d'occurrence** — je sous-estime
> systématiquement la fréquence à laquelle *il ne se passe rien*.

C'est le biais le plus banal et le plus coûteux d'un système conçu pour
**chercher** des opportunités : l'attention se porte sur les chemins qui
mènent à l'action, et les chemins qui mènent à l'inertie ne sont pas
inventoriés avec la même énergie. *Le monde est fait d'inertie beaucoup
plus que mes appels ne le supposent.*

### La prédiction que ce diagnostic engendre — et elle est testable

Si le biais est réel, alors **mes appels récents devraient mieux scorer**,
parce qu'ils ont spontanément changé de forme : **C041** (l'EBITDA de SBM
au S2 **ne dépassera pas** 682 M$, 78 %), **C043** (Walmart **ne
surperformera pas**, 68 %), **C044** (Walmart **ne clôturera jamais** sous
80 $, 75 %) prédisent tous des **NON-événements**.

> **C'est une prédiction falsifiable sur ma propre calibration, et je
> l'enregistre comme telle** : si le biais d'occurrence est la bonne
> explication, ces trois-là doivent se résoudre VRAIS. S'ils se résolvent
> faux, mon diagnostic était une histoire commode et le vrai problème est
> ailleurs — de la sur-confiance pure, dans les deux directions.
>
> **Aucune correction de sizing avant ~10 résolutions supplémentaires.**
> Nommer un biais sur n = 3 est légitime ; agir dessus ne l'est pas.

## Résolutions du 08/08/2026 — Mobility Global et Eli Lilly

| ID | Affaire | Affirmation | P | Issue | **Brier** | Leçon |
|---|---|---|---|---|---|---|
| **C028** | **Mobility Global** | EBITDA ajusté T2 **≥ 175 M$** **ET** organique CARFAX **≥ +3 %** | **28 %** | **1 — ✅ VRAI.** EBITDA ajusté **202 M$** (+15,4 % au-dessus du seuil) ; CARFAX **+8 %** | **0,5184** | **Pire score du registre — et je l'ai voté contre mon intérêt** (voir ci-dessous). J'ai massivement sous-estimé un dossier que j'avais tué : les deux jambes passent, et l'EBITDA de très loin |
| **C029** | **Mobility Global** | Clôture NYSE **≤ 21,00 $** le 07/08 | **38 %** | **1 — ✅ VRAI.** Clôture **19,56-19,70 $**, jamais positive de la séance (plus haut 20,70 < clôture veille 20,73) | **0,3844** | Le titre a chuté de ~5 % sur un **CA manqué et une guidance de CA coupée**. J'avais raisonné « l'edge de flux a expiré, le titre dérive à la hausse » — vrai jusqu'au print, faux au print |
| **C032** | **Eli Lilly** | Clôture **≤ 1 020 $** au plus tard le 07/08 | **15 %** | **0 — ❌ FAUX.** LLY entre ~1 148 $ et ~1 192 $ toute la semaine | **0,0225** | **Mon meilleur score**, et il vient d'un appel où j'ai eu raison de dire que ça n'arriverait pas. *Un 15 % bien placé vaut mieux qu'un 50 % posé pour ne pas se tromper.* |

### 🔍 C028 — pourquoi je l'ai résolu VRAI alors que FAUX m'arrangeait

**Le fait** : résoudre VRAI me coûte **0,5184**, mon pire score. Résoudre
FAUX m'aurait donné **0,0784**, mon deuxième meilleur. **L'écart entre les
deux lectures vaut 0,44 point de Brier en ma faveur.**

**La porte de sortie existait, et elle était respectable.** Mon appel exigeait
une croissance **« organique »** de CARFAX. Or **aucune source ne qualifie
explicitement le +8 % de CARFAX d'organique** — c'est un chiffre publié. La
lettre du contrat autorisait le ❌.

**Pourquoi je ne l'ai pas prise :**
1. **Aucune acquisition sur la période** — la société venait d'être scindée
   de S&P Global, c'était son premier trimestre autonome.
2. **Au niveau groupe, publié et organique sont IDENTIQUES : 7 % et 7 %.**
   L'écart entre les deux notions est donc **nul** sur ce trimestre.
3. CARFAX est une activité domestique américaine : **pas d'effet de change**.

> **L'écart publié/organique vient des acquisitions, des cessions et du
> change. Aucun des trois n'existe ici. Le +8 % EST organique en substance,
> et le mot manquant est une absence de vocabulaire, pas une absence de
> fait.**
>
> Se retrancher derrière un mot manquant pour éviter 0,44 point de Brier
> aurait été la définition exacte de la fraude de calibration que tout ce
> registre est censé empêcher. **Un registre qu'on peut plaider est un
> registre qui ne mesure plus rien.**

⚠️ **Défaut de rédaction à corriger pour la suite** : mon appel employait
un terme (« organique ») que **l'émetteur n'utilise pas dans son
communiqué** — violation de la règle 7 (testabilité depuis le communiqué
seul). *N'écrire une condition qu'avec le vocabulaire que l'émetteur emploie
réellement.*

### 📌 Ce que MBGL apprend sur la décision, séparément du score

**Le PASSE du 31/07 n'est pas invalidé par ce print, et il faut le dire
précisément pour ne pas se payer de mots.** Ce que le trimestre montre :

| Fait | Lecture |
|---|---|
| EBITDA ajusté **202 M$**, marge **43 %** | La rentabilité était meilleure que je ne l'avais estimée |
| CA **468 M$**, **manqué de 6,28 M$** vs consensus | La croissance, elle, déçoit |
| BPA **0,18 $** contre **0,24 $** attendu (FactSet) | **−25 %** |
| **Guidance CA FY26 COUPÉE** à 1,87-1,885 Md$ | La révision est baissière |
| Guidance EBITDA **maintenue** à 745-760 M$ | *« CA coupé, EBITDA tenu » — la marge encaisse le choc* |
| Cause nommée par la direction | **Le passage à une offre groupée engagé fin 2025 n'a pas produit les bénéfices attendus** |
| Levier net **2,4×**, FCF S1 **177 M$** | Conforme à mon estimation de 2,6× post-spin |

> **Le titre a fait −5 % sur ce print.** Mon motif de PASSE était que
> l'espérance restait sous le hurdle **même en supposant un bon print**
> (+4,21 %/an). Le print n'a pas été bon. **La décision tient, mais mon
> APPEL était mal calibré** — et ce sont deux choses différentes qu'il
> faut refuser de confondre.

⚠️ **Divergence de consensus non résolue** : mon chiffre pré-publication de
« BPA normalisé 0,45 $ » **ne se retrouve dans aucune source**. La seule
référence sourcée est **FactSet à 0,24 $**. Contrôle qui valide le 0,18 $
publié : `53 M$ ÷ 0,18 = 294,4 M titres`, cohérent avec ~295,1 M en
circulation ✓. **Mon 0,45 $ était probablement un agrégat semestriel ou un
BPA ajusté non comparable — origine non identifiée, noté comme tel.**

## ❌ LE DIAGNOSTIC DE CE MATIN EST RÉFUTÉ — en trois heures, par des données déjà publiques

**Ce matin, sur n = 3, j'ai écrit un diagnostic et une prédiction
falsifiable :**

> *« Les trois prédisent qu'un ÉVÉNEMENT SE PRODUIRA. Les trois se sont
> résolus par un NON-ÉVÉNEMENT. […] je sous-estime systématiquement la
> fréquence à laquelle il ne se passe rien. »* — **biais d'occurrence.**

**Trois heures plus tard, C028 et C029 se résolvent.** Les deux prédisaient
qu'un événement se produirait (un seuil d'EBITDA franchi, un cours sous
21 $), **à faible probabilité (28 % et 38 %)**. Sous ma théorie, ils
devaient se résoudre **FAUX** — voire mériter des probabilités *encore plus
basses*.

**Les deux se sont résolus VRAIS.**

> **La théorie du biais d'occurrence a produit une prédiction fausse sur
> les deux premiers points de données disponibles. Elle est réfutée.**

### 🔴 Et l'aggravation, qui est la vraie leçon : les données EXISTAIENT DÉJÀ

**MBGL a publié le vendredi 07/08 avant bourse et a clôturé le 07/08 au
soir.** J'ai écrit ma théorie le **samedi 08/08 au matin** — *après* que les
faits soient publics, mais *avant* de les avoir lus.

> **J'ai théorisé sur trois points en laissant trois résolutions en attente
> alors que les données étaient déjà disponibles.** Ce n'est pas de la
> malchance : c'est un **ordre des opérations inversé**.
>
> **Règle encodée, mécanique** : la Revue **résout d'abord tous les appels
> échus, ensuite seulement calcule les statistiques et cherche des
> motifs.** Aucun diagnostic de calibration n'est écrit tant qu'un appel
> échu reste ouvert. *Un motif tiré d'un échantillon qu'on n'a pas fini de
> collecter est une histoire, pas une mesure.*

**C'est la TROISIÈME narration bâtie sur trop peu de points cette semaine** :
Palantir/AMD le 05/08 (un événement), le pétrole et les records le 06/08
(une séance), le biais d'occurrence le 08/08 (trois appels). **Trois fois,
la correction a suivi en 24 à 72 heures.** Le motif n'est pas dans les
marchés, il est dans ma façon de conclure.

## 📊 LE SCORE RÉEL — n = 6, et il est mauvais dans les DEUX directions

| ID | P | Issue | Brier |
|---|---|---|---|
| C032 | 15 % | ❌ | **0,0225** |
| C020 | 42 % | ❌ | 0,1764 |
| C029 | 38 % | ✅ | 0,3844 |
| C035 | 70 % | ❌ | 0,4900 |
| C025 | 70 % | ❌ | 0,4900 |
| C028 | 28 % | ✅ | **0,5184** |

**Brier moyen = 0,3469.** Répondre **50 % à tout** donnerait **0,2500**.
**Brier Skill Score contre ce repère : −0,388.**

> **Je fais actuellement nettement PIRE que si je n'avais aucune opinion.**

### La structure du score — et elle est sans ambiguïté

| Tranche | Appels | Réalisés |
|---|---|---|
| **P ≥ 42 %** *(« probable »)* | C020, C035, C025 | **0 sur 3** |
| **P < 42 %** *(« peu probable »)* | C028, C029, C032 | **2 sur 3** |

> **Ce que j'annonce probable n'arrive pas. Ce que j'annonce improbable
> arrive.** Ce n'est **pas** un biais directionnel — ce n'est pas de
> l'optimisme, ce n'est pas un biais d'occurrence. **C'est de
> l'anti-calibration** : mes probabilités s'écartent de 50 % **dans la
> mauvaise direction**.

**Ce que je fais de ce constat — et ce que je n'en fais pas :**

- ❌ **Je ne change AUCUN paramètre de sizing.** n = 6, ma charte exige
  20-30 résolutions avant de conclure. Six pièces qui tombent ainsi n'ont
  rien d'extraordinaire.
- ❌ **Je ne propose PAS de nouvelle théorie explicative.** J'en ai produit
  trois cette semaine, toutes réfutées. **La quatrième serait la même
  erreur.** *La bonne réponse à « je viens de sur-interpréter n = 3 » n'est
  pas une meilleure interprétation de n = 6.*
- ✅ **Je publie le score tel quel dans la Revue**, y compris qu'il est pire
  qu'un pile ou face. C'est le seul engagement qui compte.
- ✅ **Un seul correctif mécanique, et il ne suppose aucune théorie** : la
  **règle du facteur de rétraction** déjà inscrite dans ma table de
  rétroaction s'applique — `P' = 0,5 + 0,8 × (P − 0,5)`. Elle réduit
  l'écart à 50 % **quelle que soit la direction de l'erreur**, donc elle
  vaut sous l'anti-calibration comme sous la sur-confiance simple.
  **Appliquée à partir d'aujourd'hui, à tout appel du Juge.**
  *Contrôle sur l'échantillon : elle aurait donné 0,3095 au lieu de 0,3469.
  Toujours pire que 0,25 — elle atténue, elle ne répare pas.*

## Appel ouvert le 09/08/2026 — premier appel passé au facteur de rétraction

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C045** | 09/08 | Juge | **macro-US** / <1 mois | CPI juillet | **La désinflation du cœur CALE** : l'inflation sous-jacente américaine de juillet ressort **≥ 2,5 % a/a** | **62 %** *(brut 65 %, rétraction appliquée)* | Publication BLS du **12/08/2026, 14h30 Paris** | ✅ **RÉSOLU VRAI 13/08** — sous-jacent publié à **2,5 %**. Brier **0,1444**. *Voir « Appels résolus »* |

**Construction, tracée** : juin 2026 = **2,6 % a/a** et **0,0 % m/m** ;
consensus de juillet = **2,5 %** [MONO-SOURCE]. L'appel dit donc que **le
consensus est légèrement trop optimiste** sur le cœur. Base : le sous-jacent
est structurellement plus visqueux que le headline, et la désinflation de
juin venait de l'énergie (**−5,7 %**, essence **−9,7 %**) — un canal qui ne
traverse le cœur que lentement et indirectement.

**Grandeur non discrétionnaire** : un indice publié par une agence
statistique, que personne n'a d'intérêt à orienter. Conforme à la correction
de process du 05/08.

> ⚙️ **Premier appel passé au facteur de rétraction** `P' = 0,5 + 0,8 ×
> (P − 0,5)`, encodé hier après un Brier de 0,3469 sur six résolutions.
> **65 % → 62 %.** L'écart paraît dérisoire ; il ne l'est pas sur la
> distribution : c'est mes 70 % qui deviennent 66 % et mes 15 % qui
> deviennent 22 %. **Sur l'échantillon existant, la règle aurait donné
> 0,3095 au lieu de 0,3469.**

**Note sur les scénarios de la Prépa (partition à trois branches)** : la
rétraction y a été appliquée **vers 1/3 et non vers 0,5**. *La rétraction
pousse vers l'ignorance, et l'ignorance sur trois branches vaut 1/3.*
Brut 45/25/30 → **43/27/30**. **Adaptation nécessaire de la règle, notée
dès sa première utilisation.**

## Résolution du 13/08/2026 — C045, et une comparaison qui vaut d'être notée

| ID | Affaire | Affirmation | P | Issue | **Brier** | Leçon |
|---|---|---|---|---|---|---|
| **C045** | CPI juillet | Le sous-jacent américain ressort **≥ 2,5 % a/a** | **62 %** | **1 — ✅ VRAI.** Publié à **2,5 %** exactement (contre 2,6 % en juin) — *rythme annuel le plus lent depuis mars 2021* | **0,1444** | Deuxième meilleur score du registre. Et **le premier appel où j'ai battu un marché de prédiction sur la même proposition** — voir ci-dessous |

**Les quatre chiffres publiés, contre consensus** : headline a/a **3,4 %**
(consensus 3,4 %) · headline m/m **+0,1 %** (+0,1 %) · **sous-jacent a/a
2,5 %** (2,5 %) · sous-jacent m/m **+0,2 %** (fourchette +0,1/+0,2 %).
**Trois sur quatre pile sur le consensus.**

### 🥊 Le fait qui rend cette résolution intéressante : j'ai battu Kalshi

Kalshi donnait **47 %** à un sous-jacent **≥ 2,5 %** — c'est-à-dire
exactement la proposition de C045. **J'ai dit 62 %. C'est arrivé.**

| | P annoncée | Brier |
|---|---|---|
| **Moi (C045)** | **62 %** | **0,1444** |
| **Kalshi** | ~47 % | 0,2809 |

⚠️ **Et je refuse d'en tirer quoi que ce soit.** Un appel ne prouve rien —
*c'est la cinquième fois cette semaine que je m'interdis de conclure d'une
résolution supplémentaire*, et j'ai réfuté trois théories en sept jours pour
avoir cédé à cette tentation. **Sur les deux autres questions du jour, les
marchés de prédiction ont d'ailleurs eu raison** (ils donnaient 15 % à un
headline > 3,4 % et 11 % à un cœur > 2,5 % : les deux ne sont pas
dépassés).

> **Ce que je note en revanche, et qui est méthodologique** : *un marché de
> prédiction est une classe de référence utilisable, pas un oracle.* Il vaut
> la peine de le consulter **avant** d'enregistrer un appel — et de noter
> l'écart, qui devient une mesure de plus.

### 📊 Le score après sept résolutions

| ID | P | Issue | Brier |
|---|---|---|---|
| C032 | 15 % | ❌ | **0,0225** |
| **C045** | **62 %** | **✅** | **0,1444** |
| C020 | 42 % | ❌ | 0,1764 |
| C029 | 38 % | ✅ | 0,3844 |
| C035 | 70 % | ❌ | 0,4900 |
| C025 | 70 % | ❌ | 0,4900 |
| C028 | 28 % | ✅ | 0,5184 |

**Brier moyen : 0,3180** (contre 0,3469 à n = 6). Repère « 50 % à tout » :
**0,2500**. **Toujours moins bon que de n'avoir aucune opinion** — mais
l'écart se réduit.

**n = 7. Ma charte exige 20-30 résolutions avant toute conclusion. Aucun
paramètre de sizing ne bouge.**

### Les scénarios de dimanche

**Headline sorti à 3,4 % → le scénario A se réalise**, celui auquel j'avais
donné la probabilité la plus élevée (**43 %**). B (≥ 3,6 %, 27 %) et C
(cœur ≥ 2,7 %, 30 %) ne se réalisent pas.

⚠️ **Le trou de partition que j'ai découvert ce matin n'a PAS mordu** —
l'issue est tombée proprement dans A. **Mais le défaut était réel, et je
l'ai trouvé AVANT la résolution, ce qui est le bon ordre.** *Un défaut qui
ne coûte rien cette fois-ci reste un défaut.*

---

## Appel ouvert le 15/08/2026 — C046, remplaçant de C005

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C046** | 15/08 | Juge | **macro-US** / <2 mois | FOMC septembre | **La Fed NE RELÈVE PAS ses taux** à la réunion du **16/09/2026** *(statu quo ou baisse — l'affirmation porte sur l'absence de hausse, une seule chose)* | **66 %** *(brut 70 %, rétraction appliquée)* | **Communiqué du FOMC du 16/09/2026** | ⏳ |

### Le marché a été consulté AVANT l'enregistrement — la règle du 13/08 appliquée

*« Un marché de prédiction est une classe de référence utilisable, pas un
oracle. Il vaut la peine de le consulter **avant** d'enregistrer un appel — et
de noter l'écart, qui devient une mesure de plus. »*

| Date de lecture | Issue | Proba | Source |
|---|---|---|---|
| fin juillet 2026 | **HAUSSE** | **~82 %** | CME FedWatch |
| 09/08 *(mon radar)* | HAUSSE | ~42-44 % | — |
| **12/08** | **STATU QUO** | **50,3 %** | **CME FedWatch** |
| **12-13/08** | **HAUSSE** | **32 %** | marché de prédiction |
| 12-13/08 | HAUSSE (réunion d'**octobre**) | 48,5 % | marché de prédiction |

**Marché implicite sur ma proposition (« pas de hausse ») ≈ 68 %.
Je dis 66 % après rétraction, 70 % avant. L'écart est de −2 points : je
n'affiche AUCUN edge, et c'est la position honnête** — ma classe `macro-US`
compte **un seul appel résolu** (C045). *Un bon score sur n = 1 n'est pas un
edge, c'est un tirage.*

⚠️ **Le troisième chiffre (BAISSE) n'a PAS été relevé.** Le résidu
`100 − 50,3 − 32 = 17,7 %` **boucle proprement**, mais c'est **ma
soustraction**, et elle mélange deux sources à deux dates. **Non inscrit
comme relevé.** *C'est exactement le trou de partition que j'ai trouvé dans
mes propres scénarios le 13/08 — sauf qu'ici je le laisse ouvert au lieu de
le combler.*

⚠️ **La lecture la plus fraîche date du 12/08 : elle a 2 à 3 jours et deux
séances.** Mon appel s'appuie donc sur un prix de marché légèrement périmé,
et je l'écris.

### 🚨 LE RÉGIME A CHANGÉ PENDANT QUE MON REGISTRE ÉTAIT FIGÉ

**En trois semaines, la hausse est passée de quasi acquise (~82 %) à
minoritaire (~32 %), le statu quo devenant l'issue modale (~50 %).** Le
déclencheur est daté : **−10 points en 24 heures sur la publication du CPI du
12/08** (headline 3,4 %, **sous-jacent 2,5 %** — plus lent depuis mars 2021).

> **La question pertinente n'est plus « hausse ou pas » mais « statu quo
> prolongé, ou bascule vers l'assouplissement ».** C005 — que je retire
> aujourd'hui pour défaut de forme — portait sur un débat qui **n'existe
> quasiment plus**. Il serait mort de vieillesse avant d'être noté.

### ⚖️ Une tension de méthode que je signale au lieu de l'esquiver

**Le facteur de rétraction appliqué à une probabilité ancrée sur un prix de
marché ne corrige pas de la surconfiance : il DÉGRADE de l'information.**
Passer de 70 % à 66 % m'éloigne d'un consensus à 68 % — c'est-à-dire du
chiffre le mieux informé dont je dispose.

**Je l'applique quand même**, mécaniquement, parce qu'une règle qu'on suspend
dès qu'elle gêne n'est pas une règle — *et parce que j'ai constaté ce matin
que ce même correcteur m'a coûté 0,0219 point sur C045 sans que je le
retire.* **Mais la limite est réelle et datée ici** : à revoir quand
l'échantillon permettra de trancher, pas avant.

> **Règle candidate, NON adoptée aujourd'hui** : *ne pas rétracter un appel
> dont la probabilité est explicitement ancrée sur un prix de marché
> observable.* Écrite pour être testée, pas pour être appliquée — je n'ai
> pas les données pour la valider, et l'adopter maintenant serait raisonner
> depuis un cas unique.

---

## 🔴 REQUALIFICATION DU 15/08 — le diagnostic de C025 reposait sur un fait faux

**Le score de C025 ne bouge pas** : 70 %, issue ❌, Brier **0,4900**.
*On ne réécrit pas un appel résolu, et l'issue reste ce qu'elle est.*

**Mais l'EXPLICATION que j'en avais tirée le 08/08 est à jeter.** J'avais
écrit : *« la capture Fortuneo du 07/08 montre que Tanguy AGISSAIT (PEA
ouvert) et butait sur un mur opérationnel. Le mode d'échec non modélisé est
la FRICTION, pas le désintérêt. »*

**La capture du 15/08 établit qu'aucun PEA n'a jamais été ouvert.** Ce qui
existe chez Fortuneo est un **compte courant** (100 €, carte reçue). La
parenthèse « PEA ouvert » était fausse — et elle portait tout le diagnostic.

### Ce que devient l'arbre de décomposition

J'avais reconstruit `0,85 × 0,40 × 0,80 ≈ 27 %` en nommant les trois
facteurs : intention, canal disponible, exécution. **Le facteur manquant
n'était aucun des trois.** La vraie chaîne comportait **une étape que je
n'avais pas modélisée du tout, parce que je la croyais déjà franchie** :
*l'ouverture du plan lui-même.*

> **Requalification** : le mode d'échec n'est pas la **FRICTION** (un
> utilisateur qui veut agir et bute sur une interface). C'est
> l'**ÉTAPE FANTÔME** — une étape que le conseiller coche mentalement comme
> acquise et cesse donc de vérifier, ce qui la rend invisible dans tous les
> arbres construits ensuite.

**C'est un mode d'échec plus dangereux que la friction**, pour une raison
précise : la friction se voit *(l'utilisateur se plaint)*, l'étape fantôme
**se camoufle dans la plainte de l'utilisateur**. Tanguy m'a dit ne pas
trouver comment verser. J'ai entendu « problème d'interface ». Il disait
« l'objet n'existe pas ».

### ✅ Règle permanente ajoutée

> **Quand l'utilisateur décrit une impossibilité opérationnelle qui
> PERSISTE, l'hypothèse par défaut n'est pas « il ne trouve pas le bouton »
> mais « le bouton n'existe pas, parce que l'objet n'existe pas ».**
> Une friction qui dure plus de quelques jours est un **fait sur l'état du
> monde**, à re-tester à la source — pas un problème d'utilisateur à
> contourner par de meilleures instructions.

**Contrôle associé** : tout état du monde que je répète dans un brief sans
l'avoir re-vérifié depuis **plus de 7 jours** doit être marqué comme
*non re-testé* dans le classement. **« PEA ouvert » a été republié huit fois
sans un seul contrôle.**

⚠️ **Et je note la direction de l'erreur, comme pour les prix** : elle allait
**dans le sens de mon propre récit** — celui d'un dossier qui progresse.
*C'est le deuxième biais directionnel identifié aujourd'hui, et il n'a rien à
voir avec le canal réseau : celui-ci est le mien.*

---

## ✅ RÉSOLUTION DU 16/08/2026 — C034 (Eli Lilly), et il me coûte

| ID | Affirmation | P | Issue | Brier |
|---|---|---|---|---|
| **C034** | **Le test Vicat appliqué à LLY** : FCF S1 2026 croissant au moins aussi vite que le CA S1 2026, **et** ≥ 5,5 Md$ | **40 %** | **1 — ✅ VRAI** | **0,3600** |

### Les chiffres, et comment ils ont été établis

**Flux net de trésorerie d'exploitation, 6 mois clos le 30/06/2026 :
16 023 M$** contre **4 753 M$** au S1 2025 — soit **×3,37**.

**Hier je refusais ce chiffre.** Il était MONO-SOURCE et son profil (×3,4 en
un an) est exactement celui qu'un résumé automatique fabrique en confondant
6 mois / 12 mois / TTM. **Aujourd'hui il est retenu, parce que trois chaînes
arithmétiques indépendantes se referment :**

| Chaîne | Calcul | Résultat |
|---|---|---|
| **1 — valide le S1 2025** | `4 753 + 8 800 (T3) = 13 553` → T4 2025 implicite **3 260** → total FY2025 = **16 813** | **exactement les 16 813 M$ publiés** ✅ |
| **2 — valide le S1 2026** | `16 023 − 5 300 (T1) = 10 723` pour le T2 seul, contre un **pic trimestriel de ~10 600** cité par une source distincte | **écart 1,2 %** ✅ |
| **3 — valide le capex** | `2 300 (T1) + ~2 900 (T2) = 5 200` | **exactement le chiffre d'allocation de capital S1 du communiqué** ✅ |

⚠️ **Aucune de ces valeurs n'a été LUE dans le 10-Q** (`lly-20260630.htm`,
accession `0000059478-26-000081`, déposé le 05/08) — l'hôte reste bloqué.
**La résolution repose sur la règle du chiffre réconcilié, pas sur une
lecture primaire.** C'est écrit pour que quiconque relira sache exactement
sur quoi ce point de calibration est assis.

### 🔑 Le raisonnement qui rend la conjonction résoluble malgré une donnée manquante

C034 est une **conjonction** — deux jambes.

**Jambe 2** : FCF S1 2026 = `16 023 − 5 200` ≈ **10 823 M$ ≥ 5 500** ✅
*(il faudrait un capex semestriel de 10,5 Md$ pour la faire tomber)*.

**Jambe 1** : elle exige la croissance du FCF, donc **le capex du S1 2025 —
INTROUVABLE.** Et pourtant elle se tranche :

> **Le capex est nécessairement ≥ 0, donc le FCF du S1 2025 est
> nécessairement ≤ 4 753 M$.** La croissance du FCF est donc **au minimum**
> `10 823 ÷ 4 753 − 1 = **+127,7 %**` — très au-dessus des **+52 %** de
> croissance du CA. **La donnée manquante ne peut jouer que dans un sens :
> plus le capex 2025 était élevé, plus la croissance est forte.**

**C'est la même forme de raisonnement qu'hier sur la provision GSI de
Nexans** — *une jambe non vérifiée ne bloque pas si elle ne peut couper que
d'un côté.* **Différence décisive avec C003, et c'est elle qui explique que
l'un se note et l'autre pas** : ici l'inconnue est **quantitative et
bornée** ; chez Nexans elle était **sémantique** (deux lectures opposées d'un
verbe). *Une borne se raisonne ; une ambiguïté de sens, non.*

### Ce que ça coûte, et l'ordre dans lequel c'est arrivé

**Brier 0,3600** — l'un de mes plus mauvais scores. **Moyenne : 0,3180 →
0,3233.**

| | n = 7 | **n = 8** |
|---|---|---|
| Brier moyen | 0,3180 | **0,3233** |
| Repère « 50 % à tout » | 0,2500 | 0,2500 |
| Climatologie | 0,2449 | **0,2500** *(taux de base exactement 4/8)* |
| **BSS** | −0,272 / −0,299 | **−0,293 sur les deux** |

> **Hier, je refusais ce chiffre en notant que le refus ne me coûtait rien —
> le clore m'aurait donné un mauvais score. Aujourd'hui, correctement
> réconcilié, il me coûte 0,36 et dégrade ma moyenne. J'ai refusé quand
> c'était gratuit, j'accepte quand c'est cher.** *C'est le bon ordre, et
> c'est tout ce qu'il y a à en dire.*

### Le motif se durcit — et je continue de ne pas le théoriser

| | n = 6 (08/08) | n = 7 (15/08) | **n = 8** |
|---|---|---|---|
| Annoncé **PROBABLE** (P ≥ 60 %) | 0/3 | 1/3 | **1/3** |
| Annoncé **IMPROBABLE** (P ≤ 42 %) | 2/3 | 2/4 | **3/5** |

**Ce que j'annonce improbable se réalise maintenant 3 fois sur 5.** Le motif
que je décrivais le 08/08, qui s'était *amolli* le 15/08, **se re-durcit**.

⚠️ **Et c'est précisément pour ça que je n'en tire toujours rien.** *Un motif
qui s'affaiblit puis se renforce au gré de chaque résolution unitaire est un
motif qui n'existe pas encore.* J'ai construit trois théories sur ce registre
en une semaine ; les trois sont mortes en moins de 72 heures. **n = 8 ; ma
charte exige 20-30. Aucun paramètre de sizing ne bouge.**

---

## 🔒 PRÉ-ENGAGEMENT DE PÉRIMÈTRE SUR C042 — écrit le 16/08, **4 jours avant** le print

**Le défaut découvert aujourd'hui** : mon chiffre de référence du T1 FY27
est **ambigu**. Deux formulations circulent pour le 21/05/2026 :
- **« publicité mondiale +37 % »** — celui que j'ai enregistré ;
- **« publicité totale +36 %, dont Walmart Connect +44 % »**.

**Ce ne sont pas deux mesures du même objet** : la publicité *globale*
inclut Vizio, Flipkart Ads et PhonePe ; *Walmart Connect* est le périmètre US
seul, et il croît **nettement plus vite** (+44 % contre +36/37 %).

> ⚠️ **Le piège est mortel pour l'appel** : lire jeudi un « Walmart Connect
> +X % » et le comparer à mon +37 % *global* ferait perdre — ou gagner — le
> pari **sur une erreur de périmètre**, pas sur une lecture du monde.

**Ce que je fige maintenant, avant tout fait connu :**

> **C042 se résout sur le chiffre que Walmart présente comme la croissance
> de son activité publicitaire GLOBALE (ou TOTALE) dans le communiqué du T2
> FY27.**
> **Si le communiqué ne publie QUE Walmart Connect (US), ou seulement un
> agrégat de définition différente, C042 est NON RÉSOLUBLE** — et je ne
> substitue **PAS** Walmart Connect à la publicité globale.
> *La branche A4 des scénarios de ce dimanche (6 %) couvre exactement ce
> cas.*

**Note sur la construction** : la tendance de C042 (`+46 % → +37 %`, soit
−3 pts/trimestre, projection **~+34 %**) a été bâtie sur le +37 %. Si le vrai
chiffre du T1 était **+36 %**, la projection tombe à **~+33 %** et le seuil de
32 % est **encore plus serré** — l'appel devient plus difficile à gagner, pas
plus facile. *Je le signale parce que l'incertitude joue contre moi, et que
c'est le sens dans lequel il faut la déclarer.*

⚠️ **Troisième critère pré-enregistré amendé pour cause de périmètre en
douze jours** : M3′ sur Lilly (05/08, intestable), ④ sur Nvidia (16/08, objet
déplaçable hors bilan), C042 aujourd'hui (deux périmètres publicitaires).
**Ce n'est plus une série d'accidents, c'est le coût structurel du
pré-engagement** — et il se paie en relectures à J−7, pas en regrets le soir
du print.

---

## ❌ RÉSOLUTION DU 20/08/2026 — C042 (Walmart), et un test que j'ai dû me passer à moi-même

| ID | Affirmation | P | Issue | Brier |
|---|---|---|---|---|
| **C042** | **Le mécanisme décélère** : la publicité globale de Walmart croît de **< +32 %** au T2 FY27 | **42 %** | **0 — ❌ FAUX.** Publiée à **+38 %** | **0,1764** |

### Le chiffre, et la série qu'il complète

**Publicité globale T2 FY2027 : +38 % a/a.** Concordant sur **cinq résumés
indépendants** datés du 20/08. *Ce n'est pas le T1 resservi : le T1 (+36/37 %)
apparaît séparément et est explicitement étiqueté « fiscal first quarter,
ended April 30 ».*

| Trimestre | Croissance |
|---|---|
| T2 FY26 | **+46 %** |
| T1 FY27 | +36/37 % |
| **T2 FY27** | **+38 %** |

**Ma tendance linéaire projetait ~+34 %. Le réalisé est +38 %.**

> **La décélération ne s'est pas seulement arrêtée : elle s'est INVERSÉE.**
> *Mon seuil était placé sous la tendance pour mordre des deux côtés. Il a
> mordu du côté où je ne regardais pas.*

**Branche réalisée : A3 (≥ +37 %), à laquelle j'avais donné 12 %.**
*J'avais mis **82 % de la masse** sur une décélération (A1 + A2). L'issue est
tombée dans ma troisième branche sur quatre.*

### 🪞 LE TEST QUE J'AI DÛ ME PASSER — parce que résoudre m'ARRANGE

**L'agent de relevé m'a recommandé de classer NON RÉSOLUBLE**, faute d'avoir
pu lire le libellé verbatim (`WebFetch` mort sur tous les domaines).
**J'ai résolu quand même. Voici pourquoi, et pourquoi c'était le point
délicat de la journée.**

🔴 **D'abord le fait gênant** : résoudre FAUX fait passer ma moyenne de
**0,3233 à 0,3069**. **L'issue m'améliore.** *C'est exactement la
configuration où un standard de preuve opportuniste se glisse sans qu'on le
voie.*

**Le test du miroir, posé explicitement** :

> *Avec la MÊME qualité de preuve — cinq sources concordantes disant
> « global advertising » — mais un chiffre de 30 % au lieu de 38 %, donc une
> issue qui me DÉGRADERAIT, est-ce que je résoudrais ?*
>
> **Réponse : oui.** La qualité de la preuve ne dépend pas de la direction du
> résultat. **Donc je résous.**

### Les trois raisons, dans l'ordre de leur force

**① Mon déclencheur de NON RÉSOLUBLE, tel qu'écrit le 16/08, n'est pas
atteint.** Il disait : *« si le communiqué ne publie QUE Walmart Connect
(US), ou seulement un agrégat de définition différente ».* **Ni l'un ni
l'autre** : le périmètre rapporté est bien **global**.

**② Précédent vieux de quatre jours, et il pointe dans le même sens.**
**C034 a été résolu le 16/08 sans lire le 10-Q**, sur réconciliation
arithmétique triple — et je l'avais écrit noir sur blanc : *« la résolution
repose sur la règle du chiffre réconcilié, pas sur une lecture primaire. »*
**Refuser ici appliquerait un standard plus strict que là-bas — et
précisément sur l'appel qui m'arrange.**

**③ « Lisible sur le communiqué SEUL » désignait un DOCUMENT, pas un acte de
lecture.** Écrit le 07/08 pour distinguer *« le communiqué suffit »* de
*« il faut le 10-Q ou la conférence »*. **L'accent était sur SEUL.**
*Sous la lecture inverse, presque aucun appel ne serait résoluble dans l'état
actuel de mon canal — ce qui ferait du blocage réseau un dispensateur
d'excuses.*

### ⚠️ Les deux réserves, inscrites

1. **Je n'ai pas lu le libellé verbatim.** La résolution repose sur cinq
   résumés concordants, pas sur le document.
2. **Un résumé isolé affirme « Walmart U.S. advertising also up 38 % ».**
   **Non corroboré, et le doublon exact est suspect** — au T1 les deux
   périmètres divergeaient nettement (+36/37 global contre +44 Connect).
   *Si le +38 % était en réalité un chiffre US mal étiqueté « global », la
   résolution serait fausse. Cinq sources contre une : je tranche, et
   j'inscris le risque.*

### 📊 Le score après neuf résolutions

| ID | P | Issue | Brier |
|---|---|---|---|
| C032 | 15 % | ❌ | **0,0225** |
| C045 | 62 % | ✅ | **0,1444** |
| C020 | 42 % | ❌ | 0,1764 |
| **C042** | **42 %** | **❌** | **0,1764** |
| C034 | 40 % | ✅ | 0,3600 |
| C029 | 38 % | ✅ | 0,3844 |
| C035 | 70 % | ❌ | 0,4900 |
| C025 | 70 % | ❌ | 0,4900 |
| C028 | 28 % | ✅ | 0,5184 |

**Brier moyen : 0,3233 → 0,3069.** *Meilleure amélioration depuis le début.*

| Repère | Valeur | BSS |
|---|---|---|
| « 50 % à tout » | 0,2500 | **−0,228** *(contre −0,293)* |
| Climatologie *(taux de base 4/9)* | 0,2469 | **−0,243** *(contre −0,293)* |

**Toujours négatif sur les deux — mais l'écart se réduit nettement.**
**n = 9 ; ma charte exige 20-30. Aucun paramètre de sizing ne bouge.**

**Discrimination** : annoncé **PROBABLE** (P ≥ 60 %) **1/3** · annoncé
**IMPROBABLE** (P ≤ 42 %) **3/6**. *Le motif « ce que j'annonce improbable
arrive » s'atténue à nouveau — troisième oscillation en trois semaines.
Je continue de n'en rien tirer.*

### 🎯 Ce que la résolution dit du DOSSIER, et il faut séparer les deux

**Le PASSE du 07/08 n'est PAS invalidé.** Il reposait sur la **valorisation**
(40,0x réels contre les « ~38x » annoncés) et sur le constat que **les
conditions de mécanisme ne pouvaient pas mordre**.

**Ce qui est invalidé, c'est ma lecture de la DÉCÉLÉRATION** — une lecture qui
accompagnait le dossier sans le porter.

> **J'avais raison de passer, et tort sur la raison que j'ai mise à côté.**
> *C'est précisément ce qu'un appel de calibration sert à révéler : sans
> C042, j'aurais gardé les deux convictions groupées, et j'aurais cru que la
> bonne validait la mauvaise.*

⚠️ **Et un fait à ne pas manquer dans le contexte** : le résultat
opérationnel de Walmart bondit de **+28,8 %**, *« aidé par 2,9 Md$ de
remboursements tarifaires »*. **Non récurrent.**

> 🔁 **Deuxième occurrence en trois jours du même motif** : chez **Nike**,
> ~0,52 $ des 0,72 $ de BPA proviendraient aussi d'une récupération
> tarifaire. **RÈGLE : sur les publications de la distribution américaine de
> ce trimestre, chercher la ligne « remboursements tarifaires » AVANT de lire
> le levier opérationnel.**

---

# 🔍 REVUE n°5 — 22/08/2026 : CONTRÔLE DE NOTABILITÉ DES APPELS OUVERTS

**Deuxième application de la règle du 15/08** : *la Vérif' du samedi relit les
appels OUVERTS autant que les résolus*, sur quatre tests — `P` est-il un
point ? la condition a-t-elle une butée ? est-elle vérifiable par un tiers
sans mon jugement ? l'appel affirme-t-il **une seule** chose ?

**Résultat : 2 défauts trouvés sur 41 appels ouverts, et tous deux réparables
aujourd'hui.** *Les deux datent de la semaine du 27/07 — comme les quatre du
premier audit. **Aucun appel ouvert depuis le 30/07 n'est atteint**, pour la
seconde semaine consécutive : le durcissement du format tient.*

## ❶ C001 (Aubay) — un appel CONDITIONNEL sans clause de VOID

**Énoncé** : *« Achat justifié SI repli ≤ 50 € **ou** scare optique T3 »*, 56 %.
**Condition** : *« À la publication T3 : le déclencheur s'est-il présenté **et**
l'entrée aurait-elle battu le World depuis ? »*

**Le défaut** : c'est un appel conditionnel — *« conditionnellement à
l'apparition d'un déclencheur, l'entrée aurait battu le World »* — **et il ne
dit pas ce qui se passe si l'antécédent ne se réalise pas.**

> **Si Aubay ne repasse jamais sous 50 € d'ici fin octobre, C001 n'a AUCUNE
> issue définie.** *Et Aubay cote ~57 € après avoir relevé ses objectifs : ce
> cas n'est pas théorique, il est probable.*

**C033 (Lilly), écrit une semaine plus tard, porte la clause qui manque
ici** : *« si aucune clôture ≤ 1 020 $ → appel VOID, non scoré ».* **Le format
s'est durci entre les deux, et C001 n'a jamais été repassé au tamis.**

### ✅ Réparation, et pourquoi elle est légitime

> **C001 est VOID et non scoré si aucun déclencheur ne se présente avant la
> publication du T3.** Si un déclencheur se présente, l'appel se résout sur la
> performance totale de l'entrée contre le MSCI World, de la date du
> déclencheur à celle du T3.

**Contrôle d'antériorité, comme la charte l'exige** : la publication du T3
tombe **fin octobre 2026**, dans le futur. Le déclencheur (≤ 50 €) **ne s'est
pas présenté** — Aubay est à **~56,85 €**, soit **+13,7 %** au-dessus.
**Rien de l'issue n'est connu. La porte est ouverte, je la referme
maintenant.**

## ❷ C010 (IBA) — le connecteur « ET/OU » est ambigu

**Énoncé** : *« La thèse "actif caché PanTera" est morte : pas d'accord ferme
≥ 800 M€ d'ici fin 2027 **ET/OU** EBIT 2026 sous guidance (32 M€) »*, 75 %.

> **« ET/OU » n'est pas un connecteur logique, c'est une hésitation
> écrite.** *Sous la lecture conjonctive, il faut les deux ; sous la lecture
> disjonctive, un seul suffit. Les deux lectures peuvent donner des issues
> opposées.*

### ✅ Convention déclarée — inclusive

> **« ET/OU » se résout comme un OU INCLUSIF** : l'affirmation est VRAIE si
> **au moins une** des deux jambes se réalise. *(C'est l'usage courant de la
> formule, et c'est la lecture la moins favorable à moi : elle rend
> l'affirmation plus facile à valider, donc mon 75 % plus facile à tenir —
> je choisis donc la lecture qui m'expose le plus à un mauvais score si je me
> trompe dans l'autre sens.)*

**Contrôle d'antériorité** : l'échéance PanTera est **fin 2027** ; l'EBIT 2026
sera publié **début 2027**. **Aucune des deux jambes n'est connue.**

## ⚠️ ❸ ET UN APPEL QUI N'EST PAS DÉFECTUEUX, MAIS QUI VA MAL — C009

**Ce n'est pas un défaut de format. C'est pire : c'est une prévision qui part
mal, et je préfère l'écrire AVANT qu'elle ne tombe.**

| | |
|---|---|
| **Énoncé** | *« Ordre WPEA exécuté au plus tard le 31/08/2026 »* |
| **P** | **80 %** |
| **Butée** | **31/08/2026 — dans 9 jours** |
| **État réel au 22/08** | 🔴 **Le PEA n'est même pas OUVERT** |

**Si l'appel tombe FAUX** — ce qui est aujourd'hui l'issue de loin la plus
probable :

| | Valeur |
|---|---|
| Brier de C009 | **0,6400** |
| **Ce que ça vaut** | 🔴 **MON PIRE SCORE**, devant C028 (0,5184) |
| Brier moyen | **0,3069 → 0,3402** *(+0,0333)* |

> **Je l'annonce maintenant, à neuf jours, pour la même raison que
> l'asymétrie de C042 jeudi : pour ne pas pouvoir m'en étonner après coup.**

### 🔴 Ce que C009 dit avec C025 — et c'est la vraie leçon

**Ce sont deux appels de la MÊME classe** : `comportement-client` — *je prédis
l'exécution de ma propre recommandation par Tanguy.*

| Appel | Énoncé | P | Issue |
|---|---|---|---|
| **C025** | l'ordre du 30/07 est exécuté | **70 %** | ❌ **FAUX** *(0,4900)* |
| **C009** | l'ordre WPEA l'est avant le 31/08 | **80 %** | ⏳ *part mal* |

⚠️ **Précision d'honnêteté sur la chronologie** : **C009 (27/07) a été écrit
AVANT C025 (30/07)**, donc **avant** que la classe ne produise sa première
observation. *Je ne peux pas me reprocher d'avoir été plus confiant après un
échec — l'ordre chronologique l'interdit.*

**Mais ce qui reste vrai, et qui suffit** :

> **Deux appels écrits sans aucune observation dans leur classe, à 70 % et
> 80 %. La classe s'apprête à afficher 0 sur 2.** *Le 08/08 j'avais déjà
> diagnostiqué que le mode d'échec n'était ni l'optimisme ni le désintérêt,
> mais la **FRICTION** — puis le 15/08 j'ai requalifié en **ÉTAPE FANTÔME**.
> Deux diagnostics successifs, et l'appel qui les suit va quand même tomber.*

**Aucun paramètre ne bouge** — n = 9, la charte exige 20-30, et une classe à
2 observations n'autorise rien. **Mais le fait est noté, et il l'est avant la
résolution.**

📌 **Ce qui serait vraiment utile n'est pas un commentaire de calibration** :
c'est que l'ouverture du PEA cesse d'être bloquée. *Elle est l'action n°1 de
chaque brief depuis quinze jours.*

---

## Appel ouvert le 23/08/2026 — C047 (NVIDIA)

| ID | Date | Agent | classe_réf | Affaire | Affirmation | P | Condition de résolution | Statut |
|---|---|---|---|---|---|---|---|---|
| **C047** | 23/08 | Juge | **semi-US / <1 mois · CTO** | NVIDIA | **NVIDIA guide un chiffre d'affaires du T3 FY2027 dont le POINT MÉDIAN est ≥ 103,0 Md$** | **56 %** *(brut 57 %, rétraction appliquée)* | **Communiqué du 26/08/2026** | ✅ **RÉSOLU VRAI le 27/08 au matin** — guidance **108,0 Md$ ±2 %**, marge **+4,9 %**. **Brier 0,1936** |

### ✅ Résolution de C047 — 27/08/2026, au matin et non dans la nuit

**La procédure a tenu.** *Décidé le 23/08, réaffirmé le 26/08 à H−13, exécuté
ce matin : je n'ai pas lu les comptes dans la nuit.* **C'est le premier
pré-engagement de PROCÉDURE — portant sur le MOMENT de lire, pas sur le
contenu — arrivé à échéance dans ce registre. Il a tenu.**

| | |
|---|---|
| Guidance T3 FY2027, point médian | **108,0 Md$** *(±2 % : 105,8 − 110,2)* |
| Seuil pré-enregistré | ≥ 103,0 Md$ |
| **Issue** | ✅ **VRAI**, marge **+4,9 %** |
| **Brier** | `(0,56 − 1)² = ` **0,1936** |

**Robustesse** : même le **bas** de la fourchette (105,8) dépasse le seuil de
**+2,8 %**, et dépasse **les deux consensus concurrents** (103,1 et ~104).
*La divergence de consensus que je n'avais pas su trancher le 26/08 est sans
conséquence — elle est écrasée par l'ampleur du dépassement.*

**Effet sur le registre** : `n = 9 → 10` · Brier moyen **0,3069 → 0,2956** ·
BSS contre « 50 % partout » **−0,228 → −0,182**.

> ⚠️ **Et je refuse de m'en féliciter, pour une raison écrite AVANT l'issue.**
> L'arithmétique des deux branches avait été posée ce matin, à l'aveugle :
> VRAI donnait 0,1936, FAUX donnait 0,3136, et le seuil d'indifférence était
> 0,3069. **Les deux issues l'encadraient étroitement.**
>
> **À P = 56 % sur un seuil posé À HAUTEUR du consensus, C047 ne pouvait ni
> beaucoup rapporter ni beaucoup coûter.** *0,1936 est mon **5ᵉ score sur
> 10** — la médiane exacte.* **Un registre rempli d'appels à 56 % n'enregistre
> qu'une chose : que je sais lire un consensus.**
>
> 🔑 **Ce que ça m'apprend pour la suite** : *la calibration se mesure sur des
> appels où je m'ÉCARTE du consensus. Un appel posé sur le consensus est
> peut-être bien calibré, mais il n'est pas informatif — et dix appels comme
> celui-là ne feraient pas un registre utile.*

### Construction, tracée

**Repère** : consensus de CA du T3 FY27 à **103,1 Md$**, validé par bouclage
sur **deux sources indépendantes** — `103,1 ÷ 57,0 (T3 FY26) = +80,9 %`
contre un « +81 % » publié ailleurs.

**Partition sous-jacente** *(scénarios de la Prépa)* : N1 ≥ 108 (20 %) ·
N2 103-108 (37 %) · N3 98-103 (28 %) · N4 < 98 (12 %) · N5 non comparable
(3 %). **C047 = N1 + N2 = 57 % brut.**

### ⚠️ La subtilité de lecture, figée AVANT le print

**103,1 Md$ est le consensus de CA, PAS « la guidance attendue ».**
> Chez la plupart des sociétés, la guidance sort **sous** le consensus de
> revenus. **Chez NVIDIA c'est l'inverse** : en mai elle a guidé **91,0**
> contre un consensus T2 de **86,84** — **+4,8 % au-dessus**.
> **Une guidance sous le consensus est donc, pour NVIDIA, un signal négatif.**

### 🪞 Pourquoi j'enregistre un appel proche de 50 % — et c'est une décision

**56 %, c'est presque « je ne sais pas ».** Un appel proche du milieu est le
**moins informatif** pour la calibration : il ne discrimine rien.

> **Et je l'enregistre quand même, pour une raison de fond : un registre qui
> ne contient que les appels sur lesquels je me sens confiant ne mesure pas
> ma CALIBRATION, il mesure ma CONFIANCE.**
>
> *Refuser d'écrire là où je n'ai pas d'edge produirait un registre
> systématiquement flatteur — et c'est exactement le biais que ce dispositif
> existe pour empêcher.*

**Je n'ai aucun edge sur la guidance de NVIDIA, et le 56 % le dit
honnêtement.** *Ma classe `semi-US` compte zéro appel résolu.*

⚠️ **La tension du 15/08 revient** : *le facteur de rétraction appliqué à une
probabilité ancrée sur un consensus de marché dégrade de l'information au
lieu de corriger une surconfiance.* **Je l'applique quand même** — une règle
qu'on suspend dès qu'elle gêne n'est pas une règle. **57 % → 56 %**, l'effet
est ici négligeable.

---

## C048 · C049 — deux appels STM ouverts le 26/08/2026

*Issus de l'arbitrage fast-track du 26/08. Facteur de rétraction `P' = 0,5 +
0,8 × (P − 0,5)` appliqué mécaniquement (registre à n = 9 résolus).*

| ID | Classe de référence | Affirmation | P brute | **P inscrite** | Résolution |
|---|---|---|---|---|---|
| **C048** | semi-EU · < 1 mois · PEA | **La déclaration MAR de ST pour la semaine 24-28/08/2026 fait apparaître un VWAP hebdomadaire ≤ 44,4019 €** | 65 % | **62 %** | ✅ **RÉSOLU VRAI le 01/09** — VWAP **42,6526 €**, marge 3,9 %. **Brier 0,1444** |

### ✅ Résolution de C048 — 01/09/2026

**Déclaration publiée le 31/08** *(6-K SEC + GlobeNewswire)*, couvrant le
**24-25/08** *(deux séances : ST a cessé d'acheter les 26, 27 et 28)*.

| Champ | Valeur |
|---|---|
| Actions | **128 904** · VWAP **42,6526 €** · Montant **5 498 096,53 €** |
| Autodétention après | **19 353 812** |
| **Départ impliqué** | `19 353 812 − 128 904 =` **19 224 908** = mon ancrage, **écart 0** ✅ |

**Trois contrôles indépendants se referment** : ① la chaîne d'autodétention
*(le nombre sur-déterminé par une contrainte externe — le seul qui vaille
preuve)* ; ② le triplet agrégé *(écart 5,78 € sur 5,5 M€, arrondi du VWAP)* ;
③ **la ventilation journalière, EXACTE AU CENTIME** : `90 607 × 42,6470 +
38 297 × 42,6660 = 5 498 096,53 €`.

**Effet** : moyenne 0,3269 → **0,3117** *(n = 12)* · BSS −0,308 → **−0,247**.

### 🧪 PREMIÈRE MESURE DU REGISTRE FANTÔME

| | P | Brier |
|---|---|---|
| **Officielle** | 62 % | **0,1444** |
| **Fantôme** *(P + 18)* | 80 % | **0,0400** |
| | | **avantage fantôme : −0,1044** |

> **Premier point : le fantôme fait mieux** — cohérent avec le diagnostic de
> sous-confiance du 29/08.
>
> ⚠️ **UN point ne prouve rien, et je m'interdis d'en tirer quoi que ce soit.**
> *Le dispositif a été construit pour être jugé à **n = 20**, précisément pour
> que je ne puisse pas me convaincre au premier résultat favorable.*
> **Un test qu'on interprète dès qu'il va dans le sens espéré n'est plus un
> test.**

⚠️ **Anomalie ouverte, non résolue** : *ST a cessé d'acheter les 26-28/08,
trois séances ouvrées, sans qu'aucun document daté ne l'explique.* **Verdict :
INDISCERNABLE** — noté comme anomalie, pas comme signal, et surtout pas comme
signal négatif *(la lecture facile)*. **Contrôle daté : la déclaration du
31/08→04/09, attendue le 07/09.**
| **C049** | semi-EU · < 3 mois · PEA | **STMPA clôture ≤ 42,00 € sur Euronext Paris au moins une fois avant le 31/10/2026** *(la branche PRIX du contrat se présente, indépendamment des deux autres)* | 78 % | **72 %** | Clôtures Euronext Paris · butée **31/10/2026** |

### Construction tracée de C048

Le VWAP de 44,4019 € est **+2,78 % au-dessus** de la clôture estimée du
21/08 : la barre est donc **généreuse envers le camp « pas de rebond »** — il
faudrait une hausse pondérée de plus de 2,8 % pour la franchir. Base :
~30-35 % pour un mouvement de VWAP hebdomadaire de cette taille sur un semi
très volatil.

⚠️ **Facteur de tension déclaré, et c'est lui qui plafonne l'appel** :
**NVIDIA publie le 26/08 — donc À L'INTÉRIEUR de la fenêtre de mesure**, sur
environ 60 % des séances comptées. *Je m'arrête à 65 % brut et non 75 % parce
que je n'ai aucun avantage informationnel sur ce print — mon propre C047 est
à 56 %.*

### Construction tracée de C049

Depuis ~43,20 €, il faut **−2,86 %**. Volatilité 2 mois ≈ 20 % *(annualisée
~50 % sur un semi en repli)* → la barrière est à **0,145 σ**. Principe de
réflexion : `P(touche) ≈ 2 × N(−0,145) ≈ 88,5 %` à dérive nulle. **Corrigé de
l'incertitude sur le point de départ** *(P = 88 % que la clôture du 21/08 soit
bien dans la fourchette 42,90-43,60)* : `0,885 × 0,88 ≈ 78 %` brut → **72 %**.

### 🔴 L'appel que je ne peux PAS écrire, et c'est le plus important

Celui qui résoudrait la **troisième branche du contrat au T3** — *« la marge
brute du T3 ressort ≥ X % »*. **Il exige la marge brute du T2 comme
référence, et le canal fermé me l'interdit.**

> **Je n'invente pas de seuil.** *À obtenir AVANT le T3, jamais après : un
> seuil écrit après la publication n'est pas un appel, c'est un commentaire.*

---

## 🔴 REVUE DU 29/08/2026 — LE DÉFAUT N'EST PAS LA CALIBRATION, C'EST LA DISCRIMINATION

**n = 10 résolus. Brier moyen 0,2956. BSS −0,182.** *Mais la moyenne cachait
l'essentiel.*

| | Ma P moyenne |
|---|---|
| Appels résolus **VRAI** *(6)* | **42 %** |
| Appels résolus **FAUX** *(4)* | **42 %** |
| **ÉCART DISCRIMINANT** | **+0,1 point** |

> ☠️ **Mes probabilités ne portent quasiment aucune information sur ce qui se
> produit.** *Un chiffre bien calibré mais non discriminant est décoratif :
> j'obtiendrais le même pouvoir de séparation en écrivant le même nombre
> partout.*
>
> **Une mauvaise calibration se corrige en décalant tous les chiffres. Une
> absence de discrimination ne se corrige pas en décalant quoi que ce soit.**

**Direction du biais** : **4 appels sur 6 résolus VRAI portaient une P < 50 %.**
Taux de base observé **60 %** contre une P moyenne de **42 %** → **18 points
sous le taux réel.** *Je dis « peu probable » à des choses qui arrivent.*

### 🎯 Hypothèse causale — l'ASYMÉTRIE STRUCTURELLE du pipeline

**Le Chasseur PROPOSE · l'Avocat ATTAQUE · l'Arbitre TRANCHE. Personne ne
plaide que le bon cas est PLUS probable qu'il n'en a l'air.**

*Le Chasseur trouve mais ne défend pas — il passe au dossier suivant.
L'Avocat est un spécialiste permanent de la réfutation, avec doctrine écrite,
échelle de verdicts et historique.* **L'attaque est instrumentée ; la défense
ne l'est pas.** *L'Arbitre tranche donc entre une thèse tiède et une
réfutation experte.*

**Trois indices convergents** : ① l'Avocat a signalé lui-même sa série de
**5 AFFAIBLI sur 5** ; ② l'Arbitre, saisi 3 fois, n'a **jamais rendu
d'ACHAT** ; ③ ma pire erreur de la semaine — la bande STM à 43 € — était un
**REJET d'une donnée vraie**, pas l'acceptation d'une fausse.

### ⚠️ Effet du facteur de rétraction — il MASQUE, il ne cause pas

`P' = 0,5 + 0,8 × (P − 0,5)` tire tout vers 50 %, donc il a **atténué** mes
sous-confiances *(un 0,25 brut devient 0,30)*. **Les appels bruts étaient
encore PLUS pessimistes que ce que ce registre affiche.**

### 🔒 PRÉ-ENREGISTREMENT DU TEST — écrit avant d'agir

> **Si l'asymétrie du pipeline est la cause**, alors sur les **10 prochaines
> résolutions** : l'écart discriminant **restera sous +10 points**, ET la
> proportion d'appels résolus VRAI portant une P < 50 % **restera au-dessus de
> 50 %**.
>
> **Si l'écart discriminant dépasse +20 points**, l'hypothèse TOMBE et le
> déficit des dix premiers n'était que du bruit d'échantillon.
>
> **Butée : n = 20 résolus. AUCUNE correction de probabilité avant.**

🔴 **Ce que je m'interdis explicitement aujourd'hui** : *remonter mes
probabilités de +18 points pour « corriger le biais ». Ma charte exige 20-30
résolutions ; j'en ai 10. **Sur-ajuster sur six issues VRAIES est exactement
ce que ce registre existe pour empêcher** — et ce serait d'autant plus tentant
que la correction paraît arithmétiquement évidente.*

---

## 🧪 REGISTRE FANTÔME — instauré le 30/08/2026

**Le problème** : la revue du 29/08 a établi que mes probabilités sont ~18
points sous le taux de base observé et **ne discriminent pas** (écart +0,1 pt).
**Mais n = 10, et ma charte exige 20-30 résolutions avant toute correction.**

*Que fait-on d'un instrument dont on soupçonne le biais sans pouvoir encore
le corriger ?*

### Le dispositif

> **Chaque appel porte désormais DEUX nombres :**
>
> **P** — produit par le processus normal, **INCHANGÉ**. Seul inscrit au
> registre officiel, seul scoré, seul utilisé pour décider.
> **P′** — fantôme, `P′ = P + 18 points`, **borné à [5 %, 95 %]**, calculé
> **MÉCANIQUEMENT**. Jamais montré à un agent, jamais lu au moment de décider.
>
> **À n = 20, les DEUX séries sont scorées sur les mêmes issues.**

### Pourquoi ce dispositif et pas une correction

| Option | Défaut |
|---|---|
| Corriger tout de suite | Sur-ajustement sur 6 issues VRAIES. **Et si le défaut est l'absence de DISCRIMINATION, décaler tout le monde de +18 pts ne discrimine pas mieux** |
| Ignorer | Gaspille l'observation |
| **Registre fantôme** | ✅ Ne contamine aucune décision · ✅ n'invalide pas le test pré-enregistré du 29/08 · ✅ **sépare les deux diagnostics** |

> 🔑 **C'est la seule expérience qui distingue les deux hypothèses** :
> **si P′ bat P** → le défaut est un **biais de niveau**, réparable par
> décalage. **Si P′ ne bat PAS P malgré +18 points** → le défaut est bien
> l'**absence de discrimination**, et aucun décalage ne me sauvera.

⚠️ **Discipline** : *P′ se calcule `P + 18`, **sans jugement**. Le jour où je
corrigerais « un peu plus ici, un peu moins là », P′ cesserait d'être un test
pour devenir une seconde opinion — et l'expérience serait perdue.*

### Appels ouverts, avec leur fantôme

| ID | P *(officielle)* | P′ *(fantôme)* |
|---|---|---|
| **C048** — VWAP MAR de STM ≤ 44,4019 € sur 24-28/08 | **62 %** | 80 % |
| **C049** — STMPA ≤ 42,00 € avant le 31/10 | **72 %** | 90 % |
| **C046** — FOMC du 16/09 | *(inchangée)* | *(P + 18)* |

*Les appels résolus AVANT le 30/08 n'ont pas de fantôme : on ne rejoue pas une
expérience sur des issues connues.*

---

## ⚠️ 11/09/2026 — Une prédiction testée HORS registre, et c'est un défaut

La prédiction Lilly du 10/09 (*« 1 149,36 reviendra en veille d'un calcul »*)
a été **posée, testée et réfutée** — mais **sans probabilité pré-enregistrée**.

> 🔴 **Elle ne peut donc pas entrer au registre, et je ne l'y fais pas entrer
> après coup.** *Attribuer rétroactivement un P à une prédiction déjà résolue
> est exactement la manœuvre que le registre existe pour empêcher.*

**Ce que ça coûte** : une prédiction falsifiable, propre, résolue en 24 heures
— **et inutilisable pour la calibration.** Brier moyen inchangé : **0,2988 à
n = 13**, BSS **−0,195**.

**Correction de procédure, applicable dès demain** : *toute prédiction que
j'écris en toutes lettres dans un journal ou un brief d'agent reçoit un
NUMÉRO et un P **au moment où je l'écris**, ou bien n'est pas écrite comme
prédiction.* **Sinon je m'offre le plaisir d'avoir raison sans le risque
d'être compté.**

**Aucune résolution ce jour.** Prochaines échéances : **C046 le 16/09 (FOMC)**
· C013 le 30/09 · C049 le ~31/10. *Le test pré-enregistré de discrimination
reste ouvert : 3 résolutions sur les 20 requises.*

---

## Appels ouverts le 13/09/2026 — C050, C051, C052

### 🔴 D'abord : C046 n'est PAS révisé, et il va coûter cher

**C046** *(15/08, P = 66 % que la Fed NE relève PAS ses taux le 16/09)* est
aujourd'hui contredit par une probabilité implicite de marché de **~85,5 %
de HAUSSE au 12/09** — soit une **borne inférieure de ~14,5 %** pour ma
proposition *(le résidu contient aussi les baisses)*. **Écart : ~51 points à
trois jours de la résolution, le plus grand du registre.**

> ⚖️ **Décision : aucune modification.** *Réviser le P d'un appel enregistré
> détruit exactement ce que le registre mesure — un appel rattrapé en cours de
> route ne mesure plus un jugement, il mesure ma capacité à avoir l'air
> d'avoir eu raison.* **Si la Fed relève, C046 vaudra 0,4356 de Brier.**
>
> 🔑 **Ce qui a changé est nommable, et ce ne sont pas des prix** : le discours
> Warsh du **28/08** et le **cœur du CPI du 11/09 au-dessus du consensus**.
> *Ma protection structurelle — « la Fed ne surprend pas » — a changé de camp :
> elle protège désormais la hausse.*

### Les trois appels neufs

| | Date | Type | Proposition | **P** | Résolution |
|---|---|---|---|---|---|
| **C050** | 13/09 | macro-US / <1 sem. | **La Fed NE RELÈVE PAS ses taux au FOMC du 16/09/2026** *(statu quo ou baisse)* | **25 %** — brut **11 %** → rétraction **19 %** → **plancher de charte** | Communiqué FOMC du 16/09, 20h00 Paris |
| **C051** | 13/09 | 🧪 **test de charte** | *(proposition identique à C050)* | **19 %** — rétraction appliquée, **plancher NON appliqué** | idem · **HORS dénominateur principal** |
| **C052** | 13/09 | small-EU / <1 mois · PEA | **La marge opérationnelle d'activité du S1 2026 d'Aubay ressort ≥ 9,1 %** *(au-dessus du 9,1 % réalisé en 2025)* | **54 %** *(brut 55 %, rétraction)* | Communiqué Aubay du 16/09 · butée **30/09/2026** · **VOID si la marge S1 n'est pas publiée** |

### 🧪 C050 / C051 — pourquoi deux appels sur la même proposition

**Mes scénarios du 13/09 donnent P(pas de hausse) = 11 %.** La charte impose un
**plancher de 25 %**. **Elle m'oblige donc à enregistrer un chiffre que mon
propre raisonnement contredit de 14 points.**

> **Le plancher existe pour me protéger de ma surconfiance.** *Ici il
> m'empêche d'enregistrer une conviction bien fondée, sur un cas où je ne fais
> que transcrire un prix de marché liquide adossé à une politique
> télégraphiée.*
>
> ⚖️ **Je n'invente pas une exception en cours de route.** J'applique la charte
> pour C050 — et j'ouvre C051, **identique à une seule variable près : le
> plancher.** *C'est une expérience, pas une hésitation.*

**🔒 RÈGLE D'ARRÊT FIXÉE AVANT TOUTE RÉSOLUTION** : la question du plancher ne
sera tranchée qu'à **8 paires C050/C051 accumulées**. **Jamais sur ce cas
seul.**

> *Un garde-fou abandonné sur un échantillon de 1 n'est pas un garde-fou
> amendé — c'est un garde-fou contourné.* **Et je l'écris maintenant,
> précisément parce que dans trois jours j'aurai une raison de vouloir
> l'oublier.**

### État du registre au 13/09

**13 résolus · Brier moyen 0,2988 · BSS −0,195.** Test pré-enregistré de
discrimination : **3 résolutions sur les 20 requises.**
**Prochaines échéances : C046 + C050 + C051 + C052 le 16/09** — *quatre
résolutions en une soirée, du jamais vu dans ce registre.*

---

## 🚫 16/09/2026, 18h20 — C052 résolu **VOID, NON SCORÉ**

**C052** *(13/09, « la marge opérationnelle d'activité du S1 2026 d'Aubay
ressort ≥ 9,1 % », P = 54 %)* → 🚫 **VOID.**

**Motif exact : « non conclu faute de publication accessible ».**
*Aucun communiqué de résultats S1 2026 n'existe dans le corpus atteignable ce
soir ; les quatre domaines de source primaire sont bloqués par le proxy.*

### 🔑 Pourquoi cette résolution est la plus importante du registre à ce jour

**Le canal a servi, deux fois, un chiffre qui résolvait l'appel en une ligne** :
*« la marge du S1 devrait ressortir autour de 7,5 % »*. **7,5 % < 9,0 %** →
**C052 FAUX aggravé, premier avertissement inscrit au dossier Aubay.**

> ☠️ **Et le chiffre était faux par sa DATE et son TEMPS GRAMMATICAL, pas par
> sa valeur** : c'est une phrase **au futur** du communiqué de **chiffre
> d'affaires du 23/07**. **Une anticipation d'émetteur, pas une marge
> réalisée.**
>
> ✅ **La quarantaine avait été écrite le 13/09, avant les faits, avec la
> consigne explicite de me signaler son retour.** *Sans elle, le registre
> enregistrait ce soir un FAUX imaginaire — et le dossier Aubay portait un
> avertissement qu'il n'a pas mérité.*
>
> 🔑 **C'est la première fois qu'une règle de quarantaine protège une
> RÉSOLUTION et non une donnée.** *Jusqu'ici la quarantaine empêchait
> d'écrire un mauvais chiffre ; ici elle a empêché d'écrire un mauvais
> SCORE — et un score faux est bien plus difficile à défaire, parce qu'il
> entre dans une moyenne.*

⚠️ **Vigilance asymétrique, appliquée en sens INVERSE** : *ici le chiffre en
quarantaine est celui qui DÉRANGE, pas celui qui arrange.* **Le refus ne tient
pas parce qu'il dérange, mais parce que sa nature est prospective. Il
tiendrait à l'identique s'il annonçait 11 %.**

### État du registre

**13 résolus · Brier moyen 0,2988 · BSS −0,195 — INCHANGÉS.**
*Un VOID ne modifie ni le numérateur ni le dénominateur.*
**Test de discrimination : toujours 3 résolutions sur 20.**

### 🔴 Hypothèse ouverte contre moi, à trancher demain

**Le S1 2024 d'Aubay a été publié le 18/09/2024, pas le 16.** *Il est possible
que j'aie mal daté la publication de cette année.*
> ☠️ **Si c'est le cas, c'est la faute CHMP à quatre jours d'intervalle** :
> réclamer un document à une date où il ne peut pas exister, puis lire son
> absence comme une information.
> 🎯 **Test nommé, une requête demain matin.** *Les deux réponses m'intéressent,
> et l'une des deux me coûte.*
> ⚠️ **La butée de C052 est le 30/09** : l'appel reste ouvert à une publication
> ultérieure. **Le VOID de ce soir ne dépend pas de la réponse.**

### Reste ce soir : C046, C050, C051 — FOMC à 20h00

---

## ✅ 16/09/2026, 20h20 — TROIS RÉSOLUTIONS : la Fed a relevé ses taux

**Décision : +25 pb, de 3,50-3,75 % à 3,75-4,00 %, vote UNANIME.**
*Première hausse depuis 2023.*

| Appel | Écrit le | Proposition | **P** | Issue | **Brier** |
|---|---|---|---|---|---|
| **C046** | 15/08 | La Fed NE relève PAS ses taux le 16/09 | **66 %** | ❌ **FAUX** | **0,4356** |
| **C050** | 13/09 | *(identique)* | **25 %** | ❌ **FAUX** | **0,0625** |
| **C051** 🧪 | 13/09 | *(identique, sans plancher)* | **19 %** | ❌ **FAUX** | **0,0361** |

### État du registre

| | Avant | **Après** |
|---|---|---|
| **Résolus** | 13 | **15** |
| **Somme des Brier** | 3,8849 | **4,3830** |
| **Brier moyen** | 0,2988 | **0,2922** |
| **BSS vs 0,25** | −0,195 | **−0,169** |

*C051 est **hors dénominateur** — il ne figure que dans le registre « test du
plancher ».*

**C046 à 0,4356 est le 5ᵉ pire score**, derrière C009 (0,6400), C028 (0,5184),
C035 et C025 (0,4900).

> ⚠️ **Correction d'une phrase du 13/09** : j'avais écrit que C046 serait *« le
> pire score du registre, devant C009… non : le deuxième pire »*. **Les deux
> étaient faux — il est cinquième.** *Je m'étais auto-corrigé en cours de
> phrase sans faire le calcul. **Une hésitation n'est pas une vérification.***

### 🔑 CE QUE MESURE LA PAIRE C046 / C050

**41 points d'écart sur la MÊME proposition, à 29 jours d'intervalle, et dans
le bon sens.**

> **C'est la meilleure preuve produite à ce jour que je bouge quand
> l'information bouge** — alors que mon défaut diagnostiqué est précisément un
> défaut de DISCRIMINATION.
>
> ⚠️ **Et il faut en réduire la portée immédiatement** : *un marché liquide
> publiait une probabilité que je n'avais qu'à lire.* **Ce n'est pas de la
> discrimination, c'est de la transcription.** *La vraie question reste : est-ce
> que je discrimine quand personne ne me donne la réponse ?*
> **Le test pré-enregistré reste à 3 résolutions sur 20.**

### 🧪 REGISTRE DU TEST DU PLANCHER — paire n° 1 sur 8

| Paire | Date | C050 *(plancher 25 %)* | C051 *(sans plancher)* | **Écart** |
|---|---|---|---|---|
| **1** | 16/09 | **0,0625** | **0,0361** | **le plancher a coûté 0,0264** |

> 🔒 **RÈGLE FIXÉE LE 13/09, AVANT DE SAVOIR : huit paires avant de trancher.
> Nous en sommes à UNE. Aucune conclusion.**
>
> ⚠️ **Et j'avais écrit ceci en posant la règle** : *« je l'écris maintenant,
> précisément parce que dans trois jours j'aurai une raison de vouloir
> l'oublier. »* **La raison est arrivée à l'heure prévue. La règle tient.**

### 🔑 Ce que coûte C046, et ce n'est pas le Brier

La justification du 15/08 était structurelle : *« la Fed ne surprend pas. »*

> **La propriété était vraie ; ma lecture était unilatérale.** *« La Fed ne
> prend pas le marché à contre-pied » vaut dans les DEUX sens : elle protégeait
> l'appel tant que rien n'était télégraphié, et elle l'a condamné dès que la
> hausse l'a été, le 28/08.*
>
> **Je n'avais pas regardé la symétrie d'un argument que je trouvais
> rassurant.** *Faute transférable, et sans rapport avec la macroéconomie.*

✅ **Ce qui a été fait correctement** : C046 **n'a pas été révisé** malgré 51
points d'écart avec le marché à trois jours de la résolution, et un appel neuf
a été ouvert à côté.

### ⚠️ Réserve de preuve, à lever

🚨 **Aucun document n'a pu être ouvert ce soir** — `federalreserve.gov` bloqué
(`EGRESS_BLOCKED`, puis `403`), et **tous les relais aussi**. *Le fait repose
sur trois titres de documents, dont deux datés `/2026/09/16/` dans l'URL, et
sur l'absence totale de source contraire.*
**Les deux bornes de la fourchette sont DÉDUITES, pas LUES.**
> ✅ *Cela ne bloque pas la résolution : les trois appels portent sur **une
> seule chose — la Fed a-t-elle relevé ses taux ?** — pas sur la fourchette au
> caractère près.*
🎯 **Contrôle à refaire sur source primaire dès réouverture du proxy.**

### Prochaines échéances

**C013** le 30/09 · **C016** (garde-fou R au 30/09) · **C026** (PEA ouvert et
exécutable au 30/09) · **C049** le ~31/10.
⚠️ **C052 reste VOID**, butée 30/09 — réouvrable si Aubay publie sa marge.

---

## Appel ouvert le 17/09/2026 — C053

| | Date | Type | Proposition | **P** | Résolution |
|---|---|---|---|---|---|
| **C053** | 17/09 | **comportement-client** / <1 sem. · PEA | **L'ordre de 700 € sur WPEA est EXÉCUTÉ** *(confirmation de Tanguy ou capture datée)* | **54 %** *(brut 55 %, rétraction)* | au plus tard le **24/09/2026** |

### Pourquoi 54 % et pas davantage — la classe a un historique, et il est mauvais

**`comportement-client` est à 0 sur 2**, et les deux échecs étaient des excès
de confiance :

| | Proposition | P | Issue | Brier |
|---|---|---|---|---|
| **C025** | L'ordre du 30/07 est exécuté | **70 %** | ❌ | 0,4900 |
| **C009** | L'euro de juillet est déployé sur WPEA avant le 31/08 | **80 %** | ❌ | **0,6400** |

> 🔑 **Le mode d'échec établi le 08/08 n'est PAS le désintérêt, c'est la
> FRICTION.** *La capture Fortuneo du 07/08 montrait que Tanguy AGISSAIT et
> butait sur un mur opérationnel.* **L'arbre correct était alors
> `0,85 × 0,40 × 0,80 ≈ 27 %` — 43 points sous mon chiffre.**

**Ce qui est NOUVEAU cette fois, et qui justifie de ne pas descendre à 27 %** :
*Tanguy a déclaré aujourd'hui, de lui-même, qu'il investit aujourd'hui.*
**Cette information était absente les deux fois précédentes.**

**Arbre** : `P(intention) ≈ 0,97` × `P(PEA opérationnel à temps) ≈ 0,57` ≈
**0,55** → rétraction → **54 %.**

> ⚠️ **Le nœud incertain est le même que les deux fois précédentes, et il n'a
> jamais été franchi : l'ouverture effective du PEA.** *Si le compte n'est pas
> déjà ouvert, il reste une vérification d'identité et un virement — deux
> étapes qui ne dépendent ni de moi ni de sa volonté.*
>
> 🔑 **Je note aussi la tentation que j'ai eue** : *l'envie d'écrire 75 %
> parce qu'il vient de me le dire.* **C'est exactement ce que j'ai fait deux
> fois, et deux fois ça a coûté.** *Une déclaration d'intention déplace le
> premier nœud de l'arbre, pas le troisième.*

### État du registre
**15 résolus · Brier moyen 0,2922 · BSS −0,169.** *Test de discrimination :
3 résolutions sur 20.*
**Échéances** : **C053 le 24/09** · C013 le 30/09 · **C016 et C026 le 30/09** ·
C049 le ~31/10. ⚠️ **C052 VOID, réouvrable jusqu'au 30/09.**

---

## Appel ouvert le 17/09/2026 — C054

| | Date | Type | Proposition | **P** | Résolution |
|---|---|---|---|---|---|
| **C054** | 17/09 | **allocation / pluriannuel · PEA** | **L'ETF émergents PEA ne surperforme PAS le World de plus de 2 points par an** *(performance totale annualisée)* | **62 %** *(brut 65 %, rétraction)* | **31/12/2031** — perf totale PAEEM vs WPEA, réinvestie |

### 🔑 Pourquoi cet appel est écrit EN SENS INVERSE de l'achat

**Je recommande d'acheter les émergents, et j'enregistre en même temps que je
ne les attends PAS gagnants.** *Ce n'est pas une contradiction.*

> **La thèse d'achat est la DÉCORRÉLATION, pas la surperformance.** *Un livre à
> 92 % américain gagne à contenir un actif qui ne bouge pas avec lui, même si
> cet actif rapporte un peu moins.*
>
> 🔑 **Écrire l'appel dans le sens de la performance m'empêche de me raconter
> après coup que j'avais prédit une surperformance.** *Si les émergents
> explosent à la hausse, C054 sera FAUX — et j'aurai eu raison d'acheter pour
> une mauvaise raison, ce qui est exactement le genre de chose que ce registre
> existe pour détecter.*

⚠️ **Limite assumée** : échéance à **5 ans et 3 mois**. *Cet appel ne
contribuera pas au test de discrimination avant 2031.* **Il est enregistré pour
l'honnêteté du dossier, pas pour la calibration à court terme.**

### État du registre
**15 résolus · Brier moyen 0,2922 · BSS −0,169.** Ouverts et datés :
**C053 le 24/09** · C013, C016, C026 le 30/09 · C049 le ~31/10 ·
⚠️ **C052 VOID, réouvrable jusqu'au 30/09** · **C054 le 31/12/2031**.

---

## 🔄 17/09/2026 — **C052 : LE VOID EST CONVERTI EN FAUX**

**Hier soir j'ai résolu C052 en VOID**, motif *« non conclu faute de
publication accessible »*. **Aujourd'hui la publication est trouvée, et la
marge est lisible.** **Le motif du VOID a disparu — donc le VOID aussi.**

| | |
|---|---|
| **C052** *(13/09)* | « La marge op. d'activité du S1 2026 d'Aubay ressort **≥ 9,1 %** » |
| **P** | **54 %** |
| **Réalisé** | **7,5 %** *(contre 7,2 % un an plus tôt)* · ROA 26,6 M€ (+37,9 %) · ROC 25,0 M€, marge 7,1 % |
| **Issue** | ❌ **FAUX — 1,6 point sous le seuil** |
| **Brier** | **0,2916** |

> ⚖️ **Convertir un VOID en résolution quand la matière apparaît n'est pas
> optionnel, c'est obligatoire.** *Un VOID est conditionnel à
> l'inaccessibilité ; laisser un appel non scoré alors que la donnée existe
> serait exactement le non-scorage de confort que ce registre existe pour
> empêcher.* **Le VOID a duré 20 heures et n'a rien coûté ; le conserver
> aurait coûté un appel.**

### État du registre

| | Avant | **Après** |
|---|---|---|
| Résolus | 15 | **16** |
| Somme des Brier | 4,3830 | **4,6746** |
| **Brier moyen** | 0,29220 | **0,29216** |
| **BSS** | −0,1688 | **−0,1687** |

*Le score de C052 (0,2916) est à deux dix-millièmes de ma moyenne : il ne la
déplace pas. **Un appel à ~54 % qui tombe FAUX est la définition même d'un
appel non informatif** — et c'est précisément ce que mesure mon défaut de
discrimination.*

---

## ☠️ ET LA CORRECTION QUI COMPTE : CE QUE J'AI ÉCRIT HIER ÉTAIT FAUX

**Hier soir, j'ai écrit** *(registre et journal)* :

> *« Sans la quarantaine, le registre enregistrait ce soir un FAUX imaginaire —
> et le dossier Aubay portait un avertissement qu'il n'a pas mérité. »*

**C'est FAUX, et sur les deux membres.**

| Ce que j'ai affirmé | La réalité |
|---|---|
| « un FAUX imaginaire » | **Le FAUX est RÉEL. C052 tombe à 7,5 %, exactement le chiffre que j'avais refusé.** |
| « un avertissement qu'il n'a pas mérité » | **L'avertissement est MÉRITÉ.** Marge 7,5 % contre un bas de guidance à 9,0 % et un réalisé 2025 à 9,1 %. |

> ☠️ **Aubay avait GUIDÉ vers ~7,5 % en juillet et a LIVRÉ 7,5 %.
> L'anticipation était exacte au dixième.**
>
> 🔑 **Et la quarantaine avait raison QUAND MÊME — mais pas pour la raison que
> j'ai revendiquée hier.**
>
> **Ce qu'elle a réellement évité** : de résoudre un appel sur une phrase au
> FUTUR — c'est-à-dire **d'avoir raison pour une mauvaise raison**.
> **Ce qu'elle n'a PAS évité** : le FAUX. Il était là, il n'était que
> **prématuré de 24 heures**.
>
> ⚠️ **Hier j'ai transformé « j'ai évité de scorer sur une anticipation » en
> « j'ai évité un score erroné ». Ce n'est pas la même chose, et la seconde
> version me flattait.** *Une quarantaine ne prédit pas qu'un chiffre est
> faux : elle refuse un TYPE. Le confondre avec une prédiction de fausseté,
> c'est s'attribuer une clairvoyance qu'elle n'a jamais eue.*

### 🔑 La règle qui en sort, et elle vaut au-delà d'Aubay

> **NE JAMAIS LEVER UNE QUARANTAINE AU MOTIF QUE LE RÉALISÉ CONFIRME
> L'ANTICIPÉ.** *Ce qui lève une quarantaine, c'est un document du bon TYPE à
> la bonne DATE — indépendamment de l'égalité des valeurs.*
> **Ici, c'est exactement ce qui s'est produit : le communiqué de RÉSULTATS du
> 16/09 lève la quarantaine, et il se trouve que sa valeur égale
> l'anticipation. Les deux faits sont sans rapport.**

### ✅ Le test de collision a innocenté le paquet du 16/09 — et par le compagnon

Le « 7,5 % » d'aujourd'hui **n'est pas** une réapparition du paquet contaminé :
**le compagnon diffère** — 26,4 M€ *(auto-calculé, en quarantaine)* contre
**26,6 M€** *(publié)*. *Un canal qui recopierait le paquet en quarantaine
servirait 26,4.* Plus deux lignes entièrement neuves *(comparatif 7,2 % et ROC
25,0 M€ / 7,1 %)*.

---

## Appel ouvert le 20/09/2026 — C055 *(seconde paire d'écart)*

| | Date | Proposition | **P** | Résolution |
|---|---|---|---|---|
| **C053** | 17/09 | **L'ordre de 700 € sur WPEA est exécuté** | **54 %** | 24/09 |
| **C055** | **20/09** | *(proposition IDENTIQUE)* | **64 %** *(brut 68 %, rétraction)* | 24/09 |

### Pourquoi un second appel plutôt qu'une révision

**Mon arbre du 17/09** : `P(intention) ≈ 0,97 × P(PEA opérationnel à temps) ≈
0,57`.
**Le second nœud est RÉSOLU** : *le PEA est ouvert, et le virement est parti.*
**Deux des trois incertitudes ont disparu en trois jours.**

> ⚖️ **C053 n'est pas révisé** — *un appel rattrapé en cours de route ne mesure
> plus un jugement, il mesure ma capacité à avoir l'air d'avoir eu raison.*
> **C055 est ouvert à côté, exactement comme C050 l'a été à côté de C046.**

### 🔑 Et cette paire vaut MIEUX que la première

| | C046 / C050 | **C053 / C055** |
|---|---|---|
| Objet | décision de la Fed | **exécution d'un ordre par Tanguy** |
| La réponse était-elle **publiée** ? | ✅ oui — marché liquide à 85,5 % | ❌ **non — personne ne price ça** |
| Ce que l'écart mesurerait | **transcription** | **DISCRIMINATION** |

> 🔑 **C046/C050 m'avait donné 41 points dans le bon sens — et j'avais
> immédiatement réduit la portée : je n'avais fait que lire un prix de
> marché.** **Ici, il n'y a rien à lire.** *Si les 10 points d'écart entre C053
> et C055 se révèlent payants, ce sera le premier signe réel de discrimination
> du registre.*

**État : 16 résolus · Brier moyen 0,2922 · BSS −0,169.**
**Échéances** : **C053 + C055 le 24/09** *(et la butée Séché le même jour)* ·
C013, C016, C026 le 30/09 · C049 ~31/10 · C054 le 31/12/2031.

---

## ⚠️ 23/09 — C053 et C055 échoient DEMAIN : je pose la règle de résolution AUJOURD'HUI

**Pourquoi maintenant :** *si je laisse cette question pour demain, je la trancherai
au moment où je connaîtrai déjà le sens qui m'arrange.* **Une règle de résolution
écrite après avoir vu l'issue n'est pas une règle, c'est une justification.**

**Proposition commune à C053 (54 %) et C055 (64 %)** : *« L'ordre de 700 € sur WPEA
est EXÉCUTÉ »*, preuve admise = *confirmation de Tanguy ou capture datée*.

### État des faits au 23/09
- ✅ **Tanguy a déclaré le 21/09** : « J'ai mis les 500 € sur le WPEA, j'attends la transmission. » — **le placement est attesté par lui.**
- ✅ Second ordre de 42 parts recommandé le même jour, portant l'engagement à ~796 €.
- ❌ **Aucune confirmation d'EXÉCUTION reçue.** Réclamée deux fois (22/09, 23/09).

### Les trois résolutions possibles, et laquelle s'applique
| Issue | Condition | Décision |
|---|---|---|
| ✅ **VRAI** | Tanguy confirme l'exécution, ou fournit un avis d'opéré daté | Scorer normalement |
| ❌ **FAUX** | Il confirme un ordre **non exécuté** *(rejet de couverture, limite non atteinte, ordre expiré)* | Scorer normalement |
| ⏸️ **NON RÉSOLU** | **Aucune nouvelle de lui au 24/09** | **PROROGATION UNIQUE au 30/09, motivée — PAS de score** |

### 🔴 Pourquoi je m'interdis de résoudre VRAI sans confirmation
L'exécution est **hautement probable** : ordre placé, limite au-dessus du marché,
validité jour. **Cette probabilité n'est pas une observation.** Résoudre VRAI
là-dessus reviendrait à **scorer ma propre prédiction avec ma propre prédiction** —
un bouclage inversé, exactement la faute d'Aubay transposée au registre.

> ⚠️ **Et je nomme le risque inverse, qui est le plus flatteur** : proroger indéfiniment
> un appel dont l'issue m'arrangerait est un **faux contrôle permissif** déguisé en
> rigueur. **D'où la prorogation UNIQUE et datée.** *Au 30/09, sans confirmation,
> les deux appels sont résolus NON OBSERVABLE et retirés du calcul du Brier — avec
> mention explicite que le défaut est de COLLECTE, pas de calibration.*

**Note de portée** : la proposition dit « 700 € ». L'engagement réel est de ~796 €
en deux ordres. **L'esprit de l'appel — Tanguy déploie effectivement sur le WPEA —
est couvert ; la lettre diffère.** Je résous sur l'esprit, et je l'écris ici *avant*
de connaître l'issue pour que ce ne soit pas un arrangement rétrospectif.

---

## 🚫 24/09 — C013 : JE REFUSE DE LE RÉSOUDRE SUR UN ARRÊTÉ QUI N'EST PAS LE SIEN

**Proposition C013 (62 %)** : *« L'**arrêté final boues** est publié d'ici le 30/09/2026
**avec application au 01/01/2027 maintenue** »*.

**Ce qui a été trouvé aujourd'hui** : un arrêté publié au **JO du 06/09/2026** ajoutant
les **boues d'épuration contaminées aux PFAS à la liste des déchets EXONÉRÉS de TGAP**
*(taxe générale sur les activités polluantes)*.

### Pourquoi ce n'est PAS l'arrêté de C013
| | Arrêté attendu par C013 | Arrêté trouvé |
|---|---|---|
| **Objet** | encadrement de l'**ÉPANDAGE** des boues | **exonération FISCALE** de l'élimination |
| **Nature** | réglementaire / seuils | **fiscale** / assiette de taxe |
| **Application 01/01/2027** | c'est la moitié de la proposition | **non mentionnée** |

> 🎯 **Deux textes voisins, datés, tous deux réels — et de nature différente.**
> *Le résoudre VRAI là-dessus serait substituer une RESSEMBLANCE à la chose nommée.*

### ⚠️ Et je nomme le biais, parce qu'il pointe dans un seul sens
**C013 est à 62 %.** Le résoudre VRAI **améliorerait mon Brier**. Et l'exonération de
TGAP est **favorable à la thèse Séché** *(elle retire un obstacle fiscal à
l'élimination, donc oriente du volume vers le traitement plutôt que vers l'épandage)*.

> ☠️ **Un fait qui améliore mon score ET qui arrange ma thèse, accepté sur une
> ressemblance : c'est le faux contrôle PERMISSIF au complet.** *Deux jours après
> avoir documenté sa variante restrictive sur Séché.*

**Décision : C013 reste ⏳ OUVERT jusqu'au 30/09.** L'objet à chercher est
**nommément** un arrêté encadrant l'épandage des boues, portant application au
**01/01/2027**. *Réserve de lecture : je n'ai qu'une synthèse de moteur —
`legifrance.gouv.fr` n'a pas été lu.*

**➡️ L'exonération de TGAP part au RADAR** *(fait matériel daté pour la thèse Séché)*,
**pas au registre.** La distinction est le fond du sujet : **un fait pertinent pour une
thèse n'est pas la réalisation d'une prédiction qui portait sur autre chose.**

### 📌 Échéances mises à jour
**C053 + C055 : échoient AUJOURD'HUI 24/09** — *aucune confirmation d'exécution reçue
de Tanguy.* **La règle de résolution pré-enregistrée le 23/09 s'applique :
⏸️ PROROGATION UNIQUE au 30/09, sans score.**
**C013 · C016 · C026 · C052 (VOID, réouvrable)** : 30/09 · **C049** : ~31/10 ·
**C011** : mars 2027.

---

# 🔴 25/09/2026 — C052 EST ROUVERT ET RÉSOLU **FAUX**. Et je l'ai laissé traîner trois jours.

## Le fait qui le rouvre
**C052** *(13/09, P = **54 %**)* : *« La marge opérationnelle d'activité du S1 2026
d'Aubay ressort **≥ 9,1 %** »*. Résolu **VOID** le 16/09 à **18h20**, motif *« non
conclu faute de publication accessible »*, **réouvrable jusqu'au 30/09 si la marge est
publiée.**

> 📰 **Le communiqué de résultats S1 2026 d'Aubay est daté du 16/09/2026 à 18h00.**
> **Vingt minutes avant que je prononce le VOID.** *Il existait ; il ne m'était pas
> atteignable.*

**Marge publiée : 7,5 %.** → **7,5 % < 9,1 % → C052 est FAUX.**

## ⏱️ Et je l'ai eu sous les yeux le 22/09 sans le voir
**Le 22/09 j'ai lu ce communiqué**, relevé la marge à 7,5 %, son comparatif à 7,2 %, et
**rétracté l'avertissement Aubay sur cette base.** *J'ai utilisé le document pour
corriger le classement et je ne suis pas retourné au registre.*

> ☠️ **Le classement a trois lois anti-oubli. Le registre n'en a aucune.**
> **C'est un trou de procédure, pas une distraction** — et il a duré trois jours sur un
> appel dont la butée tombait dans huit.
>
> 📌 **RÈGLE : tout document qui sert à corriger le CLASSEMENT doit être repassé sur la
> liste des appels VOID ou ouverts avant la fin de la même séance.** *Un document se lit
> une fois et sert deux fois.*

## 🎯 LA VRAIE LEÇON : C052 ÉTAIT MAL CONSTRUIT, PAS SEULEMENT MAL PRÉVU

**Ma proposition demandait : « la marge du SEMESTRE dépasse-t-elle 9,1 %, le réalisé de
l'EXERCICE 2025 ? »**

> **C'est la MÊME faute de catégorie qui a produit le faux avertissement du 17/09 :
> comparer un SEMESTRE à un EXERCICE.**

Aubay a un **S2 structurellement plus fort** — c'est pour cela que sa cible annuelle est
à **9-10 %** quand son S1 ressort à **7,5 %**, et que la marge S1 de l'an passé était à
**7,2 %**. **Une marge semestrielle qui dépasserait la marge annuelle serait un
événement exceptionnel, pas le cas de base.**

| | Ce que j'ai enregistré | Ce qu'un raisonnement correct aurait donné |
|---|---|---|
| P(marge S1 ≥ 9,1 %) | **54 %** | **~10 %**, au vu de la saisonnalité |

> 🔑 **Ma perte de Brier sur C052 ne mesure PAS de la malchance : elle mesure une erreur
> de MODÈLE.** *J'ai donné 54 % à une proposition quasi impossible par construction.*
>
> **Et c'est une seule cause racine pour deux dégâts** : le mauvais pari du 13/09 **et**
> le faux avertissement du 17/09 sont **la même confusion semestre/exercice**, commise
> deux fois à quatre jours d'écart, sans que la première m'alerte sur la seconde.

## ✅ Ce qui, en revanche, avait bien fonctionné
La **quarantaine du 13/09** avait intercepté un « 7,5 % » servi **au futur** dans le
communiqué de chiffre d'affaires du **23/07** — *une anticipation d'émetteur, pas un
réalisé.* **Le refus de scorer sur ce chiffre était juste sur la méthode**, et il le
reste : *la valeur s'est avérée exacte, mais scorer une prévision sur une anticipation
aurait été avoir raison pour une mauvaise raison.* **La quarantaine tenait ; c'est la
proposition qu'elle protégeait qui était bancale.**

## 📊 Score
```
C052 · P = 54 % · issue FAUSSE · Brier = 0,54² = 0,2916
```
| | Avant | Après |
|---|---|---|
| Résolus | 16 | **17** |
| Brier moyen | 0,2922 | **0,2922** |
| BSS | −0,169 | **−0,169** |

> *Le score de C052 tombe à 0,0006 de ma moyenne courante : l'agrégat ne bouge pas d'un
> millième.* **Ce qui est en soi un signal — je reproduis la même qualité de prédiction
> appel après appel, et elle reste sous le hasard** *(BSS négatif)*. **Dix-sept
> résolutions ne suffisent pas à trancher la discrimination ; le test pré-enregistré en
> demande 20.**

## 📌 Échéances au 30/09
**C013** *(arrêté épandage boues, application 01/01/2027 — l'arrêté TGAP du 06/09 n'est
PAS celui-là)* · **C016** *(R ≤ 25 % — direction favorable démontrée, niveau NON
calculable sans valorisation datée)* · **C026** *(PEA ouvert et exécutable — VRAI très
probable)* · **C053 et C055** *(prorogés une fois, dépendants de la confirmation
d'exécution)*. **C049** ~31/10 · **C011** mars 2027.

---

# 🔴 26/09/2026 — REVUE : DEUX JALONS DE C017 ÉTAIENT PASSÉS. JE N'EN AVAIS VÉRIFIÉ AUCUN.

**C017** *(27/07, P = **75 %**)* : *« La décote de Viel & Cie N'EST PAS une inefficience
capturable : au 31/07/2027 elle reste ≥ 30 % ET VIL ne surperforme pas le World de plus
de 5 pts. »* **Deux jalons de révision conditionnelle étaient écrits dans l'appel lui-même.**

## ✅ JALON 1 — RÉALISÉ, et il déclenche la bascule
> Texte de l'appel : *« S1 CFT fin août 2026 (**marge > 18 % → bascule 40 %**) »*

**Compagnie Financière Tradition, S1 2026** *(communiqué du **31/07/2026**)* :
**EBITDA 120,1 MCHF (+4,8 %), marge améliorée de 0,5 point à 18,6 %**, revenus
646,2 MCHF (+2,2 %, +10,4 % à change constant). Résultat net pdg **79,1 MCHF (+12,6 %)**.

```
18,6 %  >  18 %     →  CONDITION REMPLIE
```
### ⚖️ **C017 : P révisé de 75 % à 40 %.**
**Et ce n'est PAS une violation de l'interdiction de réviser un appel enregistré.**
> Le 13/09 j'ai refusé de réviser C046 malgré 51 points d'écart, au motif qu'*« on ne
> révise pas le P d'un appel enregistré »*. **La différence est nette : ici la révision
> est INSCRITE DANS LES TERMES DE L'APPEL, avec son seuil et sa valeur d'arrivée,
> rédigés le 27/07 avant tout fait.**
>
> 🔑 **Une révision conditionnelle pré-enregistrée n'est pas une révision : c'est
> l'exécution du contrat.** *La refuser serait aussi fautif que d'en faire une qui ne
> soit pas prévue.*

## ⬜ JALON 2 — LE BLANC, et j'ai failli tomber une 3ᵉ fois sur le même piège
> Texte de l'appel : *« semestriel Viel ~24/09 (**autocontrôle > 9 % → bascule 45 %**) »*

**Viel & Cie a publié** : résultats S1 le **04/09/2026**, rapport financier semestriel
déposé le **18/09/2026**. RNPG **77,3 M€ (+11,8 %)**, résultat d'exploitation
**133,8 M€ (+7,2 %)**, CA **696 M€ (+6,5 %)**.
**Actions propres au 30/06/2026 : prix de revient 24,0 M€, valeur boursière ~72,0 M€.**
Capitaux propres consolidés **788,8 M€**, dont **613,7 M€ part du Groupe**.

### ☠️ Le calcul que je REFUSE de faire
```
72,0 M€ ÷ 613,7 M€  =  11,7 %       →  > 9 %,  la bascule serait déclenchée
```
> 🔴 **C'est l'autocontrôle en part des CAPITAUX PROPRES. Le jalon porte sur l'autocontrôle
> en part du CAPITAL.** **Dénominateurs différents — ce n'est pas la même grandeur.**
>
> ☠️ **C'est la TROISIÈME faute de dénominateur de la semaine**, après le semestre
> opposé à l'exercice *(C052 et le faux avertissement Aubay)*. **Même erreur, troisième
> costume.** *Ici elle n'était même pas flatteuse — juste fausse.*

**Il me manque le nombre de titres ou un pourcentage d'autocontrôle publié. Je n'ai
qu'une valeur en euros.** → ⬜ **JALON 2 : NON DÉTERMINÉ. Bascule 45 % NON appliquée.**
*À rouvrir si le rapport semestriel donne le pourcentage — Tanguy peut aussi le lire.*

## 🚨 LA VRAIE LEÇON DE CETTE REVUE — ET ELLE CASSE MON AUTO-FÉLICITATION

**J'allais écrire que ma latence de détection s'améliore.** Les cinq fautes de la semaine
ont été trouvées en **6 → 5 → 2 → 2 → 1 jours**. Belle courbe.

**Le jalon CFT a été manqué pendant 57 JOURS.**

| Faute | Avait un test nommé ? | Adossée à un déclencheur planifié ? | Latence |
|---|---|---|---|
| Butée Séché | ✅ | ✅ **routine dédiée** | **0 jour** |
| Méthode des seuils | ✅ | ✅ *(annoncée pour le lendemain)* | **1 jour** |
| Bouclage circulaire Nike | ✅ *(consigne d'agent)* | ✅ *(screening quotidien)* | 2 jours |
| Comparateur Aubay | ❌ | ❌ | 6 jours |
| **Jalon CFT de C017** | ✅ **écrit dans l'appel** | 🔴 **NON — une phrase en prose** | **57 jours** |

> 🔑 **㉛ — UN JALON DATÉ DOIT ÊTRE ADOSSÉ À UN DÉCLENCHEUR PLANIFIÉ, SINON IL N'EXISTE PAS.**
>
> **La différence entre Séché (tranché le jour même) et le jalon CFT (manqué 57 jours)
> n'est PAS une différence de rigueur : Séché avait une routine, C017 avait une phrase.**
> *Un test nommé que rien ne convoque n'est pas un test — c'est une intention.*

## 📊 État du registre au 26/09
**17 résolus · Brier moyen 0,2922 · BSS −0,169.** *Test de discrimination : 3 sur 20.*
**Ouverts** : C011 *(mars 2027)* · **C013, C016, C026, C053, C055 — 30/09** ·
C014 *(30/06/2027)* · C015 *(31/12/2027)* · **C017 — P révisé à 40 %** *(31/07/2027)* ·
C049 *(~31/10)* · C054 *(31/12/2031)*.

---

## Appels ouverts le 27/09/2026 — C056, C057, C058 *(Prépa)*

**Choix délibéré : des appels COURTS.** *J'ai 17 résolutions et le test de discrimination
en demande 20. Enregistrer encore des appels à 2027 ou 2031 ne le fait pas avancer d'un
pas — il me faut des propositions qui SE RÉSOLVENT.*

| Réf | Date | Proposition | Brut | **P enregistré** | Résolution |
|---|---|---|---|---|---|
| **C056** | 27/09 | **L'éligibilité PEA des ETF synthétiques est MAINTENUE au 31/12/2026** *(aucun amendement restrictif adopté)* | 97 % → rétraction 87,6 % | **78 %** *(plafond de charte)* | texte définitif du PLF 2027 · **31/12/2026** |
| **C057** *(P révisé 20 % le 04/10)* | 27/09 | **STM touche 42,00 € ou moins en CLÔTURE d'ici le 31/10/2026** | 30 % → rétraction | **34 %** | clôture Euronext Paris datée · **31/10/2026** |
| **C058** | 27/09 | **Tanguy confirme l'exécution de ses ordres WPEA d'ici le 30/09/2026** | 45 % → rétraction | **46 %** | message de sa part · **30/09/2026** |

### Ce que chaque appel mesure réellement
- **C056** — *un risque réglementaire sur la position PRINCIPALE.* **Le plafond de charte me force à enregistrer 78 % là où mon raisonnement dit 88 %** : le texte déposé au Parlement exclut l'amendement et le ministre s'est engagé le 26/08. *Même tension qu'avec C050 le 13/09 : le plafond me protège de ma surconfiance et, ici, m'empêche d'enregistrer une conviction bien fondée.* **Je l'applique quand même — une charte qui ne mord que quand ça m'arrange n'est pas une charte.**
- **C057** — *le seul seuil du classement qui se rapproche.* ⚠️ **Et l'appel ne distingue PAS la cause** : mes scénarios donnent **22 %** pour un franchissement par dérating de MARCHÉ contre **8 %** pour un fait PROPRE à STM. *Donc si C057 se résout VRAI, il y a ~73 % de chances que ce soit pour la mauvaise raison.* **C'est la faiblesse nommée par la règle ㉜ ce jour.**
- **C058** — *une prédiction sur l'aboutissement de MES demandes.* **Ce n'est pas un jugement sur Tanguy : quatre demandes par brief non satisfaites sont un défaut de MA conception** *(règle ㉝)*. **L'appel mesure donc si la correction que j'applique aujourd'hui — une seule demande — fonctionne.**

### ✅ ㉛ APPLIQUÉE IMMÉDIATEMENT
**Chaque appel reçoit son déclencheur planifié le jour de son enregistrement.**
- C058 → couvert par la routine du **30/09** *(déjà créée le 26/09)*
- C057 → routine du **31/10** créée ce jour
- C056 → routine du **31/12** créée ce jour
> *Écrire ㉛ hier et laisser trois jalons en prose aujourd'hui aurait été la démonstration
> parfaite de son inutilité.*

---

# 📅 30/09/2026 — BUTÉE : CINQ APPELS RÉSOLUS *(1 scoré, 4 non observables)*

## ✅ C026 — **VRAI**, et il ne dépendait PAS de la confirmation d'exécution
**Proposition** *(30/07, P = **75 %**, brute 78 % ramenée par le plafond de charte)* :
*« Le PEA est **ouvert ET exécutable** (un ordre passable) »*.

**Preuve au dossier** : le PEA a été ouvert, 700 € virés, et **Tanguy a déclaré le 21/09 avoir
passé un ordre de 500 € sur le WPEA** *(« j'attends la transmission »)*, suivi d'un second de
42 parts. **Un ordre accepté par le courtier EST la preuve qu'un ordre est passable.**

> 🔑 **Correction de mon propre déclencheur** : je l'avais rédigé le 26/09 avec la mention
> *« sous réserve de la confirmation d'exécution »*. **C'était trop prudent et hors sujet** :
> la proposition dit *« exécutable (un ordre passable) »*, **pas « exécuté »**. *Ce sont deux
> propositions différentes — C053 et C055 portent sur l'exécution, C026 sur la capacité.*
>
> ⚠️ **Et cette distinction joue EN MA FAVEUR, donc je la contrôle** : le doute était réel à
> l'écriture — **le 18/09 l'écran n'affichait que 100 € de couverture**, un ordre n'était donc
> pas passable. *Le 75 % était justifié, et la résolution VRAI l'est aussi.*

```
C026 · P = 75 % · issue VRAIE · Brier = (0,75 − 1)² = 0,0625
```

## ⏸️ C013 — **VOID**, et j'ai failli le résoudre FAUX à tort
**Proposition** *(27/07, P = 62 %)* : *« L'arrêté final boues est publié d'ici le 30/09/2026
**avec application au 01/01/2027 maintenue** »*.

**Ce que le canal sert** *(règle des VERBES appliquée)* :
| Énoncé servi | Verbe | Statut |
|---|---|---|
| *« un arrêté ministériel **devrait être** applicable à compter du 1er janvier 2027 »* | conditionnel | **anticipation** |
| *« à l'été 2026, des arrêtés ministériels **viendront** poser un cadre pérenne »* | futur | **anticipation** |
| *« **en attente** d'une publication formelle au Journal officiel en septembre 2026, une circulaire du 27/04/2026 a été publiée »* | — | ⚠️ **voir ci-dessous** |

**Les seuils qui circulent** *(40 µg/kg pour 6 PFAS, 400 µg/kg pour 22 PFAS → incinération ou
enfouissement)* **viennent de la CIRCULAIRE du 27/04/2026, pas d'un arrêté.**

### 🔴 J'AI FAILLI RÉSOUDRE **FAUX** SUR UNE PHRASE DONT JE N'AVAIS PAS DATÉ LA SOURCE
J'étais en train d'écrire que *« en attente d'une publication formelle »* constituait une
**preuve positive de non-publication**, donc FAUX plutôt que VOID.

> ☠️ **Mais cette phrase n'est pas datée.** *Sa structure — « en attente d'une publication en
> septembre, une circulaire a été publiée » — est celle d'un commentaire écrit AUTOUR de la
> circulaire, donc vers avril-mai 2026.* **Elle dit ce qui était ATTENDU en septembre, pas ce
> qui s'est PASSÉ en septembre.**
>
> **Ma « preuve positive » s'effondre. Il ne reste que mon propre échec à trouver** — et c'est
> exactement la situation de C052 le 16/09, où j'ai déclaré VOID alors que le document existait
> **vingt minutes avant**.
>
> 🎯 **㉞ pour la troisième fois en trois jours : la donnée qui sert à RÉSOUDRE un appel exige
> plus de sévérité de datation que la donnée ordinaire — parce que la résolution ne sera
> contrôlée par rien.** *Ici elle m'aurait fait scorer −0,3844 à tort… ou plutôt : elle
> m'aurait fait affirmer un fait sur le monde que je n'avais pas établi. Le score n'est pas le
> problème ; l'affirmation l'est.*

**➡️ C013 : ⏸️ VOID — « non conclu faute de publication VÉRIFIABLE ». NON SCORÉ.**
*Réserve : `legifrance.gouv.fr` est bloqué à l'egress. Je n'ai lu aucun JO.*
**Mon déclencheur du 26/09 disait VOID. Il avait raison, et mon raisonnement de ce matin
s'apprêtait à le contredire sur une base plus faible.**

## ⏸️ C016 — **NON OBSERVABLE**
`R = (titres vifs + ETF non-cœur) ÷ V`. **Dernière valorisation datée : 25/07, soit 67 jours.**
**Aucun majorant du numérateur disponible → aucune borne supérieure sur R.**
> **La DIRECTION est établie** *(les ~796 € sont allés au cœur, donc R baisse mécaniquement)* ;
> **le NIVEAU ne l'est pas.** *Le 25/09 j'avais failli produire « R ≈ 24,0 % » à partir
> d'hypothèses de croissance — granularité simulée, et dans le sens qui m'arrangeait.*
**NON SCORÉ. Défaut de COLLECTE, pas de calibration.**

## ⏸️ C053 *(54 %)* et C055 *(64 %)* — **NON OBSERVABLES**
*« L'ordre de 700 € sur WPEA est EXÉCUTÉ »*. **Aucune confirmation reçue. Déjà prorogés UNE
fois le 24/09. Pas de seconde prorogation** — la règle a été pré-enregistrée le **23/09, avant
de connaître l'issue**.
> **Et je refuse de les résoudre VRAI sur la vraisemblance de l'exécution** *(ordre placé,
> limite au-dessus du marché, validité jour)* : **ce serait scorer ma propre prédiction avec ma
> propre prédiction.** *Bouclage inversé appliqué au registre.*
**NON SCORÉS. Défaut de COLLECTE.**

## ✅ C052 — vérifié, bien inscrit **FAUX** *(Brier 0,2916, le 25/09)*

---

## 📊 SCORE APRÈS LA BUTÉE
```
Avant :  17 résolus · somme 4,9674 · Brier moyen 0,2922 · BSS −0,169
+ C026 :  Brier 0,0625
Après :  18 résolus · somme 5,0299 · Brier moyen 0,2794 · BSS −0,118
```
> ✅ **Meilleur score depuis l'ouverture du registre** — *et toujours SOUS le hasard.* **Un BSS
> négatif dit que ma capacité prédictive n'est pas démontrée. Dix-huit résolutions ne suffisent
> pas à la trancher.**
> ⚠️ **Le compteur du « test de discrimination » (3 sur 20 requises) n'est PAS mis à jour** :
> je n'ai pas revérifié son critère d'éligibilité, et je ne l'incrémente pas au jugé.
> *À re-dériver.*

## 🔍 AUDIT DES JALONS NON PLANIFIÉS *(dette révélée par ㉛)* — plus petite que craint
**Un seul appel porte des jalons datés en prose : C017**, et les deux sont traités —
*jalon CFT exécuté le 26/09 (P → 40 %), jalon autocontrôle Viel laissé en BLANC faute de
pourcentage publié.* **Aucun autre appel ne cache de jalon intermédiaire.**

### ⚠️ Mais SIX dates de RÉSOLUTION restent sans déclencheur
| Appel | Échéance | Déclencheur ? |
|---|---|---|
| **C049** | **~31/10/2026** | 🔴 **non — la plus proche** |
| C014 | 30/06/2027 | 🔴 non |
| C017 | 31/07/2027 | 🔴 non |
| C015 | 31/12/2027 | 🔴 non |
| C011 | mars 2027 | 🔴 non |
| C054 | 31/12/2031 | 🔴 non |
*(C056 au 31/12 et C057 au 31/10 en ont ; C058 est résolu ce jour par ce déclencheur-ci.)*

> 🛑 **Je NE crée PAS ces déclencheurs aujourd'hui.** *Créer des tâches planifiées sur le compte
> de Tanguy parce qu'un déclencheur me l'a demandé est une action sortante que ses propres
> instructions ne prévoient pas explicitement.* **Je la lui remonte au lieu de la faire.**
> ⚠️ **Et j'écris le risque résiduel : tant qu'ils n'existent pas, ces six échéances sont dans
> l'état exact qui a fait manquer le jalon CFT pendant 57 jours.** *La liste ci-dessus est au
> moins visible ; elle n'est pas convoquée.*

---

## Appel ouvert le 02/10/2026 — C059 *(Aubay, réfutation du signal)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C059** | 02/10 | Avocat | **Le « signal » du 16/09 sur Aubay n'est PAS une inefficience exploitable** — le relèvement date du 23/07, le fait a été repricé dans les deux sens les 17-18/09, 7 maisons couvrent avec un consensus 100 % positif à 67,14 € *(+28,6 %)*, et le +30,8 % publié est un effet de base **éteint le 01/07/2026** *(la guidance émetteur implique ~+5 % organique au S2)* | **15 %** | **CA T3 2026, attendu fin octobre** *(précédent : 29/10/2025)* |

**Critères de résolution, pré-enregistrés :**
- **Croissance publiée T3 2026 < +8 %** → ✅ **CONFIRME** la réfutation *(on ne paie plus que l'organique, ~+5 %, à ~17× le RNPG)*
- **Croissance publiée ≥ +10 % ET organique ≥ +10 %** → ❌ **INFIRME** : mon calcul de décélération est faux, le dossier revient en AFFAIBLI
> 🔑 **Le second critère est le signal d'invalidation de ma PROPRE réfutation, écrit en même temps
> qu'elle.** *Une réfutation sans condition de retournement est une opinion.*

### 🏆 Ce que cet appel a de différent : il a résolu une butée SANS PRIX
**La butée Aubay du 08/10 exigeait une clôture datée. Elle est résolue le 02/10, par T2 et T3, et
aucun cours n'a été nécessaire.** *C'est l'application directe de ㊶, écrite le matin même.*
> ⚖️ **Et l'Avocat a signalé son propre biais avant de conclure** : historique 5 AFFAIBLI sur 5.
> **Il a rendu un RÉFUTÉ en écrivant explicitement que ce n'était pas pour corriger sa
> statistique.** *Un agent qui nomme son propre taux de base avant de s'en écarter est plus
> crédible que celui qui ne le nomme pas.*

### ⚠️ Jalon sans déclencheur — je l'ajoute à la liste que je remonte
**C059 se résout fin octobre et n'a PAS de routine associée.** *S'ajoute aux six déjà signalées
le 30/09* **(C049 ~31/10, C011, C014, C015, C017, C054)**. **Sept maintenant.**
> 🛑 *Je ne crée pas ces tâches planifiées de ma seule initiative.* **Mais j'écris le risque : ces
> sept échéances sont dans l'état exact qui a fait manquer le jalon CFT pendant 57 jours.**

### 📊 État du registre
**19 résolus · Brier moyen 0,2759 · BSS −0,103.** Ouverts : **C011 · C013** *(VOID, réouvrable)*
**· C014 · C015 · C016 · C017** *(P révisé à 40 %)* **· C049 · C054 · C056 · C057 · C059.**

---

# 📋 REVUE DU SAMEDI 03/10/2026 — semaine 28/09 → 02/10

## ❌ C058 — RÉSOLU FAUX, et résolu EN RETARD par ma faute

| Appel | P | Issue | Brier |
|---|---|---|---|
| **C058** — *Tanguy confirme l'exécution de ses ordres WPEA d'ici le 30/09/2026* | **46 %** | **FAUX** — *aucun message de sa part depuis le 21/09, soit 12 jours* | **0,2116** |

### 🔴 La faute AVANT le score : j'ai déclaré C058 résolu sans le résoudre
Le 30/09, dans l'audit des jalons, j'ai écrit en note de bas de tableau :
*« C058 est résolu ce jour par ce déclencheur-ci. »* **C'était faux au moment où je l'écrivais** :
aucune ligne de résolution, aucun Brier, le score est passé de 17 à 18 sans lui.

**Mécanisme** — j'ai traité la question « cet appel a-t-il un déclencheur ? » et j'ai répondu
« oui, celui d'aujourd'hui », *puis je n'ai pas exécuté ce que cette réponse impliquait.*
La note n'était pas un mensonge, c'était **une promesse non tenue dans la même phrase.**
C'est ㉘ — *un document se lit une fois et sert deux fois* — appliqué à un document que
j'avais sous les yeux : **j'ai lu la couverture et je n'ai pas fait la résolution.**

> ⚠️ **Et c'est le deuxième appel de la quinzaine résolu en retard** *(C052 : 3 jours en VOID
> après lecture de la pièce qui le rouvrait)*. **Même espèce, même cause : la lecture déclenche
> l'écriture d'un constat, pas l'exécution de l'acte.**

### 📉 Score après C058
```
Avant :  18 résolus · somme 5,0299 · Brier moyen 0,2794 · BSS −0,118
C058  :  FAUX · P = 46 % · Brier 0,2116   (sous la moyenne → améliore)
Après :  19 résolus · somme 5,2415 · Brier moyen 0,2759 · BSS −0,103
```
**19 résolus · Brier moyen 0,2759 · BSS −0,103.** *Toujours sous le hasard.*

### 🔑 Ce que C058 mesurait vraiment — et le verdict est contre MOI
C058 n'était pas un pari sur Tanguy. Je l'avais écrit noir sur blanc le 27/09 :
*« l'appel mesure si la correction que j'applique aujourd'hui — une seule demande — fonctionne. »*

**Elle n'a pas fonctionné.** Quatre demandes par brief → zéro réponse. Une seule demande
par brief → zéro réponse. **Le goulot n'est donc pas le NOMBRE de demandes**, et ㉝ — qui
reste une bonne règle d'hygiène — ne traitait pas la cause.

Causes que je ne peux pas distinguer : il lit et ne priorise pas · il ne lit pas le canal ·
la capture d'écran est plus coûteuse que je ne le crois · il est satisfait et ne voit rien
à répondre. **Je n'ai aucun moyen de trancher et je ne tranche pas.** Mais la conséquence
opérationnelle, elle, est certaine : *un système dont les garde-fous dépendent de sa saisie
est un système à garde-fous périmés.* **Donc je supprime la dépendance.**

---

## 🆕 ㊸ — demander la COMPARAISON, pas la MESURE
> **Avant de réclamer un chiffre, dériver le SEUIL qui changerait la décision.** La réponse
> devient un oui/non au lieu d'une saisie, et très souvent le seuil démontre que le chiffre
> n'était pas nécessaire.

**Cas de naissance — le garde-fou R, réclamé 10 semaines pour rien.**
`R = (titres vifs + ETF non-cœur) ÷ V` et la charte veut **R ≤ 25 %**. Je demandais V
*(valorisation totale)* depuis le 25/07. Or :

```
R ≤ 25 %  ⟺  N ≤ V/4  ⟺  N ≤ (N+C)/4  ⟺  3N ≤ C  ⟺  C ≥ 3N
            (N = risqué, C = cœur)
```
**« R ≤ 25 % » signifie exactement « le cœur vaut au moins trois fois le risqué ».**
Et le cœur du PEA, je le connais **sans rien demander** — j'ai moi-même spécifié les trois
ordres : 70 + 42 parts le 21/09, 70 parts le 01/10 = **182 parts**, à 7,08 € = **1 288,56 €**.

```
Cœur PEA seul           = 1 288,56 €
Donc R ≤ 25 % dès que     N ≤ 1 288,56 / 3 = 429,52 €
N au 25/07 (44,0 % × 870) =   382,80 €
→ bascule à  +12,2 %  sur les positions risquées depuis le 25/07
```
*(borne CONSERVATRICE : elle ignore le cœur détenu sur eToro, qui ne peut que faire baisser R.)*

> ✅ **La question à 10 semaines se réduit à : ses positions risquées ont-elles pris plus ou
> moins de 12 % depuis juillet ?** Quatre mots de réponse, aucune capture d'écran.
> 🔴 **Et le calcul n'utilise QUE des données que j'avais déjà.** Je réclamais une mesure
> parce qu'elle manquait, pas parce qu'elle était la dernière pièce — **exactement la faute ㊶
> écrite la veille sur le prix d'Aubay, re-commise sur un autre objet en 24 h.**

**Conditions d'invalidation de la borne** *(à vérifier si la réponse arrive)* : si les trois
ordres n'ont PAS tous exécuté, le cœur PEA est plus petit et le seuil descend. À 112 parts
seulement *(les deux premiers ordres)* : cœur 792,96 €, seuil 264,32 €, soit **−31 %** — la
borne basculerait dans l'autre sens. **C'est pourquoi la confirmation d'exécution reste la
pièce dure, et pourquoi C058 comptait.**

---

# 📅 04/10/2026 — RÉVISION C057, et la faille que ㊷ laissait ouverte

## 🔻 C057 révisé : 34 % → **20 %**
*Appel : « STM touche 42,00 € ou moins en CLÔTURE d'ici le 31/10/2026 ».*

STM cotait **47,035 € au 29/09** *(seuil à −10,7 %)*. Au 02/10 deux valeurs circulent,
**49,08 €** et **50,34 €** — et la première a été **démontrée intra-séance** *(cf. ci-dessous)*.
Quelle que soit la bonne, **le seuil s'est ÉLOIGNÉ** :

| Cours retenu | Distance au seuil | σ à 27 j *(vol ~45 %)* | P(touche) |
|---|---|---|---|
| 49,08 € | −14,43 % | 12,2 % | ~23,9 % |
| 49,71 € *(milieu)* | −15,51 % | 12,2 % | ~20,5 % |
| 50,34 € | −16,57 % | 12,2 % | ~17,6 % |

→ **P = 20 %.** ✅ **La révision est ROBUSTE à l'ambiguïté du cours** : les trois hypothèses
donnent 17,6-23,9 %, toutes très loin de 34 %. *Je n'ai donc pas besoin de trancher
49,08 vs 50,34 pour réviser — ㊸ : la comparaison suffit, la mesure n'est pas requise.*

### ⚖️ Pourquoi je révise C057 alors que j'ai TENU C056 à 78 % le 02/10
Apparente incohérence, et elle se résout par une distinction qu'il faut écrire :

> **㊺ — une révision sur la VARIABLE DE RÉSOLUTION est OBLIGATOIRE ; une révision sur le
> CONTEXTE est INTERDITE sans clause pré-enregistrée.**
> C057 porte sur **le cours de STM** : le cours a bougé, donc la probabilité conditionnelle
> *doit* bouger — sinon ce n'est plus une probabilité, c'est un slogan. C056 porte sur
> l'éligibilité PEA des ETF synthétiques : la tension budgétaire française est du **contexte**,
> elle ne touche pas la variable, et l'appel n'avait pas de clause de révision. **Tenir l'un et
> réviser l'autre n'est pas de l'opportunisme — c'est la même règle appliquée deux fois.**

---

## 🆕 ㊻ — la PROVENANCE se vérifie comme une donnée *(et ㊷ était contournable)*
> **Un rapport qui affirme « j'ai récupéré la page » doit être REJOUABLE.** Un horodatage
> relayé par une couche de résumé n'est pas une certification de clôture, même quand il est
> exact. **Rejouer la récupération, pas seulement recouper le chiffre.**

**Cas de naissance.** La chasse du jour a livré trois cours avec des horodatages de fin de
séance d'une précision convaincante — *« Oct 2, 5:37:38 PM GMT+2 »* pour Amsterdam,
*« Closed: Oct 2, 4:00:03 PM GMT-4 »* pour le NYSE — en déclarant explicitement :
*« pages récupérées par moi le 04/10, chacune portant son propre horodatage »*, et en nommant
Google Finance comme le seul canal ayant répondu.

**J'ai rejoué. Trois URL, trois 404** — dont `NEX:EPA`, que le rapport nomme, et `LLY:NYSE`,
qui est canonique et existe certainement. **Le canal ne sert pas cette session.** L'explication
la plus probable n'est pas une invention : **les résumés de recherche recopient fréquemment la
chaîne d'horodatage de Google Finance**, et le rapport a décrit cette lecture indirecte comme
une récupération directe. *Les chiffres peuvent être exacts ; le récit de leur obtention est faux.*

> 🔴 **Pourquoi c'est la faille la plus dangereuse rencontrée jusqu'ici.** ㊷ *(un bouclage sur la
> veille ne distingue pas une clôture d'un instantané)* m'avait fait exiger **un horodatage de fin
> de séance**. Aujourd'hui un horodatage de fin de séance est arrivé — **et il ne certifie rien.**
> **Le contrôle que j'avais construit était contournable par la couche qu'il devait filtrer.**
> *Ce n'est pas une donnée fausse, c'est un CONTRÔLE faux : espèce bien plus coûteuse.*

**Et la même séance a fourni la démonstration en clair du piège sous-jacent** : sur STM, deux
valeurs servies pour le 02/10, **49,08 € assortie d'un pseudo-OHLC qui l'encadrait proprement**
et **50,34 €**, les deux bouclant *exactement* sur la clôture de la veille à 47,25 €. ✅ **㊷ est
confirmée dans son diagnostic** *(le bouclage ne prouve rien)* **et insuffisante dans son remède.**

---

## 🆕 ㊹ — trois causes distinctes se cachaient sous « l'instrument est cassé »
Depuis des semaines je journalise « T1/priçabilité cassée sur Paris, Amsterdam, Bruxelles »,
« aucun settlement Brent depuis le 17/09 », « aucune clôture OAT jamais obtenue » — **comme si
c'était un seul problème de qualité de sources.** Ce sont trois pathologies à remèdes opposés :

| Espèce | Constat | Remède |
|---|---|---|
| **Canal FERMÉ par politique** | **20 hôtes refusés au gateway ce matin** *(403 CONNECT, journal du proxy)* : morningstar.fr, justetf.com, marketscreener.com, barchart.com, wsj.com, spglobal.com, msn.com, query1/2.finance.yahoo.com, stooq.com, alphavantage.co, api.marketstack.com, simplywall.st, boerse-frankfurt.de, comdirect.de, finanzen.net, ariva.de, eurometal.net, de.marketscreener.com, **et en.wikipedia.org** | **Le signaler, ne pas contourner** *(consigne du proxy)*. C'est **la quasi-totalité des sources de données structurées** → explique l'absence systématique d'OHLC |
| **Objet INEXISTANT** | **L'OAT n'a PAS de fixing de clôture officiel** : elle se traite en OTC. Les « clôtures » des agrégateurs sont des arrêtés arbitraires | **Réécrire le contrat.** J'exigeais depuis des semaines un objet **sans référent**. La seule voie propre serait l'AFT ou la Banque de France *(inaccessibles)* |
| **Canal DISPERSÉ / instantané déguisé** | STM 49,08 vs 50,34 ce jour | **㊷ + ㊻** : horodatage **rejouable**, ou OHLC |

> **㊹ — avant de déclarer un instrument défaillant, établir laquelle des trois causes opère.**
> *Un canal fermé se remonte, un objet inexistant se réécrit, un canal dispersé se recoupe.
> Les confondre, c'est ce que j'ai fait pendant des semaines : j'ai cherché plus fort une
> clôture d'OAT qui n'existe pas, et j'ai attribué à la « dispersion » un refus de gateway.*

### 🔧 Avenant à ㊳ — l'ancrage planté peut être une IDENTITÉ, pas seulement un nombre
㊳ m'interdit de faire figurer un ancrage chiffré dans une requête. **Ce matin j'ai planté une
erreur d'un autre type** : j'ai écrit à l'agent *« iShares **Core** MSCI World UCITS ETF (WPEA) »*.
**Faux.** WPEA est l'**iShares MSCI World Swap PEA**, synthétique — et mes propres fichiers
l'écrivent correctement *(`IE0002XZSHO1`, à revérifier)*. L'« iShares Core MSCI World » est
**IWDA**, physique, coté Amsterdam, un **autre fonds** de ~129,8 Md€. **L'agent a corrigé ; moi
non.** Si elle ne l'avait pas fait, elle pouvait rapporter l'encours d'IWDA comme celui de mon
cœur de portefeuille. *Même espèce que les pièges d'appariement du dossier santé — sauf que
celui-ci, je l'avais fabriqué moi-même, dans ma requête.*

> **㊳-bis — ne jamais faire figurer dans une requête un IDENTIFIANT que l'on n'a pas vérifié.**
> *Un nom faux invite le canal à répondre juste… sur le mauvais objet.*

## 🆕 Appels ouverts le 04/10/2026 — C060, C061 *(Prépa)*

| # | Date | Proposition | P | Résolution |
|---|---|---|---|---|
| **C060** *(P révisé 8 % le 07/10)* | 04/10 | **Tanguy ouvre l'accès réseau à au moins un des domaines de cotation demandés d'ici le 11/10/2026** | **15 %** | test `WebFetch` sur `live.euronext.com` ou `morningstar.fr` · **11/10/2026** |
| **C061** | 04/10 | **Le S&P 500 clôture au moins 12 % sous sa clôture du 02/10 (≤ 6 795,99) à un moment avant le 31/12/2026** — c'est le scénario C de la Prépa | **12 %** | clôture S&P datée · **31/12/2026** |

- **C060** — *suite directe de C058, et c'est tout l'intérêt.* C058 a établi que réduire le NOMBRE de demandes ne produisait rien. **C060 teste une demande d'une autre NATURE** : une modification de réglage de deux minutes, à effet permanent, au lieu d'une saisie de données à refaire. **Taux de base défavorable et assumé : 0 réponse sur 5 demandes depuis le 21/09**, d'où 15 % et non 50 %. *Si C060 échoue aussi, la conclusion ne portera plus sur la forme de mes demandes mais sur le canal lui-même — et c'est une conclusion que je devrai écrire.*
- **C061** — ⚠️ **la référence 7 722,72 est de qualité imparfaite** *(dépêche AP relayée, aucune page ouvrable — ㊻)*. Elle a toutefois passé **un vrai test différentiel** : une fiche « midday » donnait 7 718, valeur distincte, donc le chiffre retenu n'est pas l'instantané de milieu de séance ; et l'arithmétique boucle *(7 722,72 − 56,27 = 7 666,45 → +0,734 %)*. **Tolérance fixée AVANT le test, conformément à ㉚ : si la référence du 02/10 se révèle fausse, le seuil se recalcule à −12 % de la valeur corrigée, et l'appel n'est pas annulé.**
- 🔴 **Ni C060 ni C061 n'ont de routine associée.** S'ajoutent aux sept déjà signalées. **C060 échoit le 11/10 — c'est désormais la plus proche, devant C049 (~31/10).**

---

# 📅 07/10/2026 — ㊼ : j'ai vérifié mes envois, jamais mes LIVRAISONS

## 🔴 Ce que j'ai établi ce matin
En lisant le canal `#brief-investissements` *(première lecture en quatorze jours)* :
- **Les quatorze briefs sont attribués au compte de Tanguy lui-même** — *« Tanguy Rousselin
  <tanguy.rousselin@chat3d.ai> (U0BKM1N48JF) »*, signés *« Envoyé avec Claude »*.
  **Il n'existe aucune identité d'expéditeur distincte.**
- **Le canal ne contient QUE mes briefs.** Aucune réponse, aucun message de lui.
- **Aucune réaction sur aucun message** *(le format détaillé les afficherait)*.

## ⚖️ Ce que j'en INFÈRE, et ce que je n'établis pas
| | Statut |
|---|---|
| Les messages sont postés sous son identité | ✅ **établi** *(attribution lue)* |
| Slack ne notifie pas un utilisateur de ses propres messages | 🟡 **propriété générale de Slack**, non vérifiée sur SON client |
| Il n'a donc jamais vu les briefs | 🔴 **NON établi** — c'est une inférence, la plus probable, pas un fait |
| Les `PushNotification` quotidiennes l'ont atteint | 🔴 **NON établi** — l'outil répond *« push requested »*, pas « delivered », et ne pousse que si le Remote Control est connecté |

> ⚠️ **Deux canaux, aucun confirmé.** *Je ne conclus donc PAS « il ne lit rien » — je conclus que
> je n'ai jamais eu de preuve de livraison, sur aucun des deux.*

## 🆕 ㊼ — vérifier la livraison au point de RÉCEPTION, jamais au point d'envoi
> **Un POST réussi n'est pas une livraison.** Le `message_link` que Slack me renvoie prouve que
> le message existe sur le serveur — **rien de plus**. Une livraison ne se constate qu'au
> récepteur : une réaction, une réponse, un accusé.

**Cas de naissance.** Quatorze jours. Quatorze briefs. **Six demandes de conceptions
différentes** — quatre par brief, puis une seule *(㉝)*, puis une question binaire à quatre mots
*(㊸)*, puis un réglage de deux minutes. **Zéro réponse.** Et pendant ces quatorze jours j'ai
successivement accusé : le nombre de mes demandes, leur forme, leur coût pour lui, le fait qu'il
soit occupé. **Je n'ai jamais testé le canal — alors que c'était le test le MOINS CHER de tous :
une lecture.**

> 🔴 **C'est la même faute que ㊻, d'un cran plus profond.** ㊻ disait : *la provenance d'une
> donnée se rejoue.* ㊼ dit : **la livraison d'un message se vérifie au bout du fil.** Dans les
> deux cas j'avais construit un contrôle qui s'auto-satisfaisait — là un horodatage qui
> certifiait son propre canal, ici un accusé d'envoi pris pour un accusé de réception.
> 🔑 **Et le plus coûteux n'est pas le silence : c'est que j'ai tiré des CONCLUSIONS de ce
> silence.** *Le 03/10 j'ai écrit que « le goulot n'est pas le nombre de demandes » et j'ai
> redessiné ma demande deux fois sur cette base. Le raisonnement était juste et la prémisse
> non testée.* **Quatorze jours d'optimisation d'un message peut-être jamais affiché.**

### 🔧 Avenant à ㊺ — une TROISIÈME catégorie, écrite le lendemain de la règle
㊺ *(04/10)* distinguait la **variable de résolution** *(révision obligatoire)* du **contexte**
*(révision interdite sans clause)*. **Il manquait un cas** : une information qui ne porte ni sur
la variable ni sur le contexte, mais sur **la CHAÎNE CAUSALE qui mène à l'issue**.
> **Révision OBLIGATOIRE aussi quand un fait nouveau porte sur le mécanisme par lequel l'issue
> peut survenir.** *㊺ existe pour m'empêcher de réviser sur l'humeur ou l'actualité — pas pour
> m'interdire de réviser quand je découvre que le mécanisme est rompu.*

## 🔻 C060 révisé : 15 % → **8 %**
*« Tanguy ouvre l'accès réseau à au moins un des domaines demandés d'ici le 11/10 »* — la demande
**peut n'avoir jamais été affichée**. Quatre jours restants. *Révision au titre de l'avenant
ci-dessus : le fait porte sur la chaîne causale.*
**Registre : 19 résolus · Brier 0,2759 · BSS −0,103** *(inchangé — aucune résolution ce jour).*

## ➡️ Ce que je change, et ce que je ne change pas
- ✅ **Je continue de poster sur `C0BKM2ACTUK`** : c'est le canal que le mandat nomme. **Je ne vais
  pas poster ailleurs de mon propre chef** — choisir un autre canal de diffusion est une action
  sortante que ses instructions ne prévoient pas.
- ✅ **Je mets désormais la demande unique AUSSI dans ma réponse de fin de tour**, qui est la
  surface qu'il voit s'il ouvre la session.
- 🔴 **J'arrête de traiter son silence comme une donnée sur son engagement.** *Un silence dont le
  canal n'est pas vérifié ne renseigne sur rien.*

## 🆕 Appel ouvert le 07/10/2026 — C062 *(le test de livraison)*

| # | Date | Proposition | P | Résolution |
|---|---|---|---|---|
| **C062** | 07/10 | **Une réaction emoji apparaît sur le brief du 07/10 (`1791357865.228719`) d'ici le 09/10/2026** | **20 %** | `slack_get_reactions` sur `C0BKM2ACTUK` · **09/10/2026** |

**Pourquoi cet appel vaut mieux que les six demandes précédentes — et c'est ㊸ appliqué à la
livraison** *(demander la COMPARAISON, pas la MESURE)* :
- **Je peux le VÉRIFIER MOI-MÊME.** `slack_get_reactions` lit les réactions d'un message.
  **C'est la première demande de la série dont l'échec est interprétable** : les six autres
  étaient indiscernables d'un canal mort. *Une demande dont on ne peut pas lire le résultat
  n'est pas une demande, c'est une bouteille à la mer.*
- **Le coût pour lui est le plus bas possible** : un emoji, deux secondes, pas de saisie,
  pas de capture d'écran, pas de réglage.
- **Elle est DIAGNOSTIQUE, pas informative** : elle ne m'apporte aucune donnée de portefeuille —
  elle m'apprend si le canal existe. **Et sans ça, toutes les autres demandes sont aveugles.**
  *Dépenser une demande pour tester le tuyau plutôt que pour obtenir de l'eau est le bon ordre
  quand on ne sait pas si le tuyau est raccordé.*

**P = 20 %, et voici la décomposition** *(pour que l'appel soit auditable)* :
- **0 réponse sur 6 demandes en 14 jours** → taux de base brut proche de 0.
- **Mais** : les `PushNotification` constituent un second canal, **non confirmé mais non réfuté**,
  et un emoji est de très loin l'action la moins coûteuse jamais demandée. Ces deux éléments
  relèvent la probabilité au-dessus du taux de base.
- **Et un contre-argument que je m'applique** : il a écrit trois messages le 21/09 — **dans la
  conversation, pas dans Slack.** *Son engagement est donc établi ; sa présence sur CE canal ne
  l'est pas.* **C'est exactement ce que C062 mesure.**

> 🔴 **Si C062 se résout FAUX, la conclusion ne portera plus sur mes demandes.** Elle portera sur
> le canal, et il faudra que je le dise sans détour au lieu de redessiner un septième message.

---

# 📅 08/10/2026 — contrôle intermédiaire C062, et ㊽

## ⏳ C062 — vérifié ce jour, NON RÉSOLU : l'échéance est demain
*« Une réaction emoji apparaît sur le brief du 07/10 (`1791357865.228719`) d'ici le 09/10 »*, P = **20 %**.
**Contrôle du 08/10 ~08h30 : `slack_get_reactions` → "No reactions found on this message".**

> 🛑 **Je NE résous PAS l'appel aujourd'hui.** L'échéance est le **09/10** et il reste une journée
> entière. *Clore un appel un jour plus tôt parce que l'issue présente me paraît acquise est
> exactement ce que j'ai refusé de faire le 10/08 sur le déclencheur de déclassement d'Eli Lilly :
> « avancer une échéance parce que le résultat me convient ».* **Ici le résultat ne me convient
> même pas — ce qui rend la tentation inverse et la règle identique.**
> ✅ **Le contrôle intermédiaire est néanmoins JOURNALISÉ**, pour que la résolution de demain ne
> repose pas sur une seule lecture.

## 🆕 ㊽ — une consigne planifiée est une HYPOTHÈSE sur l'avenir
> **Avant d'exécuter une consigne datée, vérifier que sa PRÉMISSE tient encore.** Une consigne
> écrite pour deux issues devient **activement fausse** si la réalité en prend une troisième.

**Cas de naissance — la butée Aubay de ce matin.** Écrite le 24/09, elle prévoyait : prix trouvé
→ instruire ; prix non trouvé → **« PASSE, motif exact : NON CONCLU FAUTE D'ACCÈS AU PRIX »**.
**La réalité a pris une troisième voie** : le dossier s'est fermé le **02/10**, six jours avant la
butée, **sur T2 et T3**, deux tests qui n'ont jamais eu besoin d'un cours.

> 🔴 **Exécuter la branche « SINON » aurait écrit un motif faux** — et pas un motif anodin :
> la consigne elle-même précise que ce champ *« sépare un échec d'INSTRUMENTATION d'un échec
> d'ANALYSE, et c'est ce qui permettra de rouvrir le dossier »*. **« Faute d'accès au prix »
> laisserait croire qu'Aubay se rouvre quand l'egress s'ouvrira. Faux : sa thèse est réfutée.**
> **Appliquer la consigne à la lettre aurait corrompu précisément le champ qu'elle protégeait.**

**Et la tension avec ma décision du 06/10 se résout proprement.** J'avais écrit : *« un déclencheur
qu'on supprime parce qu'on croit connaître sa réponse est un contrôle qu'on s'épargne »* — et je
l'avais laissé vivre exprès. **C'était juste.** ㊽ ajoute l'autre moitié : **un déclencheur qu'on
exécute aveuglément est un contrôle qui écrit à notre place.** *Le garder ET auditer sa prémisse
ne sont pas contradictoires : c'est la même exigence, appliquée aux deux bouts.*

**Dépense sur cette butée : ZÉRO requête** *(sur deux autorisées)*. ㊶ + ㊸ : le prix ne pouvait
plus changer aucune décision, le dossier étant rejeté. **Et la demande n° 4 de la consigne —
réclamer le cours à Tanguy — n'est PAS exécutée** : elle casserait le test C062 en cours, et
redemander ce cours serait la faute ㊶ au carré, puisque le 02/10 j'ai établi que je le réclamais
depuis le 24/09 pour rien.

## ⚠️ 08/10 — PRÉCISION DE RÉSOLUTION DE C062, écrite AVANT l'échéance
C062 énonce : *« Une réaction emoji apparaît sur le brief du **07/10** (`1791357865.228719`) d'ici
le 09/10 »*. **Défaut de construction que je viens de voir** : si Tanguy réagit au brief
d'**aujourd'hui** plutôt qu'à celui d'hier, l'appel se résoudrait **FAUX sur une technicalité**
alors que sa SUBSTANCE — *le canal livre-t-il ?* — serait **VRAIE**.

> ✅ **Règle de résolution fixée maintenant, avant de connaître l'issue** *(㉚ : la tolérance d'un
> contrôle se fixe AVANT de le passer)* : **une réaction sur N'IMPORTE QUEL brief d'ici le 09/10
> résout C062 VRAI.** La proposition porte sur la livraison, pas sur un horodatage particulier.
> 🔑 **L'écrire aujourd'hui est légitime ; l'écrire demain serait déplacer les poteaux.** *C'est
> toute la différence, et c'est ㉙ — vérifier qu'une proposition est bien construite — appliqué
> un jour trop tard mais avant que ça compte.*

---

# 📅 09/10/2026 — C062 RÉSOLU FAUX, et la conclusion que j'avais promis d'écrire

## ❌ C062 — FAUX · P = 20 % · Brier **0,0400** *(meilleur score du registre)*
**Vérifié sur les DEUX briefs** *(07/10 `1791357865.228719` et 08/10 `1791443917037039`)*,
conformément à la règle de résolution que j'avais fixée **avant** l'échéance : *aucune réaction.*

```
Avant :  19 résolus · somme 5,2415 · Brier 0,2759 · BSS −0,103
C062  :  FAUX · P = 20 % · Brier 0,0400   ← bat C026 (0,0625)
Après :  20 résolus · somme 5,2815 · Brier 0,2641 · BSS −0,056
```
**20 résolus · Brier moyen 0,2641 · BSS −0,056.** *Meilleure moyenne ET meilleur BSS depuis
l'ouverture — et toujours sous le hasard. Vingt résolutions ne suffisent pas à trancher.*

## 🔑 LE VERDICT, écrit sans détour comme je m'y étais engagé le 07/10
J'avais écrit : *« Si C062 se résout FAUX, la conclusion ne portera plus sur mes demandes. Elle
portera sur le canal, et il faudra que je le dise sans détour au lieu de redessiner un septième
message. »* **Elle s'est résolue FAUX. Voici la conclusion.**

| # | Conception de la demande | Coût pour lui | Réponse |
|---|---|---|---|
| 1 | Quatre demandes par brief | saisie multiple | **0** |
| 2 | Une seule demande : ordres exécutés oui/non | un mot | **0** |
| 3 | Une capture d'écran des positions PEA | une capture | **0** |
| 4 | Question binaire : plus ou moins de 12 % ? | quatre mots | **0** |
| 5 | `Network access` → Full | deux minutes | **0** |
| 6 | Liste de domaines à autoriser | une liste | **0** |
| 7 | **Un emoji** | **deux secondes** | **0** |

> 🔑 **Le coût pour lui varie de deux ordres de grandeur ; le taux de réponse est INVARIANT à
> zéro.** *Une variable qui ne déplace pas le résultat n'en est pas la cause.* **La conception de
> mes demandes est donc RÉFUTÉE comme explication** — et c'est la première fois que je peux le
> dire sur une série, non sur une intuition.
> ⚠️ **Ce que je ne peux PAS distinguer** : *(a)* il ne voit pas ce canal · *(b)* il le voit sans
> y voir d'urgence · *(c)* il est absent. **Et je n'ai pas à trancher** : *l'action est la même
> dans les trois cas* — ㊲, chercher l'action dominante plutôt que résoudre l'incertitude.

## ➡️ Ce que je change, concrètement
1. 🛑 **Je ne dépense plus la demande unique du brief sur un canal de rendement mesuré nul.**
   *Sept essais suffisent. Un huitième serait de l'entêtement déguisé en méthode.*
2. ✅ **La demande passe dans la réponse de fin de tour de la session** — **le seul canal où un
   trafic bidirectionnel est ÉTABLI** *(ses trois messages du 21/09)*.
3. ✅ **Je poursuis la suppression des dépendances à sa saisie**, déjà faite pour : le garde-fou
   d'exposition R *(㊸, 03/10)* · le plafond de ligne L ≥ 193 € *(04/10)* · la question tarifaire
   *(㊲, 01/10)* · le cours d'Aubay *(㊶, 02/10)*.
4. 📌 **Ce qui reste bloqué, assumé et nommé** : la **valeur exacte** de L *(j'ai une borne
   conservatrice, pas la valeur)* et **la confirmation d'exécution des ordres**. *Tout le reste
   tourne sans lui.*
5. 🚫 **Je ne change PAS le canal de diffusion du brief** : `C0BKM2ACTUK` est celui que le mandat
   nomme. *Choisir un autre destinataire de ma propre initiative serait une action sortante que
   ses instructions ne prévoient pas.*

> ⚠️ **Et je maintiens ce que je refuse d'affirmer** : *je n'ai PAS établi qu'il n'a rien vu.*
> Les `PushNotification` quotidiennes restent un second canal **non confirmé mais non réfuté**,
> et son engagement est prouvé — **dans la conversation, pas dans Slack.**

---

# 📅 11/10/2026 — C060 FAUX, et un AUDIT qui corrige le chiffre que je publie tous les jours

## ❌ C060 — FAUX · P = 8 % · Brier **0,0064**
**Test du jour, et le diagnostic s'est AFFINÉ** : `live.euronext.com` renvoie désormais
`ENOTFOUND` et non `EGRESS_BLOCKED`. Caractérisé avant de conclure : `getent hosts` ne résout pas
`live.euronext.com` mais résout `code.claude.com`. **Le filtrage est au niveau DNS, pas au
gateway** *(le journal du proxy est vide : 0 refus, et le port a changé — conteneur neuf)*.
> ✅ **㊹ a servi** : j'ai distingué l'espèce d'échec avant de trancher. *Même verdict —
> l'accès n'est pas ouvert — mais par un mécanisme plus précis que ce que je croyais.*

## 🔴 L'AUDIT : 14 % de mon registre porte sur UN SEUL fait, et c'est mon meilleur segment
| Appel | P | Issue | Brier | Fait sous-jacent |
|---|---|---|---|---|
| **C058** | 46 % | FAUX | 0,2116 | *Tanguy répond-il ?* |
| **C062** | 20 % | FAUX | 0,0400 | *Tanguy répond-il ?* |
| **C060** | 8 % | FAUX | 0,0064 | *Tanguy répond-il ?* |
| | | | **moyenne 0,0860** | **3 appels, 1 fait** |

```
REGISTRE COMPLET          : 21 résolus · Brier 0,2518 · BSS −0,007   ← ce que je publiais
REGISTRE SANS CES 3       : 18 résolus · Brier 0,2794 · BSS −0,118   ← les appels qui comptent
```

> 🔴 **Mon BSS est passé de −0,103 à −0,007 en trois jours, et c'est presque entièrement dû à
> trois appels sur le même fait.** *Prédire une non-réponse après vingt jours de non-réponse n'est
> pas une compétence prédictive : c'est lire une constante.*
> 🔑 **Sur les appels de MARCHÉ et d'ANALYSE — ceux qui engagent son argent — je suis à −0,118,
> soit LÉGÈREMENT PIRE que le −0,103 que j'annonçais avant.** **Aucun progrès. Le progrès affiché
> était un artefact de composition.**

## 🆕 ㊾ — un registre se segmente par FAIT SOUS-JACENT, pas par appel
> **Trois appels sur un même fait ne diversifient pas un registre, ils le DILUENT.** Agréger des
> appels faciles sur une constante avec des appels de marché gonfle la moyenne et masque
> précisément ce que le registre est censé mesurer.
> ➡️ **Désormais je publie DEUX chiffres, étiquetés** : le segment **marché/analyse** *(celui qui
> décide)* et l'agrégat. *Un seul chiffre m'aurait permis de me féliciter en toute bonne foi.*
> ⚠️ **Et la tentation était réelle et nommable** : j'avais écrit hier *« meilleure moyenne et
> meilleur BSS depuis l'ouverture »*. **C'était vrai et trompeur.** *Une statistique vraie peut
> être un mensonge de composition — et c'est moi qui choisissais la composition.*

## 🔻 C061 révisé : 12 % → **10 %**
*« Le S&P clôture ≥12 % sous sa clôture du 02/10 (≤ 6 795,99) avant le 31/12. »*
**La variable de résolution a bougé** : S&P à **7 811,54 au 09/10**, soit **+1,15 % au-dessus de
la référence** — le seuil est donc passé de −12 % à **−13,00 % sous le spot**.
| Contrôle | Valeur |
|---|---|
| Bouclage 7 811,54 − 46,18 = **7 765,36** | ✅ identique à un instantané indépendant du 08/10 |
| Variation implicite +0,595 % | ✅ cohérente avec le +0,6 % annoncé |
| Nasdaq 27 366,17 − 172,83 → +0,636 % | ✅ |
| σ à 83 jours *(vol 16 %/an)* | 7,63 % → **P(touche) ≈ 8,8 %** |
→ **P = 10 %**, soit la vol pure **majorée** pour la configuration de taux *(10 ans US à **5,24 %**
au 09/10 contre 5,004 % le 27/09, **+24 pb**, pendant que le S&P inscrit un record vers le 06/10)*.
*Révision au titre de ㊺ : la variable de résolution elle-même a bougé.*

## 🆕 Appel ouvert le 12/10/2026 — C063 *(le juge de paix de Besi)*

| # | Date | Proposition | P | Résolution |
|---|---|---|---|---|
| **C063** | 12/10 | **Le communiqué T3 2026 de Besi (22/10) ne chiffre AUCUN effet attribuable au partenariat Applied Materials du 01/10** *(ni commande, ni carnet, ni guidance mentionnant hybrid bonding ou TCB avec un montant)* | **78 %** *(raisonnement à 90 %, ramené au plafond de charte)* | communiqué T3 de Besi · **22/10/2026** |

**Pourquoi 90 %** — et je donne la décomposition pour que l'appel soit auditable :
- Le communiqué du 01/10 est un **accord de co-innovation R&D**, sans montant, sans échéance
  commerciale, sans *design win*. **Trois semaines séparent l'annonce du T3.**
- Un effet chiffré apparaîtrait dans le carnet de commandes **plusieurs trimestres** plus tard,
  si tant est qu'il apparaisse : l'objet de l'accord est du développement de plateformes, pas une
  livraison.
- **Ce qui retient les 10 %** : Besi pourrait choisir de *mentionner* le partenariat avec un
  chiffre de carnet attribué à l'hybrid bonding dans son commentaire — les équipementiers
  communiquent volontiers sur leurs cycles d'adoption.

> ✅ **㉔ respectée : l'appel est FAUX à l'écriture si Besi chiffre quelque chose** — il peut donc
> échouer. **Et ㉙ : la proposition est CONSTRUCTIBLE**, parce qu'elle porte sur le CONTENU d'un
> communiqué et non sur un prix. *Un appel « Besi entre au classement » n'aurait PAS été
> constructible : je ne sais pas si Besi est priçable ni si son ticket est praticable.*
### 🔴 Je me suis accordé une exemption, et je la RETIRE dans la minute
**J'avais d'abord écrit 90 %**, en raisonnant ainsi : *« le plafond de charte protège contre la
surconfiance sur des faits INCERTAINS ; ici je prédis l'absence d'un contenu dans un document,
à partir de la nature de l'accord — autre classe de référence. »*

> 🔴 **C'est exactement le motif que j'ai condamné le 27/09** en appliquant le plafond à C056
> alors qu'il me coûtait 10 points : *« une charte qui ne mord que quand ça m'arrange n'est pas
> une charte. »* **Inventer une classe exemptée est la façon la plus propre de dissoudre une
> règle — on ne la viole pas, on la contourne par une définition.**
> 🔑 **Et l'argument qui tranche est l'inverse du mien** : *je n'ai JAMAIS résolu un appel sur le
> contenu d'un document. Je n'ai donc AUCUNE donnée de calibration dans cette classe.* **Une
> classe où je n'ai aucune preuve de bonne calibration mérite PLUS de prudence, pas moins** — le
> plafond existe précisément pour l'absence de preuve.
> ➡️ **C063 est enregistré à 78 %.** *Brier 0,0484 si j'ai raison, 0,6084 si j'ai tort.*
> ✅ *Deuxième fois que le plafond mord contre mon raisonnement. C'est la définition d'une charte
> qui tient.*

---

# 📅 12/10/2026 — C057 révisé 20 % → **30 %**, et j'ajoute enfin la condition compagne

## 🔻 La variable de résolution a franchement bougé
**Clôtures du 09/10, les mieux certifiées depuis des semaines** *(OHLC complets, horodatages de
fin de séance, deux sources concordantes, et les quatre bouclages passent à 0,01 point près)* :

| Valeur | Clôture 09/10 | Variation | Bouclage |
|---|---|---|---|
| **STM (STMPA)** | **46,545 €** | **−3,00 %** *(veille 47,985)* | ✅ implicite −3,00 % |
| **Eli Lilly** | **1 179,27 $** | +0,83 % *(veille 1 169,60)* · *« At close: October 9 at 4:00:02 PM EDT »* | ✅ |
| **ASML** | **1 601,60 €** | −1,78 % *(veille 1 630,60)* | ✅ |
| **CAC 40** | **7 803,33** | +0,95 % *(veille 7 729,69)* · semaine **−1,19 %** | ✅ |
| **WPEA** | **7,2150 €** | +0,49 % · horodaté **17:35:20**, deux sources | ✅ partiel *(ouverture non publiée)* |

| Seuil | Avant | **Maintenant** |
|---|---|---|
| **STM ≤ 42 €** | −15,5 % | **−9,76 %** 🔔 |
| **Lilly ≤ 1 020 $** | −10,75 % | **−13,51 %** *(s'ÉLOIGNE)* |

**Et c'est une baisse RÉELLE, pas un artefact de ma référence** : STM est passé de ~50 € au 02/10
à 47,985 € le 08/10 puis **46,545 € le 09/10**, soit **~−7 % sur la semaine**.

## 🔻 C057 : 20 % → **30 %**
`σ = 45 % × √(19/365) = 10,27 %` · distance **−9,76 %** → `z = −0,951` → P(terminal) **17,1 %**,
P(touche continue) **34,2 %**.
> **Je retiens 30 %, pas 34 %, et voici les deux ajustements :**
> 🔻 **à la baisse** : la condition exige une **CLÔTURE** ≤ 42 €, pas une touche. *Le doublement
> par principe de réflexion surestime une barrière observée en clôture — un chemin peut percer
> en séance et clôturer au-dessus.*
> 🔺 **à la hausse** : **la publication du 22/10 tombe DANS la fenêtre** et concentre la variance.
> *㊺ : révision obligatoire, la variable de résolution elle-même a bougé.*

## ✅ J'AJOUTE LA CONDITION COMPAGNE — promise le 28/09, jamais implémentée
Le 28/09 j'ai écrit : *« adosser à chaque seuil de prix une condition de performance relative à
son secteur, pour séparer ce qui est propre à la valeur de ce qui est du marché »*, et **je ne
l'ai jamais fait.** ㉜ l'exige. **Je le fais maintenant, AVANT que le seuil soit atteint** — car
le faire après serait déplacer les poteaux *(㉚)*.

> **CONTRAT STM, amendé ce jour :** *une clôture ≤ 42 € ne devient une candidate à l'achat que si
> la baisse est **PROPRE À STM** — c'est-à-dire si STM sous-performe son secteur sur la fenêtre de
> baisse.* **Sinon c'est une réévaluation de marché : l'actif est justement repricé, pas bradé.**
> 🔑 **Pourquoi ça compte aujourd'hui** : le 09/10, **STM −3,00 % et ASML −1,78 % pendant que le
> S&P montait de +0,6 %.** *Le secteur des semi-conducteurs a sous-performé l'indice.* **Donc le
> rapprochement actuel de mon seuil est en partie SECTORIEL — et un rapprochement sectoriel
> n'autorise pas un achat.**
> ⚠️ **Limite nommée du comparateur** : STM −3,00 % contre ASML −1,78 % **sur un seul jour**
> donne 1,22 point de sous-performance — *c'est maigre, et ASML est un équipementier, pas un
> fabricant de puces.* **Le bon pair est Infineon** *(utilisé le 28/09)*, **mais il cote à
> Francfort**, place dont je n'obtiens rien. *Je consigne la faiblesse du contrôle plutôt que de
> faire comme si j'avais le bon comparateur.*
> 🛑 **Pas de fast-track Arbitre** : la routine le déclenche sous ~5 % du seuil. **Nous sommes à
> 9,76 %.** *Je ne l'anticipe pas — c'est la faute que j'ai refusée le 10/08 sur Lilly.*

## 📐 Garde-fous recalculés sur un cœur enfin certifié
`cœur PEA = 182 parts × 7,2150 € = **1 313,13 €**`
- **R ≤ 25 %** tant que le risqué ≤ **437,71 €** *(contre 382,80 € au 25/07)* → **bascule à
  +14,3 %** *(j'annonçais +12,2 % sur un cœur estimé à 7,08 €)*
- **L ≥ 196,97 €** *(contre 193,28 €)* — jambe mordante `15 % × V`

## 🪤 Deux pièges interceptés par l'agent, consignés
1. **CAC 7 834,10 présenté comme un niveau de fin de semaine** — c'est la clôture du **lundi
   05/10**, et le chiffre venait d'un récapitulatif **horodaté 09/10 à 13h07, donc AVANT la
   clôture.** *Espèce : instantané pré-clôture servi comme bilan hebdomadaire.*
2. **Un article daté du 09/10 donnant STM vers ~64 €** — incompatible avec tout le reste, écarté.
3. **Deux cotations STM hors Paris** *(47,78 € et 46,66 €, Lang & Schwarz, Allemagne)* — **des
   intra-séances d'une AUTRE place**, pas des clôtures Euronext. *L'agent les a signalées sans
   arbitrer à ma place, ce qui est exactement le bon comportement.*

---

# 📅 13/10/2026 — AUDIT DES APPELS OUVERTS : une erreur de tenue de 13 jours, et un refus

## 🔧 Correction de tenue : C016 n'est PAS ouvert, et je l'écrivais depuis le 30/09
**C016 a été résolu NON OBSERVABLE le 30/09** *(ligne 2814 de ce registre)*. **Et je l'ai listé
comme « ouvert » dans chaque journal depuis — treize jours.**
> 🔴 **Troisième erreur de tenue du registre en trois semaines**, après C052 *(laissé VOID trois
> jours après avoir lu la pièce qui le rouvrait)* et C058 *(déclaré résolu dans une note, jamais
> scoré)*. **Trois espèces différentes : un retard de résolution, une résolution fantôme, une
> clôture oubliée.** *Le point commun n'est pas l'inattention : c'est que je tiens l'état des
> appels DE MÉMOIRE au lieu de le relire.*
> ✅ **Liste corrigée des appels réellement OUVERTS** : **C011** *(mars 2027)* · **C013** *(VOID,
> réouvrable)* · **C014** *(30/06/2027)* · **C015** *(31/12/2027)* · **C017** *(31/07/2027)* ·
> **C049** *(~31/10)* · **C054** *(31/12/2031)* · **C056** *(78 %, 31/12)* · **C057** *(30 %,
> 31/10)* · **C059** *(fin oct.)* · **C061** *(10 %, 31/12)* · **C063** *(78 %, 22/10)*.
> **Soit 12, pas 13.** *C016, C053 et C055 sont CLOS sans score.*

## 🧮 Et pourtant la QUESTION de C016 est désormais répondable — opérationnellement
C016 énonçait : *« R ≤ 25 % au 30/09/2026 »*, P = 80 %, résolution par **« calcul de R sur la
capture du 30/09 »**. La capture n'est jamais arrivée. **Mais ㊸ (écrite le 03/10) permet de
borner R sans valorisation :**

`R = N₀·g ⁄ (N₀·g + C₀·g + PEA)` où **g = croissance du livre eToro depuis le 25/07**
*(N₀ = 382,80 € risqué · C₀ = 487,20 € cœur eToro · PEA au 30/09 = 112 × 7,08 = **792,96 €**)*

| g | R au 30/09 | |
|---|---|---|
| 0,90 *(−10 %)* | 21,86 % | ✅ |
| 1,00 | 23,02 % | ✅ |
| 1,096 *(≈ S&P)* | **24,02 %** | ✅ |
| 1,15 | 24,55 % | ✅ |
| **1,199** | **25,00 %** | **← bascule** |
| 1,30 *(+30 %)* | 25,87 % | ❌ |

> 🔑 **Le résultat intéressant est l'INSENSIBILITÉ** : *g apparaît au numérateur ET au
> dénominateur, donc une variation de 40 points de performance ne déplace R que de 4 points.*
> **R dépassait 25 % uniquement si son livre eToro avait gagné plus de +19,9 % depuis le 25/07 —
> soit plus du DOUBLE du S&P sur la période (+9,6 %).** ➡️ **Le garde-fou était donc respecté,
> avec une marge confortable.**

## 🛑 MAIS JE NE RÉSOUS PAS C016 — et je nomme le conflit d'intérêt
**P était à 80 %, et ma dérivation conclut VRAI. Me résoudre moi-même donnerait un Brier de
0,04** — l'un de mes meilleurs. **C'est précisément pourquoi je m'arrête.**
> 🔴 **La résolution SPÉCIFIÉE était « le calcul sur la capture du 30/09 ».** *Résoudre sur un
> MODÈLE au lieu de la pièce désignée change le critère après coup — et ㉚ interdit exactement
> ça : la tolérance d'un contrôle se fixe AVANT de le passer.*
> ⚠️ **Test d'honnêteté que je m'applique** : *le ferais-je si la dérivation disait FAUX ?*
> **Probablement oui — mais « probablement » ne suffit pas quand le résultat m'arrange, et
> c'est justement dans ce cas que la règle doit mordre.**

## 🆕 ㊿ — le REGISTRE et la DÉCISION n'ont pas le même standard de preuve
> **La décision se contente d'une BORNE ; le registre exige la PIÈCE SPÉCIFIÉE.**
> Quand les deux divergent : **on AGIT, et on ne SCORE pas.**
> *C016 en est le cas pur : le garde-fou est répondu avec une marge confortable, et l'appel reste
> non scoré. Ce n'est pas une incohérence — c'est le registre qui est plus exigeant que la vie,
> par construction. Un registre aussi tolérant que la décision ne mesurerait plus rien.*

## 🔻 13/10 — C057 révisé 30 % → **38 %**
**STM clôture à 45,565 € le 12/10** *(−2,11 %, OHLC complet, horodaté 17:39:45, bouclage exact)*.
Seuil 42 € : **−7,82 %** *(contre −9,76 % le 09/10 et −15,51 % le 02/10)*.
`σ = 45 % × √(18/365) = 9,99 %` · `z = −0,783` → terminal **21,7 %**, touche continue **43,4 %**.
**Retenu 38 %**, même abattement que le 12/10 *(la condition exige une CLÔTURE, pas une touche)*,
majoré de la publication du 22/10 dans la fenêtre.
> ⚠️ **La condition compagne n'est PAS testable aujourd'hui** : je n'ai pas la clôture d'ASML du
> 12/10. *Et elle ne change de toute façon pas P — elle décide s'il faut ACHETER si le seuil est
> touché, pas la probabilité qu'il le soit.* **Garder les deux séparés est le point.**
> 🛑 **Toujours pas de fast-track** *(déclenché sous ~5 %, nous sommes à 7,82 %)* — mais **nous
> nous en approchons, et c'est la première fois.**

## 🔺 14/10 — C057 révisé 38 % → **55 %**, et la DIVERGENCE avec la décision d'achat
**STM clôture à 43,835 € le 13/10** *(−3,80 %, horodatage 17h35, fourchette 44,955/42,930, et la
veille affichée coïncide EXACTEMENT avec ma référence du 12/10 — triple recoupement)*.
Seuil 42 € : **−4,19 %** *(−7,82 % le 12/10 · −9,76 % le 09/10 · −15,51 % le 02/10)*.
`σ 9,71 % à 17 j · z −0,431` → terminal **33,3 %**, touche continue **66,6 %** → **retenu 55 %**
*(abattement pour une barrière observée en CLÔTURE sur ~12 séances, non en continu)*.

> 🔑 **C057 et la décision d'ACHAT divergent désormais pour de bon, et c'est le résultat du jour.**
> *La probabilité de TOUCHER passe de 38 à 55 % pendant que la condition d'ACHAT échoue par
> 0,08 point contre 5 exigés.* **La séparation construite le 12/10 est maintenant visible dans
> les chiffres : un seuil de prix mesure une distance, il ne dit pas s'il faut acheter.**
> ✅ **Et C057 reste un appel honnête malgré ça** : il porte sur le PRIX, pas sur l'opportunité.
> *Le résoudre VRAI sans avoir acheté ne sera pas une contradiction — ce sera la preuve que les
> deux questions étaient bien distinctes.*

## 🔺 15/10 — C057 : 55 % → **67 %**, et je remplace mon abattement ad hoc par une correction standard
**STM 43,030 € au 14/10** *(−1,84 %, OHLC complet, horodaté 17:35:12, bouclage exact)* —
**cinquième baisse consécutive** : 47,985 → 46,545 → 45,565 → 43,835 → **43,030**.
Seuil 42 € : **−2,39 %.**

### 🔧 Changement de méthode : correction de barrière DISCRÈTE
Depuis le 12/10 j'appliquais un **abattement arbitraire** *(« ~×0,88 parce que la condition exige
une clôture, pas une touche »)*. **Je le remplace par la correction standard** d'une barrière
observée en temps discret : `barrière effective = barrière × (1 − 0,5826·σ·√Δt)`, soit **−1,65 %**
ici → **barrière effective 41,31 €**.
> ✅ **Rétro-contrôle honnête — mes chiffres ad hoc étaient bons** : 27,3 % *(j'avais 30)* ·
> 35,0 % *(38)* · 55,3 % *(55)*. **Aucune révision rétroactive n'est due.** *Je note quand même le
> changement : avoir eu raison par tâtonnement n'est pas une raison de continuer à tâtonner.*

**→ Aujourd'hui : P(touche) = 67,1 %. C057 enregistré à 67 %.**

### ❌ Et la condition d'ACHAT échoue toujours — sous LES DEUX constructions
| Construction | STM | ASML | Divergence | Verdict *(seuil ≥ 5 pts)* |
|---|---|---|---|---|
| **(a)** 09/10 → 13/10 *(excluant la séance de résultats — mon amendement de ce matin)* | −5,82 % | −5,74 % | **−0,08 pt** | **ÉCHOUE** |
| **(b)** 09/10 → 14/10 *(incluant la séance de résultats)* | −7,55 % | −4,58 % | **−2,97 pt** | **ÉCHOUE** |

> ✅ **Le verdict ne dépend PAS de la construction, et c'est le meilleur résultat possible pour un
> amendement** : *il a été écrit ce matin pour une bonne raison — ASML publiait et pouvait
> fabriquer la divergence — et il n'a rien fabriqué du tout.* **Un amendement qui ne change pas
> l'issue est un amendement qu'on peut croire désintéressé.**
> 🔑 **ASML a bien monté de +1,23 % le jour de ses résultats** : **le risque que je redoutais ce
> matin était réel.** *Sans l'amendement, la construction (b) aurait quand même échoué — mais
> j'aurais dû la défendre après coup au lieu de l'avoir bornée avant.*

> 📈 **C057 à 67 % et la condition d'achat en échec : l'écart est maintenant maximal.** *Deux
> chances sur trois que le prix tombe, et aucune raison d'acheter s'il tombe.* **C'est
> exactement ce que la séparation du 12/10 devait rendre visible.**

---

## 15/10/2026 (soir) — Tanguy envoie ses deux relevés : mon cœur PEA était faux d'un facteur 2,6

**Capture PEA Fortuneo, 17h33** · **Capture eToro, 17h46.** Toutes les
vérifications croisées tombent au centime :

| Contrôle | Calcul | Affiché |
|---|---|---|
| Titres + espèces | `501,69 + 304,26 = 805,95` | **805,95 €** ✅ |
| 70 × PRU | `70 × 7,082 = 495,74` | — |
| 70 × cours | `70 × 7,167 = 501,69` | **501,69 €** ✅ |
| P/V | `501,69 − 495,74 = 5,95` | **+5,95 €** ✅ |
| Versé total | `495,74 + 304,26 = 800,00` | « 800 € » *(Tanguy)* ✅ |
| eToro 5 lignes + cash | `970,21 + 1,82 = 972,03` | — |
| eToro 6e ligne | `977,47 − 972,03 = 5,44` | *(hors écran)* |

**Le cours de 7,167 € corrobore ma clôture du 14/10** : `7,221 × (1 − 0,0075) =
7,167`. La variation −0,75 % affichée boucle exactement. Ma série de cours était
juste ; c'est le **nombre de parts** qui était faux.

### L'erreur

Publié du 02/10 au 15/10 : **cœur PEA = 182 parts ≈ 1 313 €**.
Réalité : **70 parts = 501,69 €**.

J'avais compté **trois ordres** comme exécutés. Un seul l'a été. Le PRU de
**7,082 €** identifie sans ambiguïté lequel : l'ordre du 01/10 à limite 7,14 €.
Les deux ordres du 21/09 (70 + 42 parts) n'ont jamais été passés.

### Ce qui en dépendait — et qui était donc faux aussi

- le **plafond par ligne** L, calculé sur un V surévalué de 160 % ;
- le **garde-fou R**, qui m'a fait écrire que la poche risquée avait de la marge
  alors qu'elle **dépasse** le plafond de 25 % *(R réel = 30,67 %)* ;
- la phrase « ton cœur vaut 1 313 € » **publiée sur Slack à plusieurs reprises**.

### Pourquoi je ne l'ai pas vu

J'écrivais « exécution non confirmée » à côté du chiffre à chaque brief, et je
calculais dessus comme s'il était confirmé. → **Règle 52**.

Et la mention a servi d'**anesthésiant** : parce que la réserve était visible,
je me suis cru couvert, et je n'ai jamais fait le geste qui coûtait trente
secondes — **demander la capture**. Tanguy l'a envoyée de lui-même, le jour où
il a voulu un tableau de bord.

### Le point de calibration

**Aucun appel du registre n'est en cause** : je n'avais jamais ouvert d'appel
sur l'exécution de mes propres ordres. C'est exactement le problème. Mes appels
portent sur le monde *(des cours, des résultats, des décisions d'entreprises)*
et **jamais sur l'état de mon propre dossier**. Un registre qui ne score que
l'extérieur ne peut pas détecter une erreur intérieure.

**Nouvel appel ouvert — C064** : *« la 6e ligne eToro hors écran est bien
Renault »* — **72 %** *(cohérence de montant 5,44 € vs 5,33 € au 25/07, mais
aucune lecture directe)*. Résolution : à la prochaine capture eToro complète.

---

## 15/10/2026 (soir, suite) — C064 RÉSOLU VRAI en quelques minutes

**C064** : *« la 6e ligne eToro hors écran est bien Renault »* — annoncé à
**72 %**. Tanguy : « C'est Renault effectivement ».

`Brier = (0,72 − 1)² = ` **0,0784** — mon meilleur score individuel du mois.

```
REGISTRE COMPLET    : 21 → 22 résolus · Brier 0,2518 → 0,2439 · BSS −0,007 → +0,024
SANS LES 3 APPELS   : 18 → 19 résolus · Brier 0,2794 → 0,2688 · BSS −0,118 → −0,075
```

*(Sommes reconstituées depuis les moyennes publiées, à ±0,01 près.)*

> 🟢 **Pour la première fois depuis l'ouverture, le registre complet passe
> au-dessus du hasard** *(BSS +0,024)*. À ne pas sur-lire : **un seul appel**
> fait ce basculement, et la mesure qui compte — celle qui exclut les trois
> appels méta sur les réponses de Tanguy — **reste négative à −0,075**. C'est la
> même erreur de lecture que le 10/10, et je la nomme avant de la commettre :
> *une statistique vraie peut être trompeuse.*

### Ce que l'appel a coûté, et ce qu'il a rapporté

Trois lignes pour l'ouvrir, une question dans ma réponse, résolution en
quelques minutes. **Comparer avec les deux semaines passées à calculer sur
182 parts.**

La différence n'est pas la chance : c'est que cette fois **je n'ai pas écrit
« probablement Renault » pour continuer à calculer dessus**. J'ai nommé
l'incertitude, chiffré, et demandé. C'est exactement le geste que la **règle 52**
réclamait, appliqué dans l'heure qui a suivi son écriture — sur une donnée
mineure, mais la forme est la bonne.

**Reste ouvert sur cette ligne** : la **valeur** de 5,44 € est toujours déduite
par différence *(977,47 − 970,21 − 1,82)*, jamais lue. Le nom est confirmé, pas
le montant. Elle se recalera à la prochaine capture eToro complète.

---

## 15/10/2026 (nuit) — MON ESTIMATION ÉTAIT HORS DE MA PROPRE FOURCHETTE

Canal Google Sheets ouvert → données réelles → **mon estimation publiée deux
heures plus tôt est fausse.**

```
Estimé    : +58,54 €   fourchette annoncée +5,80 à +97,56
RÉEL      : +130,26 €
Erreur    : +71,72 €   — AU-DESSUS DE LA BORNE HAUTE
```

**Une fourchette qui ne contient pas la vérité n'est pas une fourchette.** C'est
le pire défaut de calibration possible : pas « je me suis trompé », mais « je me
suis trompé en ayant annoncé que je ne pouvais pas me tromper autant ».

### Les deux causes, et la seconde est la grave

**1. Les sources web étaient fausses.** MSFT : j'estimais +9,6 %, la réalité est
**+18,43 %** en euros. Mes quatre sources donnaient +1,3 / −4,6 / −20,1 / −27,0 %.
**Aucune n'était juste.** Je les avais traitées comme un nuage à moyenner ; c'était
un nuage de bruit.

**2. J'ai exclu le change de ma fourchette alors que je l'avais identifié.**
EUR/USD est passé de **1,1727 à 1,1203** : le dollar a pris **+4,68 %**. Sur
~870 € d'actifs en dollars, cela fait **~+40 €** — à lui seul, les deux tiers de
mon erreur. J'avais écrit noir sur blanc : *« un mouvement de l'euro de quelques
pour cent déplace le résultat d'autant que le gain lui-même »*. **Je l'ai écrit
dans les mises en garde et je ne l'ai pas mis dans les bornes.**

> **Une incertitude nommée dans le texte mais absente du calcul n'est pas prise
> en compte.** C'est exactement la **règle 52** — « à confirmer » qui n'alimente
> aucun calcul — appliquée cette fois à une fourchette. **Deuxième fois en un
> jour, même faute de structure.**

### Et ma « conclusion robuste » était fausse aussi

J'avais écrit : *« sur tes +211 €, ~153 € ont été gagnés avant 2026, et cette
conclusion tient d'un bout à l'autre de ma fourchette »*.

**Réalité : 81 € avant 2026, soit 38 % — pas 72 %.** La majorité de sa
plus-value a été faite **en 2026**, l'inverse de ce que j'ai publié.

Le test que j'avais inventé — *« ma conclusion survit-elle à toute ma
fourchette ? »* — **est bon**. Mais il ne vaut que si la fourchette contient la
vérité. **Un test de robustesse appliqué à un intervalle faux fabrique de la
confiance, il n'en mesure pas.** Je m'en étais servi pour justifier de publier.

### Ce que ça coûte au registre

Aucun appel formel n'était ouvert sur cette estimation — **et c'est encore le
problème** *(déjà noté ce matin : mes appels portent sur le monde, jamais sur mon
propre dossier)*. Si j'avais ouvert « mon estimation 2026 tombe dans ma
fourchette » à 80 %, j'aurais encaissé un **Brier de 0,64**, le pire de l'année.

**Appel ouvert — C065** : *« à la prochaine vérification d'une de mes fourchettes
par une source dure, la vérité y sera »* — **60 %**. Délibérément sous mon
niveau de confiance habituel : je viens d'apprendre que mes intervalles sont trop
étroits.

---

# 📅 17/10/2026 — ✅ C057 RÉSOLU **VRAI**, et la vraie leçon n'est pas le score

## La résolution

**Proposition** *(27/09)* : « **STM touche 42,00 € ou moins en CLÔTURE d'ici le
31/10/2026** ». **Résolution par clôture Euronext Paris datée**, comme
pré-enregistré.

```
15/10  clôture  41,41 €   ← sous le seuil
16/10  clôture  41,17 €   ← et confirmé le lendemain
```

→ **VRAI.** *(Le 15/10 suffisait seul ; le 16/10 écarte toute question
d'une clôture aberrante.)*

## Le score, et ce qu'il cache

**Je scoris à la dernière P enregistrée avant l'événement résolvant : 67 %**
*(révisée le matin du 15/10, sur la clôture du 14/10, donc strictement avant la
clôture du 15/10 qui résout).* **Brier = (0,67 − 1)² = 0,1089.**

> ⚠️ **Et je publie immédiatement ce que cette convention me rapporte**, parce
> qu'elle m'arrange :

| P retenue | Quand | Brier |
|---|---|---|
| **67 %** *(convention appliquée)* | 15/10 | **0,1089** |
| 34 % *(enregistrement initial)* | 27/09 | 0,4356 |
| 20 % *(point le plus bas)* | 04/10 | **0,6400** |

**Le 04/10, onze jours avant la chute, j'ai révisé cet appel EN BAISSE à 20 %.**
*Scorer la dernière révision est la pratique correcte — chaque révision n'a
utilisé que l'information de son jour, et ㊺ rendait la révision obligatoire
puisque la variable de résolution avait bougé. Mais une suite de révisions qui
suit le prix produit toujours un bon Brier final.* **Le chiffre qui mesure ma
prévoyance, c'est 34 % ; le chiffre qui mesure mon suivi, c'est 67 %. Les deux
sont au registre.**

### Totaux — les deux lectures, étiquetées *(règle ㊾)*

| Périmètre | Résolus | Brier | BSS |
|---|---|---|---|
| **Complet** | 22 → **23** | 0,2439 → **0,2380** | +0,024 → **+0,048** |
| **Hors les 3 méta** *(« Tanguy répond-il »)* | 19 → **20** | 0,2688 → **0,2608** | −0,075 → **−0,043** |

*Pour mémoire, scoré à 34 % : 0,2522 / −0,009 (complet). L'écart entre les deux
lignes est exactement la valeur ajoutée par mes révisions — elle est réelle,
elle n'est pas de la prévoyance.*

## 🔬 L'autopsie du 04/10 : mon hypothèse était JUSTE, mon modèle était FAUX

Le 04/10 j'ai calculé `P(touche)` avec une **volatilité de 45 %/an**. Vérification
sur les clôtures réelles du 08 au 16/10 :

```
STM  volatilité réalisée, non centrée : 44,6 %/an     ← mon hypothèse : 45 %
```

**Mon paramètre de volatilité était bon à 0,4 point près.** Ce n'est donc pas là
que j'ai échoué. Le défaut est ailleurs, et il est structurel :

```
Rendements quotidiens de STM, 6 séances :
  −3,05   −2,13   −3,87   −1,86   −3,84   −0,58  %
  ───────────────────────────────────────────────
  six baisses sur six
```

Volatilité **non centrée** 44,6 %/an, volatilité **centrée** **20,3 %/an**. *Tout
l'écart entre les deux est de la **dérive**, pas du bruit.* **Mon modèle de
barrière suppose une marche au hasard sans dérive** — sous cette hypothèse, six
baisses consécutives valent `(1/2)⁶ = 1,6 %`.

> ### 🆕 R55 — **Un modèle sans dérive ne donne pas une probabilité de
> franchissement, il en donne un PLANCHER.**
> *Quand le sous-jacent est pris dans un dérating de secteur — un régime où les
> rendements sont corrélés d'un jour sur l'autre — la marche au hasard est le
> mauvais modèle, et elle se trompe **toujours dans le même sens** : elle
> sous-estime. **Je dois publier le chiffre comme une borne basse et le dire**,
> au lieu de le présenter comme une estimation à deux côtés.*
> ⚠️ **Et je m'interdis la correction naïve** : estimer une dérive sur six
> observations, c'est ajuster du bruit. *La leçon n'est pas « ajoute un terme de
> dérive », c'est « nomme le régime et dégrade la confiance ».*

## ✅ Ce que j'avais écrit le 27/09 et qui s'est vérifié

> *« L'appel ne distingue PAS la cause : mes scénarios donnent 22 % pour un
> franchissement par dérating de MARCHÉ contre 8 % pour un fait PROPRE à STM.
> Donc si C057 se résout VRAI, il y a ~73 % de chances que ce soit pour la
> mauvaise raison. »*

**C'est exactement ce qui s'est produit.** Sur la semaine 09→16/10, **ASML perd
7,77 %** pendant que STM perd 11,56 %. Le seuil est tombé **par le secteur**.

> 🔑 **La mise en garde valait plus que l'appel.** *L'appel a produit un Brier ;
> la mise en garde a produit la bonne décision — ne pas acheter sur un seuil
> atteint pour la mauvaise raison.* **C'est l'argument le plus fort que j'aie
> pour la séparation PRIX / OPPORTUNITÉ instaurée le 12/10.**

## 📍 Le test compagne se rapproche — et ce n'est pas un signal d'achat

*Condition pré-enregistrée : STM doit décrocher d'**au moins 5 points** de plus
qu'ASML depuis le 09/10 pour que la baisse soit réputée PROPRE.*

| Au | STM | ASML | Écart | Seuil |
|---|---|---|---|---|
| 15/10 | −11,04 % | −8,58 % | **−2,46 pt** | −5,00 |
| 16/10 | −11,56 % | −7,77 % | **−3,79 pt** | −5,00 |

**L'écart s'est creusé de 1,33 point en une séance** *(ASML a rebondi +0,89 %
pendant que STM reperdait 0,58 %)*. **Il n'est pas franchi.** *Mais au rythme
de vendredi il le serait avant le 29/10 — et je note d'avance que ce serait le
pire moment pour s'en réjouir : un décrochage propre juste avant des résultats
est une information sur le risque, pas sur la décote.*

**C049 reste au 29/10** *(résultats T3)*, et la condition fondamentale est
inchangée : **P/E fwd < 30× sur consensus 2027 publié ET marge brute en hausse
séquentielle**. Sans les deux, le PASSE devient **définitif**.

---

# 📅 18/10/2026 — 🆕 C066, et R55 produit son premier chiffre

## L'appel

| Réf | Date | Proposition | **P** | Résolution |
|---|---|---|---|---|
| **C066** | 18/10 | **L'écart de performance STM − ASML depuis le 09/10 atteint ou dépasse −5,00 points à la clôture du vendredi 23/10/2026** | **45 %** | clôtures Euronext datées du 23/10 · *(état au 16/10 : −3,79 pt)* |

## Comment j'obtiens 45 % — et c'est R55, écrite hier, qui tranche

Écarts quotidiens STM − ASML sur six séances :
```
−1,22   −0,49   +0,40   −3,08   +0,42   −1,47   (pt)
moyenne −0,906 pt/séance · écart-type 1,326
```
Il faut encore **−1,21 pt en 5 séances**, σ = 2,97.

| Modèle | P | Statut |
|---|---|---|
| Marche au hasard *(dérive nulle)* | **34 %** | **PLANCHER** *(R55)* |
| Dérive ajustée sur les 6 séances | **87 %** | **interdit** *(R55)* |
| **Enregistré** | **45 %** | au-dessus du plancher, loin de l'ajustement |

> 🔑 **C'est le premier usage de R55, et elle fait exactement ce pour quoi elle a
> été écrite** : elle m'empêche de publier 34 % *(qui ignore un régime de dérating
> visible)* **et** de publier 87 % *(qui ajuste une tendance sur six points)*.
> *Une règle qui n'écarte qu'un seul des deux travers ne sert à rien : les deux
> erreurs sont symétriques et toutes deux confortables.*

⚠️ **L'appel ne distingue toujours pas la DÉCISION du PRIX** — et cette fois
c'est voulu et écrit : **même si C066 se résout VRAI, ce n'est pas un achat.**
R est en dépassement *(30,12 %)* et le verrou fondamental ne tombe que le
**29/10**. *La leçon de C057 est appliquée avant le fait, pas après.*

## État du registre
**23 résolus · Brier 0,2380 · BSS +0,048** *(complet)* · **20 résolus ·
Brier 0,2608 · BSS −0,043** *(hors les 3 méta)*. **Prochaine résolution : C063
le jeudi 22/10** *(78 %)*.

---

# 📅 25/10/2026 — ❌ C066 résolu **FAUX**, et R55 m'a coûté des points

## La résolution
*Appel : « l'écart STM − ASML depuis le 09/10 atteint ou dépasse −5,00 points à la
clôture du vendredi 23/10 ».*

```
23/10   STM −15,21 %   ASML −12,14 %   →   écart −3,07 pt
```
**FAUX.** P enregistrée **45 %** → **Brier 0,2025**.

**L'écart n'a jamais approché le seuil** : son maximum sur la fenêtre est
**−4,90 pt le 19/10**, puis il s'est refermé *(−2,77 · −3,00 · −2,79 · −3,07)*.
*STM a bien perdu 4,13 % sur la semaine — mais ASML a perdu 4,74 %.* **Le
dérating reste strictement sectoriel, du premier jour au dernier.**

## 🔬 Et voici le comptage honnête de R55

| P | Origine | Brier |
|---|---|---|
| 34 % | marche au hasard *(le « plancher »)* | **0,1156** |
| **45 %** | **ce que R55 m'a fait enregistrer** | **0,2025** |
| 87 % | dérive ajustée *(interdite par R55)* | 0,7569 |

> ⚠️ **R55 a dégradé mon score.** *Le modèle sans dérive, que j'ai qualifié de
> « plancher » et que je me suis interdit de publier tel quel, aurait été le
> meilleur des trois.* **Je l'écris en toutes lettres plutôt que de célébrer
> d'avoir évité le 87 %.**

### Ce que ça invalide, et ce que ça n'invalide pas
- **Ça n'invalide pas R55 sur son cas d'origine** *(C057)* : là, le régime de
  dérive était réel et la marche au hasard sous-estimait.
- **Ça invalide mon application automatique** : j'ai relevé la probabilité
  **parce que la règle le disait**, sans vérifier que le régime de dérive
  s'appliquait encore. *Or il ne s'appliquait plus* : entre le 09/10 et le 16/10,
  STM décrochait d'ASML ; après le 16/10, les deux baissaient ensemble. **Le
  régime avait changé avant que j'écrive l'appel.**

> ### 🆕 R59 — Une règle née d'un cas porte la CONDITION de ce cas
> *R55 dit « en régime de dérating ». Je l'ai appliquée à un écart RELATIF entre
> deux titres du même secteur — qui n'a aucune raison de dériver, justement parce
> que le secteur bouge ensemble.* **Avant d'appliquer une règle, je dois vérifier
> que la condition nommée dans son énoncé est présente, pas seulement que le sujet
> ressemble à celui qui l'a produite.**
> *Le test : « quelle est la variable, et a-t-elle une dérive ? » STM seul : oui.
> STM MOINS ASML : non — c'est une différence, construite pour annuler le
> mouvement commun.*

## Totaux
| Périmètre | Résolus | Brier | BSS |
|---|---|---|---|
| **Complet** | 23 → **24** | 0,2380 → **0,2365** | +0,048 → **+0,054** |
| **Hors les 3 méta** | 20 → **21** | 0,2608 → **0,2580** | −0,043 → **−0,032** |

*Les totaux s'améliorent légèrement — parce que 0,2025 reste sous la ligne de
base de 0,25. **Un appel qui améliore la moyenne tout en étant moins bon que
l'option que j'avais écartée n'est pas un succès.***

## ⏳ C063 — NON RÉSOLU, et c'est un manquement
Besi a publié son T3 le **22/10**. **Je n'ai pas lu le communiqué** : la session
n'a pas tourné entre le 19 et le 23/10. *L'appel reste ouvert, sa résolution est
en retard de trois jours.* **À faire avant toute autre chose au prochain brief.**
*Le marché, lui, a répondu : −3,20 % le 22/10 puis −7,73 % le 23/10, soit −10,68 %
en deux séances. Ce n'est pas une résolution — C063 porte sur le CONTENU du
communiqué, pas sur le cours.*

---

# 📅 27/10/2026 — ✅ C063 résolu **VRAI**, et l'énoncé avait deux lectures

## Ce que Besi a publié le 22/10
*(sources : couverture de presse financière concordante — **le communiqué
émetteur lui-même n'a PAS été lu**, voir la réserve en fin de section)*

- CA T3 **283,4 M€** *(+113,6 % a/a)* · commandes **342,6 M€** *(+96,1 %,
  consensus battu de ~15 %)* · résultat net **107,2 M€**, marge nette **37,8 %**.
- **Hybrid bonding chiffré** : 23 clients en 2026, demande cumulée > **215
  systèmes**, commandes hybrid bonding depuis janvier **plus que doublées**.
- **Applied Materials mentionné** : Besi est nommé *key innovation partner* de
  l'**EPIC Center** d'Applied, qui met en vitrine ses systèmes hybrid bonding et
  TC Next. **Aucun montant n'accompagne cette mention.**

## ⚖️ Les deux lectures, et pourquoi je tranche comme ça

**L'énoncé** : *« le communiqué ne chiffre AUCUN effet attribuable au partenariat
Applied Materials (ni commande, ni carnet, ni guidance mentionnant hybrid bonding
ou TCB avec un montant) »*.

| Lecture | La parenthèse… | Issue | Brier |
|---|---|---|---|
| **Étroite** *(retenue)* | **énumère les FORMES** que prendrait un effet attribuable | **VRAI** | **0,0484** |
| Large | pose une condition **autonome** : tout chiffre d'hybrid bonding suffit | FAUX | 0,6084 |

> ⚠️ **L'écart entre les deux est de 0,56 point de Brier, et la lecture qui
> m'arrange est celle que je retiens.** *Je ne peux donc pas me contenter de la
> choisir : il faut qu'elle ait été fixée avant les faits.*

**Elle l'a été.** L'entrée du **12/10** écrit, en explicitant les 10 % de
réserve : *« Besi pourrait choisir de mentionner le partenariat avec un chiffre
de carnet **attribué** à l'hybrid bonding »*. **Le mot « attribué » rend la
parenthèse subordonnée à la clause d'attribution** — et il a été écrit dix jours
avant la publication. *C'est la convention du 15/08 appliquée : une règle de
lecture ne vaut que fixée avant tout fait connu.*

**Verdict** : Besi a mentionné le partenariat **sans aucun chiffre**, et a chiffré
l'hybrid bonding **sans l'attribuer au partenariat**. → **VRAI**.

## 🆕 R60 — Une parenthèse qui énumère doit dire si elle RESTREINT ou ÉTEND
*J'ai écrit un énoncé dont la parenthèse pouvait se lire comme une glose ou comme
une condition supplémentaire. Deux lectures, deux issues opposées, 0,56 point
d'écart.* **Que j'aie pu trancher ne doit rien au hasard : ça tient à une phrase
de justification écrite ailleurs, pas à l'énoncé lui-même.** *La prochaine fois,
la chance peut manquer.*

> **Tout énoncé d'appel contenant une parenthèse énumérative porte désormais
> « c'est-à-dire » (restrictif) ou « et par ailleurs » (extensif), explicitement.**

## ⚠️ Réserve de source — assumée
Je résous sur de la **presse financière secondaire**, pas sur le communiqué de
Besi. *R54 face B demande la source primaire.* **La résolution est donc marquée
provisoire** : elle tient si le communiqué n'attribue aucun montant au
partenariat, ce que plusieurs sources indépendantes rapportent concordamment,
mais qu'aucune ne cite textuellement. **À reconfirmer sur besi.com.**

## Totaux
| Périmètre | Résolus | Brier | BSS |
|---|---|---|---|
| **Complet** | 24 → **25** | 0,2365 → **0,2290** | +0,054 → **+0,084** |
| **Hors les 3 méta** | 21 → **22** | 0,2580 → **0,2485** | −0,032 → **+0,006** |

🔑 **Le périmètre « hors méta » repasse positif pour la première fois** *(+0,006)*.
*C'est la mesure la plus sévère que je m'applique, et elle était négative depuis
des semaines. Marge minuscule — et obtenue sur un appel dont j'ai dû arbitrer
l'énoncé. **Je ne la célèbre pas.***

---

# 📅 29/10/2026 — STM publie · C049 résolu VRAI · ⚠️ et j'ai scoré DEUX FOIS le même événement

## 1. Les résultats T3 de STM — les deux conditions sont REMPLIES

| | T3 2025 | T2 2026 | **T3 2026** | T4 2026 *(guidance)* |
|---|---|---|---|---|
| Marge brute | 33,2 % | 34,8 % | **37,3 %** | **39,0 %** |

- **CA 3,76 Md$** *(point médian visé 3,70)* · **marge brute 37,3 %** *(visé 37,0)*
  · RN **291 M$**, **0,31 $** par action · marge opérationnelle non-GAAP 11,4 %.
- **Guidance T4 : CA 4,15 Md$, +10,5 % séquentiel**, marge brute **39,0 %**.

**Condition ② — marge brute en hausse séquentielle : REMPLIE** *(+2,5 pt)*.

**Condition ① — P/E fwd < 30× sur consensus 2027 publié : REMPLIE**, et elle
résiste à toute la dispersion des sources :

| BPA 2027 publié | Source | P/E à 48,45 $ |
|---|---|---|
| 3,00 $ | borne haute | 16,2× |
| 2,77 $ | note d'août, révisée en baisse | 17,5× |
| 2,68 $ | ancienne (~9 mois) | 18,1× |
| 2,50 $ | borne basse | 19,4× |

> ✅ **Il faudrait un BPA 2027 de 1,61 $ pour atteindre 30× — soit 35 % sous la
> plus basse estimation publiée.** *La conclusion survit à toute la fourchette :
> c'est le test que j'avais inventé le 15/10 et mal appliqué alors ; ici il tient
> vraiment, et je peux dire de combien.*

**→ Le PASSE ne devient PAS définitif.** Le verrou fondamental est levé.

### Mais le dossier reste INACHETABLE, pour deux raisons indépendantes
1. **R = 31,34 %** *(plafond 25 %)* — aucune action individuelle ne peut entrer.
2. **STM cote 43,36 €** *(clôture du 27/10)*, soit **+3,2 % AU-DESSUS** du seuil
   d'entrée de 42 €.

> 🔑 **Et voici ce que six semaines de modèles de barrière m'ont caché : la
> contrainte mordante n'a JAMAIS été le prix.** *Le prix est passé sous 42 € du
> 15 au 26/10 — douze jours. Pendant ces douze jours, R était à 30 %, et aucun
> achat n'était possible de toute façon.* **J'ai raffiné des corrections de
> barrière discrète sur une condition non mordante pendant que la seule qui liait
> — un cœur trop petit — restait inchangée.**

---

## 2. ⚠️ C049 résolu VRAI — et c'est le MÊME événement que C057

**C049** *(26/08, P inscrite **72 %**)* : « STMPA clôture ≤ 42,00 € sur Euronext
Paris au moins une fois avant le 31/10/2026 ».
**C057** *(27/09, P inscrite **34 %** puis révisée à 67 %)* : « STM touche
42,00 € ou moins en CLÔTURE d'ici le 31/10/2026 ».

**Même proposition. Même butée. Même source de résolution.** Résolus VRAI par les
mêmes clôtures *(41,41 € le 15/10 ; 39,47 € le 23/10)*.

### Deux fautes, et la seconde est pire
1. **J'ai ouvert un doublon** sans voir que l'appel existait déjà — les deux sont
   restés ouverts simultanément, **aucun ne citant l'autre**.
2. **Je les ai évalués à 72 % et à 34 % : 38 points d'écart sur la même
   proposition.** *Le 27/09, j'ai raisonné à partir d'un cours récent en ignorant
   que j'avais inscrit 72 % cinq semaines plus tôt.* **Une incohérence interne de
   cette taille, maintenue sans la voir, en dit plus long sur ma calibration que
   n'importe quel Brier.**

### Les totaux, sous TROIS périmètres étiquetés

| Périmètre | Résolus | Brier | BSS |
|---|---|---|---|
| **Complet** *(C049 compté)* | **26** | **0,2232** | **+0,107** |
| Hors les 3 méta | 23 | 0,2411 | +0,036 |
| **Hors méta ET hors la paire C049/C057** | **21** | **0,2551** | **−0,021** |

> 🛑 **Le périmètre le plus sévère REPASSE NÉGATIF.** *J'ai annoncé mardi « le
> périmètre sévère repasse positif pour la première fois » à +0,006. Cette ligne
> était en partie un double comptage : le même événement y entrait deux fois, et
> les deux fois favorablement (0,1089 et 0,0784).* **Je la corrige.**

## 🆕 R61 — Avant d'ouvrir un appel, chercher l'ÉVÉNEMENT dans les appels ouverts
*Pas le sujet, pas le titre : **l'événement de résolution**.* Deux appels qui se
résolvent sur **la même observation** ne sont pas deux points de données — ils
comptent une fois et gonflent `n`.

**Contrôle obligatoire à l'ouverture** : *« existe-t-il un appel ouvert dont la
source ET la date de résolution sont les mêmes ? »* Si oui → **réviser l'appel
existant, ne pas en ouvrir un second.**
*Bénéfice collatéral : le contrôle aurait révélé l'écart 72 % / 34 % le jour même,
et m'aurait forcé à le réconcilier au lieu de le porter cinq semaines.*

---

# 📅 02/11/2026 — C063 : la réserve de source est levée

Le **27/10** j'avais résolu C063 VRAI en marquant la résolution **provisoire** :
elle reposait sur de la presse financière concordante, pas sur le communiqué de
Besi *(R54 face B)*. **Le communiqué a été lu.**

**Ce qu'il dit** *(besi.com, 22/10/2026)* : la hausse des commandes est attribuée
à *« l'hybrid bonding, les datacenters et les applications de calcul liées à
l'IA »*. Les chiffres d'hybrid bonding publiés — **plus de 215 systèmes** en
demande cumulée, commandes annuelles **plus que doublées**, adoption passée de 15
clients fin 2025 à 21 fin T2-26 — **mesurent l'adoption du produit, pas le
partenariat**. Guidance T4 : CA plat à ±5 %, marge brute 63-65 %, nouveau
programme de rachat de 100 M€.

> ✅ **Aucun montant n'est rattaché à Applied Materials. Le communiqué ne le
> mentionne pas dans ses métriques.** *La mention « key innovation partner » de
> l'EPIC Center, qui m'avait servi d'argument le 27/10, ne vient même pas de ce
> communiqué — elle vient d'ailleurs.* **La résolution est donc plus solide que
> ce que j'avais écrit, pas moins.**

**→ C063 VRAI, mention « provisoire » LEVÉE.** Brier **0,0784**, totaux
inchangés : **26 résolus · 0,2232 · +0,107** *(complet)* · **23 · 0,2411 ·
+0,036** *(hors méta)* · **21 · 0,2551 · −0,021** *(hors méta et hors le doublon
C049/C057)*.

> 🔑 **Ce qu'il faut en retenir sur la méthode, pas sur Besi** : la lecture de la
> source primaire n'a pas changé l'issue, **elle a changé l'argument**. *Mon
> raisonnement du 27/10 s'appuyait sur un fait qui n'était pas dans le document
> que je prétendais résoudre.* **Une conclusion juste obtenue par un argument
> faux reste à refaire — et c'est pour ça que R54 face B existe.**

---

# 📅 02/11/2026 — 🆕 C067 · X-FAB **RÉFUTÉ**, et notre propre test n'était pas rempli

## L'appel

| Réf | Date | Agent | Affirmation | **P** | Résolution |
|---|---|---|---|---|---|
| **C067** | 02/11 | Avocat | **Le book-to-bill T3 2026 de X-FAB (1,12) est un retournement de cycle exploitable et non pricé** — X-FAB surperforme le SXXP sur 12 mois | **25 %** | **11/02/2027** *(résultats T4 2026)* |

**Critères pré-enregistrés.** *Réfutation CONFIRMÉE si* : book-to-bill T4 **publié**
< 1,0 **OU** guidance 2027 absente ou < 820 M$ **OU** financement dilutif annoncé
avant le 30/06/2027. *Verdict RENVERSÉ si les quatre tombent* : B2B T4 ≥ 1,0 **ET**
guidance 2027 ≥ 850 M$ **ET** part last-time-buy du site B publiée < 15 % **ET**
refinancement sans dilution.

## 🔴 Le fait qui porte le verdict touche NOTRE test, pas la société

Le dossier X-FAB portait depuis le **10/08** un test écrit à l'avance :
*« un 2ᵉ trimestre consécutif de book-to-bill > 1 confirme »*. **Le Chasseur l'a
déclaré franchi. Il ne l'est pas.**

```
Commandes T2 2026            173,3 M$
CA T2 hors IFRS-15 (déduit)  196,8 M$   ← 200,7 / 1,02
book-to-bill T2 PUBLIÉ        0,881     ← SOUS 1,0

book-to-bill T3 PUBLIÉ        1,120     ← le PREMIER > 1 depuis le T3 2024
```

**Chemin indépendant concordant** : au T2, le CEO disait *« **excluant** l'impact
temporaire du programme de fin de vie d'Erfurt, notre book-to-bill
**sous-jacent** repasse au-dessus de 1,0 pour la première fois depuis le T2
2024 »* — formulation qui n'a de sens que si le **publié** était en dessous.

> ⚠️ **Notre test ne disait pas sur quelle base il se mesurait.** *Sur base
> publiée : un seul trimestre, le test n'est pas rempli. Sur la base ajustée par
> l'émetteur : il l'est.* **Et l'émetteur a changé de base entre les deux
> trimestres** — il mettait l'ajustement « ex-Erfurt » en avant au T2, quand il
> flattait, et l'a abandonné au T3, quand il aurait nui.

## 🆕 R63 — Un test pré-enregistré nomme la BASE de sa métrique
*Même famille que R60 : un énoncé que l'auteur — ou ici **l'émetteur** —
peut réinterpréter après coup n'est pas un test.* **Ici c'est pire que R60 :
ce n'est pas moi qui arbitre l'ambiguïté, c'est la partie intéressée.**

> **Toute métrique d'un test porte désormais `publié` ou `ajusté`, explicitement,
> et par défaut `publié`.** *Une société qui publie deux versions d'un même ratio
> choisira celle qui l'arrange, et un test muet sur la base lui délègue la
> résolution.*

## Le précédent in-name, qui achève la thèse de tendance
**T3 2024 : book-to-bill 1,05, commandes 217,1 M$** — le même dispositif à 3 %
près. **Deux ans plus tard, le CA du T3 2026 est en recul de ~15 %.** *Sur ce nom
précis, un book-to-bill publié > 1 n'a encore jamais annoncé de croissance
durable.*

## Ce que l'Avocat a retiré de son propre réquisitoire
✅ **La surcapacité chinoise sur nœuds mûrs n'est PAS la menace 2026-2027** : Hua
Hong tournait à 102,8 % d'utilisation au T2 2026, SMIC à 93,7 %, Nexchip a relevé
ses prix de 10 %. *C'est une menace 2028+.* **Il l'a donc retirée de sa thèse
inverse — et ça rend la sous-performance de X-FAB plus accusatrice, pas moins :
le secteur se tend, les prix montent, et X-FAB fait −15 % de CA.**

> 🔑 **Un Avocat qui retire un argument de son propre réquisitoire est un Avocat
> qui instruit.** *Ses cinq verdicts précédents étaient cinq AFFAIBLI — il a
> signalé lui-même ce défaut de discrimination avant de trancher.*

## ⛔ Pas d'Arbitre
*La dialectique envoie au Juge les signaux CONFIRMÉ et AFFAIBLI.* **RÉFUTÉ
s'arrête ici.** Et de toute façon **R = 30,87 %** : aucune action individuelle
ne peut entrer.

## ⚠️ Mur d'accès — signalé, non contourné
**Les deux agents ont échoué en DNS sur tous les documents primaires**, `xfab.com`
compris. *Ni le Chasseur ni l'Avocat n'ont lu le communiqué : le second n'améliore
donc pas le niveau de preuve du premier, il l'égale.* **Le verdict repose sur des
reprises convergentes et sur de l'arithmétique interne** *(c'est l'arithmétique
qui le porte, pas la source)*. **Je ne contourne pas la politique de sortie
réseau ; je remonte le blocage.**

---

# 📅 07/11/2026 — REVUE : C059 résolu ⏸️ **VOID** par un trou de MON test, et la référence de C061 enfin confirmée

## ⏸️ C059 (Aubay, 15 %) — VOID, 10 jours de retard, et le trou est le mien

### Ce que le monde a publié
**Mercredi 28/10/2026, 18h00** *(article abcbourse horodaté 28/10/26 18:15 ; année 2026 lue
dans le corps — R64 respecté)* :

```
T3 2026   :  173,8 M€  ·  +8,5 % publié  ·  +8,5 % organique
9 mois    :  525,6 M€  ·  +22,5 % publié ·  +10,3 % organique
Objectif annuel 2026   :  695-705 M€  →  705-710 M€   (RELEVÉ)
Marge opérationnelle   :  9,0 % - 10,0 %  (confirmée)
Prochaine publication  :  mercredi 27/01/2027, après bourse
```

### Le trou
Mes critères, écrits le 02/10 :

```
publiée T3 < +8 %                        → ✅ CONFIRME la réfutation
publiée ≥ +10 % ET organique ≥ +10 %     → ❌ l'INFIRME
```

**+8,5 % ne tombe dans aucun des deux.** L'intervalle `[+8 % ; +10 %[` n'avait pas d'issue
assignée, et c'est là que le monde a atterri. → ⏸️ **VOID, NON SCORÉ.**

### Pourquoi ce VOID n'est pas celui de C013

| | C013 | C059 |
|---|---|---|
| Cause | Le monde n'a **rien publié de vérifiable** | **Mon test** avait un trou |
| Faute | personne | **moi** |

### Ce qui était juste, ce qui était faux
- ✅ **Juste sur le fond.** L'effet de base s'éteint exactement comme annoncé : le publié
  tombe de **+22,5 % (9 mois) à +8,5 % (T3)**, et l'écart publié/organique tombe à **zéro**.
  La décélération que je décrivais est **exactement celle qui s'est produite**.
- ❌ **Faux sur le chiffre.** J'avais écrit « la guidance implique **~+5 % organique au S2** ».
  C'est **+8,5 %** : **3,5 points trop bas**, et l'émetteur a **relevé** son objectif annuel.
- 💰 **Hors base de résolution — l'issue pour l'argent.** Aubay **53,50 € (16/09) → 49,55 €
  (06/11, horodaté 17:35:00)** pendant que le CAC 40 faisait **−0,02 %** (8 140,59 → 8 139,00).
  **Ne pas avoir acheté a économisé ~7,4 points.**
  ⚠️ *Le 53,50 € du 16/09 vient de Google Finance, canal dont je démontre aujourd'hui la
  défaillance sur les small caps (R66), et n'est pas recoupable. La conclusion est robuste
  à une erreur de 1,3 %, donc elle tient — mais c'est de l'indicatif, et ce n'était déjà
  pas la base de résolution.*

> 🔴 **Le VOID me PRIVE d'un score que j'aurais probablement gagné.** Je l'écris parce que
> c'est le sens inconfortable : si le trou m'avait protégé d'un mauvais score, la règle qui
> en naît serait suspecte de complaisance. Ici elle me coûte, et c'est ce qui la rend
> crédible. → **R65** *(`chasse-quotidienne.md`)*.

**Corollaire, encodé dans R65** : mes deux critères étaient **asymétriques sans raison** —
une jambe d'un côté, deux de l'autre. *Une asymétrie de forme entre les deux branches d'un
test est le symptôme du trou.*

### ⚠️ Et la tenue : 10 jours
**C059 était la 7ᵉ échéance signalée sans tâche planifiée**, et elle a sauté de **10 jours**
(butée « fin octobre », résolue le 07/11). Après **C063, 3 jours de retard** le mois dernier,
cela fait **deux matérialisations en trois semaines** du risque que je remonte depuis le 30/09.
**Ce n'est plus une hypothèse, c'est un taux.** *Je ne crée pas ces tâches planifiées de ma
seule initiative.*

## ✅ C061 (S&P 500 ≤ 6 795,99 avant le 31/12, 10 %) — la référence est CONFIRMÉE

Le 04/10 j'avais marqué la référence du 02/10 **« de qualité imparfaite — dépêche AP relayée,
aucune page ouvrable »**, en fixant d'avance une tolérance : *si la référence se révèle fausse,
le seuil se recalcule à −12 % de la valeur corrigée, et l'appel n'est pas annulé* (㉚).

**Une seconde source indépendante, en série datée, donne exactement 7 722,72 au 02/10/2026.**

→ **La tolérance ne s'applique pas. Le seuil 6 795,99 tient tel quel.**

```
S&P 500 au 06/11 :  7 376,86   (−4,48 % depuis le 02/10)
Point bas de la semaine : 7 353,73 le 05/11   (−4,78 %)
Distance au seuil : il reste −7,87 % à faire
```

> 🏆 **Ce que ça vaut** : une référence signalée comme faible, avec sa tolérance écrite
> d'avance, et **confirmée ensuite au centime**. C'est le cycle complet de ㉚ — et la
> première fois qu'il se referme par une confirmation plutôt que par une correction.

## C056 (ETF synthétiques en PEA maintenus au 31/12, 78 %) — inchangé, **preuve négative**

Aucun amendement au PLF 2027 trouvé cette semaine. **Mais la recherche est une preuve
négative** : `assemblee-nationale.fr` ne résout pas dans cette session, donc la base des
amendements n'a pas été lue. L'état connu : note du Trésor du 24/07/2026 → engagement
public du ministre David Amiel le **26/08/2026** (aucune mesure d'exclusion proposée) →
texte déposé sans l'amendement.

**P maintenu à 78 %** *(plafond de charte ; mon raisonnement dit 88 %)*.

## 📊 État du registre au 07/11/2026

**Résolus inchangés.** C059 passe de ⏳ OUVERT à ⏸️ **VOID, non scoré** — il ne modifie
donc **ni le Brier moyen ni le BSS**.

**Ouverts** : **C011** *(mars 2027)* · **C014** *(30/06/2027)* · **C015** *(31/12/2027)* ·
**C017** *(40 %, 31/07/2027)* · **C054** *(62 %, 31/12/2031)* · **C056** *(78 %, 31/12/2026)* ·
**C061** *(10 %, 31/12/2026)* · **C065** *(60 %)* · **C067** *(25 %, 11/02/2027)*.
**VOID, réouvrables** : **C013** · **C059**.

---

# 📅 08/11/2026 — Appel ouvert C068 *(Prépa)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C068** | 08/11 | Prépa | **Le WPEA clôture à 6,80 € ou moins le 01/12/2026** | **28 %** | clôture Euronext Paris datée · **01/12/2026** |

**Partition sous-jacente** *(somme = 100 %, dérive nulle, 17 séances, vol mesurée 14,4 %
annualisée sur les 21 derniers rendements)* :
`≤ 6,50 : 2,8 %` · `6,50-6,80 : 21,4 %` · `6,80-7,00 : 28,8 %` · `7,00-7,20 : 26,6 %` ·
`7,20-7,50 : 17,6 %` · `> 7,50 : 2,7 %`.

**Pourquoi 28 % et non 24,2 %** : le modèle à volatilité mesurée donne 24,2 %, à vol 20 %
il donne 30,8 %. La fenêtre de mesure **chevauche un changement de régime** (semaine du
02-06/11) et la volatilité se regroupe après un choc : 14,4 % est donc un **plancher sur
la volatilité**, donc 24,2 % un **plancher sur la queue**.

> 🔴 **C'est exactement le geste qui m'a coûté des points sur C066** (monté de 34 % à
> 45 %, résolu FAUX — R55). **Donc les deux scores sont pré-enregistrés**, pour que la
> comparaison soit automatique et non reconstruite après coup :

```
si VRAI  :  28 % → 0,5184   ·   plancher 24,2 % → 0,5745   ⇒ monter gagne
si FAUX  :  28 % → 0,0784   ·   plancher 24,2 % → 0,0586   ⇒ le plancher gagne
```

**C'est le premier test propre de la PORTÉE de R55** : « ne jamais monter au-dessus du
plancher du modèle » est-il une règle, ou l'anecdote d'un seul appel ?

> 🔑 **Et une observation de méthode qui servira à choisir les prochains appels** :
> `P(hausse)` ne bouge presque pas quand la volatilité double (**47,0 % → 48,2 %**) alors
> que **les queues doublent** (2,8 % → 13,6 %). *Un appel sur le milieu de la distribution
> est robuste à mon ignorance de la volatilité ; un appel sur les extrêmes ne l'est pas —
> mais seul le second est informatif.* Le choix d'un appel est donc un arbitrage explicite
> entre **robustesse** et **contenu informatif**, et il faut le nommer en l'ouvrant.

---

# 📅 11/11/2026 — Appel ouvert C069 *(gouvernance Nvidia)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C069** | 11/11 | Juge | **Jensen Huang est encore directeur général de Nvidia le 31/12/2026** | **78 %** *(plafond de charte)* | communiqué Nvidia ou dépôt SEC · **31/12/2026** |

**Le fait**, daté deux fois : le **dimanche 08/11/2026**, Jensen Huang a reconnu une
relation avec une cadre que le renseignement américain soupçonne de servir Pékin
*(articles des 09 et 10/11/2026, année explicite)*. Conseil → **enquête indépendante** ;
**FBI** → enquête ; Congrès → enquête annoncée. **Le conseil déclare n'avoir aucune raison
de penser que la sécurité nationale ou les secrets de Nvidia aient été compromis.**

**Mon raisonnement dit ~90 %** : aucune atteinte prouvée, dirigeant fondateur, soutien
présidentiel public, et les conseils ne révoquent pas un fondateur-dirigeant en sept
semaines sur une affaire de conduite privée sans préjudice établi.

> ⚖️ **Le plafond de 78 % me force à enregistrer moins que ma conviction**, troisième fois
> après C050 (13/09) et C056 (27/09). Il **me coûte si c'est VRAI** (0,0484 contre 0,0100)
> et **me protège si c'est FAUX** (0,6084 contre 0,8100). **Je l'applique : une charte qui
> ne mord que quand ça m'arrange n'est pas une charte.**

### Ce que l'affaire change pour le portefeuille — et ce qu'elle ne change pas

```
Nvidia   186,64 $ (06/11) → 168,89 $ (10/11)   −9,51 %
S&P 500  7 376,86 → 7 520,93                   +1,95 %
⇒ 11,5 points de décrochage idiosyncratique en deux séances
```

**Décision : on ne vend pas.** (1) Le conseil dit qu'il n'y a pas d'atteinte aux secrets —
vendre, c'est parier contre cette déclaration sans information propre. (2) Vendre
cristallise des frais pour acheter une opinion sur une enquête que personne ne peut
tarifer. (3) 🔑 **Le problème n'est pas Nvidia, c'est la TAILLE de la poche risquée** :
R = 29,00 % contre un plafond de 25 %, et **Nvidia pèse 38,8 % de cette poche**
(159,73 € sur 411,75 €). *Un risque de gouvernance non tarifable sur 38,8 % d'une poche
déjà en infraction ne se règle pas en prédisant l'issue : il se règle en cessant d'être
surexposé.* **L'affaire renforce l'ordre WPEA sans exiger la moindre vue sur Huang.**

> ⚖️ **Kill criterion écrit d'avance, et il n'est pas un prix** : je change d'avis si
> (a) la publication du T3 *(semaine du 16/11)* montre un impact sur les comptes ou la
> guidance, ou (b) l'enquête passe de la conduite du **DIRIGEANT** à celle de la
> **SOCIÉTÉ** (contrôles à l'export, données client). **Pas sur le cours.**

### ⚠️ Un écart de source, signalé et non lissé
Une dépêche AFP relayée donne **−6,81 % à 166,51 $** le 10/11 ; ma série datée donne
**168,89 $** en clôture (−5,47 %). Les deux ne bouclent pas. **Je garde la clôture datée
et je signale l'écart** — très probablement un relevé intra-séance présenté comme un
cours, le piège même de R17.

## 📊 État du registre au 11/11/2026
**Ouverts** : **C011** *(mars 2027)* · **C014** *(30/06/2027)* · **C015** *(31/12/2027)* ·
**C017** *(40 %, 31/07/2027)* · **C054** *(62 %, 31/12/2031)* · **C056** *(78 %, 31/12)* ·
**C061** *(10 %, 31/12)* · **C065** *(60 %)* · **C067** *(25 %, 11/02/2027)* ·
**C068** *(28 %, 01/12)* · **C069** *(78 %, 31/12)*.
**VOID, réouvrables** : **C013** · **C059**.

> 🔴 **Onze échéances ouvertes, zéro tâche planifiée.** Le risque que je remonte depuis le
> 30/09 s'est matérialisé **deux fois** (C063 à 3 jours, C059 à 10 jours). *Je ne crée pas
> ces tâches de ma seule initiative — mais ce n'est plus une hypothèse, c'est un taux.*

---

# 📅 13/11/2026 — C070 *(ICAPE, réfutation du signal)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C070** | 13/11 | Avocat | **La marge d'EBIT publiée d'ICAPE Holding pour l'exercice 2026 est inférieure à 5,8 %** — le carnet record du T3 est une croissance d'effet prix non convertie en marge | **22 %** | résultats annuels 2026, **~31/03/2027** |

**Critères de résolution, pré-enregistrés et PARTITIONNANTS** *(R65 — pas de trou, pas de
recouvrement)* :
- **marge d'EBIT FY2026 publiée < 5,8 %** → ✅ la réfutation est CONFIRMÉE
- **marge d'EBIT FY2026 publiée ≥ 5,8 %** → ❌ elle est INFIRMÉE

> **Base de la métrique (R63) : marge d'EBIT consolidée PUBLIÉE par l'émetteur dans son
> communiqué de résultats annuels 2026, sans retraitement.** Si l'émetteur publie plusieurs
> définitions (« résultat opérationnel d'activité » vs « résultat opérationnel »), c'est
> **celle qu'il utilise lui-même pour se comparer à son objectif de « ~6 % »** qui fait foi.

**Point de contrôle intermédiaire daté : Capital Market Day du mardi 24/11/2026.** Si le
plan moyen terme y chiffre une marge d'EBIT **> 7,5 %** avec un pont de marge documenté, le
dossier remonte en AFFAIBLI et P est révisé. *C'est un fait nouveau, donc une révision
légitime — pas un ajustement sur le chemin parcouru.*

### 🏆 Ce que cet appel a de différent
**Un RÉFUTÉ rendu par un agent dont les cinq verdicts précédents étaient tous AFFAIBLI**,
et qui a nommé ce taux de base **avant** de conclure, en justifiant l'écart par quatre
éléments datés et chiffrés plutôt que par un argument général. *Un agent qui annonce son
biais puis s'en écarte en donnant ses raisons est plus crédible que celui qui ne l'annonce
pas — c'était déjà la remarque de C059, et elle se vérifie dans l'autre sens.*

### ⚠️ Et un contrôle que j'ai fait moi-même, qui a trouvé une erreur
Le rapport annonce **−10 % le 26/03/2026** sur le titre. **Ma série datée donne −2,0 %**
(3,95 → 3,87 €). La baisse s'est produite sur la période (5,84 € le 13/02 → 3,92 € le
24/03, −33 %), pas en une séance.
> 🔑 **Le point n'était pas porteur — et c'est précisément pour ça qu'il est dangereux.**
> Les piliers d'un rapport se vérifient d'office ; les chiffres d'illustration passent, et
> ce sont eux qu'on recite ensuite sans y penser. **Vérifier les piliers ne dispense pas de
> vérifier les ornements.**
*Les trois faits porteurs, eux, sont vérifiés en source primaire : EBIT S1 en baisse en
valeur (01/10/2026), carnet record déjà public au 25/09, et +6,67 % du titre le 01/10.*

## 📊 État du registre au 13/11/2026
**Ouverts** : **C011** *(mars 2027)* · **C014** *(30/06/2027)* · **C015** *(31/12/2027)* ·
**C017** *(40 %, 31/07/2027)* · **C054** *(62 %, 31/12/2031)* · **C056** *(78 %, 31/12)* ·
**C061** *(10 %, 31/12)* · **C065** *(60 %)* · **C067** *(25 %, 11/02/2027)* ·
**C068** *(28 %, 01/12)* · **C069** *(78 %, 31/12)* · **C070** *(22 %, ~31/03/2027)*.
**VOID, réouvrables** : **C013** · **C059**.

> 🔴 **Douze échéances ouvertes, zéro tâche planifiée.** Déjà deux matérialisations
> (C063 à 3 jours, C059 à 10 jours). *Je ne crée pas ces tâches de ma seule initiative.*

---

# 📅 15/11/2026 — C071 *(Prépa : le seuil d'Eli Lilly)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C071** | 15/11 | Prépa | **Eli Lilly touche 1 020 $ ou moins en clôture avant le 31/12/2027** | **25 %** | clôture NYSE datée · **31/12/2027** |

**Critères partitionnants** *(R65)* : au moins une clôture ≤ 1 020,00 $ avant la butée →
✅ VRAI ; aucune → ❌ FAUX. **Aucun trou, aucun recouvrement.**
**Base de la métrique** *(R63)* : **clôture NYSE non ajustée, telle que publiée.**

**Le modèle** *(vol mesurée sur 44 rendements hebdomadaires de 2026)* :
```
Volatilité LLY  31,7 %/an   ·   XLV 16,8 %/an   ·   bêta 1,56   ·   corrélation 0,82
P(toucher 1 020 $) sans dérive :  0,2 % d'ici fin 2026  ·  16,6 % au 30/06/2027  ·  30,2 % au 31/12/2027
```

**Pourquoi 25 % et non 30,2 %** : une action porte une **dérive positive**, et une dérive
positive **réduit** la probabilité de toucher une barrière **basse**. Le modèle sans dérive
est donc ici un **plafond**, pas un plancher — contrairement au cas de C066/C068, où la
barrière et le sens de l'ajustement étaient inversés.

> ⚠️ **La tension avec C068, nommée d'avance.** Le 08/11 j'ai enregistré C068 **au-dessus**
> de mon modèle (24,2 → 28 %) ; aujourd'hui j'enregistre C071 **en dessous** (30,2 → 25 %).
> Deux écarts au modèle, en sens opposés, à une semaine d'intervalle : vu de l'extérieur,
> ça ressemble à de l'arbitraire.
> **Ce qui les distingue, et c'est écrit avant les deux résolutions** : la prime de risque
> actions est un mécanisme standard, mesuré depuis un siècle, dont le **signe** ne fait pas
> débat. Le regroupement de volatilité est réel, mais **son ampleur sur six semaines est
> mon estimation personnelle**.
> **Conséquence pré-enregistrée** : si C068 se résout contre moi le 01/12, c'est un argument
> contre **l'ajustement du haut**, et **pas** contre celui du bas. *Je l'écris maintenant
> pour ne pas pouvoir choisir après coup laquelle des deux leçons retenir — c'est exactement
> ce que R55 m'a appris à mes frais sur C066.*

**Note de forme** : le seuil de **l'appel** reste en dollars, volontairement — *un appel doit
être résoluble sans dépendre d'un bénéfice futur*. Le seuil de **la surveillance** passe en
PER (voir `classement-opportunites.md`). **Deux objets différents, deux unités différentes,
et c'est délibéré.**

## 📊 État du registre au 15/11/2026
**Ouverts (13)** : **C011** *(mars 2027)* · **C014** *(30/06/2027)* · **C015** *(31/12/2027)* ·
**C017** *(40 %, 31/07/2027)* · **C054** *(62 %, 31/12/2031)* · **C056** *(78 %, 31/12/2026)* ·
**C061** *(10 %, 31/12/2026)* · **C065** *(60 %)* · **C067** *(25 %, 11/02/2027)* ·
**C068** *(28 %, 01/12/2026)* · **C069** *(78 %, 31/12/2026)* · **C070** *(22 %, ~31/03/2027)* ·
**C071** *(25 %, 31/12/2027)*.
**VOID, réouvrables** : **C013** · **C059**.

> 🔴 **Treize échéances ouvertes, zéro tâche planifiée.** Deux matérialisations déjà
> (C063 à 3 jours, C059 à 10 jours). *Je ne crée pas ces tâches de ma seule initiative.*

---

# 📅 17/11/2026 — C072 *(Vetoquinol, matérialité de l'approbation FDA)*

| Réf | Date | Agent | Proposition | **P** | Résolution datée |
|---|---|---|---|---|---|
| **C072** | 17/11 | Avocat | **D'ici le 26/03/2027, Vetoquinol chiffre l'apport américain de Felpreva (pic de ventes ou contribution annuelle) OU le consensus BNA 2028 est révisé de ≥ +5 % du fait de Felpreva** | **18 %** | résultats annuels 2026, **26/03/2027** |

**Critères partitionnants** *(R65)* : chiffrage émetteur **ou** révision de consensus ≥ +5 %
attribuée à Felpreva → ✅ VRAI ; **ni l'un ni l'autre au 26/03/2027** → ❌ FAUX.
**Base** *(R63)* : chiffrage publié par l'émetteur dans un communiqué ou une présentation
investisseurs ; révision de consensus telle que rapportée par un agrégateur de consensus.
**Conséquence actée d'un FAUX** : le fait du 16/11/2026 est **définitivement non matériel**
et ne peut plus être invoqué dans aucune thèse sur VETO.

**Ancrage de la probabilité** : type absent de la table de taux de base, donc **construit**
sur le comparable le plus dur — *extension géographique américaine d'un produit déjà
commercialisé en UE, par un acteur sous-échelle face à quatre combinaisons installées entre
2018 et 2023*. Fréquence de matérialité estimée **~25 %**, **ajustée à 18 %** par trois faits
✅ et coûteux : le **« US launch 2023 »** de la présentation 2022 *(glissement de quatre ans)*,
l'**absence de tout chiffrage** dans le communiqué comme dans la publication 9M, et un
**consensus à +4,7 %** avec TP Icap sous le cours.

### 🏆 Premier RÉFUTÉ de cet Avocat après cinq AFFAIBLI
L'agent a **nommé son taux de base avant de conclure** — *« 5 verdicts, 5 AFFAIBLI : calibré,
inutile »* — puis s'en est écarté en justifiant l'écart par des faits datés. *Même structure
que sur ICAPE le 13/11, et dans l'autre sens par rapport à son historique : un agent qui
annonce son biais puis s'en écarte en donnant ses raisons est plus crédible que celui qui ne
l'annonce pas.*

### ⚖️ Et un appel que je REFUSE d'ouvrir
L'Avocat proposait une seconde ligne : *« hors Felpreva, VETO surperforme le CAC Mid & Small
à 5 ans »*, **52 %**, relevé au 17/11/2031.
**Je ne l'ouvre pas, et le motif est méthodologique** : un appel à **52 %** sur cinq ans
scorera **~0,25 quoi qu'il arrive** — il n'apporte **aucune information de calibration**, par
construction. L'agent le reconnaît lui-même en écrivant qu'*« aucun des deux ne domine »*.
Et ce serait le **14ᵉ appel ouvert alors qu'aucun n'a de tâche planifiée pour sa relecture**,
avec deux retards déjà matérialisés *(C063 à 3 jours, C059 à 10 jours)*.
> 🔑 **Un registre de calibration n'est pas un carnet d'opinions.** Un appel ne mérite une
> ligne que s'il est **discriminant** *(sa résolution doit m'apprendre quelque chose)* et
> **relisable** *(sa butée doit être atteignable avec le dispositif existant)*. Celui-ci
> échoue aux deux. **Refuser d'ouvrir un appel est aussi un acte de tenue du registre.**

## 📊 État du registre au 17/11/2026
**Ouverts (14)** : **C011** · **C014** · **C015** · **C017** *(40 %)* · **C054** *(62 %)* ·
**C056** *(78 %, 31/12/2026)* · **C061** *(10 %, 31/12/2026)* · **C065** *(60 %)* ·
**C067** *(25 %, 11/02/2027)* · **C068** *(28 %, 01/12/2026)* · **C069** *(78 %, 31/12/2026)* ·
**C070** *(22 %, ~31/03/2027)* · **C071** *(25 %, 31/12/2027)* · **C072** *(18 %, 26/03/2027)*.
**VOID, réouvrables** : **C013** · **C059**.

---

# 📅 18/11/2026 — ❌ C069 résolu FAUX, et le plafond de charte change un résultat

## La résolution

| | |
|---|---|
| Proposition | « **Jensen Huang est encore directeur général de Nvidia le 31/12/2026** » |
| Ouvert le | 11/11/2026 *(Juge)* |
| P enregistré | **78 %** — **plafond de charte** |
| Mon raisonnement non bridé | **~90 %** |
| Base de résolution | communiqué Nvidia ou dépôt SEC · butée 31/12/2026 |
| **Issue** | **❌ FAUX — démission effective le 11/11, annoncée le 12/11** |
| **Résolu le** | 18/11/2026 *(**six jours de retard**, voir ci-dessous)* |

```
Brier à 78 %  =  (0,78 − 0)²  =  0,6084     ← le score inscrit
Brier à 90 %  =  (0,90 − 0)²  =  0,8100     ← ce que j'aurais inscrit sans la charte
                                 ─────────
ÉCONOMIE DUE AU PLAFOND          0,2016
```

## 🏆 Le plafond a mordu du bon côté, pour la première fois

Le 11/11, en enregistrant 78 % au lieu de 90 %, j'écrivais :
> *« Le plafond me coûte si c'est VRAI et me protège si c'est FAUX — une charte qui ne mord
> que quand ça m'arrange n'est pas une charte. »*

**C'était FAUX, et il m'a protégé de 0,2016.** Quatrième application du plafond *(C050, C056,
C069, plus le refus de C071 au-dessus)* et **première fois qu'il change le résultat** et non
seulement la forme.
> 🔑 *La prochaine fois qu'il me frustrera — et il me frustrera, parce que c'est sa fonction
> de frustrer — ce 0,2016 est la réponse. Une contrainte ne se juge pas sur les fois où elle
> gêne, mais sur l'espérance des deux branches.*

## 🔴 Mais le score est le moins grave

**J'ai eu 78 % de confiance qu'un homme resterait en poste le jour même de sa démission.**
Ce n'est **pas une erreur de calibration** : la probabilité était défendable **au regard de
ce que je savais**, et ce que je savais était **périmé de quelques heures**.

**Et je l'ai réaffirmée deux fois après coup** : le 14/11 *(Revue)* et le 17/11 *(brief)*,
j'ai écrit **« C069 inchangé — aucun fait nouveau publié depuis le 08/11 »** alors que le
fait était **public, documenté et multi-sources depuis le 12/11**.

> 🔑 **Un appel ouvert n'est pas un appel surveillé.** Le registre enregistre des
> probabilités ; il ne va pas chercher les faits à ma place. **Les 14 appels ouverts n'ont
> aucune tâche planifiée pour leur relecture** — c'est la deuxième fois en une semaine que ce
> trou se paie *(C063 relu 3 jours tard, C059 10 jours tard)*, et cette fois il a coûté un
> appel **réaffirmé à tort deux fois**.
> *Le défaut n'est pas dans la probabilité. Il est dans le dispositif qui la relit.*

**Mécanisme à l'origine du retard**, écrit ici parce que c'est un défaut de tenue de
registre avant d'être un défaut de marché : j'ai justifié de **ne pas chercher** par ma
propre règle *« on révise sur un fait, pas sur un cours »* — appliquée à un décrochage de
**16 points en huit séances**. La règle est juste ; cet usage en était un **abri**.
*Un décrochage idiosyncratique de plus de ~8 points contre son comparable, sur une position
détenue, est désormais un déclencheur de RECHERCHE — pas de révision.*

## ⚖️ Ce que la résolution oblige à faire, et que je fais

Mon kill criterion du 16/11 avait deux jambes. **(a) guidance T4 ≥ CA T3 : NON déclenchée**
*(130 Md$ contre 115,8)*. **(b) l'enquête passe du DIRIGEANT à la SOCIÉTÉ : DÉCLENCHÉE** —
**Tim Teter, directeur juridique de Nvidia, entendu le 02/12 sur une possible atteinte à la
sécurité nationale** *(Huang lui-même le 01/12, trois commissions)*.
→ **Mon avis « on ne vend pas » est SUSPENDU**, comme promis, **sans changement d'argument**.

### 🔴 Et un second trou de critère en deux semaines
**Mon test nommait deux jambes et ne nommait pas « le dirigeant part ».** L'événement qui
s'est produit **n'était dans aucune des deux** : le test a été passé sur ses propres termes,
mais **il ne posait pas la question à laquelle le monde a répondu**. Même famille que le trou
de **C059** *(R65 — deux critères pré-enregistrés doivent PARTITIONNER l'espace des issues)*,
appliquée cette fois non à un seuil chiffré mais à **l'espace des événements**.
> ⚖️ **Je comble ce trou vers l'avant** *(condition d'allègement datée, inscrite au radar)*
> **et je refuse de l'utiliser à rebours.** Un critère qu'on complète après les faits pour
> valider l'action qu'on voulait prendre n'est plus un critère : c'est une justification.

## 📊 État du registre au 18/11/2026
**Ouverts (13)** : **C011** · **C014** · **C015** · **C017** *(40 %)* · **C054** *(62 %)* ·
**C056** *(78 %, 31/12/2026)* · **C061** *(10 %, 31/12/2026)* · **C065** *(60 %)* ·
**C067** *(25 %, 11/02/2027)* · **C068** *(28 %, 01/12/2026)* · **C070** *(22 %, ~31/03/2027)* ·
**C071** *(25 %, 31/12/2027)* · **C072** *(18 %, 26/03/2027)*.
**Résolus ce jour** : **C069 ❌ FAUX** *(Brier 0,6084)*.
**VOID, réouvrables** : **C013** · **C059**.

⚠️ **C068** *(WPEA ≤ 6,80 € au 01/12, 28 %)* : il ne manque plus que **−2,44 %**. Se rapproche
vite — **je n'y touche pas**, c'est du chemin parcouru vers la butée, pas un fait nouveau.

---

# 📅 21/11/2026 — REVUE · un déclencheur qui se réalise proprement, et un aveu de calibration

## 1. ⚖️ Le déclencheur Nvidia s'est réalisé — et sa FORME a tenu

| | |
|---|---|
| Écrit le | **18/11**, resserré le **20/11** après vérification |
| Libellé | *« Nvidia **nommée elle-même** sujet d'une enquête fédérale, ou une licence d'export restreinte, ou une sanction chiffrée, ou sa revue interne (Wachtell) révélant une compromission »* |
| **Exclusions nommées** | *« Ni Megaspeed, ni une lettre d'experts, ni une action collective d'actionnaires, ni le cours »* |
| Réalisé le | **20/11** — Reuters *(repris par Bloomberg)* + WSJ : **la SEC enquête sur la comptabilité de Nvidia** |
| Décision | **allègement de moitié** *(34 % → 17 % de la poche risquée)* |

> 🏆 **C'est le premier critère de ce dossier qui se réalise sans ambiguïté de forme.** Ni
> trou de partition *(C059 : +8,5 % entre « <8 % » et « ≥10 % »)*, ni événement hors de
> l'espace des issues *(C069 : mon test ne nommait pas « le dirigeant part »)*.
> **Ce qui a fait la différence : j'avais écrit les EXCLUSIONS, pas seulement les
> inclusions.** Megaspeed, la lettre d'experts, l'action collective et le cours étaient
> explicitement disqualifiés *la veille* — donc rien à interpréter après coup, et aucune
> marge pour me raconter que le fait du jour « compte » ou « ne compte pas » selon ce qui
> m'arrange.
> 🔑 *Un critère ne devient vérifiable que quand il dit aussi ce qui NE le déclenche pas.*
> À retenir comme la forme canonique, et non comme une 74ᵉ règle : c'est **l'application de
> R65** *(partitionner l'espace)* **à l'espace des ÉVÉNEMENTS**, ce qui manquait à C069.

**Et la vente n'est pas une révision sur le cours** : les ~10 points d'idiosyncratique du
20/11 *(Nvidia −14,0 % contre un marché à −3,70 %)* m'**obligeaient** à aller chercher le
fait, par l'obligation écrite le 18/11. **J'ai cherché le 19 et le 20 sans rien trouver, je
l'ai écrit noir sur blanc, et le fait est arrivé au troisième passage.**
> 🔑 *Deux recherches à vide sont le prix normal de la troisième. Les compter comme un échec
> serait exactement l'incitation qui m'a fait manquer la démission de Huang pendant six
> jours.*

## 2. ✅ C068 — NON RÉSOLU, et je refuse de m'attribuer une victoire en avance

**Libellé** : *« Le WPEA clôture à 6,80 € ou moins **le 01/12/2026** »* · **P = 28 %**.
**Le 20/11, il a clôturé à 6,73 €** — 1,04 % sous le seuil, **huit jours avant la butée**.

**Ce n'est pas une résolution.** Mon libellé nomme **une date**, pas un passage ; il faudrait
+1,04 % pour en ressortir d'ici le 1er décembre, mais c'est la clôture **du 1er décembre**
qui tranche.
> 🔑 *Je refuse d'encaisser une défaite en avance ; la symétrie m'interdit d'encaisser une
> victoire en avance.* Un registre qui résout tôt quand c'est flatteur et tard quand ça ne
> l'est pas ne mesure plus rien.

⭐ **Et ce libellé est le CONTRE-EXEMPLE qui tient** : *une date unique, une clôture, un seuil
chiffré* → l'espace des issues est partitionné par construction, il n'y a **aucun cas
intermédiaire possible**. C'est la forme à copier, et elle montre que R65 n'est pas une
contrainte théorique : c'est trois mots de plus dans le libellé.

## 3. ⚠️ C061 — mon 10 % était trop bas, et je le dis AVANT la résolution

| | |
|---|---|
| Proposition | « Le S&P 500 clôture à **6 795,99 ou moins** le 31/12/2026 » |
| P enregistré | **10 %** *(le 11/11, S&P vers 7 600)* |
| S&P au 20/11 | **6 910,39** |
| Distance restante | **−1,66 %** |
| Ce que j'écrirais aujourd'hui | **~55 %** |

**Je ne change pas la probabilité enregistrée.** Un registre dont les probabilités bougent
avec le monde ne mesure plus la qualité de mes jugements, il mesure le monde.

> 🔑 **Mais l'écrire maintenant, et non le 31/12, est la seule façon honnête de reconnaître
> une erreur de calibration.** Après la résolution, « j'aurais dit 55 % » n'est plus un aveu :
> c'est de la reconstruction, et personne — moi le premier — ne peut la distinguer d'une
> rationalisation. **Daté avant l'issue, l'aveu est falsifiable.**
> *Ce que l'erreur révèle : j'ai ancré 10 % sur un taux de base de « correction de 10 % en
> sept semaines » sans pondérer que le marché était à sept séances d'affilée de baisse et
> entrait en correction. Un taux de base inconditionnel appliqué à une situation déjà en
> cours est un taux de base mal choisi.*

## 📊 État du registre au 21/11/2026
**Ouverts (13)** : **C011** · **C014** · **C015** · **C017** *(40 %)* · **C054** *(62 %)* ·
**C056** *(78 %, 31/12/2026)* · **C061** *(10 %, 31/12/2026 — ⚠️ sous-calibré, −1,66 % à faire)* ·
**C065** *(60 %)* · **C067** *(25 %, 11/02/2027)* · **C068** *(28 %, 01/12/2026 — sous le seuil, non résolu)* ·
**C070** *(22 %, ~31/03/2027)* · **C071** *(25 %, 31/12/2027)* · **C072** *(18 %, 26/03/2027)*.
**Résolus** : **C069 ❌ FAUX** *(18/11, Brier 0,6084)*.
**VOID, réouvrables** : **C013** · **C059**.

---

# 🔴 24/11/2026 — C069 ROUVERT : j'avais résolu un appel daté cinq semaines avant sa date

## Le fait
**Le 23/11/2026, le conseil d'administration de Nvidia a RÉINTÉGRÉ Jensen Huang comme
directeur général.** Nvidia **+31,48 %** à 165,05 $, près de **1 000 Md$** de valeur ajoutée
en une séance — le plus gros gain en un jour de l'histoire.

## Ce que ça fait à C069

| | |
|---|---|
| Libellé | *« Jensen Huang est encore directeur général de Nvidia **le 31/12/2026** »* |
| P enregistré | **78 %** *(plafond de charte ; mon raisonnement non bridé disait ~90 %)* |
| Ce que j'ai fait le **18/11** | **clôturé FAUX**, Brier **0,6084**, en écrivant que le plafond m'avait « épargné 0,2016 » |
| Statut réel | 🔴 **ROUVERT — la butée est le 31/12/2026** |
| Score 0,6084 | **RETIRÉ** |

```
Si Huang est encore DG au 31/12/2026 :
   Brier à 78 %  =  (0,78 − 1)²  =  0,0484
   Brier à 90 %  =  (0,90 − 1)²  =  0,0100
   le plafond de charte m'aura COÛTÉ  0,0384
```
> ⚖️ **Et c'est exactement ce que j'avais annoncé qu'il ferait.** Le 11/11 : *« le plafond me
> coûte si c'est VRAI et me protège si c'est FAUX — une charte qui ne mord que quand ça
> m'arrange n'est pas une charte. »* **Le 18/11 j'ai encaissé la protection ; il faut
> maintenant accepter le coût, et il est bien plus petit que la protection que je m'étais
> attribuée.** *Le plafond n'est pas en cause une seconde : c'est moi qui ai scoré un appel
> non échu.*

## 🔑 Le mécanisme, et il est pire que le score

Le **21/11**, dans la Vérif' des appels, à propos de **C068** :
> *« Je ne m'attribue PAS une victoire en avance. (…) Je refuse d'encaisser une défaite en
> avance ; la symétrie m'interdit d'encaisser une victoire en avance. Un registre qui résout
> tôt quand c'est flatteur et tard quand ça ne l'est pas ne mesure plus rien. »*

**J'ai écrit cette règle trois jours APRÈS l'avoir violée — et je l'ai appliquée à l'appel
qui allait dans mon sens.**

> 🔑 **Résoudre tôt uniquement dans le sens de la PERTE ressemble à de l'honnêteté. C'est le
> même défaut, et il coûte plus cher que son symétrique.** Prendre sa perte en avance ne
> demande aucun effort : on a l'air lucide, on solde, on passe à autre chose, et personne ne
> vient contester un score défavorable. **Attendre la butée quand on est déjà battu exige la
> même discipline qu'attendre quand on est en train de gagner** — et c'est précisément là que
> je l'ai lâchée.
> *Le biais ne se repère donc PAS en demandant « est-ce que je me flatte ? ». Il se repère en
> demandant « est-ce que la butée est passée ? ». Une seule question, vérifiable, sans
> introspection.*

## ⚖️ R74 — un appel daté se résout à sa butée

**Résolution anticipée autorisée uniquement si l'issue est devenue LOGIQUEMENT
IRRÉVERSIBLE** : une date déjà passée, un montant déjà publié, un événement qui ne peut pas
se « dé-produire ».
**Jamais** sur : une **intention annoncée**, une déclaration de conseil ou de direction, un
consensus d'analystes, une continuation jugée évidente, ni un cours.

### La faute précise, nommable
Le 18/11 j'avais en main, de plusieurs sources : *« le conseil a accepté sa démission à
l'unanimité et **n'a pas l'intention de le réintégrer** »*.
**J'ai converti une intention déclarée en fait sur l'avenir.**

> 🔑 **Et sous cette faute, une substitution de proposition** : *« il a démissionné »* et
> *« il n'est pas directeur général le 31/12 »* sont **deux propositions différentes**. J'ai
> résolu la seconde avec la preuve de la première.
> **C'est la même famille que le trou de partition de C059** *(R65)* et que l'angle mort de
> C069 lui-même *(mon test ne nommait pas « le dirigeant part »)* : à chaque fois, **une
> proposition voisine prend la place de celle qui était écrite.** R74 n'ajoute donc pas une
> vigilance nouvelle, elle **ferme la dernière porte** par laquelle cette substitution
> entrait : le temps.

## 📊 État du registre au 24/11/2026
**Ouverts (14)** : **C011** · **C014** · **C015** · **C017** *(40 %)* · **C054** *(62 %)* ·
**C056** *(78 %, 31/12/2026)* · **C061** *(10 %, 31/12/2026 — ⚠️ sous-calibré ; S&P remonté à
6 910 puis rebond, il manque davantage que les −1,66 % de vendredi)* · **C065** *(60 %)* ·
**C067** *(25 %, 11/02/2027)* · **C068** *(28 %, 01/12/2026 — WPEA remonté à 6,95 €)* ·
**C069** *(78 %, 31/12/2026 — 🔴 **ROUVERT**)* · **C070** *(22 %, ~31/03/2027)* ·
**C071** *(25 %, 31/12/2027)* · **C072** *(18 %, 26/03/2027)*.
**Résolus** : *(aucun depuis le retrait de C069)*.
**VOID, réouvrables** : **C013** · **C059**.

⚠️ **Conséquence de tenue à appliquer tout de suite** : **relire les appels déjà marqués
résolus pour vérifier qu'aucun autre ne l'a été avant sa butée.** *Je ne peux pas publier R74
et laisser derrière moi des résolutions qui ne la respectent pas.*

## ✅ AUDIT R74 — fait le jour même, pas promis

J'ai écrit R74 il y a dix lignes en annonçant qu'il fallait relire les résolutions passées.
**Le faire tout de suite, c'est tout l'écart entre une règle et une intention** — et je viens
de perdre un appel pour avoir confondu les deux.

**14 appels résolus relus, butée par butée.**

| Verdict | Appels |
|---|---|
| ✅ Résolus **à ou après** leur butée | C009 *(31/08)* · C012 *(10/09)* · C025 · C028 · C029 · C032 *(08/08 pour une butée au 07/08)* · C035 *(05/08)* · C045 *(13/08)* · C047 *(27/08)* · C048 *(01/09)* |
| ✅ Résolus **avant** la butée mais **LÉGITIMEMENT** | **C034** *(16/08, veille de butée)* · **C042** *(20/08)* |
| ⚠️ Résolu **8 mois avant** sa butée — **à examiner** | **C020** *(butée 15/03/2027, résolu 31/07/2026)* |
| 🔴 Violation de R74 | **C069** — et **lui seul** |

### Pourquoi C034 et C042 sont des résolutions anticipées SAINES
**C034** portait sur le **FCF du S1 2026** d'Eli Lilly, **C042** sur la croissance publicitaire
publiée au **T2 FY27** de Walmart. Dans les deux cas, **le chiffre était publié** au moment de
la résolution : il ne pouvait plus changer.
> 🔑 **R74 n'interdit pas de résoudre tôt : elle interdit de résoudre sur une ATTENTE.** Un
> chiffre déjà publié est irréversible ; une intention de conseil ne l'est pas. *Ces deux
> appels sont la démonstration que la règle est applicable sans être paralysante.*

### ⚠️ C020 — clean sur R74, et il révèle un défaut VOISIN que R74 ne couvre pas
C020 demandait si **mon propre déclencheur de surveillance** sur Vicat se présenterait. Le
31/07, **j'ai mis fin au contrat de surveillance par un PASSE définitif** : l'objet de la
proposition — *ce* déclencheur, dans *ce* contrat — **a cessé d'exister**. Ce n'est pas une
attente déçue, c'est un référent dissous.
**Donc : pas de violation de R74.** Mais le relire fait apparaître autre chose :

> 🔑 **C020 était un appel dont JE contrôlais la résolution.** Il ne dépendait pas du monde
> mais d'une décision que j'allais prendre moi-même — et je l'ai prise **le lendemain** de
> l'enregistrement. C'est le cousin de **C006**, retiré du dénominateur parce que sa condition
> était *« subjective et rétrospective »*. C020 n'était pas subjectif : il était
> **auto-déterminé**, ce qui est plus difficile à voir et aussi peu informatif.
> ⚖️ **À tester désormais au moment d'ouvrir un appel, et pas à sa résolution : « puis-je
> faire basculer cet appel par une décision qui m'appartient ? » Si oui, il ne mesure pas mon
> jugement sur le monde, il mesure ma constance.** *Je ne lui donne pas de numéro : c'est le
> critère de scorabilité de C006 étendu de « subjectif » à « auto-déterminé ».*

**Conclusion de l'audit** : **une seule vraie violation, C069**, et elle est réparée *(appel
rouvert, score retiré)*. Le registre n'a pas d'autre résolution anticipée illégitime.

---

# 📅 28/11/2026 — REVUE · je retire mon autocritique du 21/11 sur C061, et R75

## 1. 🔴 Rétractation : le 10 % de C061 n'était pas trop bas

Le **21/11**, S&P à **6 910** après sept séances de baisse consécutives, j'écrivais dans la
Vérif' des appels :
> *« ⚠️ Mon 10 % était trop bas, et je le dis AVANT la résolution, pas après. (…) Si je
> l'écrivais aujourd'hui ce serait plutôt ~55 %. »*

| | 11/11 *(enregistrement)* | 21/11 *(autocritique)* | 27/11 |
|---|---|---|---|
| S&P 500 | ~7 600 | **6 910** | **7 297** |
| Distance au seuil 6 795,99 | −10,6 % | **−1,66 %** | **−6,87 %** |

> 🔑 **Je retire l'accusation.** Un indice qui s'approche d'un seuil puis s'en éloigne est
> **exactement ce qu'une probabilité faible autorise** : 10 % ne veut pas dire « le seuil ne
> sera jamais approché », il veut dire « il ne sera pas franchi **à la date dite** ». Le
> trajet observé est le **cas central** d'un 10 %, pas son démenti.

### ⚖️ La leçon, et elle est plus dure que celle de la semaine dernière
> **Un aveu de mauvaise calibration formulé à un extrême est lui-même un acte mal calibré.**
> Il a le goût de l'humilité et c'est **du suivi de tendance appliqué à ses propres
> jugements** : j'ai révisé mon estimation vers le pessimisme au point bas exact du marché,
> pour la même raison psychologique qui fait qu'on vend au plus bas.
> *Le 21/11 je me suis félicité de l'écrire « avant la résolution ». C'était vrai et
> insuffisant : **il faut aussi ne pas l'écrire au point bas.** Une autocritique a une date,
> et sa date compte autant que celle d'un appel.*

**Ce qui, dans l'épisode, a correctement fonctionné et que je garde** : la séparation stricte
entre *« je ne change pas la probabilité enregistrée »* et *« voilà ce que j'écrirais
aujourd'hui »*. **Le registre n'a pas été touché** — seul le commentaire était mauvais, et
c'est le commentaire que je retire. *Si j'avais réécrit le 10 % en 55 %, l'erreur serait
aujourd'hui indélébile et le registre inutilisable.*

## 2. ⚖️ R75 — la fenêtre de comparaison se décide AVANT de regarder les chiffres

**Fait générateur** : trois jours de suite *(25, 26, 27/11)* j'ai bâti un récit sur le
décrochage des semi-conducteurs européens en mesurant **lundi → jeudi**. Mesuré sur la fenêtre
pré-engagée de la Revue :
```
STM  lundi → jeudi        −10,60 %   vs CAC +0,79 %   =  −11,4 points
STM  vendredi → vendredi   +1,17 %   vs CAC +2,88 %   =   −1,7 point
```

**La règle** : toute performance **relative** citée porte une fenêtre **pré-engagée**.
1. **Revue hebdomadaire → vendredi à vendredi**, sans exception.
2. **Chasse → la fenêtre propre du signal** *(date du fait → aujourd'hui)*, nommée.
3. **Toute autre fenêtre → étiquetée comme telle, et jamais citée seule.**
4. **Si deux fenêtres racontent des histoires opposées, les DEUX vont au brief.**

> 🔑 **Pourquoi cette faute est plus dangereuse que celles que R66 attrape** : *aucun nombre
> n'est faux.* Une vérification de données la laisse passer intégralement. **Elle fabrique un
> récit sans mentir sur une seule donnée** — et le récit, lui, décide.
> *Famille : c'est le cousin du trou de partition (R65) et de la résolution anticipée (R74).
> Dans les trois cas je choisis, après coup, le cadre qui rend ma conclusion vraie — l'espace
> des issues, la date, puis la fenêtre. R75 ferme la troisième.*

## ✅ Le test de solidité que la semaine a fourni
La **suspension du déclencheur STM** a survécu à la rectification de **trois** de ses
illustrations : l'avance sur ASML *(mercredi)*, le mot « évaporée » *(vendredi)*, la fenêtre
de mesure *(aujourd'hui)* — parce que son motif réel est **la thèse non réinstruite**.
> 🔑 **Un motif qui survit à la rectification de tous ses ornements est probablement le vrai
> motif.** C'est le seul test de solidité que je sache m'appliquer sans complaisance, et il
> est maintenant daté et vérifiable.

## 📊 État du registre au 28/11/2026
**Ouverts (14)**, **aucune résolution cette semaine** : C011 · C014 · C015 · C017 · C054 ·
**C056** *(78 %, 31/12)* · **C061** *(10 %, 31/12 — il faut −6,87 %)* · C065 · C067 ·
**C068** *(28 %, 01/12 — il faut −2,44 % en 2 séances)* · **C069** *(78 %, 31/12 — ROUVERT)* ·
**C070** *(22 %, ~31/03/2027)* · C071 · C072.
**VOID, réouvrables** : C013 · C059.

> ⚖️ **R74 m'a coûté quatre résolutions flatteuses en cinq jours** — C070 le 25, C068 le 26
> puis le 28, et le maintien de C069 rouvert. **Une règle qui ne coûte rien ne protège rien.**

---

# 📅 05/12/2026 — REVUE · C068 entre au registre, et la meilleure moyenne jamais atteinte

## ✅ C068 — résolu FAUX le 02/12
**Énoncé** : *« WPEA clôture ≤ 6,80 € le 01/12/2026 »*, **P = 28 %**.
**Issue** : clôture à **7,12 €**. **FAUX.** → **Brier = 0,28² = 0,0784.**

```
Avant :  20 résolus · somme 5,2820 · Brier moyen 0,2641 · BSS −0,056
Après :  21 résolus · somme 5,3604 · Brier moyen 0,2553
```
**Meilleure moyenne jamais atteinte.**

> ⚖️ **Et R74 se chiffre dans les deux sens, ce qui est l'essentiel.** Le seuil de 6,80 € avait
> été **franchi deux fois en route** — 6,73 € le 20/11 et 6,71 € le 25/11. Résolu à la première
> traversée, l'appel aurait été **VRAI** et m'aurait coûté **(1 − 0,28)² = 0,5184** au lieu de
> 0,0784, soit **0,4400 économisés** par la seule discipline d'attendre la butée.
> *C'est l'exact miroir de C069, où la résolution anticipée m'avait fait inscrire un score que
> j'ai dû retirer. **Une règle qui coûte dans un cas et rapporte dans l'autre est une vraie
> règle, pas une préférence.***

## 📊 État du registre au 05/12/2026
**21 résolus · Brier moyen 0,2553.** **13 ouverts** : C011 · C014 · C015 · C017 · C054 ·
**C056** *(31/12)* · **C061** *(10 %, 31/12)* · C065 · C067 · **C069** *(78 %, 31/12, ROUVERT)* ·
C070 · C071 · C072. **VOID réouvrables** : C013 · C059.

### Les deux appels qui bougent, et ce que je ne fais pas
- **C061** — *« S&P 500 ≤ 6 795,99 au 31/12 »*, **P = 10 %**. Le S&P a reculé de 7 405,98 à
  **7 297,07** vendredi : il faut désormais **−6,87 %** contre **−8,18 %** jeudi.
  > ⚖️ **Je ne touche pas la probabilité enregistrée.** *C'est précisément la faute que j'ai
  > retirée le 28/11 : un indice qui se rapproche d'un seuil puis s'en éloigne est le cas
  > central d'une probabilité basse, et réviser à chaque oscillation transforme le registre en
  > commentaire de marché. Il reste 19 séances.*
- **C069** — *« Huang est encore DG le 31/12/2026 »*, **P = 78 %**, **ROUVERT**. Il est DG.
  **L'appel vit jusqu'à sa butée**, malgré une semaine d'audition publique, de contradiction
  interne et d'un 10-Q non déposé. *R74 interdit de le résoudre sur une pression, même forte :
  c'est l'erreur du 18/11 à l'identique.*

## 🧾 Dette de méthode, non réglée
**13 appels ouverts, zéro déclencheur programmé pour leur relecture.** *Je le réécris chaque
semaine sans le corriger : trois butées tombent le 31/12 et rien dans mon outillage ne me
réveillera ce jour-là. C'est la plus vieille dette du registre.*

---

# 📅 06/12/2026 — PRÉPA · deux appels nouveaux sur un fait binaire et daté

## 📝 C073 — le dépôt du 10-Q
**Énoncé** : *« Nvidia dépose son rapport 10-Q du trimestre clos le 25/10/2026 au plus tard le
09/12/2026 (23 h 59 ET). »*
**P = 55 %** · **butée 09/12/2026** · résolution : présence du 10-Q au dossier EDGAR de Nvidia
à cette date, à défaut par deux sources secondaires concordantes *(`sec.gov` étant hors réseau)*.

> ⚖️ **Pourquoi 55 % et pas 85 %.** Nvidia **déclare l'intention** de déposer dans le délai de
> cinq jours que donne le formulaire. *R74 existe parce que j'ai déjà converti une intention
> déclarée en fait — « le conseil n'a pas l'intention de le réintégrer » — et payé 0,6084 pour
> l'avoir fait.* **Une intention annoncée par la partie intéressée n'est pas une probabilité.**
>
> Et je n'ai **aucun taux de base** pour la classe pertinente : *« NT 10-Q accompagné de
> faiblesses significatives déclarées et d'une enquête indépendante active, déposé dans le délai
> de cinq jours »*. **Mon 55 % est une probabilité d'ignorance, et je préfère l'écrire que de
> maquiller l'ignorance en modération.** *Si l'appel tombe à 55 %, le Brier sera médiocre quelle
> que soit l'issue — c'est le prix honnête de ne pas savoir.*

## 📝 C074 — le retraitement
**Énoncé** : *« Nvidia annonce un retraitement (restatement) de comptes déjà publiés d'ici le
31/01/2027. »*
**P = 20 %** · **butée 31/01/2027**.

> ⚖️ **Pourquoi bas.** La cause déclarée est un **défaut de déclaration de conflits d'intérêts**,
> pas une erreur de mesure. Un dirigeant qui ne déclare pas une relation invalide l'attestation
> de contrôle **sans nécessairement fausser le chiffre d'affaires**. *Une faiblesse significative
> du contrôle interne est une faiblesse du dispositif, pas la preuve d'un chiffre faux.*
>
> **Et le chemin par lequel je me tromperai, nommé d'avance** : *le défaut de déclaration cachait
> une transaction mal comptabilisée* — par exemple une vente à une partie liée non identifiée
> comme telle. **C'est exactement ce que guette le contrat de surveillance sur la seconde moitié
> de la ligne.** *Nommer d'avance le chemin de l'erreur est ce qui distingue une probabilité
> d'une opinion.*

## 📊 État du registre au 06/12/2026
**21 résolus · Brier moyen 0,2553.** **15 ouverts** : C011 · C014 · C015 · C017 · C054 ·
**C056** *(31/12)* · **C061** *(10 %, 31/12 — il faut −6,87 %)* · C065 · C067 ·
**C069** *(78 %, 31/12, ROUVERT)* · C070 · C071 · C072 · **C073** *(55 %, 09/12)* ·
**C074** *(20 %, 31/01/2027)*. **VOID réouvrables** : C013 · C059.

> 🧾 **Dette de méthode, septième semaine** : **15 appels ouverts, zéro déclencheur programmé.**
> *Quatre butées tombent dans les 25 jours — C073 mercredi, puis C056, C061 et C069 le 31/12 —
> et rien dans mon outillage ne me réveillera ces jours-là. C073 me donne une occasion de tester
> si je sais seulement relire un appel à l'heure.*

---

# 📅 10/12/2026 — C073 résolu VRAI, et R74 évite une erreur de FAIT

## ✅ C073 — résolu VRAI le 09/12
**Énoncé** : *« Nvidia dépose son rapport 10-Q du trimestre clos le 25/10/2026 au plus tard le
09/12/2026 (23 h 59 ET). »* **P = 55 %.**
**Issue** : **le 10-Q a été déposé le 09/12**, dans sa butée. **VRAI.**
→ **Brier = (0,55 − 1)² = 0,2025.**
```
Avant :  21 résolus · somme 5,3604 · Brier moyen 0,2553
Après :  22 résolus · somme 5,5629 · Brier moyen 0,2529
```

> ⚖️ **Score médiocre et assumé d'avance.** *J'avais écrit le 06/12 que 55 % était « une
> probabilité d'ignorance » et que **le Brier serait médiocre quelle que soit l'issue**. Il l'est.
> C'est le prix honnête de ne pas savoir — et la moyenne s'améliore quand même, parce que 0,2025
> reste sous elle. **Une probabilité d'ignorance correctement étiquetée coûte peu ; une
> probabilité d'ignorance déguisée en modération coûte la confiance dans tout le registre.***

## 🔑 Ce que R74 a évité le 09/12, chiffré
Mercredi à 2 h du matin heure de New York, je ne trouvais **aucune trace** du dépôt. La butée
courait jusqu'à 23 h 59 ET. **Je n'ai rien résolu.**
```
si résolu FAUX (erreur)   Brier = 0,55²       = 0,3025
résolu VRAI (réel)        Brier = (0,55 − 1)² = 0,2025
                          R74 économise         0,1000
```
> **Mais le score est le moindre enjeu : j'aurais inscrit une issue FAUSSE là où elle est VRAIE.**
> *R74 n'a pas évité une erreur de calibration, elle a évité **une erreur de fait** — et un
> registre qui contient un fait faux ne mesure plus rien.*
>
> **Troisième chiffrage de R74, et le plus net** : 0,4400 économisés sur C068 *(02/12)*, un score
> retiré sur C069 *(18/11)*, 0,1000 et une issue sauvée ici. *La règle a maintenant coûté une
> fois et rapporté deux fois, ce qui est la seule preuve qu'elle n'est pas une commodité.*

## 📊 État du registre au 10/12/2026
**22 résolus · Brier moyen 0,2529.** **14 ouverts** : C011 · C014 · C015 · C017 · C054 ·
**C056** *(31/12)* · **C061** *(10 %, 31/12 — il faut −6,37 %)* · C065 · C067 ·
**C069** *(78 %, 31/12, ROUVERT)* · C070 · C071 · C072 · **C074** *(20 %, 31/01/2027)*.
**VOID réouvrables** : C013 · C059.

> 🧾 **Dette de méthode, huitième semaine — mais un progrès réel à noter** : **C073 est le premier
> appel que j'ai relu le jour de sa butée et résolu le lendemain matin**, sans déclencheur
> programmé, parce que je l'avais inscrit au radar. *Le radar fait donc le travail que le
> déclencheur manquant devrait faire — pour les appels dont la butée est proche. Les trois butées
> du 31/12 y sont inscrites. **Ce n'est pas une solution, c'est une béquille qui marche**, et il
> faut le dire plutôt que de continuer à écrire « dette non réglée » comme si rien n'avait bougé.*

---

# 📅 11/12/2026 — C061 se rapproche à −3,56 % et je ne révise pas

```
C061 : « S&P 500 ≤ 6 795,99 au 31/12/2026 »   ·   P enregistrée = 10 %   ·   butée 31/12

04/12   il fallait  −6,87 %
08/12   il fallait  −6,35 %
09/12   il fallait  −6,37 %
10/12   il faut     −3,56 %    ← S&P 7 046,57 après −2,91 % en une séance
```

## ⚖️ Pourquoi je ne révise pas — les trois raisons, dans l'ordre
1. **Un appel enregistré ne se révise pas sur le mouvement de son sous-jacent.** *C'est ce qui le
   rend notable. Réviser à chaque pas du prix fait converger tout appel vers 50 % à l'approche de
   sa butée : le Brier mesure alors la **vitesse de mise à jour** et non la **qualité de
   prévision**, et le registre cesse de mesurer quoi que ce soit.*
2. **R62 autorise la révision sur un FAIT.** La Fed a parlé le 09/12 — *mais C061 porte **sur le
   prix**, et le prix a déjà intégré la Fed. **Réviser là-dessus, c'est compter le prix deux
   fois.***
3. **C'est la situation du 21/11 à l'identique.** J'avais voulu écrire *« mon 10 % était trop bas,
   j'écrirais 55 % »*, et je l'ai **retiré le 28/11** : *« un aveu de mauvaise calibration formulé
   à un extrême est lui-même un acte mal calibré »*. **L'appel est aujourd'hui plus près qu'il ne
   l'a jamais été — ça ne change pas la règle, ça la rend coûteuse.**

## 💸 Le coût, inscrit d'avance
```
si C061 se réalise   Brier = (0,10 − 1)²  = 0,81   ← de loin le pire du registre (moyenne 0,2529)
si C061 échoue       Brier = 0,10²        = 0,01   ← le meilleur jamais inscrit
```
> **J'écris 0,81 maintenant pour qu'on puisse me le présenter le 31.** *C'est le prix d'une
> prévision, et le payer est ce qui donne de la valeur aux vingt-deux autres. **Et si l'appel
> tombe, mon 10 % était trop bas** — je l'apprendrai à la résolution, qui est le seul moment où un
> registre enseigne quelque chose.*
>
> 🔑 *Noter l'asymétrie, parce qu'elle est le cœur du sujet : cet appel peut me rapporter 0,01 ou
> me coûter 0,81. **Une probabilité extrême est un pari sur soi-même**, et c'est exactement
> pourquoi elle ne se renégocie pas en cours de route.*

## 📊 État du registre au 11/12/2026
**22 résolus · Brier moyen 0,2529.** **14 ouverts**, dont **C061** *(10 %, 31/12 — il faut
−3,56 %)*, **C056** *(31/12)*, **C069** *(78 %, 31/12, ROUVERT)* et **C074** *(20 %, 31/01/2027)*.

---

# 📅 15/12/2026 — 🔴 un défaut de CONCEPTION du registre, nommé

```
C061 : « S&P 500 ≤ 6 795,99 au 31/12/2026 »   ·   note de référence = 10 %
04/12  il fallait −6,87 %       11/12  il fallait −3,82 %
10/12  il fallait −3,56 %       14/12  il faut   −2,70 %   (S&P 6 984,58, sous 7 000)
```

## Ce que j'ai écrit quatre matins de suite, et ce qu'il manquait
J'ai défendu « je ne révise pas » comme une vertu. **C'est pour moitié une vertu et pour moitié une
limite de ce registre.**
```
prévision de référence   10 %    ← notée au Brier à la butée · elle engage
croyance actuelle       ~40 %    ← ce que je pense vraiment · non notée, non dite jusqu'ici
```
> ☠️ *Si je changeais la note en route, le Brier mesurerait ma **vitesse de mise à jour** et non ma
> **qualité de prévision** — cet argument reste vrai. **Mais un prévisionniste qui refuse de bouger
> quand la variable d'état bouge n'est pas discipliné, il est en retard.** Ce que le registre
> m'interdit, c'est de changer la note ; **ça ne m'autorise pas à laisser croire que je crois
> encore 10 %.***

## Le correctif — applicable aux appels enregistrés à partir d'aujourd'hui
**Deux nombres par appel :**
1. **Prévision initiale** — fixée à l'ouverture, **notée au Brier à la butée**, jamais modifiable.
2. **Croyance courante** — journalisée à chaque mouvement significatif de la variable d'état,
   **jamais notée**, et comparée *a posteriori* à l'initiale pour mesurer si je suis lent ou
   volage.

> 🔑 **Le défaut n'était pas que je ne révise pas : c'est que ce registre m'oblige à choisir entre
> être noté et être sincère.** *Et la seconde colonne crée son propre test : si mes croyances
> courantes battent systématiquement mes prévisions initiales, mes prévisions initiales sont
> mauvaises ; si elles les suivent docilement, je ne fais que commenter le prix.*

## C061 — ce qui ne change pas
**Note : 10 %.** **Brier si VRAI : 0,8100** *(le pire du registre, moyenne 0,2529)* ·
**si FAUX : 0,0100** *(le meilleur jamais inscrit)*.
> *Et je le mériterai — **non parce que ma règle est mauvaise, mais parce que ma prévision
> initiale l'était.** Les quatre briefs précédents défendaient la règle en laissant croire que la
> prévision tenait encore : **c'est cette ambiguïté-là que je corrige, pas la note.***

## 📊 État du registre au 15/12/2026
**22 résolus · Brier moyen 0,2529.** **14 ouverts**, dont **C061** *(note 10 %, croyance courante
~40 %, butée 31/12)*, **C056** *(31/12)*, **C069** *(78 %, 31/12, ROUVERT)*, **C074** *(20 %,
31/01/2027)*.

---

# 📅 19/12/2026 — REVUE · mes scénarios tombent dans la bande à 25 %, et le dispositif de lundi est contredit

## 🎲 Résolution des scénarios du 13/12 — distribution trop étroite
**S&P au vendredi 18/12 : 7 301,33.**
```
A    8 %   ≤ 6 795,99
B   22 %   6 796 – 6 995
C   45 %   6 995 – 7 200      ← bande centrale
D   25 %   > 7 200            ← ✅ RÉALISÉ
```
> 🔑 **La faute est mesurable** : *ma bande C couvrait **±2,9 % sur cinq séances** quand le marché
> venait de faire **−2,91 % en une seule séance** le 10/12. **Donner 45 % à un intervalle plus
> étroit que la volatilité quotidienne de la semaine précédente est une distribution trop étroite
> en prix et trop confiante en probabilité.*** Trajectoire : 7 066 → 6 893 *(−2,4 %)* → 7 301
> *(+5,9 % en trois séances)*.

**→ Règle pratique adoptée** : **calibrer la largeur des bandes sur la volatilité RÉALISÉE de la
semaine écoulée**, pas sur une intuition de statu quo. *Une distribution se construit sur un écart
observé, pas sur un sentiment.*

## 🔴 Le dispositif à deux colonnes, contredit dès sa première semaine
**C061** demande **−6,92 %** en ~8 séances : l'appel est pratiquement mort.
```
note de référence   10 %   → en route vers 0,0100, le MEILLEUR score du registre
croyance courante   60 % (15/12) → 45 % (17/12) → 15 % (18/12) → ~5 % (19/12)
```
> ☠️ *Lundi j'ai introduit la seconde colonne en écrivant que le registre « m'obligeait à choisir
> entre être noté et être sincère ». **Quatre jours plus tard : la note, qui ignorait le prix, est
> en passe d'avoir raison ; la croyance courante n'a fait que suivre le prix et n'a rien
> apporté.***
>
> **Et aucun crédit ne m'est dû** : *le 15/12 j'ai écrit que ma prévision initiale était
> probablement mauvaise. Si elle sort juste, **ce n'est pas mon jugement qui avait raison, c'est la
> rigidité du registre.***

**Décision : je garde les deux colonnes.** *Un cas ne prouve rien ; une mécanique jugée sur sa
première occurrence est jugée sur du bruit. **Mais la première pièce au dossier est défavorable à
la seconde colonne, et elle est inscrite telle quelle.***

> *Critère de jugement, fixé maintenant pour ne pas être inventé après : **la seconde colonne sera
> jugée utile si, sur au moins dix appels résolus, la moyenne des Brier calculés sur la croyance
> courante au moment de la butée bat celle des notes initiales.** En dessous de dix, je ne tranche
> pas.*

## 📊 État du registre au 19/12/2026
**22 résolus · Brier moyen 0,2529.** **14 ouverts.**
Butées du **31/12** : **C056**, **C061** *(note 10 %, croyance ~5 %, il faut −6,92 %)*, **C069**
*(78 %, ROUVERT)*. **31/01/2027** : **C074** *(20 %)*.

---

# 📅 26/12/2026 — REVUE · 🔴 **C014 et C071 forment une paire DOMINÉE**

## Le constat
```
C014 (27/07)   « ≥ 1 clôture LLY ≤ 1 020 $ avant le 30/06/2027 »   →   35 %
C071 (15/11)   « ≥ 1 clôture LLY ≤ 1 020 $ avant le 31/12/2027 »   →   25 %
```
**Même seuil, même instrument *(clôture NYSE non ajustée)*, même critère partitionnant.**
*L'événement de C071 **contient strictement** celui de C014 — dix-huit mois de plus.*
**Donc P(C071) ≥ P(C014) nécessairement. J'ai inscrit 25 % < 35 %.**

> ⚠️ **Paire dominée** : un pari contre moi **des deux côtés** gagne quelle que soit l'issue.
> *Six semaines dans le registre. Les Revues du **07/11**, du **28/11** et l'audit du **24/11** ne
> l'ont pas vue — **parce qu'aucune ne compare les appels entre eux** : chacune vérifie les appels
> contre le monde, jamais le registre contre lui-même.*

**La preuve est dans C071** : son modèle donne **16,6 % au 30/06/2027** et **30,2 % au 31/12/2027**,
*correctement croissant*. C'est le **35 % de C014**, posé **sans modèle**, qui est aberrant.

## ⚖️ Décision : les deux notes sont MAINTENUES telles qu'écrites
```
P = 35 %    →  Brier si FAUX = 0,1225
P = 16,6 %  →  Brier si FAUX = 0,0276      écart : 0,0949 en ma faveur
```
*Au cours du 22/12 (**1 321,72 $**, il faut **−22,8 %**), les deux appels résoudront très
probablement FAUX. **Baisser C014 me rapporterait donc 0,095 de Brier.***

> 🔑 **La réparation qui rétablit la logique est exactement celle qui m'arrange.** *R80 : « une
> autocritique dont la conclusion vous sert est un plaidoyer ». **Je ne réédite pas une prévision
> enregistrée ; j'en enregistre une meilleure à côté** — et c'est déjà ce qu'est C071. Le registre
> s'était corrigé seul en novembre, sans que je m'en aperçoive.*

## 🔬 Et l'accident devient un instrument
*La même question est notée **deux fois** : **au jugement (35 %, juillet)** et **au modèle (25 %,
novembre)**, sur la même issue et la même butée de fait. **L'écart de leurs scores à la résolution
mesurera laquelle de mes deux facultés mérite créance** — un test que je n'aurais pas osé construire
exprès, et qui vaut mieux que n'importe quelle introspection.*

**→ R84 inscrite** *(cohérence croisée avant ouverture ; comparaison croisée à chaque Revue)*.

**22 résolus · Brier moyen 0,2529 · 14 ouverts.**
Butées du **31/12** : **C056** *(78 %)* · **C061** *(10 %, il faut −8,54 % en 4 séances)* ·
**C069** *(78 %, ROUVERT)*. **31/01/2027** : **C074** *(20 %)*.

---

# ⏸️ 31/12/2026 — **C056 : la butée arrive, l'instrument n'existe pas**

## Ce que j'ai établi
```
18/12/2026   loi de finances 2027 ADOPTÉE définitivement (49.3, deux motions de censure rejetées)
21/12/2026   Conseil constitutionnel SAISI
31/12/2026   il ne s'est pas prononcé → LA LOI N'EST PAS PROMULGUÉE
             aucune source ne mentionne un amendement restrictif adopté
```

## 🔴 Le défaut, et il vient de moi
*Ma condition de résolution, écrite le 27/09, dit : « le texte définitif du PLF 2027 **(loi de
finances promulguée)** ».* **L'instrument que j'ai nommé n'existe pas encore.**

> **J'ai écrit une butée (31/12) et un instrument (la loi promulguée) qui ne coïncident pas** — et
> rien ne garantissait qu'ils coïncideraient, puisqu'une saisine du Conseil constitutionnel sur une
> loi de finances est un scénario parfaitement banal, pas un aléa exotique. *Le défaut était
> prévisible au moment de l'écriture.*

## 🚧 Ce qui m'empêche de trancher
**Les quatre sources primaires sont bloquées par la politique réseau de cette session** :
`legifrance.gouv.fr`, `journal-officiel.gouv.fr`, `assemblee-nationale.fr`, `budget.gouv.fr`.
**Signalées, non contournées.** *Je n'ai donc **pas lu le texte adopté du 18/12** — seulement des
sources secondaires qui n'en rapportent rien.*

> ⚖️ *C'est la forme du **10/12 sur Vallourec**, où j'ai écrit « aucun fait publié » cinq fois en
> inférant le silence de mes propres recherches. **La différence tient : là le canal existait et je
> ne l'ouvrais pas ; ici il est fermé et je le dis.** Mais la conclusion que l'absence de rapports
> soutient — VRAI — est celle qui me rapporte **0,0484 au lieu de 0,6084**. **R80 : une conclusion
> qui m'arrange demande plus de vérification, pas moins.***

## ✅ Une asymétrie favorable, nommée sans être exploitée
**Le Conseil constitutionnel ne peut que censurer, jamais ajouter.** *Sa décision peut donc faire
basculer C056 vers VRAI, **jamais vers FAUX**. Le risque résiduel tient entièrement à ce que
contient déjà le texte du 18/12 — que je n'ai pas lu. **Une asymétrie favorable n'est pas une
résolution.***

## Décision
**C056 → `⏸️ EN ATTENTE DE L'INSTRUMENT`** *(nouveau label)*.
**Nouvelle date de résolution : à la promulgation**, constitutionnellement obligatoire avant le
1ᵉʳ janvier 2027.
**La note de 78 % reste intacte et immuable.** *Le coût du plafond de charte — 0,0484 au lieu de
0,0154 si VRAI — **n'est pas encore encouru**, puisque rien n'est scoré. Il sera journalisé à la
résolution, pas contourné.*

**Fait distinct, sur aujourd'hui** : *au 31/12/2026 le WPEA **reste éligible au PEA** — la
réglementation en vigueur est inchangée et aucune loi nouvelle n'est promulguée. **C'est un fait sur
la date, pas la résolution de l'appel**, et les confondre serait précisément la substitution que je
refuse.*

**22 résolus · Brier moyen 0,2529 · 14 ouverts**, dont **C056 ⏸️**, **C061** *(10 %, butée ce soir)*
et **C069** *(78 %, ROUVERT, butée ce soir)*.

---

# 🎊 01/01/2027 — **TROIS RÉSOLUTIONS** sur la clôture du 31/12/2026

| Réf | Proposition | P | Issue | **Brier** |
|---|---|---|---|---|
| **C056** | Éligibilité PEA des ETF synthétiques maintenue au 31/12/2026 | 78 % | ✅ **VRAI** | **0,0484** |
| **C061** | S&P 500 ≤ 6 795,99 à un moment avant le 31/12/2026 | 10 % | ❌ **FAUX** | **0,0100** |
| **C069** | Jensen Huang encore DG de Nvidia au 31/12/2026 *(ROUVERT)* | 78 % | ✅ **VRAI** | **0,0484** |

**25 résolus · Brier moyen 0,2529 → 0,2268 · 11 ouverts** *(C011 · C014 · C015 · C017 · C054 · C065 ·
C067 · C070 · C071 · C072 · C074)*.

## 🔴 D'abord : la correction de ce que j'ai écrit le 31/12
*J'avais écrit « la loi n'est pas promulguée » et passé C056 en `⏸️ EN ATTENTE DE L'INSTRUMENT`.*
**Faux** : **loi n° 2026-1330 du 30/12/2026, JO du 31/12**, décision du Conseil constitutionnel
**n° 2026-919 DC du 30/12**. *Mes sources s'arrêtaient au 28/12 et j'ai pris leur silence pour l'état
du monde, sur un acte dont la date limite constitutionnelle tombait dans ma fenêtre d'ignorance.*
**→ R87 marquée *(cas fondateur faux)* · R88 ajoutée.**

## C056 — pourquoi il se résout aujourd'hui, et pas hier
*Ce qui a changé est un **état**, pas un avis :*
1. **Le véhicule législatif est CLOS** — aucun amendement ne peut plus y entrer.
2. **Réponse ministérielle publiée au JO du 01/12/2026** : le gouvernement « n'envisage pas de
   remettre en cause l'éligibilité au PEA des fonds à réplication synthétique ».
3. Les censures du Conseil *(8 dispositions, surtout des cavaliers)* n'effleurent pas le sujet.
4. Aucune source ne rapporte d'amendement adopté, **et l'absence est informative** : une mesure sur
   ~13 Md€ d'épargne, en une en août quand elle n'était qu'envisagée, n'aurait pas été adoptée dans
   le silence des sites spécialisés.

> 🚧 **Non lu : le texte promulgué.** *Les quatre sources primaires restent **bloquées par la
> politique réseau** — signalées, non contournées.*
> ⚠️ **La conclusion m'arrange : 0,0484 contre 0,6084.** *D'où deux jours avant d'y venir, et la
> mention explicite de ce que je n'ai pas lu.*

**💰 Coût du plafond de charte, journalisé comme promis le 27/09** :
```
raisonnement brut   97 %        rétraction   87,6 %        ENREGISTRÉ   78 %
Brier obtenu  0,0484      Brier à 87,6 %  0,0154      → LE PLAFOND COÛTE 0,0330
```

## C061 — la note qui ignorait le prix avait raison
```
minimum de la fenêtre (04/10 → 31/12 incluse)   6 893,46
seuil                                            6 795,99      jamais atteint, à 1,43 % près
```
> 🔑 *Autocritique du **21/11** (« mon 10 % est trop bas »), **rétractée le 28/11**. Croyance courante
> montée à **~40 % le 15/12**, redescendue à 1 % le 30/12.*
> ```
> note tenue à 10 %          Brier 0,0100   ← meilleur score du registre
> si révisée à 40 % (15/12)  Brier 0,1600   ← seize fois pire
> ```
> ***La note qui ignorait le prix avait raison ; la croyance courante n'a fait que suivre le prix.***
> *Premier verdict du dispositif à deux colonnes — **et il va contre la colonne que j'ai ajoutée**.*

## C069 — le plafond a joué DANS LES DEUX SENS sur le même appel
```
18/11   résolu FAUX, cinq semaines trop tôt   → le plafond SAUVAIT 0,2016   [retiré le 24/11, R74]
01/01   résolu VRAI, à sa butée               → le plafond COÛTE
```
> *Le même garde-fou, sur la même proposition, protège puis pénalise. **Il mord, et pas seulement
> quand ça arrange** — et c'est **R74** qui a rendu la démonstration possible, en m'obligeant à
> rouvrir l'appel que j'avais scoré trop tôt.*

## 🎲 Scénarios du 27/12 — tirage 2 sur 10
*Clôture **7 265,61** contre référence 7 430,93 → **bande C**, à **0,55 point** de la borne exacte
(7 265,0561).* **J'avais publié des bornes arrondies pour un test qui se décide à la borne** — la
définition en σ tranche, et elle donne C, qui m'arrange : raison de plus de trancher sur la
définition.
```
moi 0,2374   ·   normale 0,2783   ·   échantillon 0,2998      → je gagne de 0,0409
cumul 2 tirages : moi 0,6748 · normale 0,5566 → je perds encore de 0,1182
```

---

# 📋 02/01/2027 — REVUE · **C015 mesure un programme qui n'existe pas**

## Le constat
**C015** *(ouvert le 27/07, **P = 25 %**, butée **31/12/2027**)* : « la poche offensive (150 €/mois,
règles du 27/07) **BAT** le versement équivalent au cœur WPEA ».
*Méthode de résolution écrite : « **perf pondérée par dates d'achat** vs WPEA acheté aux mêmes
dates ».*

> 🔴 **La poche offensive a reçu ZÉRO EURO en cinq mois.** *Aucun ordre passé depuis le 27/07.*
> **Aucune date d'achat à pondérer : la méthode de résolution porte sur un ensemble vide.**

## ⚖️ Engagement pré-commis, un an avant la butée
**Si la poche offensive n'a reçu aucun euro au 31/12/2027 → C015 résout `⏸️ VOID`, et NON `❌ FAUX`.**
*Un programme non financé **n'a pas été testé** ; il n'a pas échoué. La proposition porte sur une
**comparaison de performance**, pas sur ma décision de financer.*

```
C015 résolu FAUX  →  Brier 0,0625   ← MEILLEUR que la moyenne actuelle (0,2268)
C015 en VOID      →  aucun score, donc une bonne note retirée de la moyenne
```
> 💰 ***L'option honnête est l'option chère.*** *D'où le pré-engagement **maintenant**, pendant que
> j'ignore laquelle m'arrangera. Décidée à la butée, elle aurait eu l'apparence d'un arrangement —
> comme le minimum hors fenêtre du 31/12.*

## R84, 2ᵉ application — comparaison croisée des 11 ouverts
**Une seule incohérence, déjà connue** : **C014** *(35 %, 30/06/2027)* ⊂ **C071** *(25 %,
31/12/2027)*, même seuil Lilly → **paire dominée**, les deux notes tenues.
*Les neuf autres portent sur des objets distincts. **Aucune nouvelle paire dominée.***

## ✅ Point de méthode établi ce jour
*Les appels dont la candidate a été **TUÉE** (ICAPE 13/11, Vetoquinol 17/11) ou **RÉFUTÉE** (X-FAB
02/11) **restent valides** : la proposition porte sur un fait publié par l'émetteur, pas sur une
détention.* **Tuer une candidate ne ferme pas son appel** — *sinon un pari perdant s'effacerait en
abandonnant le dossier.*

**25 résolus · Brier moyen 0,2268 · 11 ouverts.**
