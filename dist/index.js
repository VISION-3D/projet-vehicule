// Import de la classe Voiture depuis vehicule.ts
import { Voiture } from "./vehicule.js";
// -------------------------------
// Création d'une instance de Voiture
// -------------------------------
const maVoiture = new Voiture("Toyota", "Corolla", 2022);
// -------------------------------
// Vérification : affichage dans la console
// -------------------------------
console.log(`Ma voiture : ${maVoiture.marque} ${maVoiture.modele} (${maVoiture.annee})`);
// Appel de la méthode demarrer()
maVoiture.demarrer();
//# sourceMappingURL=index.js.map