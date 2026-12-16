/* N'importe quoi : le podcast de Datactu. Un épisode par entrée, dans l'ordre des numéros.
   status : "en ligne" ou "à venir". audio et cover : fichiers de l'artefact (dossier podcast/).
   related : dates des chiffres Datactu sur le même sujet. */
window.SHOW={
  name:"N'importe quoi",
  pitch:"Une question simple, une enquête de plus de 30 minutes, au moins dix sources.",
  cover:"podcast/pochette.jpg",
  smartlink:"https://smartlink.ausha.co/n-importe-quoi",
  links:[
    ["YouTube","https://www.youtube.com/@npquoipodcast"],
    ["Spotify","https://open.spotify.com/show/3IyTiTmLybOb2QWcEpgfv9"],
    ["Apple Podcasts","https://podcasts.apple.com/fr/podcast/n-importe-quoi/id6846535528"],
    ["Deezer","https://www.deezer.com/show/1003875712"],
    ["Amazon Music","https://music.amazon.com/podcasts/84d6a3a4-1b63-4834-a26f-de397c13c4d6"],
    ["Toutes les plateformes","https://smartlink.ausha.co/n-importe-quoi"]
  ]
};
window.EPISODES=[
  {n:1,status:"en ligne",date:"2026-12-12",secs:2943,dur:"49 min",theme:"Économie",
   title:"Expulser les étrangers : une fausse bonne affaire",
   hook:"Renvoyer les travailleurs étrangers libère-t-il des emplois et des budgets ?",
   summary:"Tout part d'une descente de police de septembre 2025 sur un chantier d'usine américain, où 475 personnes sont arrêtées. Un siècle d'histoire des États-Unis, des études et des modèles budgétaires, puis les chiffres français (Cour des comptes, Dares, Insee) et le contre-exemple espagnol des régularisations.",
   audio:"podcast/ep1.mp3",cover:"podcast/ep1.jpg",
   url:"https://smartlink.ausha.co/n-importe-quoi/expulser-etrangers-economie",
   related:["2026-12-13","2026-12-06"]},
  {n:2,status:"en ligne",date:"2026-12-16",secs:1800,dur:"30 min",theme:"Histoire",
   title:"Entre espionnage et royauté : la folle histoire du tricot",
   hook:"Espionnes à aiguilles, reine qui refuse une machine et mythes démontés.",
   summary:"Une vieille dame tricote à sa fenêtre, face à une voie ferrée... 1 700 ans d'histoire de la maille, de l'Égypte romaine à Troyes, en passant par Élisabeth Ire qui refuse la première machine à tricoter. Deux mythes démontés (les tricoteuses de la guillotine, les pulls d'Aran), les espionnes à aiguilles des deux guerres mondiales et ce que la science dit des bienfaits du tricot.",
   audio:"https://audio.ausha.co/nRw1xHad9V60.mp3",cover:"podcast/ep2.jpg",
   url:"https://smartlink.ausha.co/n-importe-quoi/folle-histoire-tricot",
   related:[]},
  {n:3,status:"à venir",out:"2026-12-18",outTime:"7 h",theme:"Culture",
   title:"Non, les jeux vidéo ne rendent pas violents",
   hook:"Trente ans d'études passées au crible.",related:[]},
  {n:4,status:"à venir",theme:"Culture",
   title:"Netflix nous prend-il pour des idiots ?",
   hook:"Bientôt sur toutes les plateformes.",related:[]}
];
