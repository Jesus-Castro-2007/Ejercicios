import { mSesion } from "./mSesion.js";

export default class mTutoriaIndividual extends mSesion {
  private _urgencia: boolean = false;

  constructor({codigo, materia, horas, urgencia}: {
    codigo: string; materia: string; horas: number; urgencia: boolean;
  }) {
    super({ codigo, materia, horas });
    this.urgencia = urgencia;
  }

  set urgencia(valor: boolean) {this._urgencia = Boolean(valor);}

  get urgencia(): boolean {return this._urgencia;}

  override montoTotal(): number {
    const base = super.montoTotal();
    return this.urgencia ? base * 1.25 : base;
  }

  override comisionPlataforma(): number {
    const monto = this.montoTotal();
    if (this.urgencia) {
      return monto * 0.15;
    }
    return monto * (this.horas >= 2 ? 0.12 : 0.15);
  }
}
