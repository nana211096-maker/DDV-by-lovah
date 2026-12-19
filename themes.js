(function () {
    const themeApercu = sessionStorage.getItem("ddv-theme-preview");
    const themeEnregistre = localStorage.getItem("ddv-theme") || "belle-endormie";
    const themeActif = themeApercu || themeEnregistre;

    document.body.classList.add("theme-" + themeActif);

    const styleThemes = document.createElement("style");
    styleThemes.textContent = `
                /* =========================================================
           THÈME BELLE ENDORMIE : Harmonisation sur toutes les pages
           ========================================================= */
        body.theme-belle-endormie .progression-poissons,
        body.theme-belle-endormie .progression-compagnons,
        body.theme-belle-endormie .progression-personnages {
            width: 85% !important;
            margin: 26px auto !important;
            padding-right: 18px !important;
        }

        /* Règle pour les grosses pages (Accueil, Collections, Événements...) */
        body.theme-belle-endormie .barre-progression {
            position: relative !important;
            height: 24px !important;
            width: calc(100% - 22px) !important;
            margin-right: 22px !important;
            background: rgba(255, 245, 250, 0.85) !important;
            border: 1.5px solid #d6ad55 !important;
            border-radius: 20px !important;
            overflow: visible !important;
            box-shadow: 0 2px 6px rgba(185, 133, 36, 0.25);
            box-sizing: border-box !important;
        }

        /* Garde la pleine largeur normale sur Compagnons, Personnages et Poissons */
        body.theme-belle-endormie .progression-poissons .barre-progression,
        body.theme-belle-endormie .progression-compagnons .barre-progression,
        body.theme-belle-endormie .progression-personnages .barre-progression {
            width: 100% !important;
            margin-right: 0 !important;
        }

        /* Le rouet doré retourné en miroir à droite */
        body.theme-belle-endormie .barre-progression::after {
            content: "";
            position: absolute;
            right: -22px;
            top: 50%;
            transform: translateY(-50%) scaleX(-1);
            width: 64px;
            height: 64px;
            background: url("images/rouet.png") center center / contain no-repeat;
            filter: saturate(1.35) contrast(1.12) drop-shadow(0 3px 5px rgba(90, 45, 20, 0.35));
            z-index: 10;
            pointer-events: none;
        }

        /* La barre qui avance remplie à 100 % avec tes roses */
        body.theme-belle-endormie .progression {
            height: 100% !important;
            border-radius: 20px !important;
            overflow: hidden !important;
            background-color: #f3a6c8 !important;
            background-image: 
                url("images/roses-barre.png"),
                linear-gradient(90deg, #e88bb4, #f7c6db, #f5d477) !important;
            background-repeat: repeat-x, no-repeat !important;
            background-size: auto 510%, 100% 100% !important;
            background-position: left center, center !important;
            filter: saturate(1.25) contrast(1.08);
            transition: width 0.5s ease;
        }
    `;
    document.head.appendChild(styleThemes);

    window.selectionnerTheme = function (theme) {
        sessionStorage.setItem("ddv-theme-preview", theme);
        window.location.reload();
    };

    window.enregistrerTheme = function () {
        const theme = sessionStorage.getItem("ddv-theme-preview") || "belle-endormie";
        localStorage.setItem("ddv-theme", theme);
        sessionStorage.removeItem("ddv-theme-preview");
        alert("Ton thème a bien été enregistré !");
    };

     window.annulerTheme = function () {
    sessionStorage.removeItem("ddv-theme-preview");
    window.location.reload();
  };
})();

document.addEventListener("DOMContentLoaded", () => {
  const footer = document.querySelector(".signature-lovah");
  if (footer) {
    footer.innerHTML = `
      <strong>DDV BY LOVAH</strong>
      <div class="signature-liens">
        <span>Retrouvez-nous sur Facebook : <a href="https://www.facebook.com/groups/986008661024095?locale=fr_FR" target="_blank" rel="noopener noreferrer">LES RÊVALIENS</a></span>
        <span>Retrouvez-nous sur YouTube : <a href="https://www.youtube.com/@Ddvlesrevaliens" target="_blank" rel="noopener noreferrer">LES RÊVALIENS</a></span>
      </div>
      <div class="signature-legal">
        <a href="politique-confidentialite.html">Politique de confidentialité</a>
        <a href="mentions-legales.html">Mentions légales</a>
      </div>
    `;
  }
});
