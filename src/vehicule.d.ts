export interface Vehicule {
    marque: string;
    modele: string;
    annee: number;
    demarrer(): string;
    arreter(): string;
}
export declare class Voiture implements Vehicule {
    marque: string;
    modele: string;
    annee: number;
    constructor(marque: string, modele: string, annee: number);
    demarrer(): string;
    arreter(): string;
}
//# sourceMappingURL=vehicule.d.ts.map