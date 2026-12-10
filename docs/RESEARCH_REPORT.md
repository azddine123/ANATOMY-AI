# ANATOMY AI — recherche technique et produit

Vérification du 13 septembre 2026. Décision : livrer un cœur d’atlas réellement exécutable, avec les données indépendantes du moteur. Cette session utilise le Web pour rendre l’application accessible et testable. Unity reste une cible native à évaluer sur appareils, pas un résultat livré.

## Moteur et architecture

Unity 6, C#, URP et Addressables correspondent bien à une application native riche : contrôle du rendu, profiling, bundles et gestion de résidence. La documentation URP recommande de mesurer les coûts du rendu, puis réduire les passes, effets, résolution et fonctionnalités inutiles. Addressables fournit des chargements asynchrones et une gestion des dépendances ; il ne dispense pas de libérer les références. Sources : [Unity URP](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/configure-for-better-performance.html), [Addressables](https://docs.unity3d.com/Packages/com.unity.addressables@2.7/manual/index.html).

L’environnement inspecté ne contient ni Unity Editor, ni Blender, ni SDK Android/iOS, ni appareil de test. Une architecture exclusivement Unity ne pourrait pas être compilée ni inspectée ici. Three.js fournit le rendu glTF, les contrôles orbitaux, le raycasting et les plans de coupe nécessaires au P0. Il permet une première application Web responsive, exportée statiquement, sans serveur requis pour l’atlas. Cette décision est fondée sur les capacités présentes ; elle ne constitue pas une preuve que le Web dépasse Unity sur mobile. [Documentation Three.js](https://threejs.org/docs/).

Le catalogue JSON, les identifiants FMA, les manifests de packs et les commandes de scène sont neutres vis-à-vis du moteur. Le remplacement du renderer implique de réimplémenter caméra, sélection, streaming et UI native. Il ne s’agit pas d’un simple export automatique vers Unity. PostgreSQL et synchronisation cloud sont différés jusqu’à l’authentification utilisateur ; un gateway FastAPI indépendant et testé fournit résolution et validation des commandes.

## Comparaison des références

| Produit | Éléments vérifiés | Implication pour ANATOMY AI |
|---|---|---|
| Anatomy Learning | Rotation, zoom, retrait de structures, systèmes, quiz de localisation ; modèles reproducteurs des deux sexes ; fiche Apple annonçant hors ligne et navigation par régions | Accès direct à la scène, visibilité explicite et recherche vers la structure ; ne pas cacher l’exploration derrière un onboarding |
| Complete Anatomy | Modèles féminin/masculin, mouvement musculaire, cours, radiologie et coupes, personnalisation et AR sur le site officiel | Construire d’abord une bonne exploration ; reporter AR et cours complexes |
| Visible Body Suite / Human Anatomy Atlas | Anatomie macroscopique, microanatomie, coupes et apprentissage dans la suite actuelle | Distinguer les packs de niveaux anatomiques ; une anatomie macroscopique ne doit pas être annoncée « complète » |
| BioDigital Human | Personnalisation de modèles, recherche et isolation ; masquage, labels ; quiz 3D | Commandes de scène réutilisables par apprentissage et futur tuteur ; sauvegardes de vues |

Sources : [Anatomy Learning, site officiel](https://anatomylearning.com/), [fiche Android](https://play.google.com/store/apps/details?id=com.AnatomyLearning.Anatomy3DViewer3&hl=en_US), [fiche Apple](https://apps.apple.com/py/app/anatomy-learning-3d-anatomy/id1593953398?l=en-GB), [Complete Anatomy](https://3d4medical.com/), [Visible Body Suite](https://www.visiblebody.com/anatomy-and-physiology-apps/vb-suite), [BioDigital Studio](https://support.biodigital.com/hc/en-us/articles/16371711287959-Video-Human-Studio-Overview-Creating-and-Customizing-3D-Models).

## Critiques et opportunités

Les avis visibles d’Anatomy Learning contiennent un témoignage daté du 2 mars 2025 décrivant une prise en main difficile pour montrer une structure précise, tout en appréciant la visualisation des couches. Les avis visibles d’août 2026 sont positifs sur la visualisation. Cet échantillon n’établit pas une fréquence statistique des défauts. La réponse produit est une recherche immédiatement accessible, un double-clic de focus et un historique explicite. [Avis Google Play](https://play.google.com/store/apps/details?id=com.AnatomyLearning.Anatomy3DViewer3&hl=en_US).

Une étude retrouvée, « What Faculty and Students Value When Evaluating Human Digital Anatomy Platforms » (Lee et al., 2024), compare six enseignants et 21 étudiants. Le texte indexé distingue leurs priorités de détail et d’utilisabilité. Les résultats de recherche ont cependant renvoyé des pages racines au lieu de l’article stable. Aucun chiffre de supériorité produit n’est retenu sans texte intégral identifié. La synthèse des critiques doit encore être étendue à plusieurs boutiques, versions et langues. Les plaintes de lenteur, prix, crash ou offline ne sont pas présumées récurrentes faute d’échantillon vérifié.

## Sources anatomiques et décisions de licence

| Ressource | Licence vérifiée / réserve | Données et formats | Qualité, volume et mobile | Décision |
|---|---|---|---|---|
| BodyParts3D, archive officielle actuelle | Page du 27/02/2025 : CC BY 4.0 ; attribution obligatoire ; usage commercial et redistribution possibles, sans NC ni SA sur cette distribution | OBJ 4.0 réduit ; tables de concepts et relations. Import observé : 2 905 concepts, 2 234 meshes | ZIP officiel 142 903 898 octets. Géométries sans textures médicales ; réduction existante forte. Audit des surfaces, normales et détails requis. GLB et chargement par packs nécessaires | Importé directement depuis l’archive officielle |
| BodyParts3D, ancien site Anatomography | Ancienne page : CC BY-SA 2.1 Japan, avec renvoi vers l’archive | Même famille de données, conditions de distribution historiques | Ne pas appliquer cette ancienne notice indistinctement aux fichiers acquis depuis l’archive mise à jour | Ancienne notice conservée comme divergence documentée |
| Z-Anatomy | Licence générale CC BY-SA 4.0 ; fichier d’attribution mentionnant notamment une oreille interne CC BY-NC-SA 4.0 | Projet Blender, éléments OBJ et nomenclature ; cardinalité et taille exactes non mesurées dans cette session | Base plus organisée ; retopologie/LOD et audit élément par élément nécessaires. La licence générale ne suffit pas à neutraliser les composants NC | Aucun mesh importé ; audit par composant préalable à usage commercial |
| Visible Human, NLM | Conditions NLM remplacent l’ancien accord depuis juillet 2019 ; accès public sans inscription. Conditions détaillées à vérifier avant intégration | Images CT/MRI et cryosections, GE/raw/rgb, compression Z ; données homme/femme | Données volumiques, pas atlas de meshes directement sélectionnables. Segmentation et construction de surfaces requises ; stockage et formats mobiles à prévoir | Non importé ; piste CT/MRI P3 |
| FMA | Identifiants déjà fournis dans BodyParts3D ; aucune distribution indépendante OWL intégrée. Sources consultées divergent entre CC BY 3.0, 4.0 et notices historiques ; page détaillée officielle inaccessible | Ontologie et relations, pas de géométrie | Apporte identifiants et classification, pas de preuve de voisinage spatial | Réutiliser uniquement les identifiants/relations présents dans la distribution importée ; audit OWL futur |
| OpenStax A&P 2e | Pages consultées affichant désormais CC BY-NC-SA et notice spécifique LLM | Texte pédagogique, pas assets 3D | Utilisable comme piste de lecture ; ne pas ingérer automatiquement dans le corpus commercial | Aucun extrait ni description dérivée distribué dans l’app |

Sources exactes : [BodyParts3D téléchargement](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/download.html), [licence actuelle](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html), [ancienne licence](https://lifesciencedb.jp/bp3d/info_en/license/index.html), [Z-Anatomy License.txt](https://github.com/Z-Anatomy/Models-of-human-anatomy/blob/master/License.txt), [Visible Human accès](https://www.nlm.nih.gov/research/visible/getting_data.html), [NLM conditions](https://www.nlm.nih.gov/databases/download/terms_and_conditions.html), [FMA NCBO](https://bioportal.bioontology.org/ontologies/FMA), [FMA NLM](https://www.nlm.nih.gov/research/umls/sourcereleasedocs/current/FMA/index.html), [OpenStax conditions sur la page rein](https://openstax.org/books/anatomy-and-physiology-2e/pages/25-3-gross-anatomy-of-the-kidney).

## Pipeline et formats

OBJ reste la source d’audit. Le pipeline Python lit les tables officielles et conserve la relation concept → ensemble d’éléments. Il triangule via trimesh, élimine les faces dégénérées, vérifie les coordonnées finies, conserve l’origine commune, passe de Z-up millimètres à Y-up mètres, limite les très grandes surfaces à 7 000 triangles et exporte des packs GLB de 75 meshes maximum. Une seconde passe fournit un LOD de compatibilité CPU de 100 à 220 faces par mesh. Ces LOD ne sont pas de qualité suffisante pour les petits repères anatomiques.

GLB est retenu pour la livraison Web et la portabilité. FBX n’apporte pas de bénéfice à cette étape sans éditeur Unity ; pour la cible native, préférer les assets importés et bundles construits pour chaque plateforme. Aucun matériel propriétaire ni élément de marque des concurrents n’est utilisé.

Les surfaces ne sont pas réassemblées en un corps fusionné : elles doivent conserver leur sélection et leur ID. Le corpus complet représente environ 95,7 MB de GLB avant transport, mais la scène initiale charge 710 meshes répartis sur les packs os/muscles. Les 2 234 meshes ne sont pas chargés au démarrage. Les détails de mesure, limites et résultats sont dans PERFORMANCE.md et import-report.json.

## Recherche restante avant une release mobile

Valider scientifiquement l’organisation, corriger les classifications automatiques, acquérir les données féminines et les structures absentes. Comparer Unity/URP et WebGL sur les mêmes scènes et appareils. Mesurer les pics mémoire et pauses GC pendant les imports. Tester les licences des fontes et bibliothèques de la release. Faire valider l’ergonomie sur tablette et téléphone par des étudiants. Préparer un corpus textuel compatible commercialement, annoté et relu avant toute réponse générative clinique.
