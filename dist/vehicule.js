// -------------------------------
// Classe Voiture qui implémente Vehicule
// -------------------------------
export class Voiture {
    marque;
    modele;
    annee;
    // Constructeur pour initialiser les propriétés
    constructor(marque, modele, annee) {
        this.marque = marque;
        this.modele = modele;
        this.annee = annee;
    }
    // Méthode demarrer() spécifique à la voiture
    demarrer() {
        console.log("Moteur de la voiture démarré");
    }
}
//# sourceMappingURL=vehicule.js.map