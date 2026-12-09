class Alumno{
    constructor(nombre, apellidos, fecha_nac, email, nota_final){
        this.nombre=nombre;
        this.apellidos=apellidos;
        this.fecha_nac=fecha_nac;
        this.email=email;
        this.nota_final=nota_final;
    }

    obten_alias(){
        return this.nombre.charAt(0) + this.apellidos.charAt(0);
    }
}