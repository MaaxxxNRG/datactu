/* Datactu : une entrée par jour, la plus récente en premier.
   field = [couleur de fond jour, couleur de fond nuit] du thème. */
var BIRTHS=[904698,902039,877459,872946,877093,883726,916370,911161,888764,832066,774546,747181,770196,761004,782438,826055,831004,823260,775441,787429,796138,805543,795790,800560,796101,793071,790078,774755,741306,740774,759058,764028,757384,767906,775796,807405,803234,792745,793044,799361,806822,829352,818705,828404,824641,832799,823394,821047,811510,818565,798948,783640,769553,758590,753383,735196,742052,725997,677803,660787,645000];
var DEATHS=[552757,538864,551852,562370,582481,551304,562613,558500,567389,560763,568378,565168,544046,554729,549388,554958,562428,550724,567755,550259,560393,554738,535389,532527,537527,534386,532887,529814,540533,528121,540313,544604,539267,543409,547266,540601,541029,545241,562467,519470,538081,526920,531162,542575,548541,551218,545057,569868,569236,559293,593680,593865,606274,609648,613243,668922,661585,675122,639269,643168,651000];
if(BIRTHS.length!==61||DEATHS.length!==61) console.warn("Série démographique incomplète");

window.DAYS=[
{
 "date": "2026-12-30",
 "kind": "bilan",
 "theme": "Bilan 2026",
 "field": [
  "#7ee08a",
  "#1d5b2a"
 ],
 "src": [
  "Bilan 2026",
  "8 chiffres de l'année"
 ],
 "title": "L'année 2026 a apporté huit bonnes nouvelles",
 "lede": "Prix, santé, train : ces bonnes nouvelles reposent sur des chiffres officiels.",
 "card": "Bilan 2026 : huit bonnes nouvelles de l'année",
 "ig": {
  "ro": [
   [
    "+22,4 %",
    "d'entrées au cinéma en 2026"
   ],
   [
    "−7 %",
    "sur le prix du kWh en un an"
   ],
   [
    "85,9 ans",
    "d'espérance de vie pour les femmes"
   ]
  ],
  "chartCaption": "",
  "big": "+22,4 %",
  "bigLabel": "Les entrées au cinéma ont augmenté de 22,4 % de janvier à novembre 2026.",
  "why": "En 2026, la facture d'électricité s'est allégée, les trains et les salles de cinéma se sont remplis, et les cambriolages ont reculé. Chacun de ces huit chiffres est vérifié auprès de sa source officielle."
 },
 "data": {
  "tone": "pos",
  "year": "2026",
  "items": [
   {
    "v": "−7 %",
    "dir": "down",
    "w": "Prix de l'électricité des ménages",
    "d": "Au 1er semestre 2026, un ménage payait en moyenne 24,9 centimes le kWh, taxes comprises, soit 7 % de moins qu'un an plus tôt.",
    "s": "Eurostat",
    "u": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261030-2"
   },
   {
    "v": "85,9 ans",
    "dir": "up",
    "w": "Espérance de vie des femmes",
    "d": "En 2025, l'espérance de vie à la naissance atteint 85,9 ans pour les femmes et 80,3 ans pour les hommes, 0,1 an de plus qu'en 2024.",
    "s": "Insee",
    "u": "https://www.insee.fr/fr/statistiques/8721209"
   },
   {
    "v": "+4 %",
    "dir": "up",
    "w": "Voyageurs dans les trains",
    "d": "Les voyageurs ont parcouru 118 milliards de kilomètres en train en 2025, 4 % de plus qu'en 2024 : c'est un quatrième record d'affilée.",
    "s": "ART",
    "u": "https://www.autorite-transports.fr/wp-content/uploads/2026/06/art-bilan-ferroviaire-france-premiers-chiffres-2025.pdf"
   },
   {
    "v": "+22,4 %",
    "dir": "up",
    "w": "Entrées au cinéma",
    "d": "De janvier à novembre 2026, les salles ont vendu 165,55 millions d'entrées, contre 135,29 millions sur la même période de 2025.",
    "s": "CNC",
    "u": "https://www.cnc.fr/professionnels/communiques-de-presse/avec-plus-de-165-millions-dentree-fin-novembre-la-frequentation-depasse-deja-celle-de-lannee-2025_2711476"
   },
   {
    "v": "−3 %",
    "dir": "down",
    "w": "Cambriolages de logements",
    "d": "Police et gendarmerie ont enregistré 3 % de cambriolages de logements de moins en 2025 qu'en 2024, selon le service statistique de l'Intérieur.",
    "s": "SSMSI",
    "u": "https://www.interieur.gouv.fr/actualites/communiques-de-presse/insecurite-et-delinquance-en-2025-bilan-statistique-et-atlas-departemental"
   },
   {
    "v": "−2,1 %",
    "dir": "down",
    "w": "Émissions de gaz à effet de serre",
    "d": "La France a émis 359 millions de tonnes équivalent CO2 en 2025, hors puits de carbone, contre 367 millions en 2024.",
    "s": "Citepa",
    "u": "https://www.citepa.org/wp-content/uploads/2026/06/Synthese-et-messages-cles-Secten-2026.pdf"
   },
   {
    "v": "−0,7 pt",
    "dir": "down",
    "w": "Jeunes sortis de l'école sans diplôme",
    "d": "En 2025, 7,2 % des 18-24 ans avaient quitté l'école sans CAP, BEP ni bac et sans formation en cours, contre 7,9 % en 2024.",
    "s": "Insee",
    "u": "https://www.insee.fr/fr/statistiques/8992675"
   },
   {
    "v": "692 GW",
    "dir": "up",
    "w": "Renouvelables installées dans le monde",
    "d": "Le monde a installé 692 gigawatts de capacités renouvelables en 2025, un record : le parc mondial a grandi de 15,5 % en un an.",
    "s": "Irena",
    "u": "https://www.zawya.com/en/press-release/research-and-studies/near-700-gw-surge-in-2025-proves-renewable-energy-resilience-dize36ne"
   }
  ]
 },
 "prose": [
  "Une année de chiffres ne se résume pas aux hausses de prix et aux records de chaleur. En 2026, plusieurs indicateurs publiés par la statistique publique sont allés dans le bon sens pour la vie de tous les jours : une facture d'électricité plus légère, des trains mieux remplis, des salles de cinéma qui retrouvent leur public, moins de cambriolages et une espérance de vie qui progresse encore.",
  "Datactu a retenu huit de ces bonnes nouvelles, chacune confirmée par sa source officielle et par un deuxième organisme ou média. La plupart comparent la dernière année publiée à la précédente : 2025 face à 2024 pour les bilans annuels parus en 2026, et 2026 face à 2025 quand les données de l'année en cours existent déjà, comme pour le cinéma ou l'électricité.",
  {
   "h": "Le prix de l'électricité a baissé de 7 % en un an"
  },
  "Selon Eurostat, un ménage français payait en moyenne 24,9 centimes le kilowattheure au premier semestre 2026, taxes et abonnement compris. C'est 7 % de moins qu'au premier semestre 2025, et 3 % de moins qu'au second semestre 2025. Le prix français reste aussi inférieur à la moyenne de l'Union européenne, qui atteint 28,3 centimes. Ces moyennes valent pour une consommation de 2 500 à 5 000 kWh par an : la baisse réelle dépend du contrat et du fournisseur de chacun.",
  {
   "h": "L'espérance de vie a atteint un niveau record en 2025"
  },
  "D'après le bilan démographique de l'Insee publié le 13 janvier 2026, l'espérance de vie à la naissance atteint 85,9 ans pour les femmes et 80,3 ans pour les hommes en 2025. Elle gagne 0,1 an pour les deux sexes et atteint, selon l'Insee, un niveau historiquement élevé. En 2024, les Françaises vivaient déjà plus longtemps que la moyenne des Européennes, 85,8 ans contre 84,4 ans. Le gain reste modeste, et ces chiffres sont encore provisoires.",
  {
   "h": "Les trains ont battu leur record de fréquentation en 2025"
  },
  "Selon les premiers chiffres de l'Autorité de régulation des transports (ART), les voyageurs ont parcouru 118 milliards de kilomètres en train en France en 2025, soit 4 % de plus qu'en 2024. C'est le quatrième record d'affilée. Les RER progressent de 6 %, et l'Île-de-France dépasse pour la première fois son niveau de 2019. Les trains sont aussi mieux remplis : 52 % des places sont occupées en moyenne, près de 77 % dans les TGV. Seule ombre au tableau, les retards des TGV ont un peu augmenté.",
  {
   "h": "Les salles de cinéma ont retrouvé leur public en 2026"
  },
  "Du 1er janvier au 30 novembre 2026, les salles françaises ont vendu 165,55 millions d'entrées, contre 135,29 millions sur la même période de 2025, soit 22,4 % de plus, selon le Centre national du cinéma (CNC). Fin novembre, 2026 avait déjà dépassé toute l'année 2025, qui s'était arrêtée à 156,2 millions d'entrées. Le mois d'août a même établi un record depuis 1980. Les chiffres de décembre ne sont pas encore connus, et ceux de novembre restent des estimations, fiables à 5 % près.",
  {
   "h": "Les cambriolages de logements ont reculé de 3 % en 2025"
  },
  "Le service statistique du ministère de l'Intérieur (SSMSI) a recensé 3 % de cambriolages de logements de moins en 2025 qu'en 2024. D'autres vols reculent aussi : les vols de véhicules baissent de 9 %, et les vols avec armes de 7 %. Ces chiffres ne comptent que les faits enregistrés par la police et la gendarmerie, et un cambriolage qui n'a pas été déclaré n'y figure pas. Le risque reste plus élevé dans les grandes villes, rappelle Dégrouptest à partir de l'atlas départemental publié en juillet 2026.",
  {
   "h": "La France a émis moins de gaz à effet de serre en 2025"
  },
  "Selon le rapport Secten 2026 du Citepa, l'organisme chargé de l'inventaire officiel, la France a émis 359 millions de tonnes équivalent CO2 en 2025, hors puits de carbone, contre 367 millions en 2024. La baisse atteint 2,1 %, soit 7,6 millions de tonnes de moins. Une première estimation, publiée en avril, ne donnait que 1,5 % de baisse. Le ministère chargé de l'écologie parle pourtant d'une baisse légère, qui met en risque les objectifs climatiques du pays : le progrès est réel, mais trop lent.",
  {
   "h": "Moins de jeunes ont quitté l'école sans diplôme en 2025"
  },
  "En 2025, 7,2 % des jeunes de 18 à 24 ans étaient des « sortants précoces » : ils ne suivaient plus d'études ni de formation, et n'avaient ni CAP, ni BEP, ni bac. Ils étaient 7,9 % un an plus tôt, selon l'Insee et le ministère de l'Éducation nationale. Les garçons restent plus concernés que les filles, 8,7 % contre 5,6 %. Dans « L'état de l'École 2026 », le ministère rappelle que cette part a été divisée par cinq depuis la fin des années 1970.",
  {
   "h": "Le monde a installé un record d'énergies renouvelables en 2025"
  },
  "D'après l'Agence internationale pour les énergies renouvelables (Irena), le monde a ajouté 692 gigawatts de capacités renouvelables en 2025, un record. Le parc mondial a grandi de 15,5 % et atteint 5 149 GW. Le solaire en fournit l'essentiel, avec 511 GW, devant l'éolien, avec 159 GW. Les renouvelables représentent 85,6 % des nouvelles capacités électriques de l'année. Une capacité installée ne dit pas combien d'électricité est produite, et l'Irena a ensuite révisé le total à 693 GW en juillet.",
  "Ces huit chiffres ne gomment pas le reste de l'année, et certains progrès restent fragiles, à commencer par la baisse des émissions, jugée trop lente. Ils montrent pourtant que des tendances de fond tiennent bon : on vit un peu plus longtemps, on prend davantage le train, on retourne au cinéma et on paie son électricité un peu moins cher. Rendez-vous demain, 31 décembre, pour l'autre colonne du bilan, celle des mauvaises nouvelles."
 ],
 "sources": [
  {
   "t": "Eurostat, Household electricity prices ease in 1st half of 2026",
   "u": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261030-2",
   "d": "Source officielle : prix de l'électricité des ménages par pays, 30 octobre 2026."
  },
  {
   "t": "Euronews, Dans l'UE, les factures d'électricité et de gaz des ménages ont reculé au 1er semestre 2026",
   "u": "https://fr.euronews.com/2026/11/12/dans-lue-les-factures-delectricite-et-de-gaz-des-menages-ont-recule-au-1er-semestre-2026",
   "d": "Recoupement : 24,9 € les 100 kWh en France, −7 % en un an (12 novembre 2026)."
  },
  {
   "t": "Insee, Bilan démographique 2025 (Insee Première n° 2087)",
   "u": "https://www.insee.fr/fr/statistiques/8721209",
   "d": "Source officielle : espérance de vie à la naissance en 2025, publiée le 13 janvier 2026."
  },
  {
   "t": "Vidal, La baisse des naissances s'est poursuivie en 2025 en France",
   "u": "https://www.vidal.fr/actualites/37334-la-baisse-des-naissances-s-est-poursuivie-en-2025-en-france-les-deces-sont-desormais-plus-nombreux-insee.html",
   "d": "Recoupement : 85,9 ans pour les femmes, 80,3 ans pour les hommes (15 janvier 2026)."
  },
  {
   "t": "Autorité de régulation des transports, Marché du transport ferroviaire, premiers chiffres 2025 (PDF)",
   "u": "https://www.autorite-transports.fr/wp-content/uploads/2026/06/art-bilan-ferroviaire-france-premiers-chiffres-2025.pdf",
   "d": "Source officielle : fréquentation, occupation et ponctualité des trains en 2025."
  },
  {
   "t": "L'Écho touristique, Le rail français face à son succès",
   "u": "https://www.lechotouristique.com/article/le-rail-francais-face-a-son-succes-rames-pleines-offre-stagnante-et-prix-contrastes",
   "d": "Recoupement : quatrième record consécutif de fréquentation (25 juin 2026)."
  },
  {
   "t": "CNC, Avec plus de 165 millions d'entrées fin novembre, la fréquentation dépasse déjà celle de l'année 2025",
   "u": "https://www.cnc.fr/professionnels/communiques-de-presse/avec-plus-de-165-millions-dentree-fin-novembre-la-frequentation-depasse-deja-celle-de-lannee-2025_2711476",
   "d": "Source officielle : entrées en salles de janvier à novembre 2026."
  },
  {
   "t": "The Media Leader, Les salles ont déjà dépassé 2025 avec 165,55 millions d'entrées",
   "u": "https://fr.themedialeader.com/les-salles-ont-deja-depasse-2025-avec-16555-millions-dentrees/",
   "d": "Recoupement des chiffres du CNC."
  },
  {
   "t": "Ministère de l'Intérieur, Insécurité et délinquance en 2025 : bilan statistique et atlas départemental",
   "u": "https://www.interieur.gouv.fr/actualites/communiques-de-presse/insecurite-et-delinquance-en-2025-bilan-statistique-et-atlas-departemental",
   "d": "Source officielle : −3 % de cambriolages de logements (9 juillet 2026)."
  },
  {
   "t": "Vie publique, Insécurité et délinquance : les premiers chiffres pour 2025",
   "u": "https://www.vie-publique.fr/en-bref/301862-insecurite-et-delinquance-les-premiers-chiffres-pour-2025",
   "d": "Recoupement : cambriolages −3 %, vols de véhicules −9 %, vols avec armes −7 %."
  },
  {
   "t": "Dégrouptest, Les cambriolages ont reculé en 2025",
   "u": "https://www.degrouptest.com/actualite/cambriolages-recul-2025-ssmsi-disparites-regionales",
   "d": "Recoupement et écarts entre territoires (8 août 2026)."
  },
  {
   "t": "Citepa, Secten 2026, synthèse et messages clés (PDF)",
   "u": "https://www.citepa.org/wp-content/uploads/2026/06/Synthese-et-messages-cles-Secten-2026.pdf",
   "d": "Source officielle : 367 Mt CO2e en 2024, 359 Mt CO2e estimées en 2025, −2,1 %."
  },
  {
   "t": "Ministère de la Transition écologique, fiche Secten 2026 (PDF)",
   "u": "https://www.ecologie.gouv.fr/sites/default/files/documents/Fiche_SECTEN_2026_V4_mini-site_SNBC_clean.pdf",
   "d": "Recoupement : 359,4 Mt CO2e en 2025 hors puits de carbone."
  },
  {
   "t": "Insee, Niveau de formation (sortants précoces)",
   "u": "https://www.insee.fr/fr/statistiques/8992675",
   "d": "Source officielle : 7,2 % de sortants précoces en 2025, 7,9 % en 2024 (7 décembre 2026)."
  },
  {
   "t": "Ministère de l'Éducation nationale (DEPP), L'état de l'École 2026 (PDF)",
   "u": "https://www.education.gouv.fr/sites/default/files/document/l-tat-de-l-cole-2026-523020.pdf",
   "d": "Recoupement : 7 % de sortants précoces en 2025."
  },
  {
   "t": "Irena, Near-700 GW surge in 2025 proves renewable energy resilience (communiqué)",
   "u": "https://www.zawya.com/en/press-release/research-and-studies/near-700-gw-surge-in-2025-proves-renewable-energy-resilience-dize36ne",
   "d": "Source officielle : 692 GW ajoutés en 2025, +15,5 %, 5 149 GW au total."
  },
  {
   "t": "Anadolu Agency, Global renewable capacity up 15.5% with record growth, IRENA says",
   "u": "https://www.aa.com.tr/en/energy/renewable/global-renewable-capacity-up-155-with-record-growth-irena-says/56030",
   "d": "Recoupement : 692 GW, dont 511 GW de solaire et 159 GW d'éolien (1er avril 2026)."
  }
 ],
 "caveat": "Les années de référence diffèrent selon les chiffres : 2025 face à 2024 pour la plupart des bilans annuels publiés en 2026, janvier à novembre 2026 pour le cinéma, premier semestre 2026 pour l'électricité. Plusieurs valeurs sont provisoires et peuvent être révisées."
},
{
 "date": "2026-12-29",
 "kind": "bars",
 "theme": "Santé",
 "field": [
  "#ff9ec4",
  "#6d1d42"
 ],
 "src": [
  "Douanes (DGDDI)",
  "Nomenclature des prix de vente au détail des tabacs au 1er janvier 2027"
 ],
 "title": "Le paquet de Marlboro passe à 14 € en 2027",
 "lede": "Au 1er janvier, certains paquets prennent jusqu'à 1,40 € de plus.",
 "card": "Prix du tabac au 1er janvier 2027 : le Marlboro passe à 14 €",
 "ig": {
  "ro": [
   [
    "14 €",
    "le paquet de 20 Marlboro au 1er janvier 2027"
   ],
   [
    "+1,40 €",
    "la plus forte hausse sur un paquet de 20"
   ],
   [
    "5 110 €",
    "par an pour un paquet de Marlboro par jour"
   ]
  ],
  "chartCaption": "Prix de vente d'un paquet de 20 cigarettes en France hors outre-mer, en euros : prix en vigueur fin 2026 (pointillé) et au 1er janvier 2027 (barre), pour dix marques courantes.",
  "big": "14 €",
  "bigLabel": "Le paquet de 20 Marlboro coûte 14 € au 1er janvier 2027, contre 13,50 € en 2026.",
  "why": "Un paquet par jour coûtera 5 110 € sur l'année, soit 182,50 € de plus. Sur un paquet à 13,50 €, l'État prélève plus de 11 € en accise et en TVA, selon les douanes."
 },
 "data": {
  "unit": "€ le paquet de 20 cigarettes",
  "unitShort": "€",
  "legend": [
   "Paquet le plus cher",
   "Autres"
  ],
  "extra": {
   "v": "+1,40 €",
   "l": "sur le Sterling SuperKing, la plus forte hausse"
  },
  "years": [
   "Fin 2026",
   "1er janvier 2027"
  ],
  "rows": [
   [
    "Gitanes",
    14.6,
    15
   ],
   [
    "Mayfair",
    13.1,
    14.3
   ],
   [
    "Silk Cut",
    13.1,
    14.3
   ],
   [
    "Sterling SuperKing",
    12.7,
    14.1
   ],
   [
    "Marlboro",
    13.5,
    14
   ],
   [
    "Philip Morris",
    13,
    13.5
   ],
   [
    "Chesterfield",
    13,
    13.5
   ],
   [
    "Camel Blue",
    13,
    13.3
   ],
   [
    "Winston Blue",
    13,
    13.3
   ],
   [
    "Gauloises Blondes",
    13,
    13.2
   ]
  ]
 },
 "prose": [
  {
   "h": "Combien coûte un paquet de cigarettes en 2027 ?"
  },
  "Au 1er janvier 2027, le paquet de 20 Marlboro Red ou Gold passe de 13,50 € à 14 € chez les buralistes en France, hors départements d'outre-mer. C'est ce que fixe la nomenclature des prix publiée par les douanes le 4 décembre 2026, en annexe d'un arrêté du 25 novembre 2026. Philip Morris et Chesterfield montent de 13 € à 13,50 €, Camel Blue et Winston Blue de 13 € à 13,30 €, Gauloises Blondes de 13 € à 13,20 €. Les Gitanes atteignent 15 € le paquet, contre 14,60 € auparavant.",
  "Les plus fortes hausses touchent des marques moins connues. Le Sterling SuperKing 100's prend 1,40 €, de 12,70 € à 14,10 €, soit 11 % de plus d'un coup : c'est le maximum annoncé par Service-public pour un paquet de 20. Mayfair King Size et Silk Cut gagnent 1,20 €, de 13,10 € à 14,30 €. Toutes les références ne bougent pas : certaines gardent leur prix, et l'administration prévoit déjà d'autres changements de tarifs au 1er février, au 1er mars, au 1er juin, au 1er septembre et au 1er novembre 2027.",
  "Pour un fumeur d'un paquet de Marlboro par jour, la facture annuelle passe de 4 927,50 € à 5 110 €, soit 182,50 € de plus sur l'année. Avec des Gitanes, elle atteint 5 475 €. Le tabac à rouler n'échappe pas à la tendance : selon l'OFDT, son prix moyen avait déjà bondi de 70,9 % entre 2017 et 2023, de 11,47 € à 20,60 €.",
  {
   "h": "Pourquoi le prix du tabac augmente-t-il encore ?"
  },
  "Les prix sont proposés par les fabricants, mais ils sont surtout tirés par les taxes. Selon les douanes, sur un paquet « premium » à 13,50 € début 2026, l'accise pesait 8,89 € (un taux de 55 % du prix plus 1,47 € fixe par paquet) et la TVA 2,25 €. Au total, 11,14 € partent en taxes, soit 82,5 % du prix. Le buraliste touche 1,39 €, et il reste 0,97 € au fabricant.",
  "La hausse est continue depuis des années. D'après l'Observatoire français des drogues et des tendances addictives (OFDT), le prix moyen du paquet de la marque la plus vendue est passé de 7,05 € en 2017 à 9,95 € en 2020, puis 10,92 € en 2023, soit près de 49 % de plus en six ans. Le programme national de lutte contre le tabac visait un paquet à 13 € en 2027 : pour le Marlboro, ce seuil est déjà dépassé.",
  "Depuis la loi de financement de la sécurité sociale pour 2023, les taxes sur le tabac sont indexées sur l'inflation, rappelle l'OFDT. La part fixe de l'accise est ainsi passée de 68,10 € pour 1 000 cigarettes en 2023 à 73,30 € en 2026, selon les douanes, soit 7,6 % de plus. Chaque hausse de taxe se répercute ensuite sur le prix demandé aux fumeurs.",
  {
   "h": "Le tabac est-il plus taxé en France qu'ailleurs en Europe ?"
  },
  "La France fait partie des pays qui taxent le plus le tabac en Europe. Selon les données de la Commission européenne compilées par la Tax Foundation, l'accise moyenne sur un paquet de 20 cigarettes atteignait 8,09 € en France au 1er janvier 2026. C'est moins qu'en Irlande, le pays de l'Union qui taxe le plus les cigarettes, avec 10,71 € par paquet. La Tax Foundation souligne que ces écarts de taxes d'un pays à l'autre alimentent les achats à l'étranger et le marché parallèle.",
  "Ces prix ne disent pas tout. Ils valent pour la France hors outre-mer, où les règles et les tarifs sont différents, et ils ne concernent que les références citées : la nomenclature officielle en compte plusieurs centaines. Ils ne disent pas non plus combien de personnes fument, ni combien elles achètent réellement en bureau de tabac. L'OFDT relevait par exemple que les ventes de cigarettes du réseau des buralistes avaient reculé de 7,5 % en 2023, à nombre de jours équivalent, avec 29 122 tonnes vendues."
 ],
 "sources": [
  {
   "t": "Douanes, nomenclature des prix de vente au détail des tabacs au 1er janvier 2027",
   "u": "https://www.douane.gouv.fr/la-douane/opendata/categories/tabacs-manufactures/homologation-des-prix-arretes",
   "d": "Source officielle : liste des prix par référence, annexée à l'arrêté du 25 novembre 2026, publiée le 4 décembre 2026."
  },
  {
   "t": "Service-public, prix du tabac au 1er janvier 2027",
   "u": "https://www.service-public.gouv.fr/particuliers/actualites/A16993?lang=fr",
   "d": "Arrêté du 25 novembre 2026 : hausse jusqu'à 1,40 € pour un paquet de 20, calendrier des prochains changements de prix en 2027."
  },
  {
   "t": "Douanes, fiscalité des tabacs et composition du prix de vente",
   "u": "https://www.douane.gouv.fr/fiche/la-fiscalite-appliquee-aux-tabacs-manufactures-et-la-composition-du-prix-de-vente-au-detail",
   "d": "Composition d'un paquet à 13,50 € au 1er janvier 2026 : accise, TVA, remise du buraliste, part du fabricant."
  },
  {
   "t": "OFDT, tabagisme et arrêt du tabac, bilan annuel",
   "u": "https://ofdt.fr/ofdt/fr/tt_24bil.pdf",
   "d": "Prix moyen du paquet de la marque la plus vendue de 2017 à 2023, ventes de cigarettes, objectifs du programme national de lutte contre le tabac."
  },
  {
   "t": "JeChange, prix des cigarettes au 1er janvier 2027 par marque",
   "u": "https://www.jechange.fr/banques/news/prix-cigarettes-1er-janvier-2027-marlboro-14-euros-paquet-par-jour-5000-euros-liste-par-marque",
   "d": "Recoupement des prix avant et après le 1er janvier 2027 et du coût annuel d'un paquet par jour (recoupé avec Upside24 et le Journal de l'économie)."
  },
  {
   "t": "Tax Foundation, Cigarette Taxes in Europe, 2026",
   "u": "https://taxfoundation.org/data/all/eu/cigarette-taxes-europe/",
   "d": "Accise par paquet de 20 cigarettes dans l'Union européenne au 1er janvier 2026, d'après la Commission européenne (recoupé avec Reason)."
  }
 ],
 "caveat": "Prix de vente au détail homologués pour la France hors départements d'outre-mer, paquet de 20 cigarettes ; « fin 2026 » désigne le prix en vigueur juste avant le 1er janvier 2027. La sélection de dix marques n'est pas représentative de toutes les références, et le prix moyen de l'OFDT ne porte pas forcément sur le même produit chaque année."
},
{
 "date": "2026-12-28",
 "kind": "parts",
 "theme": "Logement",
 "field": [
  "#ffa38f",
  "#6e2418"
 ],
 "src": [
  "Insee",
  "Insee Première n° 2110, la consommation des ménages en 2025"
 ],
 "title": "Le logement absorbe 28 % du budget des ménages",
 "lede": "Loyers, énergie et eau ont coûté 433 milliards d'euros aux ménages.",
 "card": "Logement : 28 % de la consommation des ménages en 2025",
 "ig": {
  "ro": [
   [
    "28 %",
    "pour le logement, l'eau et l'énergie"
   ],
   [
    "12,5 %",
    "pour l'alimentation"
   ],
   [
    "+23 %",
    "de dépenses au resto depuis 2019"
   ]
  ],
  "chartCaption": "Répartition des 1 545,9 milliards d'euros de dépense de consommation des ménages en France en 2025, par poste (comptes nationaux provisoires de l'Insee).",
  "big": "28 %",
  "bigLabel": "En 2025, le logement, l'eau et l'énergie ont pris 28 % des dépenses des ménages.",
  "why": "Le logement pèse plus que les transports (12,6 %) et l'alimentation (12,5 %) réunis. Depuis 2019, les dépenses au restaurant et à l'hôtel ont bondi de 23 % en volume, quand celles d'alcool et de tabac ont chuté de 15,5 %."
 },
 "data": {
  "unit": "milliards d'euros",
  "unitShort": "Md€",
  "parts": [
   [
    "Logement, énergie",
    433
   ],
   [
    "Transports",
    194.9
   ],
   [
    "Alimentation",
    192.8
   ],
   [
    "Restaurants, hôtels",
    141
   ],
   [
    "Assurances, banque",
    121.3
   ],
   [
    "Loisirs, culture",
    107.9
   ],
   [
    "Soins, services divers",
    96.7
   ],
   [
    "Autres postes",
    258.3
   ]
  ],
  "center": {
   "v": "1 546",
   "l": "milliards d'euros"
  },
  "note": "« Autres postes » : santé, meubles, téléphone et internet, alcool et tabac, habits, enseignement, moins 20 milliards d'euros de correction territoriale."
 },
 "prose": [
  {
   "h": "Quelle part de leur budget les ménages consacrent-ils au logement ?"
  },
  "En 2025, les ménages en France ont dépensé 1 545,9 milliards d'euros pour leur consommation, selon les comptes nationaux provisoires publiés par l'Insee en juin 2026 (Insee Première n° 2110). Le premier poste, et de loin, c'est le logement : loyers, eau, électricité, gaz et autres combustibles ont représenté 433 milliards d'euros, soit 28 % du total. Plus d'un euro sur quatre dépensé par les ménages sert donc à se loger, se chauffer et s'éclairer.",
  "Derrière, les transports pèsent 194,9 milliards d'euros (12,6 %) et l'alimentation et les boissons non alcoolisées 192,8 milliards (12,5 %). À eux deux, ces postes restent en dessous du logement seul. Suivent les restaurants et l'hébergement (141 milliards, 9,1 %), les assurances et services financiers (121,3 milliards, 7,8 %) et les loisirs, le sport et la culture (107,9 milliards, 7 %). Les habits et chaussures ne représentent plus que 2,8 % du budget, l'enseignement 0,8 %.",
  "La santé ne pèse que 3,9 % de la dépense des ménages, avec 61 milliards d'euros. La raison est connue : l'Insee rappelle que les dépenses payées par les ménages, avant remboursement des mutuelles, ne représentent que 21,5 % de leur consommation de santé. Le reste est financé par les administrations publiques et n'apparaît donc pas dans ce budget.",
  {
   "h": "Pourquoi le logement pèse-t-il autant dans le budget ?"
  },
  "En 2025, la dépense de logement a progressé de 1 % en volume, et ses prix de 1,2 %, selon l'Insee. L'énergie n'est pas en cause cette année : les prix de l'électricité et du gaz ont baissé de 3 % après avoir bondi de 12,4 % en 2024, et les dépenses d'électricité, de gaz et de combustibles sont restées quasi stables (+0,4 %). Ce sont plutôt les loyers qui pèsent : d'après le compte du logement du SDES, le service statistique du ministère, ils ont augmenté de 2,9 % en 2025.",
  "Le SDES, qui compte les dépenses de logement de façon plus large, arrive au même ordre de grandeur : 621 milliards d'euros en 2025, dont 470 milliards de dépenses courantes (loyers, charges, énergie, entretien), soit 28 % de la consommation des ménages, une part en hausse de 0,2 point en un an. Selon le SDES, le poids du logement dans le budget a plus que doublé depuis les années 1960.",
  {
   "h": "Comment les dépenses des ménages ont-elles changé depuis 2019 ?"
  },
  "Par rapport à 2019, avant la crise sanitaire, le panier des ménages s'est transformé. En volume, c'est-à-dire une fois l'effet des prix retiré, les dépenses de restaurants et d'hébergement ont grimpé de 23 %, celles d'information et de communication (téléphone, internet, ordinateurs) de 20,7 % et celles de santé de 16,5 %. Le logement progresse de 6,4 %. À l'inverse, les achats d'alcool et de tabac ont chuté de 15,5 %, ceux d'habits et de chaussures de 10,6 %, et les achats alimentaires reculent de 0,4 %.",
  "Dans l'ensemble, la consommation des ménages a ralenti en 2025 : +0,4 % en volume, après +0,8 % en 2024, alors que les prix de la consommation n'ont augmenté que de 0,8 %, contre 2,2 % un an plus tôt. Les ménages ont préféré mettre de côté : leur taux d'épargne atteint 17,9 % de leur revenu disponible, contre 14,4 % en moyenne entre 2011 et 2019. Les achats de tabac, eux, ont encore baissé de 6,4 %, après −9,1 % en 2024.",
  "Ces parts restent des moyennes nationales : elles ne disent rien de l'écart entre locataires, propriétaires et accédants, ni entre villes et campagnes. Dans les comptes nationaux, le poste logement inclut aussi des loyers dits imputés, c'est-à-dire le loyer que les propriétaires occupants se verseraient à eux-mêmes. Enfin, les chiffres 2025 sont provisoires, et le total intègre une correction territoriale de 20 milliards d'euros liée aux dépenses des touristes."
 ],
 "sources": [
  {
   "t": "Insee, la consommation des ménages en 2025 (Insee Première n° 2110)",
   "u": "https://www.insee.fr/fr/statistiques/9006503",
   "d": "Source officielle : dépense de consommation par poste en milliards d'euros, évolutions en volume et en prix, comparaison avec 2019, taux d'épargne (16 juin 2026)."
  },
  {
   "t": "Vie publique, dépenses pour le logement en 2025",
   "u": "https://www.vie-publique.fr/en-bref/304564-depenses-pour-le-logement-en-hausse-de-04-en-2025",
   "d": "Compte du logement 2025 du SDES : 621 milliards d'euros, logement à 28 % de la consommation des ménages."
  },
  {
   "t": "Banque des Territoires, le logement représente 28 % du budget des ménages",
   "u": "https://www.banquedesterritoires.fr/le-logement-represente-28-du-budget-des-menages",
   "d": "Recoupement du compte du logement : 470 milliards de dépenses courantes, loyers en hausse de 2,9 % (14 septembre 2026)."
  },
  {
   "t": "Insee Première n° 2110, version texte",
   "u": "https://www.insee.fr/fr/statistiques/fichier/version-html/9006503/IP2110.pdf",
   "d": "Texte complet : prix de l'énergie, santé, enseignement (11,6 milliards) et correction territoriale (−20 milliards)."
  },
  {
   "t": "Geopix, où part l'argent des Français en 2025",
   "u": "https://geopix.blog/depenses-menages-francais-2025-logement-transports-alimentation-insee/",
   "d": "Recoupement des parts par poste calculées à partir de l'Insee : logement 28 %, transports 12,6 %, alimentation 12,5 %."
  }
 ],
 "caveat": "Comptes nationaux provisoires de l'Insee pour 2025, dépense de consommation des ménages en valeur (France). Les parts sont calculées sur le total de 1 545,9 milliards d'euros ; « Autres postes » regroupe six fonctions et la correction territoriale de −20 milliards, et le logement inclut les loyers imputés des propriétaires."
},
{
 "date": "2026-12-27",
 "kind": "line",
 "theme": "Économie",
 "field": [
  "#c9a7ff",
  "#3d2470"
 ],
 "src": [
  "Commission de régulation de l'énergie (CRE)",
  "Prix repère de vente du gaz naturel, publications mensuelles 2026-2027"
 ],
 "title": "Le prix du gaz a augmenté de 57 % en un an",
 "lede": "La plupart des ménages au gaz ont une offre indexée sur le prix repère.",
 "card": "Prix du gaz : +57 % entre janvier 2026 et janvier 2027",
 "ig": {
  "ro": [
   [
    "214,37 €",
    "le MWh de gaz au 1er janvier 2027"
   ],
   [
    "+3,9 %",
    "en un mois, après +5,8 % en décembre"
   ],
   [
    "40 %",
    "des ménages au gaz en offre fixe"
   ]
  ],
  "chartCaption": "Prix repère de vente du gaz, moyenne TTC en euros par MWh, au 1er janvier, avril, juillet et octobre 2026, puis au 1er janvier 2027. France.",
  "big": "+57 %",
  "bigLabel": "Le prix repère du gaz est passé de 136,88 € à 214,37 € le MWh en un an.",
  "why": "Depuis la fin des tarifs réglementés en 2023, ce prix sert de référence aux offres indexées, choisies par environ six ménages au gaz sur dix. La CRE explique la flambée par la hausse des prix sur les marchés, après la crise au Moyen-Orient."
 },
 "data": {
  "unit": "euros TTC par mégawattheure",
  "unitShort": "€/MWh",
  "x": [
   "Janv. 2026",
   "Avr. 2026",
   "Juil. 2026",
   "Oct. 2026",
   "Janv. 2027"
  ],
  "series": [
   {
    "name": "Prix repère moyen",
    "v": [
     136.88,
     139.12,
     164.21,
     182.88,
     214.37
    ]
   }
  ],
  "note": "Prix repère de vente du gaz moyen TTC au 1er du mois, tous consommateurs résidentiels confondus, publié par la CRE."
 },
 "prose": [
  {
   "h": "Combien coûte le gaz en janvier 2027 ?"
  },
  "Au 1er janvier 2027, le prix repère de vente du gaz publié par la Commission de régulation de l'énergie (CRE) atteint en moyenne 214,37 euros TTC le mégawattheure. C'est 3,9 % de plus qu'en décembre 2026, où il valait 206,26 euros. Un an plus tôt, en janvier 2026, il n'était que de 136,88 euros : en douze mois, le prix du gaz de référence a donc grimpé de 57 %, soit 77,49 euros de plus par mégawattheure.",
  "Pour la facture de janvier, la CRE estime la hausse à 12 euros TTC en moyenne par rapport à décembre, pour les ménages dont le contrat suit ce prix repère. Ceux qui se chauffent au gaz, et en consomment donc beaucoup plus, la sentent davantage : en octobre 2026 déjà, le kilowattheure leur revenait en moyenne à 0,14557 euro TTC, avec un abonnement de 360,79 euros par an.",
  "Le prix repère n'est pas un tarif imposé. Depuis la fin des tarifs réglementés du gaz, en 2023, il sert de référence aux fournisseurs pour leurs offres indexées et aux consommateurs pour comparer les offres. Au 30 juin 2026, les ménages français détenaient 10,23 millions de contrats de gaz naturel.",
  {
   "h": "Pourquoi le prix du gaz augmente-t-il autant ?"
  },
  "La courbe se lit en deux temps. Début 2026, le prix repère reste presque stable : 139,12 euros en avril. Puis, au 1er mai, il bondit de 15,4 %, à 160,54 euros. La CRE l'explique par la guerre en Iran et la crise au Moyen-Orient, qui ont fait monter les prix sur les marchés du gaz, jusqu'à les doubler par moments. Après un repli en juin, à 152,86 euros, il reprend 7,4 % au 1er juillet, à 164,21 euros, puis atteint 182,88 euros en octobre.",
  "En juillet, la CRE cite aussi la hausse des coûts de fourniture, notamment des certificats d'économies d'énergie, et celle du tarif d'acheminement par les réseaux de distribution. Pour janvier 2027, elle parle d'une « hausse des prix sur les marchés du gaz ». Sa présidente, Emmanuelle Wargon, relie cette tension au recul de l'offre depuis la crise dans le détroit d'Ormuz, qui complique les exportations de gaz du Qatar. Or la France importe 95 % de son gaz.",
  {
   "h": "Qui paie la hausse du gaz en 2027 ?"
  },
  "Tout le monde n'est pas logé à la même enseigne. Environ 40 % des consommateurs résidentiels avaient choisi une offre à prix fixe fin 2025 : leur prix du kilowattheure ne bouge pas chaque mois, même s'ils ont subi en juillet la hausse de la part acheminement. Les autres, environ six ménages au gaz sur dix, ont une offre indexée et encaissent chaque variation mensuelle du prix repère.",
  "Sur la seule seconde moitié de l'année, entre juillet 2026 et janvier 2027, le prix repère a pris 30,5 %, et 54 % depuis avril 2026. Pour un foyer indexé, l'hiver 2026-2027 se chauffe donc à un prix bien plus élevé que le printemps dernier.",
  "Ce chiffre a ses limites. Le prix repère est une moyenne calculée par la CRE pour l'ensemble des consommateurs résidentiels : il ne dit pas ce que paie chaque foyer, qui dépend de son offre, de son usage et de sa consommation. Les montants sont en euros courants, sans correction de l'inflation. Et il ne prédit pas la suite : en septembre, la présidente de la CRE jugeait « vraiment trop tôt » pour avoir de la visibilité sur les prix de 2027."
 ],
 "sources": [
  {
   "t": "Service-public.fr, prix repère du gaz au 1er janvier 2027",
   "u": "https://www.service-public.gouv.fr/particuliers/actualites/A19181",
   "d": "Site officiel de l'administration : 214,37 € TTC/MWh en janvier 2027 contre 206,26 € en décembre 2026 (+3,9 %), environ 12 € de plus sur la facture des offres indexées."
  },
  {
   "t": "CRE, communiqué du 10 juin 2026 : prix repère de juillet 2026",
   "u": "https://www.cre.fr/fileadmin/Documents/Communiques_de_presse/2026/260610_CP_CRE_PRVG_juillet_2026.pdf",
   "d": "Source officielle : 164,21 € TTC/MWh en juillet contre 152,86 € en juin (+7,4 %), causes de la hausse, 40 % de consommateurs en offre fixe."
  },
  {
   "t": "CRE, communiqué du 8 avril 2026 : prix repère de mai 2026",
   "u": "https://www.cre.fr/fileadmin/Documents/Communiques_de_presse/2026/260408_CP_CRE_PRVGmai26.pdf",
   "d": "Source officielle : 160,54 € TTC/MWh en mai contre 139,12 € en avril (+15,4 %), effet de la guerre en Iran et de la crise au Moyen-Orient."
  },
  {
   "t": "Médiateur national de l'énergie (energie-info.fr), prix repère de janvier 2026",
   "u": "https://www.energie-info.fr/janvier-2026-publication-du-prix-repere-du-gaz-par-la-cre/?pdf=7810",
   "d": "Service public d'information : prix repère moyen de 136,88 € TTC/MWh en janvier 2026."
  },
  {
   "t": "AFP via Connaissance des énergies, prix repère de janvier 2027 (10 décembre 2026)",
   "u": "https://www.connaissancedesenergies.org/afp/france-le-prix-de-reference-du-gaz-augmentera-de-39-en-janvier-regulateur-261210",
   "d": "Confirme 214,37 € et 206,26 €, 10,23 millions de contrats, 95 % de gaz importé, explications de la présidente de la CRE."
  },
  {
   "t": "AFP via Connaissance des énergies, prix repère d'octobre 2026 (15 septembre 2026)",
   "u": "https://www.connaissancedesenergies.org/afp/gaz-la-facture-moyenne-2026-superieure-de-120-euros-a-2025-calcule-le-regulateur-de-lenergie-260915",
   "d": "182,88 € TTC/MWh en octobre 2026, prix du kWh et abonnement pour le chauffage, déclarations de la présidente de la CRE."
  }
 ],
 "caveat": "Prix repère moyen TTC publié par la CRE pour le 1er de chaque mois, tous consommateurs résidentiels confondus, en euros courants. Ce n'est pas un tarif imposé : la facture réelle dépend de l'offre (indexée ou à prix fixe), de l'usage et de la consommation."
},
{
 "date": "2026-12-26",
 "kind": "bars",
 "theme": "Santé",
 "field": [
  "#ff9ec4",
  "#6d1d42"
 ],
 "src": [
  "Santé publique France",
  "Bulletin infections respiratoires aiguës, bilan de la saison grippale 2025-2026"
 ],
 "title": "43 % des seniors se passent du vaccin antigrippe",
 "lede": "La vaccination des 65 ans et plus reste loin de l'objectif de 75 %.",
 "card": "Grippe : 43 % des seniors sans vaccin l'hiver dernier",
 "ig": {
  "ro": [
   [
    "56,7 %",
    "des 65 ans et plus vaccinés"
   ],
   [
    "28,9 %",
    "des moins de 65 ans à risque"
   ],
   [
    "75 %",
    "objectif de santé publique"
   ]
  ],
  "chartCaption": "Couverture vaccinale contre la grippe en fin de campagne, en % : saison 2024-2025 (pointillé) et 2025-2026 (barre). France.",
  "big": "43 %",
  "bigLabel": "En 2025-2026, 43 % des 65 ans et plus ne se sont pas fait vacciner contre la grippe.",
  "why": "L'épidémie de grippe touche cet hiver toutes les régions de l'Hexagone. Selon Santé publique France, le vaccin évite environ 9 000 hospitalisations par an chez les 65 ans et plus, mais la couverture reste loin de l'objectif de 75 %."
 },
 "data": {
  "unit": "couverture vaccinale contre la grippe en fin de campagne (%)",
  "unitShort": "%",
  "legend": [
   "65 ans et plus",
   "Autres groupes à risque"
  ],
  "extra": {
   "v": "75 %",
   "l": "objectif de santé publique"
  },
  "years": [
   "2024-2025",
   "2025-2026"
  ],
  "rows": [
   [
    "65 ans et plus",
    53.7,
    56.7
   ],
   [
    "Ensemble à risque",
    46.5,
    49.6
   ],
   [
    "Moins de 65 ans à risque",
    25.3,
    28.9
   ]
  ]
 },
 "prose": [
  {
   "h": "Combien de seniors se font vacciner contre la grippe ?"
  },
  "À la fin de la campagne de vaccination 2025-2026, close le 28 février 2026, 56,7 % des personnes de 65 ans et plus avaient reçu leur vaccin contre la grippe en France, selon Santé publique France. Autrement dit, 43 % ne l'avaient pas fait : autour d'une table de Noël, sur dix grands-parents, plus de quatre ont passé l'hiver sans protection.",
  "Chez les moins de 65 ans atteints d'une maladie chronique qui expose à une grippe sévère, la couverture tombe à 28,9 % : plus de sept sur dix ne sont pas vaccinés. Sur l'ensemble des personnes visées par la campagne, la couverture atteint 49,6 %, soit à peine une sur deux.",
  "C'est pourtant mieux que l'année d'avant. En 2024-2025, la couverture n'était que de 53,7 % chez les 65 ans et plus et de 25,3 % chez les moins de 65 ans à risque. Elle a donc gagné 3 points chez les seniors et 3,6 points chez les plus jeunes à risque. Mais Santé publique France rappelle que les couvertures sont globalement en baisse depuis la crise du Covid-19, et l'objectif de santé publique reste d'au moins 75 %.",
  {
   "h": "Pourquoi la grippe inquiète-t-elle autant cet hiver ?"
  },
  "L'épidémie de grippe 2026-2027 est bien lancée. Dans son bulletin du 23 décembre 2026, Santé publique France indique que toutes les régions de l'Hexagone sont en épidémie, la Corse étant la dernière à basculer, et Mayotte l'est depuis la mi-octobre. Le virus A(H1N1) domine, et les recours aux soins pour grippe sont en nette hausse dans toutes les classes d'âge. L'agence s'attend à une nouvelle hausse dans les deux semaines suivantes, avec un impact potentiellement important sur le système de santé.",
  "L'hiver dernier donne une idée de ce que pèse une épidémie. Celle de 2025-2026 a duré dix semaines dans l'Hexagone, de début décembre 2025 à début février 2026. Elle a entraîné environ 1,2 million de consultations chez le médecin, environ 115 000 passages aux urgences, dont 21 % suivis d'une hospitalisation, et plus de 12 000 décès en excès, toutes causes confondues. La saison précédente, 2024-2025, avait été encore plus sévère, avec près de 30 000 hospitalisations après un passage aux urgences.",
  {
   "h": "Le vaccin contre la grippe sert-il vraiment ?"
  },
  "D'après une estimation publiée par Santé publique France le 19 novembre 2026, la vaccination a évité en moyenne environ 9 000 hospitalisations par an chez les 65 ans et plus, sur les trois dernières saisons, de 2023-2024 à 2025-2026. Avec une couverture de 75 %, l'objectif fixé, davantage de seniors seraient protégés : on en reste à plus de 18 points.",
  "L'écart entre les groupes frappe : les seniors sont près de deux fois plus souvent vaccinés que les moins de 65 ans à risque, alors que ces derniers sont eux aussi exposés aux complications. Chez eux, la couverture n'a jamais atteint un tiers sur les deux dernières saisons.",
  "Ces chiffres ont leurs limites. Ils ne disent pas pourquoi tant de personnes passent leur tour, ni qui s'est fait vacciner hors campagne. Pour la campagne 2026-2027, en cours, les premiers décomptes divergent selon les sources : le vrai bilan ne sera connu qu'à la fin de la campagne."
 ],
 "sources": [
  {
   "t": "Santé publique France, bulletin infections respiratoires aiguës, bilan de la saison 2025-2026",
   "u": "https://www.santepubliquefrance.fr/content/download/814853/5048388?version=1",
   "d": "Source officielle, 15 avril 2026 : couvertures vaccinales au 28 février 2026 (56,7 %, 28,9 %, 49,6 %), passages aux urgences, hospitalisations, décès."
  },
  {
   "t": "Santé publique France, épidémie de grippe 2025-2026 en France hexagonale (BEH n° 22)",
   "u": "https://www.santepubliquefrance.fr/infections-respiratoires-aigues/grippe/article/epidemie-de-grippe-2025-2026-en-france-hexagonale-intensite-moderee-en-ville-mais-elevee-en",
   "d": "13 octobre 2026 : dix semaines d'épidémie, 1,2 million de consultations, 115 000 passages aux urgences dont 21 % hospitalisés, surmortalité."
  },
  {
   "t": "Santé publique France, infections respiratoires aiguës, bulletin du 23 décembre 2026",
   "u": "https://www.santepubliquefrance.fr/sites/default/files/2026-12/bullnat_ira_20261223.pdf",
   "d": "Situation de l'épidémie 2026-2027 : toutes les régions de l'Hexagone en épidémie, virus A(H1N1) dominant."
  },
  {
   "t": "Santé publique France, communiqué du 19 novembre 2026 : vaccination contre la grippe chez les seniors",
   "u": "https://www.santepubliquefrance.fr/sites/default/files/2026-11/cp_vaccination_grippe_hospitalisations_20261119.pdf",
   "d": "Environ 9 000 hospitalisations évitées par an chez les 65 ans et plus, 57 % de seniors vaccinés en 2025-2026, objectif de 75 %."
  },
  {
   "t": "Santé publique France, évolution des couvertures vaccinales contre la grippe saisonnière",
   "u": "https://www.santepubliquefrance.fr/infections-respiratoires-aigues/grippe/article/evolution-des-couvertures-vaccinales-nationales-contre-la-grippe-saisonniere-chez-les-personnes-a",
   "d": "15 septembre 2026 : couvertures 2024-2025 (53,7 % et 25,3 %), en baisse depuis la crise du Covid-19."
  },
  {
   "t": "VIDAL, saison grippale 2025-2026 : la couverture vaccinale gagne des points",
   "u": "https://www.vidal.fr/actualites/37739-saison-grippale-2025-2026-la-couverture-vaccinale-gagne-des-points.html",
   "d": "21 avril 2026 : confirme les couvertures 2025-2026 et leurs hausses sur un an."
  }
 ],
 "caveat": "Couvertures mesurées en fin de campagne (28 février 2026 pour 2025-2026), France ; celle de l'ensemble des personnes à risque en 2024-2025 est déduite de la hausse publiée (+3,1 points). Les décès en excès sont une estimation toutes causes pendant l'épidémie, pas des décès tous dus à la grippe."
},
{
 "date": "2026-12-25",
 "kind": "bars",
 "theme": "Économie",
 "field": [
  "#c9a7ff",
  "#3d2470"
 ],
 "src": [
  "Insee",
  "Note de conjoncture de mars 2025, éclairage sur la consommation des ménages pendant les fêtes"
 ],
 "title": "À Noël, on achète 78 % de livres en plus",
 "lede": "L'effet Noël faiblit pour les bijoux et l'électronique, selon l'Insee.",
 "card": "Noël : on achète 78 % de livres en plus",
 "ig": {
  "ro": [
   [
    "+78 %",
    "de livres en décembre"
   ],
   [
    "+64 %",
    "bijoux (+93 % en 2011-2019)"
   ],
   [
    "+16,9 %",
    "d'achats de biens au total"
   ]
  ],
  "chartCaption": "Surcroît d'achats en décembre par rapport à un mois moyen, en volume, en % : moyenne 2011-2019 (pointillé) et 2024 (barre). France.",
  "big": "+78 %",
  "bigLabel": "En décembre 2024, les Français ont acheté 78 % de livres de plus qu'un mois moyen.",
  "why": "Parmi les produits suivis par l'Insee, le livre est celui dont les achats bondissent le plus à Noël. À l'inverse, l'effet Noël fond pour les bijoux et l'électronique, dont une partie des achats a glissé vers le Black Friday de novembre."
 },
 "data": {
  "unit": "surcroît d'achats en décembre par rapport à un mois moyen (%)",
  "unitShort": "%",
  "legend": [
   "Livres",
   "Autres produits"
  ],
  "extra": {
   "v": "+16,9 %",
   "l": "d'achats de biens en décembre 2024"
  },
  "years": [
   "2011-2019",
   "2024"
  ],
  "rows": [
   [
    "Livres",
    73,
    78
   ],
   [
    "Montres et bijoux",
    93,
    64
   ],
   [
    "Électronique",
    57,
    33
   ],
   [
    "Électroménager",
    21,
    18
   ],
   [
    "Ensemble des biens",
    15,
    16
   ]
  ]
 },
 "prose": [
  {
   "h": "Combien achète-t-on de plus à Noël ?"
  },
  "En décembre 2024, les ménages ont acheté 16,9 % de biens de plus que pendant les autres mois de l'année, en volume, d'après l'Insee. Les fêtes font gonfler presque tous les paniers : les courses alimentaires dépassent de 17 % celles d'un mois moyen, et les achats de vêtements et de chaussures de 24 %.",
  "Le produit qui s'envole le plus, c'est le livre. En décembre 2024, les Français en ont acheté 78 % de plus qu'un mois moyen. Autrement dit, pour 100 livres achetés un mois ordinaire, il s'en achète environ 178 en décembre. Aucun autre produit suivi par l'Insee dans cette étude ne fait mieux à Noël.",
  "Derrière, on trouve les montres et les bijoux, avec 64 % d'achats en plus en décembre 2024. L'électronique, qui regroupe téléphones, télévisions et ordinateurs, progresse de 33 %, et l'électroménager de 18 %. Ces chiffres sont tous mesurés en volume, hors effet des prix : ils comptent les quantités achetées, pas les euros dépensés.",
  {
   "h": "Les achats de Noël ont-ils changé ?"
  },
  "Le livre, lui, ne faiblit pas. Entre 2011 et 2019, son pic de décembre atteignait en moyenne 73 % au-dessus d'un mois ordinaire. Il est monté à 78 % en moyenne sur 2021-2023, puis encore 78 % en 2024. Pour l'ensemble des biens, le surplus de décembre est resté du même ordre : 15 % en moyenne en 2011-2019, 18 % en 2021-2023, 16 % en 2024.",
  "Pour d'autres cadeaux, l'effet Noël s'est nettement tassé. Les montres et les bijoux affichaient 93 % d'achats en plus en décembre en moyenne sur 2011-2019, contre 64 % en 2024. L'électronique est passée de 57 % à 36 % en moyenne sur 2021-2023, puis à 33 % en 2024. L'électroménager recule plus légèrement, de 21 % à 18 %.",
  "L'Insee relie ce recul de l'électronique au Black Friday, fixé au dernier vendredi de novembre. Le surplus d'achats électroniques du mois de novembre augmente depuis 2011 et, depuis 2021, il est même légèrement supérieur à celui de décembre. Une partie des cadeaux high-tech s'achète donc avant les fêtes. En 2024, le Black Friday tombait le 29 novembre, et certaines livraisons ont été comptées en décembre.",
  {
   "h": "Que ne disent pas les chiffres de l'Insee sur Noël ?"
  },
  "Ces pourcentages comparent les achats bruts du mois de décembre à des données corrigées des variations saisonnières, issues des comptes nationaux trimestriels de l'Insee. Ils mesurent un surcroît de quantités achetées, pas un budget. Ils ne disent pas combien chaque foyer dépense pour Noël, ni le prix moyen des cadeaux, ni la part achetée en ligne.",
  "La catégorie livres compte tous les livres achetés en décembre, qu'ils soient offerts sous le sapin ou gardés pour soi. L'étude porte sur les biens : les dépenses de services, comme le restaurant ou les voyages pendant les fêtes, n'y figurent pas. Enfin, la dernière année analysée est 2024 : les mois de décembre 2025 et 2026 n'étaient pas encore étudiés dans cette publication, et elle ne compare pas la France à d'autres pays."
 ],
 "sources": [
  {
   "t": "Insee, Note de conjoncture de mars 2025 : la consommation des ménages pendant les fêtes de fin d'année",
   "u": "https://www.insee.fr/fr/statistiques/fichier/8388028/ndc-mars-2025-ecl4-consonoel.pdf",
   "d": "Source officielle, 18 mars 2025 : tableau des surcroîts de décembre par produit (2011-2019, 2021-2023, 2024)."
  },
  {
   "t": "JeChange, Budget de Noël : les achats des ménages bondissent de 16,9 % en décembre",
   "u": "https://www.jechange.fr/banques/news/budget-noel-achats-menages-16-9-pourcent-decembre-78-pourcent-livres-insee",
   "d": "Recoupement des chiffres 2024 : livres, bijoux, électronique, vêtements, alimentation (6 décembre 2026)."
  },
  {
   "t": "JeChange, Téléphones, télés, ordinateurs : le Black Friday détrône Noël",
   "u": "https://www.jechange.fr/telecom/mobile/news/telephones-teles-ordinateurs-black-friday-detrone-noel-novembre-depasse-decembre-insee",
   "d": "Recoupement des moyennes 2011-2019 et 2021-2023, et du basculement vers novembre (17 décembre 2026)."
  },
  {
   "t": "Insee, Note de conjoncture de mars 2025",
   "u": "https://www.insee.fr/fr/statistiques/8388028",
   "d": "Page de la publication sur le site de l'Insee."
  },
  {
   "t": "Insee, Household consumption during the holiday season (version anglaise)",
   "u": "https://www.insee.fr/en/statistiques/fichier/8539108/ndc-mars-2025-ecl4-ConsoNoel-eng.pdf",
   "d": "Même tableau, recoupement des valeurs par produit et du +16,9 %."
  }
 ],
 "caveat": "Rapport entre la consommation brute de décembre et la consommation corrigée des variations saisonnières et des jours ouvrables, en volume, France, comptes nationaux trimestriels de l'Insee. Moyennes 2011-2019 et 2021-2023 (2020 exclue), et année 2024, dernière année étudiée."
},
{
 "date": "2026-12-24",
 "kind": "line",
 "theme": "Société",
 "field": [
  "#ff6a3d",
  "#8a2a12"
 ],
 "src": [
  "Insee",
  "Insee Focus n° 360, naissances par jour de l'année 2015-2024 (état civil)"
 ],
 "title": "Noël : 22 % de bébés en moins",
 "lede": "Le 25 décembre, jour de l'année où naissent le moins de bébés.",
 "card": "Noël, le jour où naissent le moins de bébés",
 "ig": {
  "ro": [
   [
    "1 600",
    "bébés nés un 25 décembre"
   ],
   [
    "2 030",
    "un jour moyen"
   ],
   [
    "−17,2 %",
    "le 1er janvier"
   ]
  ],
  "chartCaption": "Écart du nombre de naissances à un jour moyen de l'année, en %, du 21 décembre au 2 janvier. Moyennes 2015-2024, France.",
  "big": "−22 %",
  "bigLabel": "C'est le nombre de naissances en moins le 25 décembre, par rapport à un jour moyen en France (moyenne 2015-2024).",
  "why": "Noël est le jour de l'année où il naît le moins de bébés : environ 1 600, contre 2 030 d'habitude. Selon l'Insee, les jours de repos comptent moins d'accouchements programmés, et tout le calendrier des fêtes s'en ressent."
 },
 "data": {
  "unit": "écart à un jour moyen, en %",
  "unitShort": "%",
  "x": [
   "21 déc",
   "22 déc",
   "23 déc",
   "24 déc",
   "25 déc",
   "26 déc",
   "27 déc",
   "28 déc",
   "29 déc",
   "30 déc",
   "31 déc",
   "1er janv",
   "2 janv"
  ],
  "series": [
   {
    "name": "Écart à un jour moyen",
    "v": [
     1.3,
     -3.3,
     -8,
     -12.2,
     -22.2,
     -7.8,
     0.2,
     2.5,
     -0.5,
     -3.5,
     -7.5,
     -17.2,
     -7.8
    ]
   }
  ],
  "note": "25 décembre : −22,2 %"
 },
 "prose": [
  {
   "h": "Combien de bébés naissent le 25 décembre ?"
  },
  "Le 25 décembre est le jour de l'année où il naît le moins de bébés en France. Entre 2015 et 2024, environ 1 600 enfants ont vu le jour chaque 25 décembre, contre 2 030 un jour moyen, selon l'Insee. Cela fait 22,2 % de naissances en moins, soit environ 430 bébés de moins qu'un jour ordinaire. Aucune autre date du calendrier ne descend aussi bas.",
  "Toute la période des fêtes est creuse. Le 24 décembre compte 12,2 % de naissances de moins qu'un jour moyen, le 23 décembre 8,0 % et le 26 décembre 7,8 %. Le Nouvel An suit le même chemin : 7,5 % de moins le 31 décembre et 17,2 % de moins le 1er janvier. Entre les deux, du 27 au 29 décembre, les maternités retrouvent un rythme presque normal.",
  "Le jour de la semaine n'explique pas ce creux. Noël ne tombe pas toujours le même jour, et l'Insee a donc refait le calcul en neutralisant cet effet. Le déficit reste de 21,2 % le 25 décembre, de 16,1 % le 1er janvier et de 10,2 % le 24 décembre.",
  {
   "h": "Pourquoi naît-on moins le jour de Noël ?"
  },
  "L'Insee avance une explication simple : il y aurait moins d'accouchements programmés les jours de repos. Aujourd'hui en France, 7 % des naissances ont lieu par césarienne programmée et 26 % après un accouchement déclenché, qui peut être programmé ou non. Une partie des dates de naissance peut donc être fixée à l'avance, et elle tombe moins souvent un jour férié.",
  "Les autres jours fériés le confirment. Le 1er mai compte 11,0 % de naissances de moins qu'un jour moyen, le 8 mai 9,3 %, le 1er novembre 9,2 %, le 11 novembre 6,6 % et le 15 août 5,7 %. Le 14 juillet est moins touché, avec 3,1 % de moins. Même la rentrée laisse une trace : 2 à 3 % de naissances en moins du 1er au 3 septembre, un creux que l'Insee relie à la garde des enfants et à la présence du personnel médical.",
  "Le même phénomène vide les maternités le week-end. Le dimanche, il naît environ 1 760 bébés, 13,2 % de moins qu'un jour moyen, et le samedi 1 840. Le mardi et le vendredi atteignent environ 2 150 naissances. Ce creux du week-end s'est creusé de 1975 à 1995, passant de 4,5 % à 18,8 %, probablement avec la hausse des accouchements programmés selon l'Insee, avant de revenir à 10,8 % en 2024.",
  {
   "h": "Quel jour naît-on le plus en France ?"
  },
  "Le record revient au 20 juillet : environ 2 210 naissances en moyenne, 9,2 % de plus qu'un jour moyen. Selon l'Insee, ces bébés ont en général été conçus vers le 29 octobre, pendant les vacances de la Toussaint. Juillet est le mois le plus chargé, avec 2 120 naissances par jour, quand mars et avril restent 4 % sous la moyenne. Dans les années 1970, le pic des naissances tombait encore au printemps.",
  "Ces chiffres sont des moyennes sur dix ans, de 2015 à 2024, pour toutes les naissances ayant eu lieu en France, tirées de l'état civil. Ils ne disent pas qui choisit la date ni si les bébés nés autour de Noël arrivent plus tôt ou plus tard que prévu. Ils ne décrivent pas non plus une année précise : ce sont des moyennes, et le jour de la semaine où tombe Noël change d'une année à l'autre."
 ],
 "sources": [
  {
   "t": "Insee Focus 360 : quel jour naît-on le plus ?",
   "u": "https://www.insee.fr/fr/statistiques/8640664",
   "d": "Source officielle, septembre 2025 : écarts au nombre moyen de naissances pour chaque jour de l'année, jours de la semaine, explications (2015-2024)."
  },
  {
   "t": "Ouest-France, Quel jour naît-on le plus en France ? Voici les nouveaux chiffres de l'Insee",
   "u": "https://www.ouest-france.fr/economie/demographie/infographies-quel-jour-nait-on-le-plus-en-france-voici-les-nouveaux-chiffres-de-linsee-eedb9b4a-9469-11f0-8aaf-26b4770f0f96",
   "d": "Recoupement : 2 030 naissances par jour en moyenne, 2 210 le 20 juillet (+9 %)."
  },
  {
   "t": "24matins, une date domine les statistiques de naissances depuis une décennie",
   "u": "https://www.24matins.fr/en-france-une-date-annuelle-domine-les-statistiques-de-naissances-depuis-une-decennie-explications-1395615",
   "d": "Recoupement : environ 1 600 naissances le 25 décembre, soit 22 % de moins."
  },
  {
   "t": "Lola et Louis, date d'anniversaire la plus courante en France",
   "u": "https://www.lolaetlouis.fr/date-anniversaire-plus-courante-france",
   "d": "Recoupement des écarts du 25 décembre (-22,2 %), du 1er janvier (-17,2 %) et du 24 décembre (-12,2 %)."
  },
  {
   "t": "Insee, en un siècle, le pic des naissances s'est décalé de l'hiver à l'été",
   "u": "https://www.insee.fr/fr/statistiques/4655279",
   "d": "Contexte historique : saisonnalité des naissances et creux du week-end."
  }
 ],
 "caveat": "Écarts en % au nombre moyen de naissances par jour, moyennes 2015-2024, naissances ayant eu lieu en France (état civil). Le graphique montre les écarts bruts (la prose cite aussi les écarts corrigés du jour de la semaine) ; la série du week-end depuis 1975 porte sur l'Hexagone jusqu'en 1997, puis sur la France hors Mayotte jusqu'en 2013."
},
{
 "date": "2026-12-23",
 "kind": "line",
 "theme": "Économie",
 "field": [
  "#c9a7ff",
  "#3d2470"
 ],
 "src": [
  "La Poste et Arcep",
  "tarifs du courrier au 1er janvier 2027"
 ],
 "title": "Prix du timbre, +146 % depuis 2015",
 "lede": "La Lettre verte passe à 1,67 € le 1er janvier 2027.",
 "card": "Timbre vert à 1,67 € en 2027 : +146 % depuis 2015",
 "ig": {
  "ro": [
   [
    "1,67 €",
    "la Lettre verte au 1er janvier 2027"
   ],
   [
    "+9,9 %",
    "en un an (1,52 € en 2026)"
   ],
   [
    "1,15 €",
    "le timbre allemand en 2027"
   ]
  ],
  "chartCaption": "Prix de la Lettre verte (lettre de 20 g) au 1er janvier, en centimes d'euro : 2015, 2020, 2025, 2026 et 2027.",
  "big": "+146 %",
  "bigLabel": "de hausse pour la Lettre verte entre 2015 et 2027 : de 0,68 € à 1,67 €, presque deux fois et demie plus cher.",
  "why": "La Poste justifie ces hausses par la baisse continue du courrier et le maintien du service universel partout en France. L'Arcep l'autorise à augmenter ses tarifs de 7,5 % par an en moyenne jusqu'en 2029."
 },
 "data": {
  "unit": "centimes d'euro",
  "unitShort": "cts",
  "x": [
   "2015",
   "2020",
   "2025",
   "2026",
   "2027"
  ],
  "series": [
   {
    "name": "Lettre verte 20 g",
    "v": [68, 97, 139, 152, 167]
   }
  ],
  "note": "Tarif du timbre pour une lettre de 20 g distribuée en trois jours, au 1er janvier de chaque année."
 },
 "prose": [
  {
   "h": "Combien coûte un timbre en 2027 ?"
  },
  "Au 1er janvier 2027, le timbre de la Lettre verte, celui des envois du quotidien jusqu'à 20 grammes, passe de 1,52 € à 1,67 €. Cela fait 15 centimes de plus, soit une hausse de 9,9 % en un an. La Poste a annoncé ces nouveaux tarifs le 27 juillet 2026, après un avis de l'Arcep, le régulateur des postes, rendu le 21 juillet. Concrètement, poster 20 cartes de vœux en janvier coûtera 33,40 € en timbres, contre 30,40 € en décembre 2026 et 13,60 € en 2015.",
  "Le reste de la grille suit le même chemin. La lettre recommandée de 20 grammes passe de 6,11 € à 6,47 €, la Lettre services plus de 3,47 € à 3,67 € et l'e-lettre rouge de 1,60 € à 1,70 €. La lettre internationale devient un tarif unique de 2,45 € pour tous les pays, contre 2,25 € en 2026. Seule l'option de suivi reste à 0,50 €. En moyenne, les tarifs du service universel augmentent de 6,73 %, après 7,4 % en 2026.",
  {
   "h": "Pourquoi le prix du timbre augmente-t-il autant ?"
  },
  "La hausse de 2027 n'a rien d'exceptionnel : le prix grimpe chaque année. La Lettre verte coûtait 0,68 € en 2015, 0,97 € en 2020, 1,39 € en 2025 et 1,52 € en 2026. En douze ans, son prix a augmenté de 146 %, presque deux fois et demie. Depuis 2020, la hausse atteint 72 %, et 20 % rien que sur les deux dernières années. En 2025 déjà, l'ensemble des tarifs du courrier et des colis avait pris 6,8 % en moyenne.",
  "La Poste justifie ces augmentations par la baisse persistante des volumes de courrier et par la nécessité d'assurer le service universel postal avec une qualité élevée, sur tout le territoire. Les chiffres de l'Arcep montrent l'ampleur du recul : les volumes de courrier ont baissé de 8,8 % par an en moyenne entre 2018 et 2023, et le régulateur retient une baisse de 10,3 % en 2026 puis de 9,6 % en 2027. Moins de lettres pour un réseau de distribution qui reste présent partout, cela veut dire un coût plus élevé pour chaque envoi.",
  "Ces hausses sont encadrées. Par une décision du 10 juin 2025, l'Arcep a fixé pour la période 2026-2029 une hausse moyenne de 7,5 % par an au maximum pour les tarifs du service universel, avec un plafond de 10 % sur une seule année. Le régulateur estime que les tarifs de 2027 respectent ce cadre. Avec +9,9 %, la Lettre verte de 20 grammes augmente donc nettement plus vite que la moyenne de la grille, tout en restant juste sous le plafond annuel.",
  {
   "h": "Le timbre est-il moins cher en Allemagne ?"
  },
  "Oui, même si les prix y montent aussi. En Allemagne, le Standardbrief de la Deutsche Post coûte 0,95 € depuis 2025 et passera à 1,15 € le 1er janvier 2027, une hausse de 21 % validée par la Bundesnetzagentur, le régulateur allemand, le 18 décembre 2026. Malgré ce bond, le timbre allemand restera 52 centimes moins cher que la Lettre verte française, qui coûtera environ 45 % de plus.",
  "Pour les ménages français, la facture totale reste modeste, parce qu'on écrit de moins en moins. Selon La Poste, un ménage dépense en moyenne moins de 27 € par an en produits postaux, soit environ 0,1 % de son budget, et cette dépense doit baisser de 8,7 % en 2027 avec la diminution des envois. Le timbre coûte donc beaucoup plus cher, mais on en achète de moins en moins. Acheter son timbre en ligne sur MonTimbrenLigne fait économiser 4 centimes : 1,63 € au lieu de 1,67 €.",
  "Ces chiffres ont leurs limites. Ce sont des prix publics en euros courants, qui ne tiennent pas compte de l'inflation sur la période. La comparaison avec l'Allemagne porte sur deux produits proches mais pas identiques, avec des délais et des conditions de distribution différents. Enfin, la dépense moyenne par ménage ne dit pas qui envoie encore beaucoup de courrier : pour ces foyers, la hausse pèse bien plus que la moyenne."
 ],
 "sources": [
  {
   "t": "La Poste, tarifs au 1er janvier 2027",
   "u": "https://www.caissedesdepots.fr/sites/ms-cdc-fr/files/2026-07/CP_La_Poste_tarifs_au_010127.pdf",
   "d": "Communiqué officiel du 27 juillet 2026 : Lettre verte à 1,67 €, hausse moyenne de 6,73 %, autres tarifs et dépense des ménages."
  },
  {
   "t": "Arcep, avis n° 2026-1295 du 21 juillet 2026",
   "u": "https://www.arcep.fr/uploads/tx_gsavis/26-1295.pdf",
   "d": "Avis du régulateur : Lettre verte de 1,52 € à 1,67 € (+9,9 %), encadrement 2026-2029 et prévisions de volumes."
  },
  {
   "t": "Bundesnetzagentur, porto 2027",
   "u": "https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261218_Porto.html",
   "d": "Régulateur allemand, 18 décembre 2026 : Standardbrief à 1,15 € en 2027, contre 0,95 €."
  },
  {
   "t": "La Poste, tarifs au 1er janvier 2026",
   "u": "https://www.lapostegroupe.com/assets/media/le-groupe-laposte/aIeE8FGsbswqTWUN_CPLaPoste-Tarifscourriercolis2026_.pdf",
   "d": "Communiqué officiel : Lettre verte de 1,39 € (2025) à 1,52 € (2026), 5,6 milliards de lettres par an, dépense des ménages."
  },
  {
   "t": "La Poste, tarifs au 1er janvier 2020",
   "u": "https://www.lapostegroupe.com/assets/media/le-groupe-laposte/ae46a75b-4acc-4681-957f-f5c02171b12e_20190725+CP+Evolution+tarifs+courrier-colis.pdf",
   "d": "Communiqué officiel : Lettre verte de 0,88 € à 0,97 €, hausse moyenne de 4,7 %."
  },
  {
   "t": "La Poste, tarifs au 1er janvier 2015",
   "u": "https://www.lapostegroupe.com/assets/media/le-groupe-laposte/73e03521-9d86-45b4-9b5b-6c47966c19dc_cp_2014_10_01_v2.pdf",
   "d": "Communiqué officiel : Lettre verte de 0,61 € à 0,68 €, hausse moyenne de 7 %."
  }
 ],
 "caveat": "Prix publics de la Lettre verte de 20 g au 1er janvier de chaque année, en euros courants, sans correction de l'inflation. La comparaison avec l'Allemagne porte sur le Standardbrief, dont les délais et conditions de distribution diffèrent."
},
{ "date": "2026-12-22", "kind": "parts", "theme": "Transports", "field": [ "#ffd23f", "#6e5600" ], "src": [ "ONISR", "baromètre mensuel de l'accidentalité routière, novembre 2026" ], "title": "Routes : 72 morts de moins en novembre", "lede": "203 tués dans l'Hexagone en novembre, contre 275 en 2025.", "card": "Routes : 203 morts en novembre, −26 % sur un an", "ig": { "ro": [ [ "203", "tués en novembre 2026" ], [ "−72", "par rapport à novembre 2025" ], [ "+8 %", "de blessés graves sur 12 mois" ] ], "chartCaption": "Les 203 personnes tuées sur les routes de France hexagonale en novembre 2026, selon leur mode de déplacement (chiffres provisoires de l'ONISR).", "big": "−26 %", "bigLabel": "de morts sur les routes de l'Hexagone en novembre 2026 par rapport à novembre 2025 : 203 tués contre 275.", "why": "Plus d'un mort sur deux était en voiture. Mais sur douze mois, le nombre de tués ne baisse que de 2 % et les blessés graves augmentent de 8 % : un bon mois ne fait pas encore une tendance." }, "data": { "unit": "personnes tuées", "unitShort": "tués", "parts": [ [ "Automobilistes", 117 ], [ "Piétons", 38 ], [ "Deux-roues motorisés", 19 ], [ "Cyclistes", 16 ], [ "Autres usagers", 11 ], [ "Trottinettes et EDP", 2 ] ], "center": { "v": "203", "l": "tués en novembre" }, "note": "« Autres usagers » : écart entre le total de 203 tués et les cinq catégories détaillées par l'ONISR." }, "prose": [ { "h": "Combien de morts sur les routes en novembre ?" }, "En novembre 2026, 203 personnes sont mortes sur les routes de France hexagonale, selon le baromètre mensuel de l'Observatoire national interministériel de la sécurité routière (ONISR), publié mi-décembre. Un an plus tôt, en novembre 2025, elles étaient 275. Cela fait 72 morts de moins, soit une baisse de 26 %. Ramené au calendrier, c'est un peu moins de sept morts par jour, contre un peu plus de neuf.", "La baisse touche aussi les accidents moins graves. Dans l'Hexagone, 3 798 accidents corporels ont été recensés, 11 % de moins qu'en novembre 2025, et 1 043 blessés graves, en recul de 17 %. Outre-mer, le bilan va dans l'autre sens : 20 personnes tuées, soit 7 de plus qu'un an plus tôt. Sur la France entière, la Sécurité routière compte 223 morts en novembre 2026, environ 23 % de moins qu'en novembre 2025.", { "h": "Les routes sont-elles plus sûres en 2026 ?" }, "Un seul mois ne fait pas une tendance, et les cumuls de l'ONISR le montrent. Sur les douze derniers mois, de décembre 2025 à novembre 2026, 3 176 personnes ont été tuées sur les routes de l'Hexagone, soit 2 % de moins que sur les douze mois précédents. De janvier à novembre 2026, le compteur affiche 2 884 morts, en baisse de 3 % sur un an. Sur septembre, octobre et novembre, la baisse atteint 8 %, avec 772 tués.", "Les blessés graves, eux, augmentent. Sur douze mois, l'ONISR en estime 18 095, soit 8 % de plus qu'un an plus tôt et 11 % de plus qu'en 2019, l'année de référence d'avant la crise sanitaire. Depuis janvier, ils sont 16 873, en hausse de 9 %. Par rapport à 2019, le nombre de tués sur douze mois n'a reculé que de 2 %. Autrement dit : nettement moins de morts en novembre, mais pas encore de vraie baisse sur la durée.", { "h": "Qui sont les victimes de la route ?" }, "En novembre 2026, plus d'un mort sur deux se trouvait en voiture : 117 automobilistes ont été tués, soit 58 % du total. Viennent ensuite 38 piétons, 19 usagers de deux-roues motorisés (motos, scooters), 16 cyclistes et 2 utilisateurs de trottinettes électriques ou d'autres engins de déplacement personnel motorisés. Les routes hors agglomération restent les plus meurtrières : 126 tués, contre 67 en ville et 9 sur autoroute.", "Les tendances diffèrent selon la façon de se déplacer. Sur douze mois, les morts reculent chez les automobilistes (1 482, −4 %), les piétons (481, −4 %) et les deux-roues motorisés (640, −7 %). Elles augmentent chez les cyclistes (254 tués, +12 %) et chez les utilisateurs de trottinettes et d'engins motorisés (85 tués, +13 %). Par rapport à 2019, les cyclistes tués sont 36 % plus nombreux, alors que les motards et scootéristes tués sont 15 % moins nombreux.", "L'âge compte aussi. Sur douze mois, 952 personnes de 65 ans ou plus ont été tuées sur la route, 3 % de plus qu'un an plus tôt et 12 % de plus qu'en 2019. En novembre, elles représentaient 66 des 203 morts, près d'un tiers. Les 18-24 ans comptent 33 tués en novembre et 500 sur douze mois, en baisse de 2 %, et les moins de 18 ans 14 tués en novembre.", "Ces chiffres ont leurs limites. Ceux de 2026 sont des estimations, arrêtées au 8 décembre, qui peuvent encore bouger ; ceux de 2025 sont définitifs. Les blessés graves sont estimés par un modèle de l'ONISR et de l'université Gustave Eiffel. Le baromètre ne couvre que l'Hexagone et n'avance pas d'explication à la baisse de novembre. Le bilan de décembre, mois des fêtes et des départs en vacances, sera publié le mois prochain." ], "sources": [ { "t": "ONISR, baromètre de l'accidentalité routière, novembre 2026 (PDF)", "u": "https://www.onisr.securite-routiere.gouv.fr/sites/default/files/2026-12/Barometre_M_novembre_2026%20ONISR.pdf", "d": "Source officielle : tués, blessés graves et accidents dans l'Hexagone, par usager, âge et réseau, cumuls sur 3, 11 et 12 mois." }, { "t": "Sécurité routière, chiffres de l'accidentalité routière du mois de novembre 2026", "u": "https://www.securite-routiere.gouv.fr/actualites/chiffres-de-laccidentalite-routiere-du-mois-de-novembre-2026", "d": "Communiqué officiel : Hexagone, outre-mer et France entière (223 tués)." }, { "t": "JeChange, les routes ont fait 203 morts en novembre", "u": "https://www.jechange.fr/assurance/auto/news/routes-203-morts-novembre-2026-quart-de-moins-novembre-2025", "d": "Recoupement : 203 tués contre 275, accidents corporels, cumuls (16 décembre 2026)." }, { "t": "L'Automobiliste, sécurité routière : 203 morts en novembre", "u": "https://lautomobiliste.fr/16/12/2026/securite-routiere-novembre-2026-baisse-mortalite-bilan-onisr/", "d": "Recoupement du bilan mensuel et de la tendance sur douze mois." }, { "t": "CNews, mortalité routière en baisse de 26 % en novembre", "u": "https://www.cnews.fr/france/2026-12-17/mortalite-routiere-le-nombre-de-tues-en-baisse-de-26-en-novembre-en-france", "d": "Recoupement de la baisse de 26 % dans l'Hexagone (17 décembre 2026)." } ], "caveat": "Chiffres provisoires de l'ONISR pour novembre 2026 (arrêtés au 8 décembre), France hexagonale. « Autres usagers » est calculé comme l'écart entre le total de 203 tués et les cinq catégories détaillées ; les parts de l'anneau sont arrondies." },
{
  date:"2026-12-21", kind:"panels", theme:"Politique", field:["#a9b8ff","#232f6b"],
  src:["Journal officiel et HATVP","déclarations de situation patrimoniale d'Emmanuel Macron (2017, 2021, 2026)"],
  title:"Macron : son patrimoine en trois dates",
  lede:"En 2026, l'assurance-vie devient le premier poste financier déclaré.",
  card:"Patrimoine déclaré d'Emmanuel Macron : 2017, 2021, 2026",
  ig:{
    ro:[["113 412 €","un contrat, fin 2021"],["472 378 €","deux contrats, fin 2026"],["3 %","des parts d'une SCI, en 2026"]],
    chartCaption:"Montants déclarés en euros, hors dettes, au 30 novembre 2026 (barre) et en décembre 2021 (pointillé).",
    big:"472 k€",
    bigLabel:"C'est la valeur des deux assurances-vie déclarées fin 2026. Fin 2021, il n'y en avait qu'une.",
    why:"Dans le même temps, les comptes et livrets passent de 466 622 € à 48 266 €. Ces montants incluent des lignes du couple, et pas seulement du président. La HATVP n'a pas encore rendu son avis : aucun total net officiel n'existe pour 2026."
  },
  data:{
    unit:"euros déclarés", unitShort:"€",
    totalLabel:"Somme des postes affichés (hors dettes)",
    panels:[
      {label:"Mars 2017",sub:"Déclaration de candidat",note:"Comptes joints et lignes au titulaire masqué compris, hors dettes (300 490 €). Aucun bien immobilier déclaré.",
       rows:[["Comptes et livrets",116177],["Assurance-vie",91955],["PEA et comptes-titres",65626],["Titres non cotés",62246],["Droits d'auteur à venir",274141],["Immobilier direct et SCI",0]]},
      {label:"Déc. 2021",sub:"Fin du premier mandat",note:"Comptes joints et lignes au titulaire masqué compris, hors dettes (126 854 €). Aucun bien immobilier déclaré.",
       rows:[["Comptes et livrets",466622],["Assurance-vie",113412],["PEA et comptes-titres",70293],["Titres non cotés",23516],["Droits d'auteur à venir",1107],["Immobilier direct et SCI",0]]},
      {label:"Déc. 2026",sub:"Fin du second mandat",note:"Au 30 novembre 2026, comptes joints et lignes au titulaire masqué compris. SCI : 3 % des parts, déclarées 30 €. Tiret : pas de montant trouvé.",
       rows:[["Comptes et livrets",48266],["Assurance-vie",472378],["PEA et comptes-titres",81151],["Titres non cotés",1385],["Droits d'auteur à venir",null],["Immobilier direct et SCI",30]]}
    ]
  },
  prose:[
    {h:"Quel est le patrimoine d'Emmanuel Macron en 2026 ?"},
    "Le Journal officiel du 19 décembre 2026 publie la déclaration de patrimoine de fin de mandat d'Emmanuel Macron, arrêtée au 30 novembre. Premier poste financier : deux assurances-vie, pour 472 378 €. L'une, ouverte en 2011, vaut 153 119 €. L'autre, ouverte en 2023, vaut 319 259 €, et le nom de son titulaire est masqué à la publication.",
    "Viennent ensuite 81 151 € sur des PEA et des comptes-titres, 48 266 € sur les comptes et livrets, et 1 385 € de titres non cotés. Le président déclare aussi 3 % d'une SCI, des parts évaluées à 30 €. Cette société possède une maison de 420 m², achetée 2,3 millions d'euros hors frais, avec 1 099 248 € de travaux.",
    "Côté revenus, la déclaration totalise 974 234 € de mai 2022 à novembre 2026, dont 954 875 € d'indemnités. L'indemnité annuelle était de 207 166 € en 2023 et de 210 807 € en 2025, soit 17 567 € par mois en moyenne cette année-là. S'y ajoutent notamment 13 317 € de plus-values sur l'ensemble de la période.",
    {h:"Qu'est-ce qui a changé depuis 2017 et 2021 ?"},
    "En mars 2017, le plus gros poste était une somme à recevoir : 274 141 € de droits d'auteur pour son livre « Révolution ». Les comptes et livrets totalisaient 116 177 €, l'assurance-vie 91 955 €. Aucun bien immobilier n'était déclaré, ni en 2017 ni en 2021.",
    "Fin 2021, l'argent était surtout sur les comptes et livrets : 466 622 €, dont 166 686 € sur un compte joint. L'assurance-vie se limitait à un contrat de 113 412 €. Cinq ans plus tard, l'ordre s'inverse : les comptes baissent, l'assurance-vie monte. Les sources consultées ne disent pas quelles sommes sont passées d'un placement à l'autre.",
    "Les dettes ont aussi évolué. Un prêt de 350 000 €, souscrit en 2011 pour des travaux, laissait 246 837 € à rembourser en 2017, puis 126 854 € fin 2021. Il a été soldé en mai 2025 par un remboursement de 32 877 €, financé par une vente immobilière. En 2026, la rubrique des dettes personnelles indique « néant ». La SCI, elle, a son propre passif.",
    {h:"Pourquoi n'y a-t-il pas de total officiel en 2026 ?"},
    "La Haute Autorité pour la transparence de la vie publique (HATVP) rendra son avis en janvier 2027. Il portera sur la variation du patrimoine entre le début et la fin des fonctions. Pour le premier mandat, elle avait retenu un patrimoine net, dettes déduites, de 309 655 € en 2017 et de 548 096 € en 2021. Elle avait jugé que cette hausse de 238 441 € ne présentait « pas de caractère anormal ».",
    "Attention donc aux additions rapides. Les trois déclarations mélangent des biens propres, des comptes joints et des lignes au nom d'un autre titulaire, masqué. Emmanuel et Brigitte Macron sont mariés sous le régime de la communauté légale. Quant à la maison, elle appartient à la SCI : son prix ne s'ajoute pas aux placements du président. La somme des barres n'est pas un patrimoine net."
  ],
  sources:[
    {t:"Journal officiel du 19 décembre 2026, déclaration de fin de mandat",u:"https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000055295764",d:"Déclaration officielle, arrêtée au 30 novembre 2026"},
    {t:"Journal officiel du 9 décembre 2021, déclaration de fin de premier mandat",u:"https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044454045",d:"Déclaration officielle de décembre 2021, avec le détail des comptes et du prêt"},
    {t:"Journal officiel, déclaration de candidat de 2017",u:"https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000034674118",d:"Déclaration officielle du début du premier mandat"},
    {t:"HATVP, délibération n° 2021-230 du 14 décembre 2021",u:"https://www.hatvp.fr/wordpress/wp-content/uploads/2021/12/2021-230-Emmanuel-Macron_14122021.pdf",d:"Patrimoine net en 2017 et 2021, avis sur le premier mandat"},
    {t:"HATVP, avis sur le second mandat attendu en janvier 2027",u:"https://www.hatvp.fr/presse/la-haute-autorite-publiera-en-janvier-2027-son-avis-sur-la-variation-de-patrimoine-du-president-de-la-republique",d:"Communiqué de la Haute Autorité, calendrier et objet de l'avis"},
    {t:"Polradar, la déclaration de patrimoine d'Emmanuel Macron",u:"https://polradar.fr/breves/macron-patrimoine-second-mandat/",d:"Relevé de la déclaration de 2026, avec la somme par poste"}
  ],
  caveat:"Montants arrondis à l'euro, additionnés par poste et hors dettes ; ils comprennent des comptes joints et des lignes au nom d'un autre titulaire, masqué au Journal officiel. Le total 2026 des comptes et livrets (dix soldes) est celui calculé par Polradar ; aucun patrimoine net officiel n'existe encore pour 2026."
},
{
  date:"2026-12-20", kind:"bars", theme:"Santé", field:["#ff9ec4","#6d1d42"],
  src:["Drees","enquête Urgences 2013 et 2023 (Études et Résultats n° 1372, juin 2026)"],
  title:"Urgences : +55 minutes en dix ans",
  lede:"La moitié des patients y passait plus de 3 h 10 en 2023.",
  card:"Urgences : 3 h 10 sur place, +55 min en dix ans",
  ig:{
    ro:[["2 h 15","en 2013"],["+55 min","en dix ans"],["6 h 30","si on t'hospitalise ensuite"]],
    chartCaption:"Temps médian passé aux urgences, en minutes (190 = 3 h 10) : en 2013 (pointillé) et en 2023 (barre). Un jour moyen de juin, en France.",
    big:"3 h 10",
    bigLabel:"C'est le temps que la moitié des patients dépasse aux urgences, de l'arrivée à la sortie (France, 2023).",
    why:"Même une simple consultation, sans soin ni examen, prend 20 minutes de plus qu'en 2013. Et ces durées ont été mesurées un mardi de juin choisi hors affluence : les pics d'hiver et les lundis n'y sont pas."
  },
  data:{
    unit:"minutes passées aux urgences (médiane)", unitShort:"min",
    legend:["Parcours le plus long","Autres"],
    extra:{v:"+55 min",l:"pour l'ensemble des patients en dix ans"},
    years:["2013","2023"],
    rows:[
      ["Hospitalisés ensuite",285,390],
      ["Soins et examens",160,235],
      ["Tous les patients",135,190],
      ["Consultation seule",75,95]
    ]
  },
  prose:[
    {h:"Combien de temps passe-t-on aux urgences en France ?"},
    "Aux urgences, la moitié des patients reste plus de 3 h 10 entre l'enregistrement à l'accueil et la sortie. En 2013, c'était 2 h 15. En dix ans, le passage s'est donc allongé de 55 minutes, selon la Drees, le service statistique du ministère de la Santé. C'est, par exemple, arriver à 18 h et ressortir à 21 h 10.",
    "Tout dépend de ce qui t'amène. Pour une consultation seule, sans soin ni examen, la moitié des patients repart en moins de 1 h 35, soit 20 minutes de plus qu'en 2013. Cela concerne environ une personne sur cinq. S'il faut des soins et une prise de sang, une radio ou l'avis d'un spécialiste, la durée médiane monte à 3 h 55, soit 1 h 15 de plus.",
    "Les parcours les plus longs sont ceux des patients hospitalisés ensuite dans un autre service : plus de 6 h 30 pour la moitié d'entre eux, 1 h 45 de plus qu'en 2013. Et pour les 9 % de patients gardés en observation dans l'unité de courte durée des urgences, la médiane atteint 17 h 30.",
    {h:"Pourquoi l'attente aux urgences est-elle si longue ?"},
    "Le temps d'attente avant les premiers soins n'explique pas tout. La moitié des patients est prise en charge moins de 30 minutes après l'enregistrement, comme en 2013. Mais une personne sur dix attend autour de 2 h 30. C'est surtout la suite qui s'étire : après le début de la prise en charge, la moitié des patients reste encore plus de 2 heures.",
    "La Drees ne désigne pas de cause unique. Elle constate que les examens rallongent le passage, et qu'ils sont plus fréquents : 40 % des patients ont une analyse biologique, contre 35 % en 2013, et 17 % un scanner, une IRM ou une échographie, contre 12 %. Le jour de l'enquête, les urgences ont aussi reçu 13 % de passages de plus que dix ans plus tôt.",
    "Reste le lit à trouver. En général, la recherche prend moins de 15 minutes. Mais pour un patient concerné sur dix, elle dépasse 6 h 10, soit 2 h 20 de plus qu'en 2013. Sur la même période, l'hôpital a perdu 11 % de ses lits d'hospitalisation complète. Les plus âgés sont les plus touchés : 36 % des 75 ans et plus passent plus de 8 heures aux urgences, contre 24 % en 2013.",
    {h:"Et ailleurs : combien de temps aux urgences en Angleterre ?"},
    "En Angleterre, où le service public de santé publie ses chiffres chaque mois, la durée médiane était de 2 h 46 en octobre 2026, contre 2 h 09 en mai 2011. Le temps passé aux urgences s'y est donc allongé aussi. Les deux pays ne se comparent pas à la minute près : les services comptés et les périodes ne sont pas les mêmes.",
    "Ce chiffre a ses limites. Il décrit un seul jour, le mardi 13 juin 2023, choisi pour éviter les fortes affluences. Il ne dit donc rien des lundis ni des épidémies d'hiver. Il mesure tout le passage, soins compris, et pas seulement l'attente. Il laisse de côté les patients partis avant d'être vus ou réorientés vers un médecin de ville. Enfin, l'affluence compte : une consultation seule prend 1 h 05 dans les petits services, 1 h 45 dans les plus grands."
  ],
  sources:[
    {t:"Drees, la durée de passage aux urgences a augmenté en dix ans (Études et Résultats n° 1372)",u:"https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/260602-urgences-duree-de-passage-augmente-en-dix-ans-patients-parcours-longs",d:"Source officielle, juin 2026 : durées médianes en 2023 et évolution depuis 2013, par parcours."},
    {t:"Drees, communiqué sur la durée et les étapes du passage aux urgences",u:"https://drees.solidarites-sante.gouv.fr/communique-de-presse/communique-de-presse/2600601_urgences-evolution-duree-de-passage-et-etapes",d:"Attente avant les soins, recherche d'un lit (1er juin 2026)."},
    {t:"Vie-publique.fr, urgences : allongement de la durée de passage depuis 2013",u:"https://www.vie-publique.fr/en-bref/303501-urgences-allongement-de-la-duree-de-passage-depuis-2013",d:"Recoupement des durées par parcours, 8 juin 2026."},
    {t:"Drees, premiers résultats de l'enquête Urgences 2023 (Études et Résultats n° 1334)",u:"https://drees.solidarites-sante.gouv.fr/publications-communique-de-presse/etudes-et-resultats/250319_ER_urgences-la-moitie-des-patients-y-restent-plus-de-trois-heures-en-2023",d:"Examens, lits, passages de plus de 8 heures et patients de 75 ans et plus."},
    {t:"NHS England Digital, indicateurs des urgences en octobre 2026",u:"https://digital.nhs.uk/data-and-information/publications/statistical/provisional-accident-and-emergency-quality-indicators-for-england/october-2026-by-provider",d:"Source officielle anglaise, données provisoires : durée médiane de 2 h 46."},
    {t:"Nuffield Trust, A&E waiting times",u:"https://www.nuffieldtrust.org.uk/resource/a-e-waiting-times",d:"Évolution de la durée médiane en Angleterre depuis 2011."}
  ],
  caveat:"Durées médianes, arrondies à 5 minutes, un mardi de juin en 2013 et en 2023, France hors Mayotte, urgences générales et pédiatriques, hors patients partis sans attendre ou réorientés. Les valeurs 2013 par parcours sont calculées à partir des écarts publiés par la Drees. Une première étude de la Drees, au périmètre un peu différent, donnait 3 h et non 3 h 10."
},
{"date":"2026-12-19","kind":"bars","theme":"Économie","field":["#c9a7ff","#3d2470"],"src":["Insee","indice des prix à la consommation, novembre 2026 (Informations rapides n° 297)"],"title":"Tomates et courgettes, +24 % en un an","lede":"Les produits frais flambent, le reste des courses presque pas.","card":"Tomates et courgettes : +24 % en un an","ig":{"ro":[["+14,4 %","salades et endives"],["+1,5 %","la viande"],["−0,3 %","pain et céréales"]],"chartCaption":"Hausse des prix sur un an en France, en % : en octobre 2026 (pointillé) et en novembre 2026 (barre). Sélection de postes, sans ceux en baisse.","big":"+24 %","bigLabel":"en un an sur les légumes frais comme la tomate et la courgette, en France (novembre 2026).","why":"Sur un an, l'alimentation n'augmente que de 1,3 % en moyenne. Mais cette moyenne cache un grand écart : les produits frais prennent 9,5 %, tout le reste 0,2 %. Manger des légumes frais coûte donc nettement plus cher."},"data":{"unit":"% de hausse des prix sur un an","unitShort":"%","legend":["Plus forte hausse","Autres"],"extra":{"v":"+1,3 %","l":"pour toute l'alimentation en un an"},"years":["Octobre 2026","Novembre 2026"],"rows":[["Tomates, courgettes",24.9,23.9],["Melons, pastèques",9.9,15.5],["Salades, endives",15.6,14.4],["Tous les produits frais",8,9.5],["Fruits à pépins, à noyau",2.7,8.9],["Viande",1.7,1.5],["Toute l'alimentation",1.2,1.3],["Sucre, confiseries",1,0.8],["Hors produits frais",0.3,0.2]]},"prose":[{"h":"De combien ont augmenté les tomates et les courgettes ?"},"En novembre 2026, les légumes frais comme la tomate et la courgette coûtent 23,9 % de plus qu'un an plus tôt en France, selon l'indice des prix à la consommation de l'Insee. Concrètement, ce que tu payais 10 € en novembre 2025 revient en moyenne à 12,39 € aujourd'hui. Les salades et les endives suivent, avec une hausse de 14,4 %.","Les fruits augmentent aussi, mais de façon très inégale. Les fruits à pépins et à noyau, la famille des pommes et des poires, prennent 8,9 %. Le groupe où l'Insee range les melons et les pastèques monte de 15,5 %. Les agrumes, eux, ne bougent presque pas : +0,4 %. Pour les clémentines de Noël, l'addition reste donc proche de celle de l'an dernier.","Le contraste avec le reste du chariot est net. La viande augmente de 1,5 %, le sucre et les confiseries de 0,8 %, et le pain et les céréales baissent de 0,3 %. Au total, l'alimentation ne prend que 1,3 % en un an, moins que l'inflation générale (2,8 %).",{"h":"Pourquoi les légumes sont-ils si chers en 2026 ?"},"La première explication est la chaleur de l'été. Pour la tomate française, le service statistique du ministère de l'Agriculture prévoit une récolte de 468 400 tonnes, soit 8 % de moins qu'en 2025, et cite les canicules comme cause principale. En août, les volumes ont chuté de 21 % sur un an. En plein air, la production recule de 16 %, avec des rendements fortement réduits.","Moins de récolte pour une demande restée bonne, cela fait grimper les prix : en octobre, ceux de la tomate française étaient 51 % plus élevés qu'un an plus tôt. En magasin, la hausse ralentit. Pour les tomates, courgettes et légumes du même groupe, elle atteignait 35,8 % en septembre, puis 24,9 % en octobre, avant les 23,9 % de novembre.",{"h":"Et pour le repas de Noël, et ailleurs en Europe ?"},"Pour les fêtes, les relevés divergent. Que Choisir, qui a comparé les prix de 5 500 drives, trouve un repas de Noël 3,4 % plus cher qu'en 2025, avec des légumes à +9 % mais un foie gras et un saumon fumé à −1 %. Le panier de 12 produits suivi par ICI avec NielsenIQ baisse, lui, de 0,5 %, à 153,74 €. Il contient surtout des produits de fête, comme la dinde, la bûche et le champagne.","La France n'est pas seule. En Allemagne, les légumes frais, pommes de terre comprises, coûtent 12,4 % de plus en novembre 2026 qu'un an plus tôt, alors que l'ensemble des produits alimentaires n'y augmente que de 0,8 %. Le périmètre n'est pas le même que pour les 23,9 % français, qui ne portent que sur une famille de légumes : ces deux chiffres ne se comparent donc pas directement.","Ce chiffre a ses limites. Il s'agit d'une moyenne nationale pour un groupe de légumes, pas du prix d'une tomate précise dans ton magasin. Les écarts dépendent de la variété, de l'origine et de l'enseigne. Une hausse sur un an dépend aussi du niveau de départ. Enfin, les produits frais pèsent environ 11 % des dépenses alimentaires dans l'indice : c'est pour cela que leur flambée se voit si peu dans la moyenne."],"sources":[{"t":"Insee, prix à la consommation en novembre 2026 (Informations rapides n° 297)","u":"https://www.insee.fr/fr/statistiques/9189458","d":"Source officielle, résultats définitifs du 11 décembre 2026 : hausses sur un an par famille de produits."},{"t":"Insee, prix à la consommation en octobre 2026","u":"https://insee.fr/fr/statistiques/9131332","d":"Hausses d'octobre et de septembre, et poids des produits frais dans l'indice."},{"t":"Agreste (ministère de l'Agriculture), prévisions tomate 2026, via FreshPlaza","u":"https://www.freshplaza.fr/article/9896427/tomate-francaise-une-production-en-leger-recul-en-2026-mais-des-prix-eleves/","d":"Récolte de tomates, effet des canicules et prix de septembre et d'octobre."},{"t":"Europe 1, repas de Noël : les produits plus chers et moins chers","u":"https://www.europe1.fr/societe/repas-de-noel-chapon-foie-gras-saumon-fume-ces-produits-qui-vont-vous-couter-plus-cher-ou-moins-cher-cette-annee-1253915","d":"Étude de Que Choisir dans 5 500 drives, décembre 2025 et décembre 2026."},{"t":"Citélia, le panier de Noël ICI 2026","u":"https://citelia.io/actualites/le-panier-de-noel-ici-2026-s-etablit-a-153-74-euros-en-legere-baisse-pour-la-3e-annee-consecutive-258f0a","d":"Panier de 12 produits de fête suivi par ICI avec NielsenIQ."},{"t":"Destatis, inflation en Allemagne en novembre 2026","u":"https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/12/PD26_429_611.html","d":"Source officielle allemande : légumes frais et ensemble des produits alimentaires."}],"caveat":"Variations sur un an de l'indice des prix à la consommation de l'Insee, France, par famille de produits (« tomates, courgettes » désigne les légumes frais cultivés pour leur fruit). Le graphique montre une sélection de postes : ceux en baisse, comme le pain et les céréales, n'y figurent pas."},
{"date":"2026-12-18","kind":"bars","theme":"Transports","field":["#ffd23f","#6e5600"],"src":["Commission européenne","prix des carburants, bulletin pétrolier du 14 décembre 2026"],"title":"Plein de gazole : 18 € de plus","lede":"98 € les 50 litres, contre 80 € un an plus tôt.","card":"Plein de gazole : +18 € en un an","ig":{"ro":[["+12 €","sur un plein d'essence SP95"],["83 €","le plein de gazole en Espagne"],["108 €","le plein de gazole en Italie"]],"chartCaption":"Prix d'un plein de 50 litres de gazole, en euros, toutes taxes comprises : mi-décembre 2025 (pointillé) et mi-décembre 2026 (barre).","big":"+18 €","bigLabel":"pour un plein de 50 litres de gazole en France : 98 € mi-décembre 2026, contre 80 € un an plus tôt.","why":"Les vacances de Noël commencent avec un gazole 22,5 % plus cher qu'à la même date en 2025. Le prix a pourtant nettement baissé depuis l'automne, aidé par une vente de stocks stratégiques prévue pour trois mois."},"data":{"unit":"€ pour 50 litres de gazole","unitShort":"€","legend":["Plein le plus cher","Autres"],"extra":{"v":"+18 €","l":"sur un plein de gazole en France en un an"},"years":["Mi-décembre 2025","Mi-décembre 2026"],"rows":[["Italie",83.25,107.85],["Allemagne",79.5,104],["Pays-Bas",85.75,102.4],["Belgique",82.6,102.05],["France",80.05,98.1],["Portugal",77.6,96.15],["Union européenne",77.4,95.05],["Luxembourg",70.6,87.4],["Espagne",71.1,83],["Pologne",72.65,75.8]]},"prose":[{"h":"Combien coûte un plein de gazole en décembre 2026 ?"},"Mi-décembre 2026, le litre de gazole coûte 1,962 € en moyenne en France, selon le bulletin pétrolier de la Commission européenne daté du 14 décembre. Un plein de 50 litres revient donc à 98 €. Un an plus tôt, dans le bulletin du 15 décembre 2025, le litre était à 1,601 € et le même plein à 80 €. La différence : 18 € de plus à chaque passage à la pompe, soit une hausse de 22,5 %.","L'essence augmente aussi, mais moins. Le litre de sans-plomb 95 passe de 1,708 à 1,954 €, soit 12 € de plus pour 50 litres (+14,4 %). Sur la route des vacances de Noël, cela se voit vite : d'après les simulations de Roole Data, un aller-retour Paris-Nice en famille coûte 38 € de plus qu'en décembre 2025 avec une voiture diesel, et près de 28 € de plus avec une essence.",{"h":"Pourquoi le gazole est-il plus cher qu'en 2025 ?"},"La flambée des prix du pétrole s'est répercutée à la pompe au cours de l'année 2026. Le gazole a atteint un record de 2,383 € le litre dans la semaine du 18 septembre, soit 119 € le plein de 50 litres. Fin octobre, il était encore à 2,371 €. À titre de comparaison, le pic de 2022, était de 2,141 € le litre, en mars.","Depuis, les prix redescendent. Le pétrole a reculé, et l'État vend depuis le 1er novembre 10 millions de barils de gazole tirés des stocks stratégiques, à prix coûtant. L'opération est prévue pour trois mois. À sa fin, le président de l'Ufip, qui représente les industries pétrolières, s'attend à une hausse de 12 à 14 centimes par litre, soit 6 à 7 € par plein.","Les taxes pèsent près de la moitié du prix : 60,8 centimes d'accise par litre, un montant fixe, auxquels s'ajoute la TVA à 20 %. Sur un plein de gazole à 98 €, cela représente environ 47 € de taxes.",{"h":"Le gazole est-il moins cher ailleurs en Europe ?"},"La France n'est pas la plus chère pour le gazole. Le plein de 50 litres coûte 108 € en Italie, 104 € en Allemagne et 102 € en Belgique. La moyenne de l'Union européenne est de 95 €. Sur un an, la hausse dépasse 24 € en Italie et en Allemagne. Pour l'essence, en revanche, la France a le troisième prix le plus élevé de l'Union, derrière les Pays-Bas et le Danemark.","L'Espagne reste nettement moins chère : 83 € le plein de gazole, soit 15 € de moins qu'en France. Le pays applique en ce moment une réduction de sa taxe sur les hydrocarbures de 20 centimes par litre. Avec la TVA, cela fait environ 12 € de moins sur 50 litres si la station répercute toute la baisse. Cette réduction s'arrête le 31 décembre, sauf prolongation.","Ce chiffre a ses limites. La comparaison part d'un point bas : en décembre 2025, le gazole était au plus bas sur douze mois, jusqu'à 1,53 € le litre. Il s'agit aussi de moyennes nationales, qui varient selon les stations, les jours et les méthodes de relevé. Enfin, un plein de 50 litres est un exemple : la facture réelle dépend du réservoir et de la consommation de chaque voiture."],"sources":[{"t":"Commission européenne, bulletin pétrolier hebdomadaire","u":"https://energy.ec.europa.eu/data-and-analysis/weekly-oil-bulletin_en","d":"Source officielle des prix moyens des carburants, toutes taxes comprises, par pays et par semaine."},{"t":"Fuel-prices.eu, prix par pays au 14 décembre 2026 et au 15 décembre 2025","u":"https://www.fuel-prices.eu/weekly/","d":"Reprise du bulletin de la Commission : gazole à 1,962 € en France en 2026 ; l'archive du 15 décembre 2025 donne 1,601 €."},{"t":"Journal du Net, les prix du carburant sont en baisse (17 décembre 2026)","u":"https://www.journaldunet.com/patrimoine/finances-personnelles/1560523-les-prix-a-la-pompe-baissent/","d":"Gazole à 1,96 € le 11 décembre d'après le ministère de l'Énergie, stocks stratégiques, prévision de l'Ufip."},{"t":"Connaissance des énergies, structure des prix de l'essence et du gazole","u":"https://www.connaissancedesenergies.org/fiche-pedagogique/structuration-des-prix-de-lessence-et-du-gazole-en-france","d":"Accise, TVA et record du 18 septembre 2026."},{"t":"Le Courrier d'Espagne, le rabais sur les carburants prolongé en décembre","u":"https://lecourrier.es/carburants-en-espagne-le-rabais-de-20-centimes-est-prolonge-en-decembre/","d":"Réduction de 20 centimes de la taxe espagnole, effet avec la TVA et date de fin."},{"t":"Économie Matin, le coût des trajets de Noël 2026 (16 décembre 2026)","u":"https://www.economiematin.fr/noel-2026-prix-carburants-cout-trajets-vacances","d":"Simulations de Roole Data : plein de gazole et trajets depuis Paris, comparés à décembre 2025."}],"caveat":"Prix moyens nationaux toutes taxes comprises du bulletin pétrolier européen (14 décembre 2026 et 15 décembre 2025), multipliés par 50 litres. Les montants en euros sont arrondis dans le texte ; les méthodes de relevé varient selon les pays."},
{
 "date": "2026-12-17",
 "kind": "bars",
 "theme": "Société",
 "field": [
  "#ff6a3d",
  "#8a2a12"
 ],
 "src": [
  "Eurostat",
  "âge moyen estimé de départ du domicile parental (yth_demo_030)"
 ],
 "title": "Quitter ses parents : 23,8 ans en France",
 "lede": "Plus de six ans avant l'Italie, 2,5 ans avant l'UE.",
 "card": "Départ de chez les parents : 23,8 ans",
 "ig": {
  "ro": [
   [
    "30,2 ans",
    "en Italie et en Espagne"
   ],
   [
    "26,3 ans",
    "moyenne de l'UE"
   ],
   [
    "24,1 ans",
    "en Allemagne"
   ]
  ],
  "chartCaption": "Âge moyen estimé de départ du domicile parental, en années : 2024 (pointillé) et 2025 (barre).",
  "big": "23,8",
  "bigLabel": "ans : c'est l'âge moyen auquel les jeunes quittent le domicile de leurs parents en France (2025).",
  "why": "En France, on quitte ses parents 2,5 ans plus tôt que la moyenne européenne, et plus de six ans avant les Italiens ou les Espagnols. Mais l'âge remonte un peu : 23,8 ans en 2025, contre 23,5 ans en 2024."
 },
 "data": {
  "unit": "âge moyen, en années",
  "unitShort": "ans",
  "legend": [
   "Départ le plus tardif",
   "Autres"
  ],
  "extra": {
   "v": "6,4 ans",
   "l": "d'écart entre la France et l'Italie en 2025"
  },
  "years": [
   "2024",
   "2025"
  ],
  "rows": [
   [
    "Croatie",
    31.3,
    31.5
   ],
   [
    "Italie",
    30.1,
    30.2
   ],
   [
    "Espagne",
    30,
    30.2
   ],
   [
    "Union européenne",
    26.2,
    26.3
   ],
   [
    "Allemagne",
    23.9,
    24.1
   ],
   [
    "France",
    23.5,
    23.8
   ],
   [
    "Suède",
    21.9,
    23.1
   ],
   [
    "Danemark",
    21.7,
    21.8
   ]
  ]
 },
 "prose": [
  {
   "h": "À quel âge quitte-t-on ses parents en France ?"
  },
  "En 2025, les jeunes Français quittent le domicile de leurs parents à 23,8 ans en moyenne, selon l'estimation publiée par Eurostat, l'office statistique de l'Union européenne. C'est 2,5 ans plus tôt que la moyenne des 27 pays de l'Union (26,3 ans) et plus de six ans avant les jeunes Italiens et Espagnols, qui ne partent qu'à 30,2 ans. Concrètement, à l'âge où un jeune Français a en général déjà son propre logement, seul, en colocation ou en couple, beaucoup de jeunes Italiens vivent encore chez leurs parents.",
  "La France se classe parmi les pays où l'on part tôt, mais pas en tête. Les plus précoces sont les pays du Nord : 21,8 ans au Danemark, 23,1 ans en Suède. À l'autre bout du classement, la Croatie détient l'âge le plus élevé, 31,5 ans, devant la Grèce et la Slovaquie (30,9 ans). L'Allemagne (24,1 ans) et les Pays-Bas (23,4 ans) sont proches de la France.",
  {
   "h": "Les jeunes partent-ils plus tard qu'avant ?"
  },
  "Sur un an, l'âge de départ a légèrement augmenté en France : 23,8 ans en 2025 contre 23,5 ans en 2024. La hausse se voit aussi en Allemagne (de 23,9 à 24,1 ans) et surtout en Suède, où il passe de 21,9 à 23,1 ans. Pour l'ensemble de l'Union, la moyenne remonte à 26,3 ans, après 26,2 ans en 2024 et 26,3 ans en 2023 : sur trois ans, elle reste quasiment stable.",
  "En France, ce départ n'est pas toujours définitif. D'après une étude du Céreq publiée par l'Insee, environ un premier départ sur dix est provisoire : 14 % des jeunes partis pendant leurs études et 13 % de ceux partis après sont revenus vivre chez leurs parents dans les cinq années suivantes. Les femmes partent plus tôt que les hommes : pendant leurs cinq premières années de vie active, 19 % d'entre elles vivent chez leurs parents, contre 34 % des hommes.",
  {
   "h": "Pourquoi certains restent-ils chez leurs parents ?"
  },
  "Le diplôme et l'emploi pèsent lourd. Selon la même étude de l'Insee, seuls 3 % des diplômés de bac+5 ou plus restent chez leurs parents pendant les cinq ans qui suivent leurs études, contre 51 % des non-diplômés. Cinq ans après la fin des études, 28 % des jeunes en emploi vivent encore chez leurs parents, contre 48 % de ceux qui n'ont pas d'emploi.",
  "Une étude de l'Injep publiée en juin 2026 va dans le même sens : un jeune sur quatre vit encore chez ses parents à 23 ans, et un sur sept n'est jamais parti à 25 ans. 81 % des jeunes en CDI ont déjà quitté le domicile familial, contre 74 % de ceux en CDD. L'étude rappelle aussi le poids du logement : en Île-de-France, les loyers dépassent de 40 % ceux du reste du territoire.",
  "Eurostat publie l'âge de départ en même temps que le taux d'emploi des 20-29 ans : 65,5 % en moyenne dans l'Union en 2025, 77 % en Allemagne et 84 % aux Pays-Bas, mais 58,2 % en Espagne et 47,6 % seulement en Italie, le plus bas de l'UE. Dans ces chiffres, les pays où l'on part le plus tard, comme l'Italie, l'Espagne ou la Croatie (60,8 %), sont aussi sous la moyenne pour l'emploi des jeunes.",
  "Ce chiffre a ses limites. C'est un âge moyen estimé par Eurostat à partir d'enquêtes auprès des ménages : il ne dit pas si le jeune part seul, en couple ou en colocation, ni s'il reste aidé financièrement par ses parents. Il ne distingue pas un départ pour les études d'une installation durable, et ne montre pas les écarts entre régions, par exemple entre l'Île-de-France et le reste du pays."
 ],
 "sources": [
  {
   "t": "Eurostat, âge moyen estimé de départ du domicile parental (yth_demo_030)",
   "u": "https://ec.europa.eu/eurostat/databrowser/view/yth_demo_030/default/table?lang=fr",
   "d": "Valeurs par pays, 2024 et 2025 (France 23,5 puis 23,8 ans ; UE 26,2 puis 26,3 ans)."
  },
  {
   "t": "Eurostat, When do young people in the EU leave home? (23 septembre 2025)",
   "u": "https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20250923-1",
   "d": "Données 2024 : UE 26,2 ans, Italie 30,1, Espagne 30,0, Croatie 31,3, Suède 21,9, Danemark 21,7."
  },
  {
   "t": "Eunews, les jeunes Italiens les plus lents à quitter le domicile parental (15 septembre 2026)",
   "u": "https://www.eunews.it/en/2026/09/15/eu-eurostat-young-italians-slowest-to-leave-the-parental-home-last-in-employment/",
   "d": "Données Eurostat 2025 : UE 26,3 ans, Croatie 31,5, Italie et Espagne 30,2, Allemagne 24,1 ; taux d'emploi des 20-29 ans."
  },
  {
   "t": "Le Tribunal du Net, âge de départ du domicile parental en Europe (15 octobre 2026)",
   "u": "https://www.letribunaldunet.fr/lifestyle/age-depart-domicile-parental-europe-classement.html",
   "d": "Classement Eurostat 2025 : France 23,8 ans, Allemagne 24,1 ans."
  },
  {
   "t": "Insee, France portrait social, Quitter le domicile parental (3 décembre 2020)",
   "u": "https://www.insee.fr/fr/statistiques/4797666",
   "d": "Étude du Céreq : rôle du diplôme et de l'emploi, retours chez les parents, écarts femmes-hommes."
  },
  {
   "t": "Banque des Territoires, un quart des jeunes encore chez leurs parents à 23 ans selon l'Injep (15 juin 2026)",
   "u": "https://www.banquedesterritoires.fr/logement-un-quart-des-jeunes-encore-chez-leurs-parents-23-ans-selon-une-etude-de-linjep",
   "d": "Étude de l'Injep fondée sur l'enquête EVA : part des jeunes chez leurs parents à 23 et 25 ans, CDI et CDD, loyers."
  }
 ],
 "caveat": "Âge moyen estimé par Eurostat à partir d'enquêtes auprès des ménages ; les valeurs peuvent être révisées. Les études de l'Insee et de l'Injep portent sur des générations et des champs différents de l'indicateur européen."
},
{"date":"2026-12-16","kind":"bars","theme":"Logement","field":["#ffa38f","#6e2418"],"src":["Eurostat","incapacité à chauffer correctement son logement, enquête EU-SILC 2025 (ilc_mdes01)"],"title":"Chauffage : deux fois pire qu'en Allemagne","lede":"11,5 % des habitants n'ont pas les moyens de bien se chauffer.","card":"Froid chez soi : 11,5 % en France","ig":{"ro":[["5,7 %","en Allemagne"],["8,8 %","moyenne de l'UE"],["5,6 %","en France de 2013 à 2019"]],"chartCaption":"Part de la population qui ne peut pas chauffer correctement son logement faute d'argent, en % : 2024 (pointillé) et 2025 (barre).","big":"11,5 %","bigLabel":"des habitants de la France ne peuvent pas chauffer assez leur logement, faute d'argent (2025).","why":"Plus d'une personne sur dix n'a pas les moyens de chauffer correctement son logement, deux fois plus qu'avant 2020. L'Insee relie cette hausse à celle des prix de l'énergie, et la France reste loin au-dessus de la moyenne européenne (8,8 %)."},"data":{"unit":"% de la population","unitShort":"%","legend":["Pays le plus touché","Autres"],"extra":{"v":"×2","l":"France face à l'Allemagne en 2025"},"years":["2024","2025"],"rows":[["Espagne",17.5,15.9],["Portugal",15.7,15.6],["France",11.8,11.5],["Union européenne",9.2,8.8],["Italie",8.6,8.6],["Pays-Bas",7.1,6.6],["Allemagne",6.3,5.7],["Belgique",4.8,4.2]]},"prose":["En 2025, 11,5 % des habitants de la France vivaient dans un ménage qui n'avait pas les moyens de chauffer correctement son logement, selon l'enquête européenne sur les conditions de vie publiée par Eurostat. Plus d'une personne sur dix déclare donc ne pas pouvoir maintenir une température suffisante chez elle, faute d'argent. En Allemagne, la part est de 5,7 %, soit deux fois moins.","La situation s'est nettement dégradée en quelques années. D'après l'Insee, en France hexagonale, cette part était de 5,6 % en moyenne entre 2013 et 2019, puis de 6,7 % en 2020. Elle a bondi à 10,2 % en 2022, atteint 11,5 % en 2024 et se maintient à 11,4 % début 2025 (chiffre provisoire) : deux fois plus qu'avant 2020.","L'Insee relie cette privation à la hausse des prix de l'énergie des dernières années. Elle s'inscrit dans un tableau plus large : en 2025, 13,1 % de la population est en situation de privation matérielle et sociale, c'est-à-dire qu'elle ne peut pas s'offrir au moins 5 éléments d'une liste de 13 dépenses courantes.","La France fait mieux que l'Espagne (15,9 %) ou le Portugal (15,6 %), mais nettement moins bien que la moyenne de l'Union européenne (8,8 %), l'Italie (8,6 %) ou la Belgique (4,2 %). Sur un an, la part française recule légèrement (11,8 % en 2024). Il s'agit d'une déclaration des personnes interrogées : le chiffre ne mesure pas la température réelle des logements."],"sources":[{"t":"Eurostat, incapacité à chauffer correctement son logement (ilc_mdes01)","u":"https://ec.europa.eu/eurostat/databrowser/view/ilc_mdes01/default/table?lang=en","d":"Données EU-SILC par pays, 2024 et 2025."},{"t":"Insee Focus n° 380, Privation matérielle et sociale en 2025 (15 avril 2026)","u":"https://www.insee.fr/fr/statistiques/8967255","d":"Série France hexagonale : 5,6 % en 2013-2019, 6,7 % en 2020, 11,4 % début 2025 ; taux de privation de 13,1 %."},{"t":"Destatis, pas assez d'argent pour chauffer son logement en Europe (12 mai 2026)","u":"https://www.destatis.de/Europa/EN/Topic/Population-Labour-Social-Issues/Social-issues-living-conditions/WarmHome.html","d":"Données Eurostat 2025 : UE 8,8 %, Allemagne 5,7 %, Espagne 15,9 %."},{"t":"Selectra, précarité énergétique : la France face à l'Allemagne (9 février 2026)","u":"https://selectra.info/energie/actualites/marche/precarite-energetique-france-pire-allemagne-pologne","d":"Valeurs 2024 par pays, d'après Eurostat."}],"caveat":"Indicateur déclaratif de l'enquête EU-SILC (SRCV en France) : part des personnes dont le ménage ne peut pas chauffer correctement son logement pour des raisons financières. Le chiffre Eurostat (11,5 %) et celui de l'Insee (11,4 %, provisoire, France hexagonale) diffèrent légèrement selon le champ retenu."},
{"date":"2026-12-15","kind":"bars","theme":"Transports","field":["#ffd23f","#6e5600"],"src":["Île-de-France Mobilités","grille tarifaire 2027 votée le 9 décembre 2026"],"title":"Passe Navigo : +24 % depuis 2020","lede":"93,40 € par mois dès janvier, contre 75,20 € en 2020.","card":"Navigo : 93,40 € par mois en 2027","ig":{"ro":[["+2,60 €","de plus par mois sur le Navigo"],["+6,4 %","pour le ticket aéroport"],["2,60 €","le ticket métro-train-RER"]],"chartCaption":"Prix des titres de transport en Île-de-France, en euros : 2026 (pointillé) et 2027 (barre). Imagine R : années scolaires 2026-2027 et 2027-2028.","big":"+24 %","bigLabel":"Le passe Navigo mensuel coûtera 93,40 € au 1er janvier 2027, contre 75,20 € en 2020.","why":"Au 1er janvier 2027, un abonné au Navigo mensuel paiera 2,60 € de plus chaque mois, soit 31,20 € sur l'année. Depuis 2020, le passe a pris 18,20 € par mois, et la hausse reste plafonnée à l'inflation plus un point jusqu'en 2031."},"data":{"unit":"euros","unitShort":"€","legend":["Titre le plus cher","Autres"],"extra":{"v":"+24 %","l":"Navigo Mois depuis 2020"},"years":["2026","2027"],"rows":[["Navigo Annuel",998.8,1027.4],["Imagine R",393.3,404.1],["Navigo Mois",90.8,93.4],["Navigo Semaine",32.4,33.4],["Ticket aéroport",14,14.9]]},"prose":["Au 1er janvier 2027, le passe Navigo mensuel passera de 90,80 € à 93,40 €, soit 2,60 € de plus chaque mois. Le Navigo Annuel grimpe à 1 027,40 €, contre 998,80 € cette année : 28,60 € de plus. Pour un salarié dont l'employeur rembourse la moitié de l'abonnement, le reste à charge sera de 46,70 € par mois. Le ticket métro-train-RER passe de 2,55 € à 2,60 €.","Ces tarifs ont été votés le 9 décembre 2026 par le conseil d'administration d'Île-de-France Mobilités, avec une hausse moyenne de 2,8 %. Ils s'ajoutent aux hausses précédentes : le Navigo mensuel coûtait 75,20 € en 2020, puis 84,10 € en 2023 après une hausse d'environ 12 %. En sept ans, il a pris 18,20 €, soit +24 %.","Selon IDFM, la hausse suit la règle fixée en 2023 avec l'État : jusqu'en 2031, les tarifs ne peuvent pas augmenter plus vite que l'inflation majorée d'un point. L'autorité met en avant le développement du réseau (nouvelles lignes, prolongements, trains neufs) et son budget de fonctionnement, passé d'environ 10 milliards d'euros à plus de 14 milliards depuis 2022.","Toutes les hausses ne se valent pas. Le ticket Paris Région-Aéroports passe de 14 € à 14,90 €, soit +6,4 %, plus du double de la hausse moyenne. À l'inverse, les tickets à tarif réduit restent à 1,30 € pour le métro-train-RER et à 1,05 € pour le bus-tram. Ces prix ne disent pas ce que paie chacun : de nombreux salariés se font rembourser au moins la moitié de leur passe."],"sources":[{"t":"Île-de-France Mobilités, Le passe Navigo à 93,40 € en 2027 : pourquoi ?","u":"https://www.iledefrance-mobilites.fr/en/actualites/passe-navigo-augmentation-pourquoi","d":"Prix 2027 du Navigo Mois et Annuel, règle « inflation plus un point », coûts de fonctionnement."},{"t":"Île-de-France Mobilités, rapport sur le budget primitif 2027 (séance du 9 décembre 2026)","u":"https://www.iledefrance-mobilites.fr/medias/portail-idfm/L7AJFgOhKepONabM_RapportBP2027.pdf","d":"Hausse des tarifs de 2,8 % en 2027, inflation majorée d'un point."},{"t":"Économie Matin, tous les nouveaux tarifs annoncés pour 2027","u":"https://www.economiematin.fr/?p=245347","d":"Grille complète des tarifs 2026 et 2027."},{"t":"Déplacements Pros, le Navigo à 90,80 € en 2026","u":"https://www.deplacementspros.com/transport/nouvelle-augmentation-du-prix-du-passe-navigo-qui-passera-a-9080-euros-en-2026","d":"Prix du Navigo Mois en 2020 (75,20 €) et en 2026."}],"caveat":"Tarifs pleins votés par IDFM le 9 décembre 2026 pour le 1er janvier 2027 ; l'Imagine R porte sur l'année scolaire. La comparaison avec 2020 est faite en euros courants, sans tenir compte de l'inflation."},
{"date":"2026-12-14","kind":"bars","theme":"Économie","field":["#c9a7ff","#3d2470"],"src":["Eurostat","prix de l'électricité pour les ménages, données semestrielles (nrg_pc_204)"],"title":"Électricité : 11 centimes de moins qu'en Allemagne","lede":"Le kWh à 24,85 centimes en France, 36,18 outre-Rhin.","card":"Électricité : le kWh 31 % moins cher qu'en Allemagne","ig":{"ro":[["24,85 c","le kWh en France, taxes comprises"],["36,18 c","le kWh en Allemagne"],["28,32 c","moyenne de l'UE"]],"chartCaption":"Prix de l'électricité pour les ménages, en centimes d'euro par kWh, taxes comprises : 2e semestre 2025 (pointillé) et 1er semestre 2026 (barre).","big":"−31 %","bigLabel":"Le kWh coûte 31 % de moins en France qu'en Allemagne au 1er semestre 2026.","why":"Au premier semestre 2026, un ménage français paie son électricité 11,33 centimes de moins par kWh qu'un ménage allemand, et 12 % de moins que la moyenne européenne. Le prix français a aussi baissé de 3 % en six mois."},"data":{"unit":"centimes d'euro par kWh, taxes comprises","unitShort":"c","legend":["Pays le plus cher","Autres"],"extra":{"v":"−3 %","l":"France en six mois"},"years":["2e sem. 2025","1er sem. 2026"],"rows":[["Allemagne",38.69,36.18],["Italie",29.66,31.42],["Moyenne UE",28.96,28.32],["Espagne",26.69,25.09],["France",25.61,24.85]]},"prose":["Au premier semestre 2026, un ménage français a payé son électricité 24,85 centimes le kilowattheure, taxes et abonnement compris, selon Eurostat. En Allemagne, le même kilowattheure coûtait 36,18 centimes. L'écart atteint 11,33 centimes : sur 1 000 kWh consommés, cela représente environ 113 € de moins sur la facture d'un foyer français.","La France reste sous la moyenne de l'Union européenne, fixée à 28,32 centimes, soit 12 % de moins. Les prix ont reculé partout chez les grands voisins, sauf en Italie : −3 % en France par rapport au second semestre 2025, −6,5 % en Allemagne, −6 % en Espagne, mais +5,9 % en Italie, où le kWh atteint 31,42 centimes. Sur un an, le prix français a baissé de 7 %.","Le prix mesuré par Eurostat additionne l'énergie, le réseau et les taxes. En France, les taxes et contributions représentaient environ 30 % du prix au second semestre 2025, d'après les données d'Eurostat reprises par Selectra. Au premier semestre 2026, la moyenne européenne a baissé de 2,2 % sur six mois.","L'Allemagne n'est pas tout en haut : l'Irlande (38,71 centimes) et la Belgique (35,75 centimes) suivent de près ou la dépassent, tandis que la Hongrie affiche le prix le plus bas de l'UE, 11,39 centimes. En pouvoir d'achat, l'écart se resserre : la France est à 23,3 SPA pour 100 kWh contre 32,4 pour l'Allemagne."],"sources":[{"t":"Eurostat, Electricity price statistics (Statistics Explained), 1er semestre 2026","u":"https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Electricity_price_statistics","d":"données extraites en octobre 2026"},{"t":"Eurostat, Household electricity prices ease in 1st half of 2026","u":"https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261030-2","d":"30 octobre 2026"},{"t":"Euronews, Dans l'UE, les factures d'électricité et de gaz des ménages ont reculé au 1er semestre 2026","u":"https://fr.euronews.com/2026/11/12/dans-lue-les-factures-delectricite-et-de-gaz-des-menages-ont-recule-au-1er-semestre-2026","d":"12 novembre 2026"},{"t":"JeChange et Selectra, prix Eurostat par pays (1er semestre 2026 et 2e semestre 2025)","u":"https://www.jechange.fr/energie/electricite/news/kwh-moins-cher-ue-hongrie-11-centimes-plus-cher-irlande-39-ecart-1-a-3","d":"tableaux détaillés par pays"}],"caveat":"Prix moyens pour un ménage consommant entre 2 500 et 5 000 kWh par an, toutes taxes et abonnement compris, calculés par Eurostat. Les montants en euros ne tiennent pas compte des différences de niveau de vie entre pays."},
{"date":"2026-12-13","kind":"bars","theme":"Travail","field":["#8fd3ff","#14435f"],"src":["Eurostat","salaires minimums mensuels, données semestrielles (earn_mw_cur)"],"title":"Smic : 476 € de moins qu'en Allemagne","lede":"1 867 € brut en France, 2 343 € outre-Rhin.","card":"Smic : la France 6e d'Europe, 476 € sous l'Allemagne","ig":{"ro":[["1 867 €","Smic brut mensuel en France"],["2 343 €","salaire minimum en Allemagne"],["6e","rang de la France dans l'UE"]],"chartCaption":"Salaire minimum brut mensuel en euros, au 1er janvier 2026 (pointillé) et au 1er juillet 2026 (barre), huit pays de l'UE.","big":"476 €","bigLabel":"de moins par mois qu'en Allemagne pour un salaire minimum brut, en juillet 2026.","why":"Malgré la hausse de 2,4 % du 1er juin, le Smic reste à 476 € de l'Allemagne et 904 € du Luxembourg. Une fois les prix pris en compte, les écarts entre pays se resserrent nettement."},"data":{"unit":"euros brut par mois","unitShort":"€","legend":["Pays le mieux payé","Autres pays"],"years":["janv. 2026","juil. 2026"],"rows":[["Luxembourg",2704,2771],["Irlande",2391,2391],["Allemagne",2343,2343],["Pays-Bas",2295,2338],["Belgique",2112,2234],["France",1823,1867],["Grèce",1027,1073],["Portugal",1073,1073]]},"prose":["Au 1er juillet 2026, le salaire minimum brut atteint 1 867 € par mois en France, selon Eurostat. En Allemagne, il est de 2 343 €. À temps plein, un salarié payé au minimum touche donc 476 € de moins chaque mois de ce côté du Rhin, soit 5 712 € sur douze mois. Au Luxembourg, premier du classement avec 2 771 €, l'écart grimpe à 904 € par mois.","La France se classe 6e des 22 pays de l'Union européenne qui ont un salaire minimum légal, derrière le Luxembourg, l'Irlande, l'Allemagne, les Pays-Bas et la Belgique. Elle reste loin devant la Grèce et le Portugal, où le minimum est de 1 073 €. Entre janvier et juillet 2026, seuls quelques pays l'ont augmenté, dont la Belgique de 5,8 %, la Grèce de 4,5 %, le Luxembourg de 2,5 %, la France de 2,4 % et les Pays-Bas de 1,9 %.","Côté français, la hausse vient de la revalorisation du 1er juin 2026 : le Smic horaire est passé de 12,02 € à 12,31 € brut, soit environ 1 478 € net par mois. L'Allemagne et l'Irlande n'ont pas bougé depuis janvier.","Ces montants sont bruts et ne disent rien du coût de la vie. Corrigés des écarts de prix, en standards de pouvoir d'achat, l'Allemagne arrive en tête en janvier 2026, mais le plus haut salaire minimum ne vaut plus que 2,4 fois le plus bas, contre 4,4 fois en euros. Le Danemark, l'Italie, l'Autriche, la Finlande et la Suède n'ont pas de salaire minimum national."],"sources":[{"t":"Eurostat, Monthly minimum wages, bi-annual data (earn_mw_cur), juillet 2026 (copie des données)","u":"https://fgeerolf.com/data/eurostat/earn_mw_cur.html","d":"données du 2e semestre 2026"},{"t":"Eurostat, Now available: first 2026 data on minimum wages","u":"https://ec.europa.eu/newsroom/representations/redirection/item/921144","d":"30 janvier 2026"},{"t":"Gouvernement, Le Smic revalorisé le 1er juin 2026","u":"https://www.info.gouv.fr/actualite/le-smic-revalorise-le-1er-juin-2026","d":"18 mai 2026, mis à jour le 13 août 2026"},{"t":"Econostrum, Salaire minimum au second semestre 2026 : où se situe la France dans le classement d'Eurostat ?","u":"https://econostrum.info/salaire-minimum-europe-france-classement-deurostat/","d":"5 août 2026"}],"caveat":"Montants bruts mensuels calculés par Eurostat au 1er janvier et au 1er juillet 2026, ramenés sur 12 mois quand le salaire minimum est versé plus de 12 fois par an (Grèce, Portugal). Les écarts en euros ne tiennent pas compte des différences de prix entre pays."},
{"date":"2026-12-12","kind":"bars","theme":"Transports","field":["#ffd23f","#6e5600"],"src":["ONISR","baromètre mensuel de la sécurité routière, octobre 2026"],"title":"+37 % de cyclistes tués depuis 2019","lede":"257 morts à vélo en un an, contre 187 en 2019.","card":"Vélo : 257 cyclistes tués en un an, +37 % depuis 2019","ig":{"ro":[["257","cyclistes tués en 12 mois"],["187","cyclistes tués en 2019"],["83","usagers d'EDPm tués (10 en 2019)"]],"chartCaption":"Tués sur les routes de France hexagonale par type d'usager : en 2019 (pointillé) et de novembre 2025 à octobre 2026 (barre).","big":"+37 %","bigLabel":"de cyclistes tués sur les routes en un an, par rapport à 2019.","why":"La mortalité à vélo grimpe de 37 % depuis 2019, quand celle des automobilistes recule de 8 %. Et les blessés graves suivent : environ 3 100 cyclistes en un an, un tiers de plus qu'en 2019."},"data":{"unit":"personnes tuées","unitShort":"","legend":["Premier type d'usager","Autres usagers"],"years":["2019","nov. 2025 à oct. 2026"],"rows":[["Automobilistes",1622,1498],["Deux-roues motorisés",749,669],["Piétons",483,493],["Cyclistes",187,257],["EDPm (trottinettes…)",10,83]]},"prose":["Entre novembre 2025 et octobre 2026, 257 cyclistes ont été tués sur les routes de France hexagonale, selon le baromètre de l'Observatoire national interministériel de la sécurité routière (ONISR) publié le 30 novembre 2026. En 2019, l'année qui sert de référence, ils étaient 187. Soit 70 morts de plus et une hausse de 37 %. Concrètement, cela fait près de cinq cyclistes tués chaque semaine.","La hausse s'est accélérée cette année : sur les douze mois précédents, le nombre de cyclistes tués était inférieur de 13 %. Le bilan définitif de 2025 en comptait 235. Les blessés graves suivent la même pente : environ 3 100 cyclistes sur douze mois, 10 % de plus que l'année d'avant et 33 % de plus qu'en 2019.","Le baromètre ne détaille pas les causes de cette hausse et ne mesure pas les kilomètres parcourus à vélo : il ne permet donc pas de dire si chaque trajet est devenu plus dangereux ou si l'on pédale surtout davantage. Il montre en revanche que la progression touche aussi les engins de déplacement personnel motorisés, comme les trottinettes électriques : 83 tués sur douze mois, contre 10 en 2019.","Le contraste avec les autres usagers est net. Les automobilistes tués reculent de 8 % par rapport à 2019 (1 498 contre 1 622), les usagers de deux-roues motorisés de 11 % (669 contre 749), et les piétons restent presque stables (493 contre 483). Au total, la mortalité routière sur douze mois est stable par rapport à 2019. Les chiffres récents restent provisoires."],"sources":[{"t":"ONISR, Baromètre octobre 2026 (France hexagonale)","u":"https://www.onisr.securite-routiere.gouv.fr/etat-de-linsecurite-routiere/suivis-mensuels-et-analyses-trimestrielles/barometre-mensuel-en-metropole-et-outre-mer/barometre-octobre-2026","d":"30 novembre 2026"},{"t":"ONISR, Bilan 2019 de la sécurité routière","u":"https://www.onisr.securite-routiere.gouv.fr/etat-de-l-insecurite-routiere/bilans-annuels-de-la-securite-routiere/bilan-2019-de-la-securite-routiere","d":"2020"},{"t":"L'Automobiliste, Sécurité routière : 301 morts en octobre, que dit le bilan sur un an ?","u":"https://lautomobiliste.fr/03/12/2026/securite-routiere-octobre-2026-mortalite-bilan/","d":"3 décembre 2026"},{"t":"ONISR, October 2026 Road Safety Dashboard (version anglaise et données)","u":"https://www.onisr.securite-routiere.gouv.fr/en/road-safety-performance/road-safety-monitoring/monthly-dashboard/october-2026-road-safety-dashboard","d":"30 novembre 2026"}],"caveat":"Cumul des 12 derniers mois (novembre 2025 à octobre 2026), chiffres provisoires, comparé au bilan définitif 2019 ; France hexagonale, décès dans les 30 jours après l'accident. Deux-roues motorisés en 2019 : cyclomotoristes (134) et motocyclistes (615)."},
{"date":"2026-12-11","kind":"bars","theme":"Monde","field":["#ffe08a","#5e4a08"],"src":["RSF","bilan annuel 2026 des exactions contre les journalistes"],"title":"35 journalistes tués en un an","lede":"Le plus bas en vingt ans, mais 474 journalistes restent détenus.","card":"Journalistes : 35 tués, 474 détenus en 2026","ig":{"ro":[["474","journalistes détenus"],["141","disparus"],["16","otages"]],"chartCaption":"Journalistes détenus dans les 7 pays qui en comptent le plus en 2026 : au 1er décembre 2025 (pointillé) et au 1er décembre 2026 (barre).","big":"35","bigLabel":"journalistes tués pour leur travail en un an, le chiffre le plus bas en vingt ans selon RSF.","why":"Moins de morts ne veut pas dire plus de liberté : 474 journalistes restent détenus, dont 116 en Chine. Selon RSF, la répression passe désormais par les arrestations, les procédures-bâillons et le cyberharcèlement."},"data":{"unit":"journalistes détenus","unitShort":"","legend":["Premier pays","Autres pays"],"years":["1er déc. 2025","1er déc. 2026"],"rows":[["Chine",121,116],["Russie",48,49],["Birmanie",47,41],["Azerbaïdjan",25,28],["Vietnam",28,26],["Égypte",20,25],["Israël",20,22]]},"prose":["Entre le 1er décembre 2025 et le 1er décembre 2026, 35 journalistes ont été tués en raison de leur travail, dans 15 pays, selon le bilan annuel de Reporters sans frontières publié le 9 décembre 2026. C'est 49 % de moins que sur les douze mois précédents, et le chiffre le plus bas depuis vingt ans.","Le bilan précédent, publié en décembre 2025, comptait 67 journalistes tués dans 22 pays. Cette année, le Mexique est le pays le plus meurtrier, avec 9 journalistes tués, et l'Amérique latine concentre 18 victimes, soit 51 % du total. Au 1er décembre 2026, 474 journalistes étaient détenus dans 46 pays, contre 503 dans 47 pays un an plus tôt.","RSF explique la baisse en partie par le recul du nombre de journalistes tués à Gaza. L'organisation la qualifie pourtant de « baisse en trompe-l'œil » : selon elle, la répression passe de plus en plus par les arrestations, les restrictions d'accès aux territoires, les procédures-bâillons, l'asphyxie économique et le cyberharcèlement. Elle souligne aussi l'usage croissant des drones : en Ukraine, 86 % des attaques recensées en 2026 en ont utilisé, contre 72 % en 2025.","La Chine reste le pays qui détient le plus de journalistes (116), devant la Russie (49) et la Birmanie (41). Les disparitions progressent : 141 journalistes sont portés disparus ou victimes de disparition forcée, contre 135 un an plus tôt. Ces chiffres ne comptent que les cas où RSF établit un lien, certain ou très probable, avec le travail journalistique."],"sources":[{"t":"RSF, Moins de journalistes tués en 2026, une baisse en trompe-l'œil","u":"https://rsf.org/fr/moins-de-journalistes-tu%C3%A9s-en-2026-une-baisse-en-trompe-l-oeil","d":"9 décembre 2026"},{"t":"RSF, Bilan 2026 des exactions commises contre les journalistes (PDF)","u":"https://rsf.org/sites/default/files/medias/file/2026/12/Bilan%202026-FR.pdf","d":"9 décembre 2026"},{"t":"Euronews, La liberté de la presse au plus bas depuis 25 ans malgré le recul du nombre de journalistes tués","u":"https://fr.euronews.com/2026/12/09/la-liberte-de-la-presse-au-plus-bas-depuis-25-ans-malgre-le-recul-du-nombre-de-journaliste","d":"9 décembre 2026"},{"t":"RSF, Une année 2025 meurtrière pour les journalistes (bilan 2025)","u":"https://rsf.org/fr/une-ann%C3%A9e-2025-meurtri%C3%A8re-pour-les-journalistes-voil%C3%A0-o%C3%B9-m%C3%A8ne-la-haine-des-journalistes-voil%C3%A0-o%C3%B9","d":"9 décembre 2025"}],"caveat":"Bilan RSF du 1er décembre au 1er décembre : seuls les cas dont le lien avec le journalisme est établi ou très probable sont comptés. Les chiffres de 2025 sont ceux publiés en décembre 2025 ; RSF a pu les réviser depuis, d'où une baisse annoncée de 49 %."},
{"date":"2026-12-10","kind":"bars","theme":"Logement","field":["#ffa38f","#6e2418"],"src":["Eurostat","indice des prix des logements, 2e trimestre 2026"],"title":"Les prix des logements reculent en France","lede":"En un an, −0,8 % en France, contre +4,7 % dans l'UE.","card":"Prix des logements : −0,8 % en France, +16,5 % au Portugal","ig":{"ro":[["+16,5 %","Portugal"],["+4,7 %","Union européenne"],["−0,8 %","France"]],"chartCaption":"Évolution sur un an des prix des logements, en %, dans les 10 pays de l'UE à la plus forte hausse : 1er trimestre 2026 (pointillé) et 2e trimestre 2026 (barre).","big":"−0,8 %","bigLabel":"C'est l'évolution des prix des logements en France en un an, au 2e trimestre 2026.","why":"La France est l'un des trois pays de l'UE où les prix baissent sur un an, avec la Finlande et le Luxembourg. Dans les 23 autres pays couverts, ils montent, jusqu'à +16,5 % au Portugal."},"data":{"unit":"% sur un an","unitShort":"%","legend":["Plus forte hausse","Autres pays"],"extra":{"v":"−0,8 %","l":"France"},"years":["1er trim. 2026","2e trim. 2026"],"rows":[["Portugal",17.8,16.5],["Bulgarie",14.8,15.5],["Lituanie",11.9,14.3],["Slovaquie",14.4,13.6],["Croatie",14.3,12.7],["Espagne",12.8,12.1],["Roumanie",7.8,12.1],["Lettonie",10.3,11.4],["Hongrie",14.1,10.2],["Danemark",8.2,9.4]]},"prose":["Au deuxième trimestre 2026, les prix des logements ont baissé de 0,8 % en France par rapport au deuxième trimestre 2025, selon l'indice publié par Eurostat le 1er octobre 2026. Sur la même période, ils ont augmenté de 4,7 % dans l'Union européenne et de 4,0 % dans la zone euro.","Le ralentissement français s'est fait par étapes : la hausse annuelle était de 0,7 % au troisième trimestre 2025 et de 0,9 % au quatrième, puis nulle au premier trimestre 2026. Sur un seul trimestre, les prix ont aussi reculé de 0,8 % en France, un recul partagé seulement avec la Hongrie. À l'autre bout, le Portugal affiche la plus forte hausse annuelle de l'UE (+16,5 %), devant la Bulgarie (+15,5 %) et la Lituanie (+14,3 %).","Interrogé par Euronews, Mikk Kalmet, du Global Property Guide, relie la situation française à des contraintes d'accessibilité, à une demande relativement faible et aux effets des taux d'emprunt élevés des dernières années. Pour le Portugal, il cite une construction neuve limitée, les investissements étrangers et la demande liée au tourisme.","La France n'est pas seule : les prix reculent aussi en Finlande (−2,7 %) et au Luxembourg (−2,2 %), et ne progressent que de 0,6 % en Allemagne. Ces taux mesurent une évolution sur un an, pas un niveau de prix : ils ne disent pas où un logement coûte le plus cher. La Grèce n'est pas couverte, faute de données."],"sources":[{"t":"Eurostat, House prices up by 4.0% in the euro area (euro indicators, 2e trimestre 2026)","u":"https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-01102026-bp","d":"1er octobre 2026"},{"t":"Euronews, House prices keep rising across Europe: which countries saw the biggest increases and why?","u":"https://euronews.com/2026/10/03/house-prices-keep-rising-across-europe-which-countries-saw-the-biggest-increases-and-why","d":"3 octobre 2026"},{"t":"Euronews, Le Portugal enregistre la plus forte hausse des prix immobiliers de l'UE au deuxième trimestre","u":"https://fr.euronews.com/2026/10/01/le-portugal-enregistre-la-plus-forte-hausse-des-prix-immobiliers-de-lue-au-deuxieme-trimes","d":"1er octobre 2026"},{"t":"European.realestate, Euro Area House Prices Cool to 4.0% as Portugal Leads","u":"https://european.realestate/eurostat-euro-area-house-prices-q2-2026/","d":"recoupement"}],"caveat":"Indice des prix des logements d'Eurostat (logements neufs et anciens), variation par rapport au même trimestre de l'année précédente ; les taux du 1er trimestre 2026 sont ceux révisés le 1er octobre 2026. Le graphique montre les 10 plus fortes hausses ; la Grèce n'est pas couverte."},
{
  date:"2026-12-09",
  kind:"bars",
  theme:"Politique",field:["#a9b8ff","#232f6b"],
  src:["Assemblée nationale","scrutins publics de la 17e législature"],
  title:"134 pour, 0 contre sur l'esclavage",
  lede:"Les députés adoptent un texte sur la réparation, avec 49 abstentions.",
  card:"Réparation de l'esclavage : 134 pour, 0 contre",
  ig:{ro:[["134","voix pour"],["0","voix contre"],["49","abstentions"]],chartCaption:"Scrutin n° 10287 du 3 décembre 2026 : députés ayant voté (pointillé) et votes pour, par groupe. Aucun vote contre.",big:"183",bigLabel:"députés ont pris part au vote, soit moins d'un tiers des 577 sièges de l'Assemblée.",why:"Le texte crée deux comités : l'un évalue le préjudice de la traite et de l'esclavage, l'autre les sommes dues à Haïti au titre de la rançon de 1825. Il doit maintenant être examiné par le Sénat."},
  data:{unit:"députés",unitShort:"",legend:["Groupe en tête","Autres groupes"],extra:{v:"0",l:"vote contre"},years:["Votants du groupe","Votes pour"],rows:[
    ["LFI-NFP",44,44],["EcoS",34,34],["SOC",26,26],["EPR",13,11],["GDR",11,11],["Dem",7,5],["HOR",6,2],["DR",4,1],["RN",36,0],["UDR",2,0]
  ]},
  prose:[
    "Le jeudi 3 décembre 2026, l'Assemblée nationale a adopté en première lecture la proposition de loi visant à la réparation des préjudices résultant de la traite et de l'esclavage (scrutin public n° 10287). Sur 183 votants, 134 députés ont voté pour, aucun contre, et 49 se sont abstenus.",
    "Le texte a été déposé le 9 juin 2026 par Steevy Gustave (Écologiste et Social). Il s'inscrit dans la continuité de la loi Taubira de 2001, qui a reconnu la traite et l'esclavage comme crimes contre l'humanité. Il crée un comité de personnalités qualifiées chargé de déterminer le préjudice et d'examiner les conditions de sa réparation, et un second comité chargé d'évaluer les sommes dues par l'État à Haïti au titre de la rançon de 150 millions de francs-or imposée en 1825.",
    "Les 134 voix pour viennent de huit groupes : La France insoumise - Nouveau Front Populaire (44), Écologiste et Social (34), Socialistes et apparentés (26), Ensemble pour la République (11), Gauche Démocrate et Républicaine (11), Les Démocrates (5), Horizons & Indépendants (2) et Droite Républicaine (1). Les 36 votants du Rassemblement National et les 2 de l'Union des droites pour la République se sont abstenus, comme 11 députés d'autres groupes. En séance, plusieurs abstentionnistes ont mis en doute la possibilité d'une réparation matérielle ou son financement.",
    "Seuls 183 députés ont pris part au vote, soit moins d'un tiers des 577 sièges. Le texte ne chiffre aucune réparation : il confie l'évaluation aux comités, dont les missions doivent être fixées par décret. Il doit encore être examiné par le Sénat."
  ],
  sources:[
    {t:"Assemblée nationale, analyse du scrutin n° 10287, réparation des préjudices de la traite et de l'esclavage (première lecture)",u:"https://www.assemblee-nationale.fr/dyn/17/scrutins/10287",d:"3 décembre 2026"},
    {t:"Assemblée nationale, proposition de loi n° 2895 visant à la réparation des préjudices résultant de la traite et de l'esclavage",u:"https://www.assemblee-nationale.fr/dyn/17/textes/l17b2895_proposition-loi.pdf",d:"9 juin 2026"},
    {t:"LCP, Esclavage : l'Assemblée nationale vote à l'unanimité un texte visant à « examiner les conditions » d'une « réparation »",u:"https://lcp.fr/actualites/esclavage-l-assemblee-nationale-vote-a-l-unanimite-un-texte-visant-a-examiner-les",d:"3 décembre 2026"},
    {t:"Poligraph, scrutin n° 10287 de l'Assemblée nationale, détail des votes par groupe",u:"https://poligraph.fr/parlement/votes/2026-12-03-scrutin-10287-l-ensemble-de-la-proposition-de-loi-visant-a-la",d:"recoupement"}
  ],
  caveat:"Scrutin public du 3 décembre 2026 ; les votants sont les députés présents ou ayant délégué leur vote. Les groupes LIOT et les non-inscrits n'ont exprimé aucun vote et ne figurent pas dans le graphique ; les groupes sont désignés par leur sigle officiel."
},
{
  date:"2026-12-08",
  kind:"bars",
  theme:"Santé",field:["#ff9ec4","#6d1d42"],
  src:["Santé publique France","surveillance renforcée des arboviroses en France hexagonale"],
  title:"Record de cas de virus du Nil",
  lede:"237 cas autochtones en 2026, près de quatre fois plus qu'en 2025.",
  card:"Virus du Nil : 237 cas en 2026",
  ig:{ro:[["237","cas de virus du Nil en 2026"],["32","départements touchés"],["218","cas de chikungunya en 2026"]],chartCaption:"Cas autochtones en France hexagonale en 2025 (pointillé) et en 2026, par virus. Données 2026 au 30 novembre.",big:"×3,8",bigLabel:"Les cas autochtones de virus du Nil occidental ont presque quadruplé : 62 en 2025, 237 en 2026.",why:"Le virus touche cette année 32 départements dans huit régions, dont l'Île-de-France. À l'inverse, les cas autochtones de chikungunya et de dengue reculent de près des trois quarts par rapport à 2025."},
  data:{unit:"cas autochtones",unitShort:"cas",legend:["Virus le plus fréquent","Autres virus"],extra:{v:"×3,8",l:"virus du Nil depuis 2025"},years:["2025","2026"],rows:[
    ["Virus du Nil occidental",62,237],["Chikungunya",809,218],["Dengue",30,8]
  ]},
  prose:[
    "Au 30 novembre 2026, fin de la période de surveillance renforcée, Santé publique France recense 237 cas autochtones d'infection par le virus du Nil occidental en France hexagonale, c'est-à-dire de personnes contaminées sur place. C'est quatre de plus qu'une semaine plus tôt. Le bulletin publié le 2 décembre est le dernier de la saison.",
    "En 2025, 62 cas autochtones avaient été signalés, un total déjà supérieur à celui de toutes les années précédentes. Celui de 2026 est 3,8 fois plus élevé. Les cas se répartissent cette année dans 32 départements de huit régions, dont 8 en Occitanie, 7 en Île-de-France et 5 en Auvergne-Rhône-Alpes. Pour 22 cas, le lieu de contamination n'a pas pu être identifié.",
    "Le bulletin ne détaille pas les causes de cette hausse ; le bilan complet de la saison doit être publié en 2027. Pour les autres arboviroses, la tendance est inverse : 218 cas autochtones de chikungunya, répartis en 31 épisodes, et 8 cas de dengue en 2026, contre 809 et 30 en 2025. Santé publique France reliait le niveau exceptionnel du chikungunya en 2025 à l'épidémie de l'océan Indien, notamment à La Réunion.",
    "Ces chiffres ne comptent que les cas détectés et signalés par la surveillance. Le recul du chikungunya et de la dengue ne signifie pas que ces virus ont disparu des radars : entre le 1er mai et le 29 novembre 2026, 575 cas importés de dengue et 176 de chikungunya ont été déclarés chez des personnes contaminées hors de l'Hexagone."
  ],
  sources:[
    {t:"Santé publique France, bulletin de la surveillance renforcée du 2 décembre 2026 (chikungunya, dengue, Zika, West Nile)",u:"https://www.santepubliquefrance.fr/en/vector-borne-diseases/chikungunya/national-bulletin/chikungunya-dengue-zika-and-west-nile-virus-8",d:"2 décembre 2026"},
    {t:"Santé publique France, West Nile en France hexagonale en 2025 : bilan de la surveillance humaine",u:"https://invs.santepubliquefrance.fr/sites/default/files/2026-05/bullnat_west_nile_20260506.pdf",d:"6 mai 2026"},
    {t:"Santé publique France, chikungunya, dengue et Zika en France hexagonale : bilan 2025",u:"https://www.santepubliquefrance.fr/maladies-a-transmission-vectorielle/chikungunya/bulletin-national/chikungunya-dengue-et-zika-en-france-hexagonale-bilan-2025",d:"6 mai 2026"},
    {t:"Vidal, Virus du Nil occidental : une année 2026 largement record en France",u:"https://www.vidal.fr/actualites/38678-virus-du-nil-occidental-une-annee-2026-largement-record-en-france.html",d:"recoupement, décembre 2026"}
  ],
  caveat:"Cas autochtones signalés en France hexagonale par la surveillance renforcée, du 1er mai au 30 novembre ; les données 2026 sont provisoires. Les cas non diagnostiqués n'apparaissent pas dans ces totaux."
},
{
  date:"2026-12-07",
  kind:"bars",
  theme:"Éducation",field:["#ffb547","#6b3a00"],
  src:["OCDE","PISA 2025, scores moyens des élèves de 15 ans"],
  title:"Maths : les élèves perdent 16 points",
  lede:"458 points au test PISA 2025, contre 474 en 2022.",
  card:"PISA 2025 : −16 points en maths",
  ig:{ro:[["458","points en maths"],["456","en compréhension de l'écrit"],["5 %","d'élèves très performants en maths"]],chartCaption:"Score moyen de la France à PISA en 2022 (pointillé) et en 2025, en points, par domaine.",big:"−16 pts",bigLabel:"C'est le recul de la France en mathématiques à PISA entre 2022 et 2025 : de 474 à 458 points.",why:"Le recul touche aussi la lecture (−18 points), alors que les sciences restent quasi stables. La baisse concerne l'ensemble de l'OCDE, mais l'écart social reste marqué en France : 95 points en maths entre élèves très favorisés et très défavorisés."},
  data:{unit:"points (score moyen PISA)",unitShort:"pts",legend:["Score le plus élevé","Autres domaines"],extra:{v:"−16 pts",l:"en maths depuis 2022"},years:["2022","2025"],rows:[
    ["Sciences",487,483],["Mathématiques",474,458],["Compréhension de l'écrit",474,456]
  ]},
  prose:[
    "Au test PISA 2025, passé en mai 2025 par environ 6 500 élèves de 15 ans dans 289 établissements, la France obtient 458 points en culture mathématique, 456 en compréhension de l'écrit et 483 en culture scientifique. L'OCDE a publié ces résultats en septembre 2026.",
    "En trois ans, le score recule de 16 points en mathématiques, contre 474 en 2022, et de 18 points en compréhension de l'écrit, contre 474 également. Il reste quasi stable en sciences, avec 4 points de moins qu'en 2022 (487). En mathématiques, la France perd huit places par rapport aux autres pays participants, selon la DEPP, le service statistique du ministère de l'Éducation nationale.",
    "Le recul n'est pas propre à la France : selon l'OCDE, les résultats moyens en mathématiques et en lecture de ses pays membres sont les plus faibles jamais observés dans PISA. La DEPP souligne aussi le poids de l'origine sociale : en mathématiques, 95 points séparent les élèves très favorisés des élèves très défavorisés. Seuls 5 % des élèves français sont très performants dans cette matière.",
    "Ces scores sont des moyennes calculées sur un échantillon, avec une marge d'erreur : PISA ne publie pas de classement officiel, et quelques points d'écart entre deux pays ne sont souvent pas significatifs. Le test mesure des compétences à 15 ans, à un moment donné ; il ne dit pas tout de ce que les élèves apprennent à l'école."
  ],
  sources:[
    {t:"DEPP, Note d'information n° 26.40 : PISA 2025, culture mathématique",u:"https://www.education.gouv.fr/sites/default/files/document/depp-ni-2026-40pisa-mathspdf-520231.pdf",d:"septembre 2026"},
    {t:"Ministère de l'Éducation nationale, PISA 2025 : une baisse des résultats commune à l'OCDE",u:"https://www.education.gouv.fr/sites/default/files/document/pisa-2025-une-baisse-des-r-sultats-commune-l-ocde-un-rel-vement-poursuivre-520338.pdf",d:"septembre 2026"},
    {t:"OCDE, PISA 2025 : forte baisse de niveau en lecture et en mathématiques",u:"https://www.oecd.org/fr/about/news/press-releases/2026/09/pisa-2025-students-reading-and-mathematics-performance-declined-sharply-across-the-oecd.html",d:"septembre 2026"},
    {t:"L'Étudiant, PISA 2025 : le niveau des élèves français continue de reculer",u:"https://www.letudiant.fr/lycee/pisa-2025-le-niveau-des-eleves-francais-continue-de-reculer.html",d:"recoupement"}
  ],
  caveat:"Scores moyens estimés sur un échantillon d'environ 6 500 élèves de 15 ans, passation en mai 2025. Les moyennes de l'OCDE varient selon le groupe de pays retenu : elles ne figurent donc pas dans le graphique."
},
{
  date:"2026-12-06",
  kind:"bars",
  theme:"Économie",field:["#c9a7ff","#3d2470"],
  src:["Eurostat","taux de chômage mensuels, données corrigées des variations saisonnières"],
  title:"Le chômage remonte dans la zone euro",
  lede:"6,6 % en octobre 2026, son plus haut niveau depuis septembre 2023.",
  card:"Zone euro : chômage à 6,6 % en octobre",
  ig:{ro:[["11,63 M","de chômeurs"],["+507 000","chômeurs en un an"],["8,3 %","en France"]],chartCaption:"Taux de chômage en octobre 2025 (pointillé) et en octobre 2026, en % de la population active, corrigés des variations saisonnières.",big:"6,6 %",bigLabel:"C'est le taux de chômage de la zone euro en octobre 2026, contre 6,3 % un an plus tôt.",why:"La hausse touche la plupart des pays, surtout l'Estonie, l'Italie et l'Autriche ; la Grèce fait exception, de 8,9 % à 7,7 %. Les jeunes sont les plus exposés : 15,7 % de chômage chez les moins de 25 ans."},
  data:{unit:"% de la population active",unitShort:"%",legend:["Taux le plus élevé","Autres pays"],extra:{v:"+0,3 pt",l:"zone euro en un an"},years:["Oct. 2025","Oct. 2026"],rows:[
    ["Finlande",10.1,10.5],["Espagne",10.2,10.3],["France",8.0,8.3],["Estonie",6.8,8.2],["Grèce",8.9,7.7],["Luxembourg",6.6,7.4],["Zone euro",6.3,6.6],["Autriche",5.8,6.6],["Italie",5.7,6.5],["Allemagne",3.8,4.1]
  ]},
  prose:[
    "En octobre 2026, le taux de chômage de la zone euro atteint 6,6 % de la population active, selon les données corrigées des variations saisonnières publiées par Eurostat le 2 décembre. Cela représente 11,632 millions de chômeurs, soit 47 000 de plus qu'en septembre et 507 000 de plus qu'en octobre 2025.",
    "Le taux était de 6,5 % en septembre et de 6,3 % un an plus tôt : c'est son plus haut niveau depuis septembre 2023. Dans l'ensemble de l'Union européenne, il reste à 6,2 % depuis juillet, contre 6,0 % en octobre 2025. Chez les moins de 25 ans, il atteint 15,7 % dans la zone euro, avec 125 000 jeunes chômeurs de plus en un an.",
    "Eurostat ne commente pas les causes, mais la hausse se lit pays par pays. Sur un an, le taux gagne 1,4 point en Estonie, 0,8 point en Italie, en Autriche et au Luxembourg, 0,3 point en Allemagne et en France, où il atteint 8,3 %. Les économistes interrogés par Reuters attendaient un taux stable, à 6,5 %. Pour la banque ING, le marché du travail refroidit lentement et graduellement.",
    "Tous les pays ne suivent pas : la Grèce passe de 8,9 % à 7,7 % et les Pays-Bas restent à 4,0 %. Selon ING, le chômage demeure bien inférieur à sa moyenne historique. La Finlande (10,5 %) et l'Espagne (10,3 %) gardent les taux les plus élevés de l'Union, la Tchéquie le plus bas (3,0 %). Ces estimations mensuelles sont provisoires et peuvent être révisées."
  ],
  sources:[
    {t:"Eurostat, « Euro area unemployment at 6.6% », communiqué Euro indicators",u:"https://ec.europa.eu/eurostat/web/products-euro-indicators/w/3-02122026-ap",d:"2 décembre 2026"},
    {t:"La DH, dépêche : le chômage de la zone euro au plus haut depuis 2023",u:"https://www.dhnet.be/dernieres-depeches/2026/12/02/le-taux-de-chomage-dans-la-zone-euro-a-son-plus-haut-niveau-depuis-2023-32KNOOLLJJD2DGUUUHS6KKIMSI/",d:"2 décembre 2026"},
    {t:"FX Broker Trust, Eurozone unemployment rises to 6.6% (consensus Reuters, analyse ING)",u:"https://www.fxbrokertrust.com/insights/eurozone-unemployment-rises-to-66-above-expectations",d:"recoupement"},
    {t:"The Edge, taux de chômage par État membre en octobre 2026",u:"https://edgeconsultancykw.com/euro-area-unemployment-rises-6-6-percent-october-eu-6-2-percent/",d:"recoupement"}
  ],
  caveat:"Taux de chômage au sens du BIT (15-74 ans), corrigés des variations saisonnières ; la zone euro compte 21 pays. Estimations mensuelles provisoires : Eurostat a par exemple révisé les chiffres de septembre 2026 de plusieurs pays."
},
{
  date:"2026-12-05",
  kind:"bars",
  theme:"Culture",field:["#5fe0d2","#0e5049"],
  src:["CNC","fréquentation mensuelle des salles de cinéma"],
  title:"Cinéma : 2026 dépasse déjà 2025",
  lede:"165,55 millions d'entrées fin novembre, contre 156,2 millions sur 2025.",
  card:"Cinéma : 165,55 M d'entrées fin novembre",
  ig:{ro:[["165,55 M","entrées, janv.-nov. 2026"],["156,2 M","sur toute l'année 2025"],["20,41 M","en août, record"]],chartCaption:"Entrées en salles par trimestre, en millions, 2025 et 2026 (octobre-novembre : deux mois seulement).",big:"+22,4 %",bigLabel:"C'est la hausse des entrées au cinéma de janvier à novembre 2026, par rapport à la même période de 2025.",why:"Fin novembre, les salles ont déjà accueilli plus de spectateurs que sur toute l'année 2025. L'été a fait la différence : 20,41 millions d'entrées en août, le meilleur mois d'août depuis le début du suivi, en 1980."},
  data:{unit:"millions d'entrées",unitShort:"M",legend:["Période la plus forte","Autres périodes"],extra:{v:"+22,4 %",l:"sur onze mois en un an"},years:["2025","2026"],rows:[
    ["Janvier-mars",40.85,46.22],["Avril-juin",34.46,44.34],["Juillet-septembre",33.83,46.95],["Oct.-nov. (2 mois)",26.14,28.01]
  ]},
  prose:[
    "Entre le 1er janvier et le 30 novembre 2026, les salles de cinéma françaises ont enregistré 165,55 millions d'entrées, selon les estimations du CNC publiées le 2 décembre. C'est 22,4 % de plus que sur la même période de 2025 (135,29 millions). Le cumul dépasse déjà les 156,2 millions d'entrées de toute l'année 2025.",
    "2025 avait été une année en demi-teinte, en recul de 13,6 % par rapport à 2024, qui avait totalisé 181,5 millions d'entrées. Le rebond de 2026 va au-delà d'un simple rattrapage : sur les onze premiers mois, la fréquentation dépasse de 2,8 % celle de 2024.",
    "L'été a fait la différence. En août, 20,41 millions d'entrées ont été enregistrées, deux fois plus qu'en août 2025 (9,96 millions) : c'est le meilleur mois d'août depuis le début du suivi mensuel, en 1980. Les deux films les plus vus de l'année ne sont pas français : Spider-Man : Brand New Day (8,5 millions d'entrées) et L'Odyssée (plus de 8,1 millions). Sur onze mois, la part de marché des films américains passe de 29,4 % à 42,0 %, celle des films français de 39,9 % à 41,3 %.",
    "Tous les mois ne progressent pas : septembre (−3,6 %) et novembre (−2,0 %) reculent sur un an. Le CNC précise que ses estimations mensuelles sont fiables à 5 % près et que les parts de marché sont à prendre avec prudence. Enfin, ces chiffres comptent des entrées, pas des spectateurs différents : une personne qui va dix fois au cinéma compte dix fois."
  ],
  sources:[
    {t:"CNC, fréquentation des salles fin novembre 2026 (tableau mensuel)",u:"https://www.cnc.fr/professionnels/communiques-de-presse/avec-plus-de-165-millions-dentree-fin-novembre-la-frequentation-depasse-deja-celle-de-lannee-2025_2711476",d:"2 décembre 2026"},
    {t:"CNC, août 2026 : un record depuis 1980",u:"https://www.cnc.fr/professionnels/communiques-de-presse/avec-pres-de-20-millions-dentrees-dans-les-salles-de-cinema-le-mois-daout-2026-etablit-un-record-depuis-1980_2647280",d:"2 septembre 2026"},
    {t:"The Media Leader, les salles ont déjà dépassé 2025 avec 165,55 millions d'entrées",u:"https://fr.themedialeader.com/les-salles-ont-deja-depasse-2025-avec-16555-millions-dentrees/",d:"recoupement"},
    {t:"AlloCiné, 2026 dépasse déjà la fréquentation de toute l'année 2025",u:"https://www.allocine.fr/article/fichearticle_gen_carticle=1000235358.html",d:"recoupement"}
  ],
  caveat:"Estimations provisoires du CNC, fiables à 5 % près pour un mois isolé. Trimestres calculés en additionnant les chiffres mensuels arrondis : leur total diffère du cumul publié de 0,03 million d'entrées."
},
{
  date:"2026-12-04",
  kind:"bars",
  theme:"Environnement",field:["#7ee08a","#1d5b2a"],
  src:["RTE","Bilan électrique 2025, échanges aux frontières"],
  title:"La France exporte un record d'électricité",
  lede:"En 2025, son solde exportateur atteint 92,3 térawattheures.",
  card:"Électricité : export record 92,3 TWh",
  ig:{ro:[["92,3 TWh","solde exportateur 2025"],["26,2 TWh","vers l'Italie"],["0,2 TWh","avec l'Espagne"]],chartCaption:"Solde net des échanges d'électricité de la France par frontière, en TWh, 2024 et 2025.",big:"92,3",bigLabel:"En térawattheures, c'est le solde exportateur d'électricité de la France en 2025. Un record, deux ans de suite.",why:"La production a progressé, portée par le nucléaire (373 TWh), alors que la consommation est restée stable, à 451 TWh. L'Italie devient le premier débouché, et les échanges avec l'Espagne sont presque à l'équilibre."},
  data:{unit:"térawattheures (solde net exporté)",unitShort:"TWh",legend:["Premier débouché","Autres frontières"],extra:{v:"+3,3 TWh",l:"solde total en un an"},years:["2024","2025"],rows:[
    ["Italie",22.3,26.2],["Allemagne et Belgique",27.2,23.1],["Grande-Bretagne",20.1,22.6],["Suisse",16.7,20.1],["Espagne",2.8,0.2]
  ]},
  prose:[
    "En 2025, la France a exporté 92,3 térawattheures (TWh) d'électricité de plus qu'elle n'en a importé, selon le bilan électrique de RTE. C'est un record historique pour la deuxième année consécutive, après 89 TWh en 2024. Le solde est exportateur à toutes les frontières, sauf avec l'Espagne, où il est quasiment à l'équilibre (0,2 TWh).",
    "En un an, le solde total progresse de 3,3 TWh. L'Italie devient le premier débouché, avec 26,2 TWh contre 22,3 TWh en 2024. Les soldes avec la Grande-Bretagne (de 20,1 à 22,6 TWh) et la Suisse (de 16,7 à 20,1 TWh) augmentent aussi. À l'inverse, celui avec l'Allemagne et la Belgique, que RTE regroupe, recule de 27,2 à 23,1 TWh, et celui avec l'Espagne passe de 2,8 à 0,2 TWh.",
    "RTE et la direction générale du Trésor expliquent ce record par une production élevée face à une consommation modérée. La production atteint 547,5 TWh, dont 373 TWh d'origine nucléaire, grâce à une meilleure disponibilité du parc ; le Trésor cite aussi la mise en service de l'EPR de Flamanville 3 au printemps 2025. La consommation, corrigée des effets de la météo et du calendrier, reste stable, à 451 TWh.",
    "Ce chiffre mesure des volumes, pas des recettes : il ne dit pas à quel prix l'électricité a été vendue. Or l'électricité a aussi été très abondante à certaines heures : en 2025, les prix de gros ont été négatifs pendant 513 heures, contre 352 l'année précédente, selon RTE."
  ],
  sources:[
    {t:"RTE, Bilan électrique 2025, principaux résultats",u:"https://assets.rte-france.com/prod/public/2026-02/Bilan-electrique-2025-principaux-resultats.pdf",d:"février 2026"},
    {t:"RTE, Bilan électrique 2025, chapitre Échanges (soldes par frontière 2024 et 2025)",u:"https://analysesetdonnees.rte-france.com/en/annual-review-2025/trade",d:"2026"},
    {t:"Direction générale du Trésor, Offre et demande d'électricité face au nouvel équilibre nucléaire",u:"https://www.tresor.economie.gouv.fr/Articles/2026/01/23/flash-conjoncture-france-offre-et-demande-d-electricite-face-au-nouvel-equilibre-nucleaire",d:"23 janvier 2026"},
    {t:"JeChange, 92,3 TWh exportés en 2025 : soldes par frontière",u:"https://www.jechange.fr/energie/electricite/news/92-3-twh-electricite-exportee-2025-a-qui-va-argent",d:"recoupement"}
  ],
  caveat:"Soldes nets (exportations moins importations), France hexagonale ; RTE ne sépare pas l'Allemagne et la Belgique. Valeurs 2024 issues du bilan 2024 de RTE ; à cause des arrondis, la somme des frontières peut différer du total de 0,1 TWh."
},
{
  date:"2026-12-03",
  kind:"bars",
  theme:"Politique",field:["#a9b8ff","#232f6b"],
  src:["PLF 2027","crédits de paiement par mission du budget général"],
  title:"Défense : +6,7 milliards au projet 2027",
  lede:"Le projet de budget 2027 lui accorde 73,2 milliards d'euros.",
  card:"PLF 2027 : Défense +6,7 Md€",
  ig:{ro:[["73,2 Md€","Défense en 2027"],["90,9 Md€","Enseignement scolaire"],["+14,1 Md€","Engagements financiers"]],chartCaption:"Les 10 plus grosses missions du projet de budget 2027, en milliards d'euros.",big:"+10 %",bigLabel:"C'est la hausse des crédits de la Défense dans le projet de budget 2027 : de 66,5 à 73,2 milliards d'euros.",why:"Seule la mission Engagements financiers de l'État, qui porte la charge de la dette, augmente davantage : +14,1 milliards. Travail et emploi recule de 2 milliards. Ce sont des propositions du Gouvernement, encore en débat au Parlement."},
  data:{unit:"milliards d'euros",unitShort:"Md€",legend:["Première mission","Autres missions"],extra:{v:"+6,7 Md€",l:"Défense en un an"},years:["2026 (voté)","2027 (projet)"],rows:[
    ["Enseignement scolaire",89.62,90.86],["Engagements financiers",60.34,74.45],["Défense",66.48,73.15],["Solidarité, insertion",31.28,32.19],["Recherche, ens. supérieur",31.63,32.05],["Sécurités",25.84,26.64],["Écologie et mobilités",22.76,23.41],["Cohésion des territoires",22.49,22.51],["Travail et emploi",20.82,18.85],["Justice",12.97,13.43]
  ]},
  prose:[
    "Le projet de loi de finances pour 2027, déposé le 1er octobre 2026, prévoit 73,2 milliards d'euros de crédits de paiement pour la mission Défense, contre 66,5 milliards dans la loi de finances 2026. C'est 6,7 milliards de plus, soit une hausse de 10 % en un an.",
    "Au total, les dépenses du budget général passeraient de 452,7 à 474,9 milliards d'euros. Enseignement scolaire reste la première mission, à 90,9 milliards (+1,2 milliard). Le texte n'est pas adopté : le 4 novembre 2026, l'Assemblée nationale a rejeté sa première partie, consacrée aux recettes, par 458 voix contre 0 et 2 abstentions (scrutin n° 9759). Le projet est donc rejeté en première lecture et le Sénat l'examine dans sa version initiale.",
    "La plus forte hausse ne concerne pas la Défense, mais la mission Engagements financiers de l'État, qui porte la charge de la dette : de 60,3 à 74,5 milliards, soit +14,1 milliards. La commission des finances du Sénat relie la progression de la charge de la dette à la fois à l'augmentation de l'encours et à la remontée des taux. À l'inverse, la mission Travail, emploi et administration des ministères sociaux recule de 20,8 à 18,9 milliards.",
    "Ces montants restent des propositions du Gouvernement : ils peuvent changer au fil du débat parlementaire. Ils sont exprimés en euros courants, sans correction de l'inflation. Les remboursements et dégrèvements d'impôts (144,5 milliards), qui sont des restitutions aux contribuables, ne figurent pas dans ce classement."
  ],
  sources:[
    {t:"Projet de loi de finances pour 2027 (n° 3210), tableau de comparaison par mission",u:"https://www.assemblee-nationale.fr/dyn/17/textes/l17b3210_projet-loi.pdf",d:"1er octobre 2026"},
    {t:"Assemblée nationale, scrutin n° 9759 sur la première partie du PLF 2027",u:"https://www.assemblee-nationale.fr/dyn/17/scrutins/9759",d:"4 novembre 2026"},
    {t:"Sénat, rapport sur la mission Engagements financiers de l'État (PLF 2027)",u:"https://www.senat.fr/rap/l26-156-313/l26-156-3132.html",d:"novembre 2026"},
    {t:"DépensesPubliques.fr, budget de l'État 2027 par mission",u:"https://depensespubliques.fr/budget-etat",d:"recoupement"}
  ],
  caveat:"Crédits de paiement en euros courants, hors remboursements et dégrèvements ; intitulés de missions abrégés. Certaines missions changent de périmètre entre 2026 et 2027 : l'écart mêle alors hausse des crédits et transferts."
},
{
  date:"2026-12-02",
  kind:"duel",
  theme:"Société",field:["#ff6a3d","#8a2a12"],
  src:["Insee","état civil"],
  title:"Plus de décès que de naissances",
  lede:"En 2025, la France a enregistré 6 000 décès de plus que de naissances.",
  card:"Solde naturel 2025 : −6 000",
  ig:{ro:[["645 000","naissances"],["651 000","décès"],["−6 000","solde naturel"]],chartCaption:"Naissances et décès en France, chaque année depuis 1965.",big:"−6 000",bigLabel:"C'est l'écart entre naissances et décès en France en 2025. Une première depuis 1945.",why:"Ce n'est pas un pic de décès qui fait basculer la courbe, c'est la chute des naissances : 832 799 en 2010, 645 000 en 2025. La fécondité tombe à 1,56 enfant par femme."},
  data:{start:1965,a:BIRTHS,b:DEATHS,aName:"Naissances",bName:"Décès",break:2014,breakNote:"Mayotte incluse",prov:2025,diffName:"solde naturel",note:"croisement"},
  prose:[
    "En 2025, 645 000 bébés sont nés en France et 651 000 personnes sont mortes. L'écart entre les deux, le solde naturel, tombe à −6 000 : c'est la première fois depuis la fin de la Seconde Guerre mondiale qu'il passe sous zéro. En France hexagonale, le seuil avait déjà été franchi en 2024.",
    "Ce n'est pas une vague de décès qui fait basculer la courbe. Les décès montent doucement depuis le début des années 2010, à mesure que les générations nombreuses de l'après-guerre vieillissent. Le vrai moteur, c'est la chute des naissances : 832 799 en 2010, 645 000 en 2025, soit près de 190 000 bébés de moins chaque année en quinze ans.",
    "La fécondité suit la même pente. Elle tombe à 1,56 enfant par femme en 2025, contre 1,61 en 2024, son niveau le plus bas depuis la fin de la Première Guerre mondiale.",
    "La population continue malgré tout d'augmenter : environ 69,1 millions d'habitants au 1er janvier 2026, soit +0,25 % en un an. Cette hausse vient uniquement du solde migratoire, estimé à +176 000 personnes. Dans ses projections, l'Insee anticipe qu'à partir de 2037 il ne suffira plus à compenser le déficit naturel, et que la population commencera alors à baisser."
  ],
  sources:[
    {t:"Insee Première n° 2087, Bilan démographique 2025",u:"https://www.insee.fr/fr/statistiques/8719824",d:"janvier 2026"},
    {t:"Insee, Bilan démographique 2025, chiffres détaillés",u:"https://www.insee.fr/fr/statistiques/8721209",d:"13 janvier 2026"},
    {t:"Vidal, synthèse du bilan Insee",u:"https://www.vidal.fr/actualites/37334-la-baisse-des-naissances-s-est-poursuivie-en-2025-en-france-les-deces-sont-desormais-plus-nombreux-insee.html",d:"recoupement"},
    {t:"Insee, Démographie : évolutions récentes et à venir (projections)",u:"https://www.insee.fr/fr/statistiques/8996934",d:"2026"}
  ],
  caveat:"Chiffres 2025 provisoires. De 1965 à 2013 : France hors Mayotte ; à partir de 2014 : France entière, d'où le léger saut sur la courbe."
},
{
  date:"2026-12-01",
  kind:"bars",
  theme:"Transports",field:["#ffd23f","#6e5600"],
  src:["RATP","trafic annuel entrant par station"],
  title:"Saint-Lazare, première porte du métro",
  lede:"48,6 millions d'entrées en 2025, juste devant la Gare du Nord.",
  card:"Saint-Lazare : 48,6 M d'entrées",
  ig:{ro:[["48,6 M","Saint-Lazare"],["47,9 M","Gare du Nord"],["+18 %","Gare de Lyon"]],chartCaption:"Les 10 stations de métro les plus fréquentées en 2025, en millions d'entrées.",big:"48,6 M",bigLabel:"C'est le nombre d'entrées à la station Gare Saint-Lazare en 2025, la plus fréquentée du métro.",why:"Gare de Lyon signe la plus forte hausse du top 10 : de 34,6 à 40,7 millions d'entrées en un an, soit +18 %. La Défense est la seule à reculer."},
  data:{unit:"millions d'entrées",unitShort:"M",legend:["Première station","Autres stations"],extra:{v:"+17,6 %",l:"Gare de Lyon en un an"},years:["2024","2025"],rows:[
    ["Gare Saint-Lazare",47.4,48.6],["Gare du Nord",47.0,47.9],["Gare de Lyon",34.6,40.7],["Montparnasse-Bienvenüe",29.3,32.9],["Gare de l'Est",20.6,20.9],["Les Halles",17.2,18.1],["République",15.9,16.6],["Bibliothèque F. Mitterrand",14.6,16.6],["Châtelet",12.7,13.6],["La Défense",14.6,13.5]
  ]},
  prose:[
    "Chaque année, la RATP compte les voyageurs qui entrent dans chaque station, depuis la rue ou depuis le réseau SNCF. En 2025, Gare Saint-Lazare reste en tête avec 48,6 millions d'entrées, juste devant Gare du Nord (47,9 millions). Les deux stations étaient déjà au coude-à-coude en 2024, à 47,4 et 47,0 millions.",
    "Le haut du classement est occupé par les grandes gares : Saint-Lazare, Nord, Lyon, Montparnasse-Bienvenüe et Est prennent les cinq premières places. Les voyageurs qui y descendent d'un train de banlieue ou de grande ligne et passent ensuite dans le métro sont comptés comme entrants.",
    "La plus forte progression du top 10 est à Gare de Lyon : de 34,6 à 40,7 millions d'entrées, soit +18 % en un an. Bibliothèque François-Mitterrand gagne 2 millions d'entrées et rejoint République à 16,6 millions. La Défense est la seule station du classement à reculer, de 14,6 à 13,5 millions.",
    "Sur l'ensemble du réseau, la fréquentation du métro en 2025 dépasse de 1,1 % son niveau d'avant le Covid, selon le bilan des déplacements de la Ville de Paris."
  ],
  sources:[
    {t:"Ville de Paris, bilan des déplacements 2025 : transports en commun (source RATP)",u:"https://cdn.paris.fr/paris/2026/07/15/paris_ra2025-transports-en-commun-7-pages-06-07-copie-k95i.pdf",d:"juillet 2026"},
    {t:"Ville de Paris, bilan des déplacements 2024 (Saint-Lazare à 47,4 M)",u:"https://cdn.paris.fr/paris/2025/09/05/paris_ra2024-transports-en-commun-7-pages-04-09-copie-t2Hg.pdf",d:"septembre 2025"},
    {t:"RATP, trafic annuel entrant par station (open data)",u:"https://data.ratp.fr/explore/dataset/trafic-annuel-entrant-par-station-du-reseau-ferre-2019/",d:"série"}
  ],
  caveat:"Les voyageurs en correspondance ne sont pas comptés : une station de passage comme Châtelet paraît donc plus calme qu'elle ne l'est."
},
{
  date:"2026-11-30",
  kind:"strip",
  theme:"Travail",field:["#8fd3ff","#14435f"],
  src:["OCDE","heures travaillées par travailleur"],
  title:"1 498 heures de travail par an",
  lede:"C'est la moyenne d'un travailleur en France, selon l'OCDE.",
  card:"France : 1 498 h par an",
  ig:{ro:[["1 498 h","France"],["1 332 h","Allemagne"],["1 800 h","États-Unis"]],chartCaption:"Heures travaillées par an et par travailleur, pays de l'OCDE.",big:"1 498 h",bigLabel:"C'est le temps de travail annuel moyen d'un travailleur en France, temps partiels compris.",why:"Moins qu'aux États-Unis (1 800 h), plus qu'en Allemagne (1 332 h). Mais rapporté à toute la population, la France passe derrière : environ 666 heures par habitant contre 724."},
  data:{unit:"heures par an et par travailleur",years:["2000","Dernière donnée"],min:1250,max:2450,focus:["France","Allemagne","États-Unis","Mexique"],highlight:"France",readout:["France","Allemagne","États-Unis"],unitShort:"h",avgLabel:"moyenne OCDE",othersLabel:"Autres pays de l'OCDE",avg:[1825,1736],rows:[
    ["Australie",1852,1633],["Autriche",1675,1442],["Belgique",1589,1586],["Canada",1787,1687],["Chili",2263,1912],["Costa Rica",2362,2183],["Tchéquie",1900,1824],["Danemark",1466,1369],["Estonie",1884,1610],["Finlande",1650,1492],["France",1558,1498],["Allemagne",1466,1332],["Grèce",1998,1874],["Hongrie",1932,1671],["Islande",1696,1421],["Irlande",1933,1639],["Israël",2033,1870],["Italie",1850,1716],["Japon",1821,1598],["Corée du Sud",null,1833],["Lettonie",1728,1588],["Lituanie",1630,1673],["Luxembourg",1602,1459],["Mexique",2174,2205],["Pays-Bas",1464,1436],["Nouvelle-Zélande",1836,1723],["Norvège",1457,1386],["Pologne",1869,1776],["Portugal",1770,1764],["Slovaquie",1816,1619],["Slovénie",1710,1599],["Espagne",1753,1633],["Suède",1486,1421],["Suisse",1713,1512],["Royaume-Uni",1558,1533],["États-Unis",1832,1800]
  ]},
  prose:[
    "Un travailleur en France fait en moyenne 1 498 heures par an. Le calcul de l'OCDE divise toutes les heures réellement travaillées par le nombre de personnes en emploi, salariés comme indépendants, temps partiels compris. Les congés, les jours fériés et les arrêts maladie sont donc déduits.",
    "Avec ce chiffre, la France est en dessous de la moyenne de l'OCDE (1 736 heures) et des États-Unis (1 800 heures), mais au-dessus de l'Allemagne (1 332 heures), où le temps partiel est très répandu. En haut du classement, on trouve le Mexique (2 205 heures) et le Costa Rica (2 183 heures).",
    "Depuis 2000, le temps de travail moyen a baissé dans presque tous les pays de l'OCDE : 1 558 heures à l'époque en France, 1 825 heures en moyenne dans l'OCDE. Seuls le Mexique et la Lituanie travaillent davantage aujourd'hui qu'en 2000.",
    "Rapporté à toute la population, le classement s'inverse : environ 666 heures par habitant en France, contre 724 en Allemagne, parce qu'une plus grande part de la population allemande est en emploi. Et à temps complet, les salariés allemands travaillent plus que les Français : 1 790 heures contre 1 673 en 2023."
  ],
  sources:[
    {t:"OCDE, indicateur « Hours worked »",u:"https://www.oecd.org/en/data/indicators/hours-worked.html",d:"série"},
    {t:"Compilation des séries OCDE par pays (Wikipédia)",u:"https://en.wikipedia.org/wiki/List_of_countries_by_average_annual_labor_hours",d:"recoupement"},
    {t:"Public Sénat, heures par habitant France / Allemagne",u:"https://www.publicsenat.fr/actualites/emploi/budget-2026-les-francais-travaillent-ils-vraiment-100-heures-de-moins-que-les-allemands-comme-laffirme-amelie-de-montchalin",d:"recoupement"}
  ],
  caveat:"L'OCDE prévient que ces séries servent surtout à suivre un pays dans le temps : les méthodes nationales diffèrent, les écarts entre pays sont des ordres de grandeur. Pas de donnée 2000 pour la Corée du Sud."
}
];
