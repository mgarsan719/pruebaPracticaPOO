let a1 = new Alumno("Mario", "Garcia Santos", "2005-03-18", "mgarsan719@gmail.com", 9);
let a2 = new Alumno("Abraham", "Ojeda Santos", "2000-03-18", "abraham888@gmail.com", 7);

let alumnos=[a1, a2];


let c1 = new Convenio("2026-12-09", "2027-02-12", alumnos, 250);
let c2 = new Convenio("2027-01-09", "2027-02-12", alumnos, 300);

let convenios=[c1, c2];

let e1 = new Empresa("Bastilipo", 5, convenios);


console.log(JSON.stringify(e1));
