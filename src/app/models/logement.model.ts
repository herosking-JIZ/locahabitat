export type TypeLogement = 'appartement' | 'maison' | 'studio';

export interface Logement {
    id: number;
    titre: string;
    type: TypeLogement;
    ville: string;
    quartier: string;
    prixMensuel: number;
    surface: number;
    meuble: boolean;
    disponible: boolean;
    chambres: number;
    photoUrl?: string;
}