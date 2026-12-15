export class mSesion {
    _codigo = "";
    _materia = "";
    _horas = 0;
    constructor({ codigo, materia, horas, }) {
        this.codigo = codigo;
        this.materia = materia;
        this.horas = horas;
    }
    set codigo(valor) { this._codigo = valor.trim(); }
    get codigo() { return this._codigo; }
    set materia(valor) { this._materia = valor.trim(); }
    get materia() { return this._materia; }
    set horas(valor) { this._horas = +valor; }
    get horas() { return this._horas; }
    montoTotal() { return this.horas * 6; }
    comisionPlataforma() {
        const tasa = this.horas >= 2 ? 0.12 : 0.15;
        return this.montoTotal() * tasa;
    }
    gananciaTutor() { return this.montoTotal() - this.comisionPlataforma(); }
}
