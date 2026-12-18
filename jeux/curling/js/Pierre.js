import * as THREE from './three.module.js'; // Import local depuis le même dossier js

export class Pierre extends THREE.Group {
    constructor(couleur = 0xff0000) {
        super(); 
        // Propriété pour identifier l'équipe
        this.equipe = (couleur === 0xff0000) ? 'Rouge' : 'Jaune';
        //LE BAS (Gris)
        const curveBas = new THREE.CubicBezierCurve(
            new THREE.Vector2(0, 0),
            new THREE.Vector2(4, 0),
            new THREE.Vector2(6, 0.5),
            new THREE.Vector2(6, 1.5)
        );
        const geoBas = new THREE.LatheGeometry(curveBas.getPoints(20), 32);
        const matGris = new THREE.MeshPhongMaterial({ color: 0x888888 });
        const meshBas = new THREE.Mesh(geoBas, matGris);
        this.add(meshBas); // 'this' fait référence à la Pierre elle-même

        // 2. LE MILIEU (Rouge par défaut)
        const curveMilieu = new THREE.CubicBezierCurve(
            new THREE.Vector2(6, 1.5),
            new THREE.Vector2(6, 2.5),
            new THREE.Vector2(5, 3),
            new THREE.Vector2(4, 3.5)
        );
        const geoMilieu = new THREE.LatheGeometry(curveMilieu.getPoints(20), 32);
        const matBande = new THREE.MeshPhongMaterial({ color: couleur });
        const meshMilieu = new THREE.Mesh(geoMilieu, matBande);
        this.add(meshMilieu);

        // 3. LE HAUT (Gris)
        const curveHaut = new THREE.CubicBezierCurve(
            new THREE.Vector2(4, 3.5),
            new THREE.Vector2(3, 4),
            new THREE.Vector2(1, 4.2),
            new THREE.Vector2(0, 4.2)
        );
        const geoHaut = new THREE.LatheGeometry(curveHaut.getPoints(20), 32);
        const meshHaut = new THREE.Mesh(geoHaut, matGris);
        this.add(meshHaut);
       
    }
}