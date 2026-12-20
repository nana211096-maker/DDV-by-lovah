const CACHE_NAME = "ddv-by-lovah-v20";

const FICHIERS = [
    "./",
    "./index.html",
    "./accueil.html",
    "./collections.html",
    "./evenements.html",
    "./exposition.html",
    "./parametres.html",
    "./recherche.html",
    "./dlc.html",
    "./preferences.html",
    "./sauvegarde.html",
    "./restauration.html",
    "./reinitialisation.html",
    "./theme.html",
    "./style.css",
    "./manifest.json",
    "./themes.js",
    "./images/appli-belle-192.png",
"./images/appli-belle-endormie.png",
"./compagnons.html",
"./compagnons.css",
"./personnages.html",
"./personnages.css",
"./poissons.html",
"./poissons.css",
"./images/rouet.png",
"./images/roses-barre.png",
"./voie-actuelle.html",
"./voyage-astronome.html",
"./voie-etoiles.css",
"./config-evenements.js",
"./evenements-saisonniers.html",
"./images/logo-evenements-saisonniers.png",
"./images/logo-voie-actuelle.png",
"./images/logo-voyage-astronome.png",
"./prairie-tranquille.html",
"./plage-enchantee.html",
"./foret-courage.html",
"./bayou-confiance.html",
"./plateau-ensoleille.html",
"./hauteurs-glacees.html",
"./terres-oubliees.html",
"./esplanade.html",
"./cueillette.css",
"./cueillette.html",
"./ingredients.css",
"./ingredients.html",
"./fleurs.css",
"./fleurs.html",
"./gemmes.html",
"./gemmes.css",
"./recettes.css",
"./recettes.html",
"./artisanat.css",
"./artisanat.html",
"./vetements.html",
"./vetements.css",
"./plaisir-offrir.html",
"./fete-stitchmas.html",
"./meubles.html",
"./meubles.css"
];

self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(FICHIERS);
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (noms) {
            return Promise.all(
                noms
                    .filter(function (nom) {
                        return nom.startsWith("ddv-by-lovah-") &&
                               nom !== CACHE_NAME;
                    })
                    .map(function (nom) {
                        return caches.delete(nom);
                    })
            );
        }).then(function () {
            return self.clients.claim();
        })
    );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(function (reponseReseau) {
        if (reponseReseau && reponseReseau.ok) {
          const copie = reponseReseau.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            cache.put(event.request, copie);
          });
        }
        return reponseReseau;
      })
      .catch(function () {
        return caches.match(event.request);
      })
  );
});