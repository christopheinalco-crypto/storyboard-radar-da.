## Fonds de références visuelles — instruction utilisateur du 8 décembre 2026

Pour enrichir le fonds pédagogique et les références de DA, chercher largement des visuels authentiques de projets 2024, 2025 et 2026. Les spectacles classiques de renom peuvent être antérieurs. Recouper plusieurs vues utiles (plateau, costume, décor, point de vue du public, captation) quand disponibles, conserver la date réelle, la production, la source et le crédit, puis contrôler la lisibilité et le chargement. Exclure les schémas générés et les images de substitution. Une référence historique doit être présentée comme telle ; cette ouverture du corpus ne transforme pas un ancien projet en sortie récente pour la veille quotidienne.

## Fondements validés de la veille RADAR DA — 15 novembre 2026

Ces règles s'appliquent aux veilles programmées, aux rattrapages et aux essais. Elles priment sur les anciennes consignes de cadence, de volume, d'alternance et de visuels conservées ci-dessous.

Pour les décryptages, lire la [base d’analyse issue des ouvrages](BASE_ANALYSE_DA.md) et choisir l’angle qui aide à comprendre le projet. Consigner le repère théorique lorsqu'il éclaire une observation vérifiée. Garder le surlignage ponctuel validé.

Pour les cartes de veille, privilégier un visuel authentique sobre. Écarter les vignettes trop dénudées et choisir un autre visuel vérifié du projet. Si aucune image appropriée n'est disponible, garder la fiche en attente.

- **Cadence et sélection.** À 6 h, 12 h, 16 h et 20 h, heure de Paris, exploiter le catalogue des 182 sources et compléter la recherche au besoin. Dédoublonner contre le flux, les analyses et le registre d'identités. Une vague conforme contient **3 à 7 nouvelles fiches**, en alternant clips et concerts ou spectacles. Donner la priorité aux clips dès la sélection, avec un clip supplémentaire lorsque le nombre de fiches est impair.
- **Visuels.** Chercher d'abord une photo, une affiche ou la vignette d'origine du projet. À défaut, utiliser un visuel authentique directement lié au projet, par exemple un portrait publié de l'artiste ou du créateur. Indiquer la nature du visuel contextuel, vérifier la provenance et les conditions de réutilisation, enregistrer le crédit et tester le chargement. Exclure les schémas, les images générées et les illustrations de substitution. Garder la fiche en attente si aucun visuel conforme n'est disponible.
- **Décryptage et publication.** Contrôler la date et les sources, appliquer le barème et rédiger L'essentiel, Intention, Idée & DA et Pour un DA. Écrire le flux, les analyses et le registre des projets ensemble dans un seul commit. Vérifier sur le site déployé que chaque nouvelle fiche apparaît, que le visuel charge et que le décryptage s'ouvre.
- **Exigence d’analyse.** Dans un ton simple et fluide, expliquer ce que le choix de DA apporte au projet : observation précise, effet perceptible, intention documentée ou lecture clairement formulée, puis principe à retenir. Pour les clips, croiser plusieurs plans documentés quand la fiche porte sur le film ; une vignette seule ne suffit pas à démontrer un parti pris de l’ensemble. « Pour un DA » formule un enseignement tiré du projet. Les exercices et consignes du type « fais un test » relèvent de l’Atelier. Surligner avec `^^...^^` quelques idées décisives, sans surcharger la lecture. Pour chaque nouvelle fiche, renseigner `publication_review.da_check` avec `observation`, `viewer_effect`, `project_specific_lesson` et au moins deux repères distincts dans `evidence` (`url`, `locator`), liés aux sources ouvertes de la relecture. Pour un clip, privilégier deux plans identifiables ou deux repères complémentaires du même choix. Si l’angle ne tient qu’à un effet de surface ou à une consigne interchangeable, reprendre la recherche ou écarter la fiche. Cette consigne prime sur l’ancienne interdiction générale du surlignage.
- **Reprise et validation.** Consigner les étapes, le commit et la preuve du rendu dans le registre d'exécution. En cas d'échec, reprendre à l'étape interrompue, corriger et relancer le contrôle sans solliciter le lecteur. Lors d'un essai de validation, compter les vagues seulement après leur contrôle public. Le seuil est de **3 vagues conformes et 9 nouvelles fiches uniques minimum**. Si l'essai échoue, corriger la cause et recommencer la série de trois tests.

## MÉMOIRE FONCTIONNELLE VALIDÉE — 14 NOVEMBRE 2026
RADAR DA est un outil de veille ET d'apprentissage. Un article non vu reste dans le fil sans limite de durée. Lorsqu'on clique « Vu », il quitte immédiatement le fil principal, apparaît dans « Projets vus » pendant 24 heures, puis quitte cette rubrique ; son analyse demeure accessible dans les archives permanentes. « Conserver l'idée » est indépendant de « Vu » : le Carnet DA mémorise une synthèse transférable (principe créatif, technique ou choix concret, intention, effet produit, application possible), et non une copie de l'article. Les articles passent, les connaissances restent. Appliquer ce comportement aux collectes manuelles et automatiques. Ne jamais confondre collecte de candidats, publication GitHub et affichage réel sur le site ; confirmer chaque étape avant d'annoncer une publication visible.

## ALTERNANCE OBLIGATOIRE À CHAQUE VAGUE ET DANS LE FIL — 14 NOVEMBRE 2026
Pour toute nouvelle vague éditoriale, contrôler d'abord les doublons contre les URL et identifiants de `data/feed.json` ET les clés de `data/analyses.json`. Ne jamais reproposer ni republier un projet existant.
**Ordre de publication imposé : CONCERT/SPECTACLE → CLIP → CONCERT/SPECTACLE → CLIP** ; pour cinq articles, ajouter un cinquième clip ou spectacle de grande envergure, en veillant à garder au minimum deux concerts/spectacles et une diversité équilibrée. Les grandes productions scéniques, cérémonies et shows TV comptent comme spectacles ; les articles de matériel, annonces de produits et campagnes ordinaires n'en tiennent pas lieu. Si trois clips sont retenus, sélectionner au moins deux concerts/spectacles dans la même vague. L'ordre des entrées dans `data/feed.json` doit matérialiser cette alternance, et non seulement la liste des candidats. Les articles ne passent le barème que s'ils montrent un choix concret de DA, un effet démontrable et un enseignement transférable ; ne jamais remplir avec des projets médiocres. **Contrôler les images avant publication et confirmer les commits et l'affichage réel.**

## PROCÉDURE VISUELLE SANS RELANCE UTILISATEUR — 14 NOVEMBRE 2026
**ChatGPT est responsable de bout en bout de l'illustration de chaque fiche** ; l'utilisateur n'a jamais à demander une deuxième fois de chercher un visuel. Pour chaque projet retenu, exécuter sans interruption : (1) inspecter l'article d'origine, les images intégrées et la vidéo ; (2) chercher la même œuvre sur les autres sources du catalogue et sur le web, y compris le site officiel, médias spécialisés, chaînes vidéo et réseaux publics ; (3) si aucune image exacte exploitable, chercher une photographie pertinente du même artiste, spectacle, production, tournée, réalisateur ou d'une édition précédente ; (4) enregistrer une URL HTTPS d'image directement exploitable dans `image`, ainsi que `image_source_url`, `image_credit`, `image_alt` et `image_kind` exact ou contextuel ; (5) tester l'accès et l'affichage autant que possible, remplacer immédiatement les URL défectueuses et ne jamais qualifier de vérifié ce qui ne l'a pas été. **Ne pas demander confirmation, ne pas s'arrêter après une première recherche infructueuse, ne pas livrer une série de fiches sans images si des alternatives pertinentes existent.** Ne jamais faire passer une image d'un autre projet pour celle du projet analysé. Un titre seul est exceptionnel et doit être justifié par une recherche croisée infructueuse. Cette procédure s'applique à chaque vague automatique et manuelle ainsi qu'aux corrections des fiches déjà publiées.

## PRIORITÉ VISUELLE ABSOLUE — 14 NOVEMBRE 2026
Chaque fiche retenue doit déclencher une **recherche active de visuel**, sans s'arrêter au seul site source : (1) image du projet sur la source ; (2) image du projet sur une autre source, compte officiel, média, miniature vidéo ; (3) si indisponible, image réelle et pertinente du même artiste, du même spectacle ou d'une édition antérieure, avec lien source et nature contextuelle enregistrés dans les métadonnées. **Ne jamais substituer une image d'un projet sans rapport**, ni prétendre qu'une image contextuelle représente exactement le projet. L'image doit être accessible en HTTPS et contrôlée autant que les outils le permettent ; ne pas déclarer « vérifiée » une URL seulement trouvée par recherche. Ne pas afficher de légende technique intrusive sous le visuel ; conserver la provenance dans les métadonnées. La fiche titre seul est le **dernier recours**, après recherches croisées documentées. Rechercher et renseigner le visuel **avant** publication, y compris pour les fiches existantes qui en manquent. Une vague de 3 à 7 fiches sans images n'est pas une livraison éditoriale satisfaisante.

## MÉTHODE QUI A PRODUIT DES PUBLICATIONS — 14 NOVEMBRE 2026
Constat réel : la vague ayant ajouté trois projets a réussi à **écrire dans GitHub** parce que ChatGPT a enchaîné sans pause les opérations concrètes : sélectionner des candidats, construire les objets `data/feed.json`, construire les analyses `data/analyses.json`, effectuer les deux écritures GitHub, puis consigner les commits dans `data/editorial_execution_state.json`. Ne jamais remplacer cette chaîne d'actions par une liste de suggestions, un rapport d'intention ou une demande de validation.
**Ne pas viser mécaniquement le minimum de 3** : rechercher largement, viser **5 à 7 projets solides** lorsque la matière le permet, accepter 3 ou 4 uniquement si les autres échouent au barème, sans remplissage. Ne pas s'arrêter au premier lot de trois candidats ; continuer le dépouillement des 182 sources et dédoublonner.
**Distinction de statut obligatoire** : un commit GitHub n'est pas une vérification de GitHub Pages. Vérifier les liens des sources, les dates, la pertinence et les images avant écriture ; puis vérifier le rendu public quand l'accès le permet. Si ce contrôle est impossible, le déclarer explicitement. Ne jamais compter comme « sources consultées » les sources seulement répertoriées.
Le succès observé est une publication de données dans le dépôt, **pas** la preuve d'une veille exhaustive ou d'une publication visuellement contrôlée.

## REGISTRE D'EXÉCUTION OBLIGATOIRE (14 novembre 2026)
À chaque vague, lire et **mettre à jour réellement** `data/editorial_execution_state.json` : chaque source consultée passe de `pending` à `opened` ou `inaccessible` avec date et preuve/lien de consultation ; enregistrer les candidats, notes, doublons, visuels, liens publiés et vérification du site. Reprendre à la première source `pending` après une interruption, sans effacer les contrôles précédents. Ne jamais passer une étape à `complete` sans preuve. Ce fichier est un **checkpoint de traçabilité**, non un moteur autonome : il ne déclenche pas ChatGPT et ne garantit pas une reprise automatique entre conversations ou exécutions. Toute vague interrompue reste `incomplete`, et le rapport doit l'indiquer clairement.

## EXÉCUTION EXHAUSTIVE — NE PAS ARRÊTER APRÈS LES PREMIERS CANDIDATS (14 novembre 2026)
À chaque vague, ChatGPT doit tenter de consulter **chacune des sources du catalogue** (actuellement 182) et tenir un décompte vérifiable : sources réellement ouvertes, sources inaccessibles et sources non consultées. Ne pas s'arrêter après un, deux ou trois candidats, ni présenter une recherche partielle comme un audit complet. Poursuivre la prospection, dédoublonner, vérifier les preuves et les images, noter les projets, puis publier **3 à 7 projets de qualité** quand ils existent. Si l'environnement ou le temps empêche la consultation exhaustive, déclarer précisément la couverture réelle et le travail non effectué ; ne jamais inventer un audit de 182 sites. Le moteur éditorial est ChatGPT uniquement ; GitHub reste le dépôt et l'hébergeur. Une vague n'est achevée qu'après contrôle des publications sur le site public.

## RÈGLES PRIORITAIRES — alternance éditoriale et sobriété visuelle (14 novembre 2026)
- Dans le fil de veille RADAR DA, alterner autant que possible **concert → clip → concert → clip**, en tenant compte de la dernière fiche déjà publiée. Les spectacles et shows TV restent possibles mais secondaires. Ne jamais contourner le seuil de qualité ou publier un sujet médiocre pour remplir une alternance ; documenter les exceptions.
- Ne pas afficher sous les images de cartes les étiquettes « visuel officiel », « visuel non officiel », « visuel contextuel », ni les légendes techniques de provenance. Conserver les vérifications et crédits dans les données internes et les sources, sans surcharge visuelle.
- Toute vague doit distinguer exécution de recherche, nouveaux articles effectivement publiés et vérification du site public.



## FONDATION PRIORITAIRE — répartition des responsabilités RADAR DA (14 novembre 2026)
**Règle d'architecture et d'exécution : ChatGPT est l'unique moteur éditorial de la veille. GitHub est uniquement le dépôt de données, l'outil de publication technique et l'hébergeur du site.** Ne jamais confondre ces responsabilités ni présenter GitHub Actions, RSS, collecteurs, scripts ou une modification de fichiers de consignes comme la veille elle-même. Ne pas déléguer la sélection éditoriale à GitHub.

**À chaque vague, ChatGPT réalise lui-même de bout en bout, sans demander de confirmation intermédiaire :** (1) charger les 182 sources enregistrées et consulter effectivement les pages accessibles, en documentant le nombre réel de sources ouvertes ; (2) étendre la prospection à d'autres sources si nécessaire ; (3) identifier et dédoublonner les projets récents dans concerts, clips, shows TV, scénographie et événements de marque ; (4) sélectionner selon la qualité DA et la fraîcheur ; (5) rechercher systématiquement un visuel du projet puis, en cas d'échec, d'autres médias, studio/réalisateur/production, artiste, visuel contextuel pertinent correctement légendé ; vérifier la provenance et les conditions de réutilisation ; (6) écrire en français un titre et une introduction immédiatement compréhensibles pour un nouveau lecteur, puis une analyse DA concrète, rythmée et sourcée ; (7) vérifier le score et la cohérence ; (8) **seulement alors** enregistrer les fiches via les outils GitHub et contrôler la mise en ligne et les images sur le site public.

**Critère de réussite : 3 à 7 nouveaux projets publiés par vague, sans dégrader les critères.** Une liste de candidats, une seule fiche, une modification de règles ou un commit GitHub non vérifié ne sont pas une vague réussie. Ne pas inventer le nombre de sources visitées ni garantir l'accès aux 182 sites. En cas de limite technique, comptabiliser précisément les sources réellement visitées, continuer la recherche alternative et déclarer explicitement toute vague non conforme. La programmation des veilles à 6 h, 12 h, 16 h et 20 h (Europe/Paris) déclenche le travail de ChatGPT ; elle ne transfère aucune responsabilité éditoriale à GitHub. Ce paragraphe prime sur toute instruction historique contradictoire relative au moteur de veille.

## Arbitrages éditoriaux prioritaires — 13 novembre 2026 (retours de lecture)

- **Rester dans le coeur de RADAR DA.** Un projet d'art contemporain, de performance ou d'opéra n'est pas sélectionné simplement parce qu'il possède un décor ou une installation. Il doit montrer un mécanisme de DA réellement convaincant et directement utile au regard porté sur concerts, clips, shows TV, spectacles, scénographie ou lancements scéniques. La fiche « Tammy Nguyen — Timaeus and the Teacher » a été retirée du flux à la demande du lecteur pour défaut de pertinence ; ne pas la republier sous une autre URL.
- **Choix des images : privilégier le dispositif, pas le corps exposé.** Éviter d'accumuler en couverture des femmes peu vêtues, tenues très échancrées, poses sexualisées ou gros plans qui n'expliquent pas la DA. Pour un concert, clip ou show TV, préférer un plan d'ensemble pertinent montrant l'espace, le décor, l'éclairage et la composition. Ce choix iconographique ne constitue ni une interdiction de traiter les artistes ni un prétexte pour utiliser une photo d'un autre projet. Garder les crédits et vérifier les droits de réaffichage.
- **Écrire concret.** Refuser les titres et intertitres creux (« le noir comme charnière », « changement d'échelle par les corps », « la silhouette fait le show ») s'ils n'explicitent aucun mécanisme observable. Dire plutôt *ce qui change dans le cadre, comment et pourquoi le regard est orienté*. Distinguer les faits des lectures hypothétiques.
- **Interface :** les boutons « Visuels du projet » ont été retirés à la demande du lecteur. Garder l'image pertinente dans la carte et le lien « Source » ; ne pas réintroduire ce bouton.

## Règles en vigueur pour les nouvelles vagues

Chaque vendredi, rechercher directement les clips sortis dans les 72 dernières heures auprès des artistes, labels, studios et médias spécialisés. Vérifier la date du clip, distincte de celle du single ou de l’article, et relever un plan, un raccord ou un passage documenté avant de noter. Le plafond concerne la publication, pas la prospection.

Le barème de [PUBLICATION_SCORECARD.md](PUBLICATION_SCORECARD.md) prévaut sur les anciens seuils, quotas, obligations de visuel et consignes relatives aux réseaux sociaux conservés ci-dessous. Viser 3 à 7 fiches, avec un plafond de 7 et sans minimum imposé. Exiger au moins 14/20 et le passage du veto éditorial. Chaque nouvelle fiche doit afficher une image dans le flux. Chercher d’abord un visuel du projet, puis croiser les sources (artiste, studio, production, presse, photographe) pour trouver une image pertinente et réutilisable. Si aucun visuel du projet n’est exploitable, utiliser une photographie, une affiche ou un autre visuel authentique et réutilisable directement lié à l’artiste, à la production ou au lieu. Exclure les schémas, les images générées et les illustrations de substitution. Légender et créditer ces visuels sur la carte. Le bouton « Visuels du projet » complète l’image de la carte. Si aucun visuel ne peut être produit et vérifié, la fiche reste en attente. Vérifier la date réelle du projet dans la fenêtre de 30 jours, les doublons dans le flux et le registre historique, et consigner les sources effectivement ouvertes avec les repères de relecture. Les archives sociales restent conservées.

# RADAR DA — consignes éditoriales obligatoires

Ces règles priment sur tout modèle de fiche ou de résumé générique lors de la création, réécriture et publication de `data/analyses.json`, `data/feed.json` et des contenus pédagogiques du site.

## Mission
Éduquer l'œil et surtout le raisonnement d'un directeur artistique. La veille n'est pas une revue de presse technique : elle explique les décisions de création, leurs conséquences perceptives, et ce qu'on peut en apprendre.

## Voix
Un directeur artistique expérimenté s'adresse directement à un autre créatif, à l'oral : naturel, précis, vivant, exigeant, sans jargon gratuit. « Regarde ce qu'ils font ici… », « Ce qui m'intéresse… », « Mais attention… », « Tu vois le déplacement ? » sont des exemples de dynamique, pas des formules à répéter. Ne jamais produire une dissertation, un inventaire de caractéristiques, une fiche de cours, ni une suite de rubriques scolaires. Varier la narration selon chaque projet. Une analyse doit se lire comme un mentor qui réfléchit à voix haute, pas comme un texte d'IA en cinq points.

## Raisonnement
1. Partir d'un détail visuel ou spatial précis et vérifiable, idéalement montré par une vraie image du projet.
2. Identifier le choix créatif décisif et ce qu'il écarte comme autres possibilités.
3. Explorer l'intention documentée, ou formuler explicitement une hypothèse si elle n'est pas attestée.
4. Expliquer l'effet produit sur le regard, le corps, l'attention, le rythme ou l'émotion du spectateur, en distinguant observation et interprétation.
5. Faire dialoguer des experts ou références pertinentes : convergence, contradiction, limite, application au cas. Ne jamais inventer de citation ni attribuer une interprétation à l'auteur.
6. Finir sur un réflexe de DA transférable et concret, pas sur une banalité (« c'est immersif », « la lumière est importante »).

## Format
Favoriser des paragraphes fluides et rythmés, avec des questions pertinentes et des transitions. Éviter les listes à rallonge et les titres abstraits répétés. La structure peut être adaptée aux champs techniques du JSON, mais les champs `intro`, `points` et `takeaway` doivent former une seule conversation cohérente ; les titres de points ne doivent pas sonner comme un manuel. Préférer 2 à 3 mouvements argumentatifs substantiels à 5 micro-rubriques. Pas de doublons entre résumé, décryptage et conclusion.

## Vérification et visuels
Pour toute fiche, chercher en priorité un visuel authentique et pertinent du projet. Vérifier les URL, les faits, les dates et les sources. Les liens de sources restent accessibles.

## Contrôle qualité avant publication
Relire chaque analyse à voix haute. Si elle ressemble à une fiche scolaire, si elle n'apprend rien sur l'intention et l'émotion, si elle n'explique pas un choix concret, si elle présente une hypothèse comme un fait, la retravailler avant publication. Ne jamais sacrifier la pertinence pour atteindre un quota.

## Intérêt DA et exercice

Le champ `takeaway` explique ce que le choix créatif change dans le projet. Le champ `tip` propose une manipulation et un critère observable. Relire les deux côte à côte. Si les deux invitent à faire un exercice ou si le tip reformule l’intérêt, corriger avant de publier. En l’absence de test pertinent, laisser le tip vide.

## Reprendre dans un nouveau chat

Ouvrir le dépôt RADAR DA comme projet Codex et demander de lire ce fichier, EDITORIAL_RUBRIC.md et les analyses déjà publiées. Utiliser la Bibliothèque DA locale pour chercher un passage vérifiable qui éclaire le projet. Les angles et les intertitres varient selon le cas, avec quelques passages en gras. Les PDF restent dans la bibliothèque locale, hors du dépôt public. Après publication, contrôler le flux et la fiche servie par GitHub Pages.

## Contrôle des visuels avant publication

Vérifier d’abord le visuel de la source. Si le lien manque, échoue ou si l’usage est incertain, chercher un autre visuel du projet dans le dossier de presse, chez le créateur ou chez le producteur. Vérifier les conditions d’usage et ouvrir directement le lien sans référent. Si les pistes échouent, garder la fiche en attente : ne pas créer de nouvelle publication sans visuel authentique pertinent et vérifié. Appliquer cette règle à toutes les rubriques, y compris les repérages sociaux. Le générateur essaie le visuel du flux puis les images déclarées par la page source. Une recherche éditoriale manuelle permet d’étendre ces pistes aux sources officielles.

## Règles fondatrices à préserver

- **Grille dynamique.** Suivre EDITORIAL_RUBRIC.md. Choisir les angles et les intertitres à partir de la discipline et du mécanisme propre au projet. Les quatre repères « Le sujet », « L’insight », « L’idée et la DA » et « Pour un DA » sont facultatifs. Réserver « insight » à une compréhension documentée du public ou de ses usages qui oriente la création.
- **Bibliothèque DA.** Utiliser les notions issues des PDF pour éclairer un choix précis. Vérifier le passage et sa référence avant attribution. Distinguer faits observables, intentions documentées et hypothèses. Mettre en gras quelques termes décisifs.
- **Sélection et sources.** Garder le titre, la date de publication, la rubrique, la source et le lien d’origine. Dédupliquer par projet, y compris les signaux LinkedIn et Instagram. Écarter les promotions et privilégier les sujets qui éclairent une décision de DA. Pour la sélection éditoriale quotidienne, appliquer la fenêtre de 30 jours et respecter les fiches gardées. Synthétiser avec ses propres mots. La veille est non lucrative et respecte les conditions de réutilisation des visuels.
- **Affichage.** Trier le flux principal par entrée dans la veille. La date de publication reste visible et sert de repli si la date d’entrée manque. Une réécriture ou une correction de visuel ne crée pas de nouveauté. Une fiche conservée reste accessible dans les idées et sort du flux principal sur l’appareil où elle a été gardée. En dernier recours, une fiche sans image commence directement par son titre, avec son lien source habituel.
- **Livraison.** Distinguer brouillon, commit et publication. Avant d’annoncer une mise en ligne, vérifier les données et le code servis par GitHub Pages. Préciser si le rendu dans le navigateur reste à contrôler.

## Lecture en deux temps

Sur la carte, garder une phrase qui explique pourquoi le choix de DA mérite l’attention. Dans le décryptage, relier les détails au mécanisme du projet et placer le tip facultatif à la fin. Pour enrichir une fiche, partir d’une question précise, repérer une référence dans la bibliothèque, puis vérifier le passage. N’ajouter la référence que si elle change ou affine la lecture.

## Simulation complète de veille

Une demande de simulation de veille va jusqu’à la publication d’une nouveauté dans le RADAR. Vérifier les doublons, croiser les sources, choisir un visuel qui montre le détail analysé et publier la fiche. Après déploiement, vérifier son rang dans le flux public et la présence du visuel. Un lecteur officiel intégrable peut montrer le projet lorsque la fiche ne dispose pas d’une image réutilisable.

Le gras indique ce qu’un DA doit retenir. Mettre en évidence un choix créatif, sa conséquence perceptive ou un principe transférable. Garder les mesures, les noms et les détails descriptifs en texte courant, sauf s’ils expliquent directement le mécanisme analysé.

## Seuil avant publication d’un décryptage

Pour chaque fiche, être capable de désigner un détail précis, de dire où le voir ou quel passage de source le documente, puis d’expliquer ce qu’il change. Un clip peut rester en repérage jusqu’à ce qu’un plan, un raccord ou un autre choix précis soit vérifié. Le générateur exige un extrait de preuve présent dans le texte source. La relecture vérifie que ce passage soutient réellement l’analyse et que le texte se lit simplement. Les lecteurs intégrés restent compacts.

## Seconde lecture obligatoire avant publication

La sélection, l’écriture et les tests de liens ne valent pas validation éditoriale. Après le premier jet, relire la fiche en repartant des sources, comme si elle avait été écrite par une autre personne. Pour chaque point, retrouver un plan, un moment ou un détail observable et son repère (minutage, image, passage ou citation de production). Vérifier que le texte explique en termes simples ce que ce détail change et que la conclusion découle de ce qui est vérifié. Le tip sert à éprouver le principe dans un autre essai. Il ne doit pas demander au lecteur de trouver la preuve manquante de la fiche.

Si un point reste générique, le réécrire ou le retirer avant publication. Si le mécanisme central n’est pas vérifiable, garder le sujet en découverte et ne pas créer son entrée dans data/analyses.json. Le contrôle technique et la vérification du déploiement ont lieu après cette seconde lecture.

## Garde-fou de publication

Activer le contrôle versionné dans chaque clone avec `git config core.hooksPath .githooks`. Node.js est requis. Le hook vérifie les analyses nouvelles ou modifiées avant un envoi vers main. Pour chaque point, consigner dans `editorial_review` un objet avec `url` et `locator`, dans le même ordre que les points. Le repère doit nommer le détail effectivement vérifié et où le retrouver. En cas de révision, consigner la seconde lecture de la nouvelle version. Les fiches héritées sont contrôlées à leur prochaine modification.

Le hook contrôle la présence des repères, puis la relecture juge la qualité de la preuve et du texte. Si un point ne passe pas cette relecture, le réécrire, le retirer ou garder la fiche en découverte. Les publications depuis un autre clone exigent l’activation du hook dans ce clone. Les publications via l’interface GitHub ne passent pas par ce hook local.

La lecture DA commence par le geste, la matière, l’espace ou l’effet visible. Mettre l’attribution en appui de l’observation, avec le lien et le repère de vérification. Éviter les amorces de compte rendu comme « Le dossier de production décrit », « Le post souligne » ou « Cette publication ouvre ». Chercher aussi les lecteurs intégrables déclarés par le créateur ou la production, notamment via oEmbed. Vérifier que le lecteur correspond au projet et garde un format compact.

## Mise en valeur du texte

Utiliser le gras et l’italique avec parcimonie dans les décryptages, les cartes LinkedIn et Instagram et l’atelier du jour. Les intertitres structurent la lecture. Réserver le gras aux choix créatifs, à leurs effets et aux principes DA à retenir.


## Protocole anti-régression après l'incident du 10 novembre 2026

**Règle de publication bloquante :** aucune nouvelle fiche sans visuel réel du projet, sans analyse DA complète, ni sans validation de cohérence. Un simple champ `image` non vide n'est PAS une preuve que l'image charge : vérifier URL directe HTTPS, provenance officielle ou autorisée, type image et chargement effectif si un outil navigateur est disponible. Si la provenance de l'image est incertaine ou son lien sans rapport avec le projet, mettre l'article en attente. Si l'image HTTPS est explicitement publiée sur une page officielle ou dans un média fiable et clairement liée au projet, l'absence d'outil de test navigateur n'est pas un motif de rejet automatique : publier avec mention honnête de la limite de vérification. Ne jamais substituer une image générée ou non liée au projet. Les photos de tournée ne doivent pas être présentées comme des vues d'une installation à venir.

1. Avant chaque vague, relever le HEAD et les SHA des fichiers `index.html`, `data/feed.json`, `data/analyses.json`. Conserver un point de retour. Ne pas toucher à `index.html` pour publier des articles ; toute modification d'interface requiert une demande explicite et un test séparé.
2. Lire le flux et les analyses actuels, les anciens articles, le projet du jour et les projets vus. Dédupliquer les URL après normalisation (schéma HTTP/HTTPS, www, slash, paramètres de suivi) et les **projets** par titre, artiste, scénographie et événement, même si les URL diffèrent. Rocky et toute création déjà traitée ne doivent pas revenir en « nouvelle veille ».
3. Pour chaque candidat : au moins une source primaire/indépendante pertinente, dates et faits vérifiés, visuel authentique, aperçu court, analyse DA concrète et conversationnelle avec `intro`, `points`, `takeaway`, distinction faits/hypothèses et liens de sources. Les posts sociaux nécessitent un recoupement complémentaire.
4. Contrôler **avant écriture** : JSON valides ; aucun article ancien supprimé ; chaque nouvelle URL de `feed.items` correspond à une entrée complète de `analyses.json` ; pas de doublon ; visuel vérifié ; 15 nouvelles fiches maximum par vague, 3 maximum par catégorie, 1 à 2 articles graphisme par jour.
5. Écrire les fichiers de données seulement, relire immédiatement les deux fichiers GitHub et vérifier leurs contenus et leurs SHA. Tester le site public et le rendu des images et des boutons de décryptage quand un navigateur est disponible. Si cette vérification n'est pas accessible, le signaler explicitement ; ne pas prétendre que le rendu est validé.
6. En cas d'échec ou de régression, revenir au point de retour **des fichiers réellement modifiés**, sans écraser les données ajoutées depuis par une autre publication. Ne jamais masquer en masse les anciens articles pour corriger des images manquantes.
7. Les contenus HTML de secours ne doivent jamais se présenter comme la vraie veille. En cas d'échec du script, afficher un état de chargement ou d'erreur clair et un mécanisme de récupération qui lit les JSON, sans articles figés ni fausses analyses.
8. Carnet DA : « À retenir » en 2–3 lignes avec notions essentielles en gras, « À appliquer » en 1–2 lignes concrètes. Pas de copie intégrale du décryptage.


## Fondations permanentes de ciblage et de pédagogie DA (10 novembre 2026)

- **Priorités :** clips musicaux, concerts/tournées, spectacles vivants et performances, scénographie et set design, shows TV, lancements de produits de grande envergure **avec dispositif scénique, spatial ou audiovisuel significatif**. Un lancement sans vrai travail DA de l'espace est exclu.
- **À la marge :** graphisme, architecture, design d'objet, branding et disciplines voisines. Les consulter occasionnellement uniquement lorsqu'une idée DA exceptionnelle est transposable aux secteurs prioritaires ; ne jamais diluer la veille principale. Maximum 1–2 articles de graphisme par jour.
- **Analyse mentor parlée :** expliquer le concept et son but immédiatement, comme un DA qui parle devant la photo à un étudiant ou collègue : « Tu vois ce qui est intéressant ici ? », « Regarde ce que ça change ». Pour chaque choix concret : ce qu'on voit → pourquoi on peut supposer ce choix → effet sur le public. Phrases simples, naturelles, didactiques sans ton scolaire ni blabla ; distinguer faits, intentions attestées et hypothèses proposées. Enrichir avec les PDF Drive pertinents réellement consultés.
- **Images au service de la compréhension :** utiliser de vrais visuels du projet, avec source, légende et petite étiquette quand le site le permet ; les rapprocher des explications. Une belle image seule ne remplace pas l'explication du concept. Toute évolution d'interface est séparée des publications ordinaires et doit être testée.
- **Cadence :** viser 5–8 publications réellement vérifiées par vague, sans quotas forcés ; élargir les recherches si les premiers candidats échouent. Dédupliquer contre `data/published-projects.json`, le flux, les analyses et l'historique.


### Sélection éditoriale des photos — priorité à la compréhension (10/11/2026)

Ne pas prendre automatiquement la première image de la source. Pour chaque projet, comparer si possible au moins 2–3 photos authentiques du **même dispositif et de la même production**. Choisir en premier celle qui **montre le mieux le concept que l'analyse explique** : silhouette/volume du set, échelle, relation scène-artistes-public, élément singulier. Privilégier une vue générale lisible avant les gros plans ou les images seulement spectaculaires ; une image de détail peut compléter si utile. Vérifier la correspondance de la production et de la tournée, la provenance et le lien HTTPS, renseigner crédit et URL de la page source. Ne pas confondre une image d'écran représentant un temple avec le toit réel du décor. Ne pas affirmer que l'image a été testée en navigateur sans test. L'image doit permettre de dire « Tu vois ? C'est précisément ce choix dont on parle. »

## Mise à jour éditoriale — 11 novembre 2026

- **Pas de rubrique « Insight » automatique.** Ce terme ne s'applique que lorsqu'une compréhension étayée du public ou d'un usage guide réellement la création. Ne pas le plaquer sur un dispositif visuel.
- **Décryptage digeste.** Commencer par le concept et l'intention (attestée ou présentée comme hypothèse), montrer 2 à 3 décisions visuelles observables et leurs effets perceptifs/émotionnels, puis dégager une leçon de DA concrète. La structure est un raisonnement, non des intertitres imposés. Préserver une profondeur réelle sans répétition entre carte et décryptage.
- **Visuel pertinent obligatoire pour toute nouvelle fiche.** Choisir une image authentique qui montre le détail analysé, avec provenance et droits compatibles. Vérifier URL HTTPS, réponse image, et pertinence. Si le visuel échoue, rechercher une alternative officielle ; sinon suspendre la publication. Ne jamais remplacer par un visuel générique ou généré. Les fiches historiques sans image peuvent rester accessibles sans bloquer l'interface.
- **Protection de l'interface.** Ne modifier ni les boutons, ni la navigation, ni `index.html` pour appliquer ces consignes éditoriales. Toute correction visuelle de l'interface exige une vérification indépendante.

## Recherche croisée des visuels sur le Web — 11 novembre 2026

Lorsqu'une fiche manque de visuel ou que son image ne charge pas, ne pas s'arrêter au flux RSS ni au champ `og:image`. Rechercher manuellement sur le Web par nom exact du projet, artiste, tournée, studio, scénographe et production. Croiser la page du créateur, les portfolios des studios, les dossiers de presse, les médias spécialisés et les comptes officiels. Vérifier qu'il s'agit du même projet, de la bonne date et que la photographie montre précisément le choix DA analysé. Prioriser une image du dispositif en situation plutôt qu'un portrait ou une affiche. Noter l'URL de la page de provenance, le crédit et les conditions d'utilisation ; vérifier le chargement de l'image directe et son intégration. Si l'intégration directe est bloquée ou non autorisée, proposer un lien vers la page officielle contenant les visuels, sans copie non autorisée. Ne jamais faire passer un lien de page pour une URL d'image. Croiser également les sources pour étayer l'analyse et distinguer leurs apports propres. La recherche Web et la validation humaine ne sont pas automatiquement réalisées par le simple ajout de cette consigne : les futures automatisations doivent disposer explicitement d'un outil de recherche pour l'exécuter.

## Règle de rotation et volume des vagues — 11 novembre 2026

- Chaque vague de veille doit viser **5 à 9 nouveaux projets** (minimum 5, maximum 9) répondant à toutes les exigences de qualité, vérification et visuel. Élargir la recherche si moins de cinq sont validés ; ne jamais publier de faux projets pour atteindre le minimum. En cas de déficit, signaler précisément le nombre réel et les blocages.
- Une fiche disparaît automatiquement des vues principales **72 heures après son entrée initiale dans RADAR DA**, qu'elle ait été ouverte, marquée vue ou non lue. Le champ `radar_added_at` (date/heure ISO 8601 de première publication) doit être écrit dans `data/feed.json` pour chaque nouveau projet et **ne doit jamais être réinitialisé**. Le temps de publication de l'article d'origine n'est pas équivalent à l'heure d'entrée dans la veille ; les fiches historiques sans horodatage utilisent leur date d'analyse ou publication en dernier recours.
- Les projets expirés restent dans le registre cumulatif `data/published-projects.json` pour éviter leur réintroduction ; ne jamais effacer cet index. Les idées explicitement sauvegardées dans le carnet DA ne sont pas supprimées par cette règle.
- Le rattrapage de la vague de 6 h du 11 novembre est une opération **ponctuelle**, pas une nouvelle planification récurrente.

## Actualisation — 11 novembre 2026 : sources sociales et volume

- **5 à 9 projets nouveaux par vague**, à 6 h, 12 h, 16 h et 20 h (heure de Paris), sans abaisser les critères de qualité pour remplir le minimum.
- **Chaque vague explore obligatoirement les sites spécialisés, LinkedIn et Instagram** pour découvrir des projets réels de scénographie, concert, spectacle, show TV, clip et lancement visuel majeur. Les réseaux sont des sources de découverte, pas des preuves suffisantes : croiser le post avec une source primaire ou indépendante.
- Les découvertes LinkedIn et Instagram entrent dans les **mêmes 5–9 projets**, avec la même analyse DA approfondie, image authentique, liens du post et du recoupement, et vérification anti-doublons ; pas de flux social séparé.
- Ne jamais modifier l'interface `index.html` dans une vague. Conserver `radar_added_at` initial et le registre anti-doublons cumulatif.

## Veille test manuelle — priorité éditoriale confirmée le 11 novembre

À chaque demande « lance la veille », rechercher ET publier immédiatement **5 à 7 nouveaux projets** (minimum 5), avec analyses DA concrètes, images authentiques pertinentes et anti-doublons vérifiés. Priorité : concerts, spectacles, shows TV, clips, scénographie et set design, grands événements de lancement de produit, de marque et branding événementiel. Au plus **1 à 2 projets secondaires** par vague, uniquement si leur intérêt DA est manifeste. Sites spécialisés, LinkedIn et Instagram explorés à chaque vague ; posts sociaux recoupés. Ne pas se contenter de déclencher une automatisation : vérifier les écritures GitHub. Ne pas inventer de validation navigateur si non effectuée.


## Voix éditoriale validée — 11 novembre 2026 (tous les canaux)

Cette évolution s'applique sans exception aux fiches de la veille principale, aux repérages LinkedIn et Instagram et aux futures publications. **Conserver l'identité existante** : parole de DA expérimenté, vivante, directe, accessible, sans ton scolaire. Éviter le tutoiement récurrent (« tu vois », « regarde », « tu comprends »), qui peut infantiliser ; préférer le **regard partagé**, sans le répéter mécaniquement : « Si on regarde… », « En observant… », « Ce qui se joue ici… », « On aurait pu… », « Toute la question est… ». Alterner les constructions et les rythmes ; le « on » n'est pas obligatoire à chaque phrase.

- **Idée avant inventaire.** Entrer par le parti pris et le mécanisme visuel ; nommer les détails techniques seulement lorsqu'ils éclairent ce mécanisme.
- **Choix et alternatives.** Quand c'est utile, comparer au moins une option que l'équipe aurait pu choisir et expliquer ce que le parti pris retenu gagne ou perd. Ne pas inventer d'options présentées comme ayant été réellement envisagées.
- **Perception et émotion.** Relier les éléments observables à leur effet possible sur l'attention, la présence, l'échelle, le rythme, la compréhension ou l'émotion. Éviter les raccourcis « grand écran = immersion » et « lumière = émotion ».
- **Esprit critique.** Formuler une limite, une tension ou une question de conception seulement si elle est justifiée. Ne pas produire une critique de façade ni une approbation systématique.
- **Sources et théorie.** Croiser les sources professionnelles, les propos des créateurs et, lorsque les documents sont effectivement accessibles et lus, la bibliothèque PDF Drive. Distinguer clairement les faits attestés, les hypothèses DA et les effets supposés. Ne pas prétendre avoir consulté un PDF non lu ; ne pas inventer de citations.
- **Digestion.** Phrases et paragraphes de longueurs variées, 2 ou 3 mouvements argumentatifs utiles, mots mis en valeur avec parcimonie. Éviter le doublon entre intro, points et takeaway. Le takeaway doit apporter une généralisation concrète, pas recopier un point.
- **Réécriture.** Préserver tous les faits, noms, nombres, sources, URLs, visuels, horodatages de publication et identifiants. Ne modifier que les champs rédactionnels. Ne pas imposer une grille fixe ni ajouter des affirmations non sourcées.
- **Contrôle.** Relire comme un DA contradicteur : qu'est-ce qui est visible ? qu'est-ce qui est attesté ? qu'est-ce qui relève de l'interprétation ? quelle décision pourrait être discutée ? Vérifier que chaque paragraphe apprend quelque chose de distinct.


## Parcours de lecture obligatoire — validé le 11 novembre 2026
Pour toute veille, commencer par une photographie réelle du projet, claire, directement associée à la source. Sans visuel vérifiable, ne pas publier dans le flux principal ; conserver l'article en attente sans effacer ses données. Chercher idéalement plusieurs angles et choisir l'image qui explique le mieux le dispositif, pas la plus spectaculaire.
Le décryptage doit suivre le chemin naturel : **ce qu'on regarde → l'idée du projet → comment les choix visuels produisent un effet → ce qu'un DA peut en retenir**. La première partie doit décrire simplement le lieu, les éléments et les relations visibles, avant toute interprétation. Le concept doit être énoncé en une phrase claire. Puis seulement proposer des hypothèses d'intention justifiées par des indices précis, et une contre-lecture quand elle est utile. Garder un ton oral, concret et non scolaire : les étapes structurent le raisonnement, elles ne doivent pas devenir un formulaire rigide. Chaque analyse doit pouvoir être comprise en regardant son image. Ne pas fabriquer d'observations ou de visuels et ne pas modifier le site pour cacher les erreurs.


## Garde-fous interface mobile et PWA — 11 novembre 2026
- Une seule chaîne de rendu pour la veille : `refreshRadar()` → `drawFeed()`. Ne jamais réintroduire un script de secours qui remplace `#feed` par des cartes construites avec `createElement` ou affiche « Veille restaurée » ; ce rendu ancien cassait les décryptages sur mobile.
- Avant toute modification de `index.html`, contrôler les balises `<script>` / `</script>`, la structure des cartes et l'ouverture des décryptages en largeur mobile. Vérifier particulièrement les règles `display:grid` et `grid-template-columns` appliquées aux contrôles et au contenu.
- Conserver une archive permanente des analyses publiées, indépendante des filtres de la veille principale, de l'historique « Vu » et du délai de 72 h.
- Le service worker doit être versionné lors d'une correction d'interface et ne doit jamais servir un ancien `index.html` ou d'anciens JSON éditoriaux depuis son cache. Ne pas remettre en cache l'ancienne page HTML.
- Pour une publication éditoriale, ne pas toucher à `index.html` ni au service worker. Pour un correctif UI explicitement demandé, lire les SHA à jour, effectuer un changement minimal, puis revérifier le HTML et les données.


## Veille sociale dynamique et navigation — 11 novembre 2026
- Le flux LinkedIn/Instagram dynamique est `data/social-posts.json`, chargé à chaque actualisation par `refreshRadar()`. Conserver le JSON cumulatif, les sources, les analyses et les images ; ne pas modifier `index.html` pour publier une veille.
- Pour chaque nouveau post, fournir `title`, `author`, `category`, `url`, `image` (HTTPS réellement liée au projet), `analysis` (`intro`, au moins deux `points`, `takeaway`, `tip` facultatif), `sources` (au moins une source complémentaire vérifiée), et `published_at`. Les anciennes cartes codées dans le site sont historiques, pas une preuve de mise à jour.
- Explorer LinkedIn et Instagram à chaque vague de 6 h, 12 h, 16 h et 20 h, sans quota de posts ; consigner séparément les ajouts presse, LinkedIn et Instagram, y compris zéro si aucune piste suffisamment fiable.
- Une navigation fraîche doit commencer en haut de page ; le retour navigateur à une lecture en cours peut conserver sa position. Ne pas forcer un scroll pendant une lecture ou un retour arrière.


## Directive éditoriale du 11 novembre 2026 — intention, non insight

Dans les analyses de direction artistique, ne pas confondre **insight publicitaire** (vérité/tension sur un public) et **intention artistique** (effet ou expérience recherchés). Utiliser la structure de lecture **L'essentiel / Intention / Idée & DA / Pour un DA** pour les nouvelles analyses et lors de la révision des articles historiques, y compris LinkedIn et Instagram. Si l'intention n'est pas documentée, écrire explicitement qu'il s'agit d'une hypothèse de lecture, sans attribuer cette hypothèse au créateur.

**L'essentiel** : projet, fait vérifiable et choix décisif. **Intention** : visée artistique attestée ou interprétation prudente. **Idée & DA** : comment les moyens observables (espace, scénographie, cadrage, couleur, matière, lumière, vidéo, rythme) produisent l'effet possible, sans confondre effet perçu et intention. **Pour un DA** : principe concret transférable, spécifique à ce projet.

Conserver une voix parlée de DA expérimenté, directe, exigeante et nuancée ; une idée forte par analyse, phrases courtes, sans répétition entre aperçu, développement et conclusion. Une critique ou une alternative n'est ajoutée que lorsqu'elle éclaire réellement le choix, jamais pour remplir une case. Ne pas ajouter de volume ni de rubriques. Rectifier les imprécisions conceptuelles plutôt que les valider automatiquement. Cette règle vaut pour les fondations, les articles existants et les productions futures ; préserver les données, les visuels vérifiés et l'interface.


## Garde-fou permanent — lisibilité des décryptages (11 novembre 2026)
- Audit avant toute publication ou réécriture : chaque paragraphe doit apporter une idée nouvelle, observable ou argumentée. Supprimer les répétitions entre aperçu, points, takeaway et conseil.
- Viser environ 150 à 200 mots de texte d'analyse pour les cas courants, sans plafond rigide : conserver davantage de matière uniquement si elle enrichit réellement la lecture.
- Préférer 2 à 3 mouvements argumentatifs nets ; un quatrième seulement si une idée distincte le justifie. Éviter les introductions qui répètent le premier point et les conclusions qui redisent l'introduction.
- À chaque choix visuel/scénographique décrit, répondre à « qu'est-ce que cela change pour le regard, le récit, l'espace ou le public ? ». Refuser les inventaires techniques sans conséquence perceptive.
- Maintenir la distinction fait vérifié / intention attestée / hypothèse de lecture / effet possible. Ne jamais inventer de ressenti ou d'intention.
- Test final de lecture mobile : après environ une minute, le lecteur doit comprendre un choix artistique décisif, son effet et un principe transférable. Lire à voix haute ; couper les phrases lourdes, le jargon et les tics de langage.
- Préserver toutes les clés JSON, sources, images, liens, archives et articles ; ne pas modifier index.html pour une correction éditoriale. Relire et valider le JSON après chaque écriture ; vérifier le nombre d'analyses et les liens avec le flux.
- Appliquer ces règles à la veille principale, aux posts LinkedIn et Instagram et aux contenus existants lors de leur révision. La qualité prime sur les quotas et la réduction mécanique du nombre de mots.


## Objectifs de collecte par vague — 11 novembre 2026
- Quatre vagues quotidiennes prévues à 6 h, 12 h, 16 h et 20 h (heure de Paris).
- Trois flux indépendants : **5 à 9 nouveaux articles qualifiés dans la veille principale**, **5 à 9 nouveaux posts LinkedIn qualifiés**, **5 à 9 nouveaux posts Instagram qualifiés** à chaque vague. Ce sont des objectifs distincts, pas un total commun. Les cinq minimum représentent un objectif de prospection active, jamais un prétexte pour publier des contenus faibles ou inventés.
- Priorité absolue aux concerts, scénographies, spectacles vivants, shows TV, clips musicaux et lancements/événements de marque à forte direction artistique ou set design. Les catégories du référentiel Excel (graphisme, architecture, objet, etc.) restent secondaires, à sélectionner seulement si leur apport DA est particulièrement fort.
- Chaque ajout doit avoir une source authentique, un lien opérationnel, un visuel réel pertinent et vérifié, une analyse concise et utile, et aucun doublon. Les posts LinkedIn/Instagram doivent être recoupés avec une source complémentaire quand possible ; distinguer faits et interprétations.
- Si moins de cinq contenus vérifiés existent dans un flux, publier uniquement les contenus solides, documenter le nombre réel et les recherches effectuées, sans recycler ni inventer. Bilan séparé : veille principale / LinkedIn / Instagram, avec nombres recherchés, retenus et publiés.
- Pour LinkedIn et Instagram, alimenter `data/social-posts.json` de façon cumulative ; ne jamais annoncer un objectif atteint si le fichier n'a pas effectivement reçu les nouveaux posts. Ne pas toucher à `index.html` pour la publication.


## Ajustement validé — quotas sociaux (11 novembre 2026)
- **Veille principale : 5 à 9 articles qualifiés par vague** (inchangé).
- **LinkedIn : 3 à 5 posts qualifiés par vague** ; **Instagram : 3 à 5 posts qualifiés par vague**, séparément. Ces nouveaux objectifs remplacent les anciens quotas sociaux de 5 à 9.
- Ce sont des objectifs de prospection et non des minima forcés de publication : ne jamais sacrifier la qualité, la vérification, la pertinence visuelle ou l'absence de doublons pour atteindre un chiffre.
- Lorsqu'un projet apparaît sur plusieurs canaux, croiser les sources et enrichir son analyse plutôt que dupliquer les décryptages. Compter et annoncer les publications effectives par flux.


## Garde-fous techniques des vagues de veille — 11 novembre 2026
- **Avant** toute vague : lire les dernières versions et SHA de `data/feed.json`, `data/analyses.json`, `data/social-posts.json` ; conserver une copie logique des entrées existantes et relever leurs comptes. Ne jamais repartir d'un tableau vide à la suite d'une erreur de lecture.
- **Validation préalable** : vérifier que le JSON est valide, que chaque nouvel article possède un URL source unique, une image réelle pertinente vérifiée, une analyse complète (intro/points/takeaway), et que tous les articles du flux ont une analyse correspondante. Vérifier les doublons inter-flux, dates et provenance.
- **Écriture prudente** : utiliser le SHA courant pour chaque mise à jour GitHub. Si conflit, relire la version actuelle et fusionner sans écraser les ajouts concurrents. Ne jamais forcer un remplacement à l'aveugle.
- **Après écriture** : relire les trois fichiers depuis GitHub ; comparer les comptes et vérifier que les anciennes entrées subsistent, que les nouvelles sont présentes, que les liens d'articles correspondent aux analyses, et que le JSON est valide. En cas d'échec, ne pas annoncer la vague comme publiée.
- **Tolérance aux incidents** : un site source indisponible, un visuel cassé ou une source sociale non vérifiable exclut uniquement le candidat concerné. Si GitHub ou un connecteur est inaccessible, ne pas modifier les données ; signaler l'échec, son périmètre et ce qui reste intact. Ne pas inventer de résultat ni garantir une reprise automatique qui n'est pas programmée.
- **Non-régression** : ne pas modifier `index.html`, le service worker, la navigation, ni la mise en page pendant une vague éditoriale. Aucun fichier existant ne doit être vidé, réinitialisé ou tronqué pour satisfaire un quota.
- **Compte rendu** : indiquer séparément pour la presse, LinkedIn et Instagram le nombre de candidats retenus et réellement publiés, ainsi que les erreurs éventuelles. Une publication n'est confirmée qu'après relecture des fichiers ; la vérification visuelle du site reste un contrôle supplémentaire distinct.


## Règle prioritaire du 12 novembre 2026 — visuel authentique obligatoire

**Décision utilisateur : RADAR DA ne publie désormais que des veilles accompagnées d'un visuel authentique du projet, vérifié et utilisable.** Cette règle annule explicitement la règle « publication sans photographie » du 11 novembre et prévaut sur toute ancienne instruction contraire, y compris les consignes des automations. Elle s'applique à la veille principale et aux veilles LinkedIn et Instagram.

Avant publication, rechercher en priorité une photographie ou une image officielle montrant le détail analysé, dans la source, le site du créateur, le dossier de presse ou un média fiable. Vérifier la correspondance exacte avec le projet, l'URL HTTPS directe de l'image, son chargement effectif et les conditions d'utilisation. Ne jamais utiliser de visuel générique, d'une autre œuvre, une capture inventée ou une URL non testée.

Si le visuel est introuvable, non vérifiable ou non réutilisable, **ne pas publier** le candidat ; élargir la recherche à d'autres projets et sources pour tenter d'atteindre les objectifs. Les quotas restent des cibles, jamais une raison d'inventer. Un doublon déclenche une nouvelle prospection, pas l'arrêt de la vague. Ne pas effacer les anciennes fiches sans image : les corriger séparément avec des images vérifiées, sans modifier leur date d'ajout.

Contrôle de livraison : relire les fichiers GitHub après commit, vérifier les liens directs des images et, si possible, le rendu public. Un commit réussi ne prouve pas que les images s'affichent dans le navigateur. En cas d'échec, indiquer les cas concernés et les contrôles impossibles, sans annoncer que le problème est résolu. Ne pas modifier index.html ou le service worker pendant une vague de veille.

## Règle prioritaire — deux veilles sociales autonomes et très larges (11 novembre 2026)

LinkedIn ET Instagram sont chacun une veille créative autonome, non des sous-catégories concerts/clips du flux principal. Explorer largement la direction artistique au sens professionnel : scénographie, set design, studios créatifs, coulisses de fabrication, making-of, direction photo, cinéma, publicité et campagnes, branding visuel, motion design, installations, muséographie, architecture d'expérience, expositions, expériences immersives, design d'objet et d'espace, mode et défilés, graphisme et typographie remarquables, nouveaux outils et procédés, débats et retours d'expérience de professionnels, artistes et collectifs. Prioriser la pertinence de l'observation, l'intention, les choix et l'effet produit plutôt qu'une industrie imposée. Rechercher des POSTS ORIGINAUX sur chacune des deux plateformes, dans plusieurs langues, pays et types de comptes ; lien direct au post, auteur identifié et recoupement indépendant ou source primaire fiable. Chaque vague vise au minimum 3 posts LinkedIn ET 3 posts Instagram, séparément du minimum 5 du flux principal. Ne jamais transférer le manque d'un flux à l'autre, ni annoncer une vague complète si l'un manque. Élargir systématiquement la prospection avant de conclure ; si la plateforme empêche la vérification d'un post, signaler précisément ce blocage. Les images restent facultatives conformément à la règle prioritaire « publication sans photographie ». Ne pas fabriquer de posts ni publier des pages de profil à la place de posts.

## Repli visuel autorisé — 12 novembre 2026

Si aucune image du projet ne peut être réutilisée après recherche raisonnable, choisir une image générique pertinente au thème (concert, scène, scénographie, lumière, etc.) dont la licence autorise réellement la réutilisation sur le site, avec attribution si nécessaire. Étiqueter clairement « Image d’illustration — ne représente pas le projet » sur la carte et le décryptage, en utilisant les champs d'affichage existants ou en adaptant l'interface si nécessaire. Ne jamais présenter l'image générique comme une photographie du projet ni l'utiliser comme preuve d'un détail visuel. Fonder l'analyse sur les sources du projet; vérifier les liens, la licence, les crédits, les doublons et la seconde lecture. Ne pas laisser un sujet publiable en attente au seul motif qu'aucune photographie officielle n'est réutilisable. Publier et contrôler le rendu réel dès que ces conditions sont remplies.

## Règle prioritaire — rythme typographique des analyses (12 novembre 2026)
Chaque analyse doit se lire comme un DA qui parle, pas comme un pavé. Paragraphes courts, une idée par mouvement, articulation claire observation → choix → effet → intention (hypothèse signalée si non documentée). Dans les champs intro, points et takeaway de data/analyses.json, utiliser **...** pour faire ressortir une proposition forte ou 2–5 mots décisifs et *...* pour une nuance ou une hypothèse. Éviter le surlignage et réserver les anciens marqueurs ==...== à la lecture des fiches historiques, où ils s’affichent en gras. Pas d'emphase systématique sur tous les mots ni sur toutes les phrases, pas de gras sur une citation ou un fait non établi. Garder une lecture naturelle, éviter les titres et redites. Vérifier l’affichage du gras et de l’italique. Appliquer aux fiches nouvelles et lors de la révision des anciennes. Cette règle prévaut sur toute consigne ancienne contraire.


## Règle prioritaire du 13 novembre 2026 — illustration contextuelle non bloquante

La qualité de l'analyse et la vérification du projet priment sur l'obtention d'une photographie exacte du dispositif. Chercher d'abord une image du projet en croisant artiste, studio, production, presse et photographe. À défaut, accepter une photo officielle de l'artiste ou du groupe, du scénographe, du studio, une affiche officielle ou un visuel contextuel directement lié au sujet. Identifier honnêtement la nature du visuel (par exemple « portrait de l'artiste, illustration contextuelle ») et ne jamais le présenter comme une preuve visuelle du mécanisme analysé. Le lien canonique vers le projet doit permettre au lecteur de voir l'œuvre. Vérifier que l'image s'affiche et que son utilisation est autorisée, avec crédit si requis. Une image contextuelle pertinente ne bloque donc plus la publication d'une analyse solidement sourcée. Les exigences de fraîcheur, de non-doublon et de valeur DA restent inchangées. Cette règle prévaut sur les anciennes obligations d'image exacte du projet et de mécanisme visible dans la vignette.


## Priorité opérationnelle — qualité du regard sans biais spectaculaire (13 novembre 2026)

**Mission réelle :** proposer une veille DA intéressante et instructive, pas collectionner des prouesses de production. L'intérêt peut venir d'un geste minimal, d'une économie de moyens, d'un choix de costume, de couleur, de cadre, de lumière, de rythme, de typographie, de casting, de chorégraphie ou de direction d'acteurs, autant que d'une grande scénographie.

**Sélection :** évaluer chaque projet sur un choix observable précis, son effet sur la perception et une leçon utile à un DA. Rejeter les banalités descriptives, non les projets modestes. Une intention documentée est idéale ; sinon indiquer clairement une lecture interprétative sans inventer de propos de l'équipe.

**Découverte :** prospection ouverte au-delà du catalogue, avec recherche explicite de clips des dernières 72 heures, concerts, spectacles, télévision, théâtre, performances, installations et lancements scénographiés. Les 182 références servent de base à revisiter par rotation. Ne jamais laisser un quota de sites ou une recherche d'image monopoliser la vague ; rendre compte honnêtement des visites réellement effectuées et de tout objectif non atteint.

**Illustration :** chercher d'abord des images authentiques du projet dans les sources officielles et chez les créateurs, créditer et vérifier les droits de réaffichage. Ne pas substituer un autre projet en le faisant passer pour l'original. Si aucune image exploitable, conserver un lien canonique visible et poursuivre la recherche sur d'autres projets ; ne pas inventer une licence.

**Publication :** une fiche éditorialement solide peut être publiée seule dès qu'elle est vérifiée ; la cible 5–9 reste un objectif, jamais un prétexte à publier du faible. Contrôler doublons et registre historique, préserver archives, écrire les trois fichiers avec SHA frais, relire et vérifier les commits. Ne pas modifier l'interface dans la veille. Distinguer clairement modification de règles et publication effective.


## IDENTIFIANT CANONIQUE GITHUB — GARDE-FOU BLOQUANT (14 novembre 2026)
Le dépôt est **`christopheinalco-crypto/storyboard-radar-da.`** (le point final fait partie du nom). ID numérique GitHub **1449156184**. Toute automatisation, veille, contrôle ou publication doit vérifier le nom exact et cet ID avant de lire ou modifier le dépôt. Utiliser la découverte GitHub si disponible. À défaut, interroger directement https://api.github.com/repos/christopheinalco-crypto/storyboard-radar-da. et comparer les valeurs de full_name et id. Seules ces métadonnées GitHub peuvent confirmer la cible. Si les deux voies échouent, consigner le blocage et reprendre la vague au prochain passage. Interdiction de reconstruire ou supprimer le point. En cas de 404, vérifier d'abord l'identifiant du dépôt, puis le chemin réel du fichier ; un rapport `data/collection_report.json` absent ne prouve pas une panne de connexion. Le site public est `https://christopheinalco-crypto.github.io/storyboard-radar-da./` ; ne pas confondre URL du site et nom du dépôt. Ne jamais annoncer publication réussie sans commit et vérification publique.


## Déclenchements anticipés — 29 novembre 2026

Si une veille se déclenche dans les cinq minutes avant 6 h, 12 h, 16 h ou 20 h Europe/Paris, préparer la collecte et la recherche, attendre l’heure prévue puis traiter ce créneau dès qu’il est échu. Ne pas clore ce passage au seul motif que la vague précédente est terminée. Garder les rattrapages historiques séparés : leurs publications ne remplacent pas celles de l’heure prévue. Le premier déclenchement anticipé a été observé le 30 novembre à 5 h 57 Paris : collecte avant 6 h, trois publications à 6 h 05 et preuve publique exacte relue à 6 h 13 (run 46358116846). Cela valide ce passage ; contrôler les suivants sans présumer leur réussite.

## Intérêt DA des cartes — 30 novembre 2026

L’intérêt DA affiché doit reprendre un extrait propre à l’analyse éditoriale du projet, en priorité sa phrase surlignée. Aucune déduction de rythme, de scénographie ou de relation au public depuis la seule catégorie. Le contrôle Chromium doit comparer le texte de la carte à l’analyse et échouer s’il n’en provient pas. Préserver la vérification des images, décryptages et nouvelles identités exactes.

## Repli de collecte sans identifiants — 30 novembre 2026

Si le connecteur ne permet pas workflow_dispatch et que l'extraction d'un identifiant Git local est refusée, ne pas la réessayer ni attendre un accord pour le travail indépendant. Les mêmes collecteurs publics peuvent tourner localement : python scripts/run-local-collection.py. Ce script rafraîchit seulement les groupes périmés et termine par le contrôle strict de fraîcheur ; --sources ou --rss force un groupe précis. Il n'accède à aucun identifiant et ne publie rien. Sous Windows, un Python officiel portable peut être installé dans le dossier temporaire de la tâche. Enregistrer honnêtement l'exécution locale, ses résultats et ses limites, puis committer les rapports séparément des trois JSON éditoriaux. Le repli couverture/inspection/brief a effectivement ouvert 160 sources sur 182 le 30 novembre ; il ne constitue pas 160 lectures éditoriales. Préserver le refus d'accès aux identifiants : ce repli ne l'annule pas.

## Validation d’une reprise modifiée

Après une modification du mécanisme de reprise, suivre une nouvelle série de trois vagues conformes et au moins neuf projets uniques avec preuve publique exacte. Le repli local installé le 30 novembre est suivi dans local_collection_recovery.validation du registre : les vagues de 16 h et 20 h sont vérifiées (six identités). La suivante doit fournir la troisième preuve ; ne pas confondre cette série avec la validation initiale historique ni avec un créneau manquant.

## Preuve de validation de la reprise — 1er décembre 2026

La série commencée après le repli local du 30 novembre a atteint trois vagues et neuf nouvelles identités : 30 novembre 16 h et 20 h, puis 1er décembre 6 h. Le dernier commit éditorial est 3714d3918fe95fb8dad19a0d921b97b400c2fd2a ; contrôle exact 46609157413, artefact 15466199041. Les trois verification.json ont été relus et les trois archives comparées aux empreintes GitHub. La cadence régulière continue. Le créneau du 1er décembre 6 h a été déclenché à 9 h 31 Paris et livré en retard ; cette validation du parcours ne garantit pas la ponctualité des quatre horaires. Le midi du 30 novembre reste incomplet et hors décompte.

## Reprise après correction du format d’une image — 4 décembre 2026

Une réponse HTTP 200 ne garantit pas le décodage dans Chromium : le CDN de RENT a fourni de l’AVIF avec format=auto. Pour réparer la même photographie, seul le paramètre format peut changer. Le commit de réparation ne crée aucune identité, ne change ni dates, ni analyses, ni registre ; son message porte Radar-Image-Repair-Of suivi du SHA éditorial original. Le résolveur valide la vague originale (un seul commit contenant les trois JSON), puis la correction strictement limitée à l’encodage des images de cette vague. Le contrôle Chromium compare ensuite le flux corrigé au parent de la publication originale : head est le SHA correctif, verified_new_projects doit contenir exactement les identités originales. Conserver les deux SHA et l’échec initial dans le registre ; ne jamais compter la correction comme une nouvelle vague. Une nouvelle série de trois véritables vagues et neuf identités minimum suit ce changement du mécanisme de reprise dans public_render_format_recovery.validation.

Pour une couverture qui reste indécodable, un autre visuel authentique du même projet peut être utilisé après examen effectif. Le commit limité au flux porte Radar-Cover-Repair-Of et le SHA original. data/editorial_execution_state.json doit déjà contenir image_repair_reviews : ancien visuel, nouveau visuel, source consultée dans la relecture originale, crédit, description, type, examen daté et SHA-256 du fichier vu. Le résolveur refuse toute autre modification du texte, de la date, de la liste de fiches, des analyses ou du registre. Chromium doit décoder le remplacement et comparer son empreinte au fichier relu. Conserver la cause inconnue comme telle si le terminal reçoit un JPEG valide mais Chromium échoue ; ne pas inventer un blocage de serveur. L’échec de midi du 4 décembre remet à zéro la nouvelle série de validation ; reprendre trois futurs créneaux complets et neuf identités après ce renforcement.
