import * as THREE from './three.module.js'; // Import local depuis le même dossier js

export class Balai extends THREE.Group {
    constructor() {
        super(); // Appel obligatoire au constructeur parent (THREE.Group)


        // --- 3. CRÉATION DU BALAI ---
        // Le sujet demande : Cylindre (manche) + Pavé (base) + Cônes (poils)

        const balaiGroup = new THREE.Group();
        // On décale le balai pour ne pas qu'il soit DANS la pierre
        this.position.set(10, 0, 0); 

        // A. Le Manche (Cylindre)
        // CylinderGeometry(rayonHaut, rayonBas, hauteur, segments)
        const mancheGeo = new THREE.CylinderGeometry(0.15, 0.15, 10, 16);
        const mancheMat = new THREE.MeshPhongMaterial({ color: 0xffff00 }); // Jaune
        const manche = new THREE.Mesh(mancheGeo, mancheMat);
        // Par défaut le cylindre est vertical, on le laisse comme ça ou on l'incline plus tard
        manche.position.y = 5; // On le remonte pour que le bas touche le sol (ou la brosse)
        this.add(manche);

        // B. La Base de la brosse (Parallélépipède / Box)
        // BoxGeometry(largeur, hauteur, profondeur)
        const baseGeo = new THREE.BoxGeometry(2, 0.5, 1);
        const baseMat = new THREE.MeshPhongMaterial({ color: 0x0000ff }); // Bleu
        const base = new THREE.Mesh(baseGeo, baseMat);
        base.position.y = 0.25; // Juste au dessus du sol (poils en dessous)
        this.add(base);

        // C. Les Poils (Cônes)
        // On va faire une petite boucle pour en mettre plusieurs en dessous
        const poilGeo = new THREE.ConeGeometry(0.05, 0.3, 8);
        const poilMat = new THREE.MeshPhongMaterial({ color: 0xffffff }); // Blanc

        // On place 3 rangées de poils
        for (let x = -0.8; x <= 0.8; x += 0.2) {
        for (let z = -0.3; z <= 0.3; z += 0.2) {
            const poil = new THREE.Mesh(poilGeo, poilMat);
            // Position relative à la base
            poil.position.set(x, -0.2, z); 
            poil.rotation.x = Math.PI; // On les retourne (pointe vers le bas)
            this.add(poil);
        }
        }

        // D. ROTATION POUR VOIR LES POILS
        // On couche le balai sur le côté (90° ou PI/2) pour montrer son ventre à la caméra
        this.rotation.z = Math.PI / 10; 
        this.rotation.y = Math.PI / 4; // Un peu en biais
       
    
    }
}