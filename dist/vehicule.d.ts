export interface Vehicule {
    marque: string;
    modele: string;
    annee: number;
    demarrer(): void;
}
export declare class Voiture implements Vehicule {
    marque: string;
    modele: string;
    annee: number;
    constructor(marque: string, modele: string, annee: number);
    demarrer(): void;
}
//# sourceMappingURL=vehicule.d.ts.map