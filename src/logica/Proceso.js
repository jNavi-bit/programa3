import Operacion from './Operacion';

const min = 6;
const max = 20;

class Proceso {
  static ultimoId = 0;

  constructor() {
    this.id = ++Proceso.ultimoId;
    this.tiempoMaximo = Math.floor(Math.random() * (max - min + 1)) + min;
    this.tiempoRestante = this.tiempoMaximo;
    this.operation = new Operacion();
    this.tiempoTranscurrido = 0;
    this.tiempoLlegada = null;
    this.tiempoFinalizacion = null;
    this.tiempoRetorno = null;
    this.tiempoRespuesta = null;
    this.tiempoEspera = null;
    this.tiempoBloqueado = 0;
    this.estado = "NUEVO";
    this.primeraEjecucion = null;
  }
}

export default Proceso;