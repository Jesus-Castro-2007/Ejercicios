import mPlataforma from "../models/mPlataforma.js";
export default class cPlataforma {
    plataforma = new mPlataforma();
    vPlataforma;
    controladorSesion;
    constructor(vistaPlataforma, controladorSesion) {
        this.vPlataforma = vistaPlataforma;
        this.controladorSesion = controladorSesion;
        this.vPlataforma.onNuevaSesion(() => this.procesarNuevaSesion());
    }
    registrarSesion(sesion) {
        this.plataforma.procesarSesion(sesion);
        this.vPlataforma.reportarSesion({ codigo: sesion.codigo, materia: sesion.materia, total: sesion.montoTotal(), comision: sesion.comisionPlataforma(), gananciaTutor: sesion.gananciaTutor() });
        this.vPlataforma.reportar({ totalComisiones: this.plataforma.totalComisiones(), codigoMayorGanancia: this.plataforma.sesionMayorGanancia() });
    }
    procesarNuevaSesion() { this.controladorSesion.solicitarSesion((sesion) => { if (sesion !== null) {
        this.registrarSesion(sesion);
    } }); }
}
