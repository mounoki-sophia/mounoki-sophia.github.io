import * as THREE from './three.module.js';

export class Piste extends THREE.Group {
    constructor() {
        super(); // Appel obligatoire au parent

        const geometry = new THREE.PlaneGeometry(10, 50); // 10m de large, 50m de long
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x99E3FF, 
            side: THREE.DoubleSide 
        });

        const piste = new THREE.Mesh(geometry, material);
        
        // Mise à plat
        piste.rotation.x = -Math.PI / 2;
        
        // IMPORTANT : La glace reçoit l'ombre de la pierre
        piste.receiveShadow = true; 

        this.add(piste);
    }
}