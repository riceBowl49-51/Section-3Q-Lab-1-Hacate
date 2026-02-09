const C = 2.9978e8;

function calculateRKE() {
    let velocity = Number(document.getElementById("input-velocity").value);
    let mass = Number(document.getElementById("input-mass").value);

    let rke = (mass*(C**2))/Math.sqrt(1/(1-((velocity**2)/(C**2))));

    let output = `The Relativistic Kinetic Energy is ${rke}.`;
    document.getElementById("RKE-result").innerText = output;
}