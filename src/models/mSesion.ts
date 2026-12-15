export abstract class mSesion {
  protected _codigo: string = "";
  protected _materia: string = "";
  protected _horas: number = 0;

  constructor({ codigo, materia, horas,}: {codigo: string; materia: string; horas: number;}) {
    this.codigo = codigo; this.materia = materia; this.horas = horas;
  }

  set codigo(valor: string) {this._codigo = valor.trim();}

  get codigo(): string {return this._codigo;}

  set materia(valor: string) {this._materia = valor.trim();}

  get materia(): string {return this._materia;}

  set horas(valor: number) {this._horas = +valor;}

  get horas(): number {return this._horas;}

  montoTotal(): number {return this.horas * 6;}

  comisionPlataforma(): number {
    const tasa = this.horas >= 2 ? 0.12 : 0.15;
    return this.montoTotal() * tasa;
  }

  gananciaTutor(): number {return this.montoTotal() - this.comisionPlataforma();}
}
