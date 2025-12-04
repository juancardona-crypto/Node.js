const EventEmitter = require("events");

class ProcesarPedido extends EventEmitter {
  constructor(pedido) {
    super();
    this.pedido = pedido;
  }
  iniciar() {
    console.log("iniciamos procesamiento de pedidos...", this.pedido);
    setTimeout(() => {
      console.log("Pedido recibido...");
      this.emit("procesar");
    }, 2000);
  }
  procesar() {
    setTimeout(() => {
      console.log("procesar pedido...");
      this.emit("enviar");
    }, 2000);
  }
  enviar() {
    setTimeout(() => {
      console.log("Enviado pedido...");
      this.emit("Completado");
    }, 2000);
  }
  onCompletar(callback){
    this.on('Completado',callback)
  }
}
module.exports = ProcesarPedido;