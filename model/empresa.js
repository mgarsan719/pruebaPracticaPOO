class Empresa {
    constructor(nombre, num_empleados, convenios) {
        this.nombre = nombre;
        this.num_empleados = num_empleados;
        this.convenios = convenios;
    }

    listado_alumnos() {
        let listado;

        for (convenio of this.convenios) {
            for (alumno of convenio.alumnos) {
                listado.push(alumno.nombre);
            }
        }

        console.table(listado);
    }

    nota_media_alumnos() {
        let suma=0;
        let contador=0;

        for(convenio of this.convenios){
            for(alumno of convenio.alumnos){
                suma += alumno.nota_final;
                contador++;
            }
        }

        return suma/contador;
    }

    total_horas() {
        let sumaHoras=0;
        for(convenio of this.convenios){
            sumaHoras+=convenio.num_horas;
        }

        return sumaHoras;
    }


}