// -------------------------------
// Définition de l'interface Vehicule
// -------------------------------
// L'interface définit les propriétés et méthodes qu'une classe doit implémenter
export interface Vehicule {
  marque: string;         // Marque du véhicule
  modele: string;         // Modèle du véhicule
  annee: number;          // Année de fabrication
  demarrer(): void;       // Méthode pour démarrer le véhicule
}

// -------------------------------
// Classe Voiture qui implémente Vehicule
// -------------------------------
export class Voiture implements Vehicule {
  marque: string;
  modele: string;
  annee: number;

  // Constructeur pour initialiser les propriétés
  constructor(marque: string, modele: string, annee: number) {
    this.marque = marque;
    this.modele = modele;
    this.annee = annee;
  }

  // Méthode demarrer() spécifique à la voiture
  demarrer(): void {
    console.log("Moteur de la voiture démarré");
  }
}
