async function generateCvPdf(event) {
    event.preventDefault();
    const imageResponse = await fetch("images/photo.jpeg");
    const imageArrayBuffer = await imageResponse.arrayBuffer();
    const doc = new PDFDocument({ size: "A4", margin: 0, info: { Title: "CV de Chaimae Tantani" } });
    const stream = doc.pipe(blobStream());
    const W = 595.28;
    const H = 841.89;
    const M = 25;
    const LW = W * .34;
    const RX = LW;
    const RW = W - LW;
    const navy = "#17365D";
    const gray = "#E8ECF1";

    function background() {
        doc.rect(0, 0, LW, H).fill(gray);
        doc.rect(LW, 0, RW, H).fill("white");
    }

    function title(text, x, y, width) {
        doc.fillColor(navy).font("Helvetica-Bold").fontSize(9.5).text(text, x, y, { width });
        const h = doc.currentLineHeight();
        doc.moveTo(x, y + h + 2).lineTo(x + width, y + h + 2).strokeColor(navy).lineWidth(1).stroke();
        return y + h + 7;
    }

    function text(text, x, y, width, size = 8.5) {
        doc.fillColor("#222").font("Helvetica").fontSize(size).text(text, x, y, { width, lineGap: 1 });
        return doc.y;
    }

    function bullet(text, x, y, width, size = 8.5) {
        doc.fillColor("#222").font("Helvetica").fontSize(size);
        doc.circle(x + 2, y + 3.5, 1).fill("#222");
        doc.text(text, x + 7, y, { width: width - 7, lineGap: 0 });
        return doc.y;
    }

    function linkedBullet(prefix, label, link, x, y, width) {
        doc.fillColor("#222").font("Helvetica").fontSize(8.5);
        doc.circle(x + 2, y + 3.5, 1).fill("#222");
        doc.text(prefix, x + 7, y, { width: width - 7, lineGap: 0, continued: true });
        doc.fillColor(navy).text(label, { link, underline: true });
        doc.fillColor("#222");
        return doc.y;
    }

    function leftColumn() {
        doc.save();
        doc.circle(101.125, 94, 75).clip();
        doc.image(imageArrayBuffer, 26.125, 8.7, { fit: [150, 170.6], align: "center", valign: "center" });
        doc.restore();
        doc.circle(101.125, 94, 75).lineWidth(3).strokeColor("white").stroke();

        let y = 190;
        function section(name, content) {
            y = title(name, M, y, LW - M * 2);
            content();
        }
        section("Profil", () => {
            y = text("Étudiante en Master Management Industriel et Ingénierie à l'ENSA de Fès, je gère aussi Maison Anoor, mon projet de bijoux en or. Motivée et rigoureuse, je souhaite mettre mes compétences en gestion des stocks et en amélioration des processus au service d'une entreprise.", M, y, LW - M * 2, 8.5);
        });
        y += 6;
        section("Contact", () => {
            y = linkedBullet("Email : ", "chaimaetantani2@gmail.com", "mailto:chaimaetantani2@gmail.com", M, y, LW - M * 2) + 2;
            y = linkedBullet("LinkedIn : ", "Chaimae Tantani", "https://www.linkedin.com/in/chaimae-tantani-03b7b319a/", M, y, LW - M * 2) + 2;
            y = bullet("Adresse : Lot Tghat, Fès", M, y, LW - M * 2) + 2;
        });
        y += 6;
        section("Compétences", () => {
            ["Gestion des stocks", "Gestion des approvisionnements", "Optimisation des processus logistiques", "Calcul des coûts", "PDCA - 5S - QQOQCP - Ishikawa - 5 Pourquoi - DMAIC", "Organisation et planification", "Travail en équipe", "Analyse et résolution de problèmes", "Suivi des marchandises", "Contrôle des documents", "Rigueur et sens de l'organisation", "MS Office : Word, Excel, PowerPoint", "MS Project", "ERP E2"].forEach(v => { y = bullet(v, M, y, LW - M * 2) + 1; });
        });
        y += 5;
        section("Langues", () => {
            ["Arabe : langue maternelle", "Français : bon niveau", "Anglais : niveau débutant"].forEach(v => { y = bullet(v, M, y, LW - M * 2) + 1; });
        });
    }

    function rightColumn() {
        doc.fillColor(navy).font("Helvetica-Bold").fontSize(20).text("CHAIMAE TANTANI", RX + M, M, { width: RW - M * 2 });
        doc.fillColor(navy).font("Helvetica-Bold").fontSize(8.5).text("Étudiante en Master Management Industriel et Ingénierie | Licence Professionnelle en Génie Industriel et Logistique", RX + M, 55, { width: RW - M * 2, lineGap: 1 });

        let y = 88;
        function rTitle(v) { y = title(v, RX + M, y, RW - M * 2); }
        function rHead(v) { doc.fillColor(navy).font("Helvetica-Bold").fontSize(9).text(v, RX + M, y, { width: RW - M * 2, lineGap: 0 }); y = doc.y + 2; }
        function rFormation(date, rest) {
            doc.fillColor(navy).font("Helvetica-Bold").fontSize(8.5).text(date, RX + M, y, { continued: true });
            doc.fillColor("#222").font("Helvetica").fontSize(8.5).text(rest, { width: RW - M * 2, lineGap: 0 });
            y = doc.y + 2;
        }
        function rBody(v) { y = text(v, RX + M, y, RW - M * 2, 8.5) + 2; }
        function rBullet(v) { y = bullet(v, RX + M, y, RW - M * 2, 8.5) + 1; }

        rTitle("Formations et diplômes");
        rFormation("2026 - Présent", " : 1re année de Master Management Industriel et Ingénierie, ENSA de Fès");
        rFormation("2025-2026", " : Licence Professionnelle en Génie Industriel et Logistique, EST Casablanca");
        rFormation("2017-2019", " : DUT Gestion Logistique et Transport, EST Fès");
        rFormation("2017", " : Baccalauréat Sciences Physiques, Lycée Ibn Haytam, Fès");
        y += 3;
        rTitle("Expériences professionnelles");
        rHead("2020 - Présent : Gérante de Maison Anoor - Projet de bijoux en or");
        ["Gérer le stock et assurer la présentation optimale des articles.", "Fidéliser la clientèle en offrant un service personnalisé et de qualité.", "Suivi administratif et comptable de la boutique.", "Garantie de la satisfaction client et traitement des réclamations."].forEach(rBullet);
        y += 2;
        rHead("Avril - Juin 2026 : Stage de fin d'études - CENTRELEC"); rBody("Service logistique");
        ["Étude et analyse des processus de gestion de stock.", "Proposition d'une solution d'intégration des PDA pour digitaliser les opérations logistiques.", "Réalisation d'une analyse des causes (QQOQCP, Ishikawa, 5 Pourquoi).", "Élaboration d'un plan d'action basé sur la méthode PDCA et les 5S afin d'améliorer la traçabilité et la fiabilité des stocks."].forEach(rBullet);
        y += 2;
        rHead("Mars - Avril 2020 : Stage technique à la SNTL"); rBody("Service facturation et administratif");
        ["Préparation de la commande dans la société.", "Vérification et archivage des dossiers (bon de transport).", "Étude de cas : approche de retour documentaire."].forEach(rBullet);
        y += 2;
        rHead("Avril - Mai 2019 : Stage technique au CHU"); rBody("Service de la logistique et de maintenance");
        ["Tâches internes entre les services de la DAFLM.", "Participation dans la procédure d'inventaire de stock.", "Saisie des bons de sortie.", "Étude de cas : problème de rupture de stock et classement des articles."].forEach(rBullet);
        y += 2;
        rHead("2019 : Projet de fin d'études"); rBody("Sous le thème « Gestion et optimisation de stock »");
        ["Les outils et les méthodes de gestion des stocks.", "Étude de cas : problèmes liés à la gestion de stock au sein de « IMPEXTEAM »."].forEach(rBullet);
        y += 2;
        rHead("Août 2018 : Stage d'observation à l'ONCF"); rBody("Pôle fret et logistique et l'ACC&O");
        ["Relation entre le Pôle Fret et Logistique et l'agence commerciale centre et oriental.", "Les types de wagons et de trains."].forEach(rBullet);
        y += 2;
        rHead("Juillet 2018 : Stage d'observation à l'ONEE"); rBody("Service de secrétariat et bureau d'ordre");
        ["Remplir les bordereaux à l'aide du logiciel Word.", "Classement et vérification des documents administratifs."].forEach(rBullet);
    }

    background();
    leftColumn();
    rightColumn();
    doc.end();

    stream.on("finish", () => {
        const url = stream.toBlobURL("application/pdf");
        const link = document.createElement("a");
        link.href = url;
        link.download = "CV_Chaimae_Tantani.pdf";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
}
