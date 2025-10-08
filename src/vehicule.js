export class Voiture {
    marque;
    modele;
    annee;
    constructor(marque, modele, annee) {
        this.marque = marque;
        this.modele = modele;
        this.annee = annee;
    }
    demarrer() {
        return `${this.marque} ${this.modele} (${this.annee}) démarre.`;
    }
    arreter() {
        return `${this.marque} ${this.modele} (${this.annee}) s'arrête.`;
    }
}
//# sourceMappingURL=vehicule.js.map