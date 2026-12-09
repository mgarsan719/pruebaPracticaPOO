class Convenio {
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas) {
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }

    num_sesiones() {
        let copia_fechaIni = this.fecha_inicio;
        let sesiones = 0;

        do {
            copia_fechaIni.setDate(copia_fechaIni.getDay() + 1)

            if (!this.es_finde(copia_fechaIni)) {
                sesiones++;
            }

        } while (copia_fechaIni < this.fecha_fin);

        return sesiones;
    }

    es_finde(fecha) {
        return (fecha.getDay() == 0 || fecha.getDay() == 6);
    }
}