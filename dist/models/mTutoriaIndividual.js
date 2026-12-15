import { mSesion } from "./mSesion.js";
export default class mTutoriaIndividual extends mSesion {
    _urgencia = false;
    constructor({ codigo, materia, horas, urgencia }) {
        super({ codigo, materia, horas });
        this.urgencia = urgencia;
    }
    set urgencia(valor) { this._urgencia = Boolean(valor); }
    get urgencia() { return this._urgencia; }
    montoTotal() {
        const base = super.montoTotal();
        return this.urgencia ? base * 1.25 : base;
    }
    comisionPlataforma() {
        const monto = this.montoTotal();
        if (this.urgencia) {
            return monto * 0.15;
        }
        return monto * (this.horas >= 2 ? 0.12 : 0.15);
    }
}
