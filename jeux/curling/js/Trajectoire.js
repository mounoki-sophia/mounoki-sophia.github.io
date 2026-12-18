import * as THREE from './three.module.js';

export function calculertrajectoireG1(startPos, courbure = 2.5) {
    const path = new THREE.CurvePath();

    // --- COURBE 1 : Quadratique (Début du tir) ---
    const p1_start = startPos.clone();
    const p1_ctrl = new THREE.Vector3(-courbure, 0, 10); 
    const p1_end = new THREE.Vector3(0, 0, 5); // On s'arrête à Z=5
    
    const curve1 = new THREE.QuadraticBezierCurve3(p1_start, p1_ctrl, p1_end);
    path.add(curve1);

    // --- COURBE 2 : Cubique (Milieu de piste - Le S) ---
    // Calcul tangente fin courbe 1 pour raccord G1
    const tangent1 = new THREE.Vector3().subVectors(p1_end, p1_ctrl).normalize();
    
    const p2_start = p1_end;
    // Point de contrôle aligné avec la tangente précédente (G1)
    const p2_ctrl1 = p2_start.clone().add(tangent1.multiplyScalar(4)); 
    
    // Second point de contrôle pour préparer le virage suivant
    const p2_ctrl2 = new THREE.Vector3(courbure * 0.8, 0, -5);
    const p2_end = new THREE.Vector3(0, 0, -10); // On s'arrête à Z=-10

    const curve2 = new THREE.CubicBezierCurve3(p2_start, p2_ctrl1, p2_ctrl2, p2_end);
    path.add(curve2);

    // --- COURBE 3 : Quadratique (Approche finale vers la maison) ---
    // Calcul tangente fin courbe 2 pour raccord G1
    // Tangente = Fin - DernierContrôle
    const tangent2 = new THREE.Vector3().subVectors(p2_end, p2_ctrl2).normalize();

    const p3_start = p2_end;
    // Point de contrôle aligné avec la tangente précédente (G1)
    const p3_ctrl = p3_start.clone().add(tangent2.multiplyScalar(2));
    const p3_end = new THREE.Vector3(0, 0, -20); // Fin dans la maison

    const curve3 = new THREE.QuadraticBezierCurve3(p3_start, p3_ctrl, p3_end);
    path.add(curve3);

    return path;
}