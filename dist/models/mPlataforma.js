export default class mPlataforma {
    acumComisiones;
    maxGananciaTutor;
    codigoMayorGanancia;
    constructor() {
        this.acumComisiones = 0;
        this.maxGananciaTutor = 0;
        this.codigoMayorGanancia = "";
    }
    procesarSesion(sesion) {
        this.acumComisiones += sesion.comisionPlataforma();
        const ganancia = sesion.gananciaTutor();
        if (ganancia > this.maxGananciaTutor) {
            this.maxGananciaTutor = ganancia;
            this.codigoMayorGanancia = sesion.codigo;
        }
    }
    totalComisiones() { return this.acumComisiones; }
    sesionMayorGanancia() { return this.codigoMayorGanancia; }
}
