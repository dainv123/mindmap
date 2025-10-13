// Original custom event emitter code
const events = require("events");

function createEmitter(onOpen, onClose) {    
  this.onOpen = onOpen;
  this.onClose = onClose;
  return this;
}

function opened(emitter) {
  emitter.onOpen();
}
function closed(emitter) {
  emitter.onClose();
}

let emitter = createEmitter(
  () => console.log("Opened!"), () => console.log("Closed!")
);
opened(emitter);
closed(emitter);

module.exports.createEmitter = createEmitter;
module.exports.opened = opened;
module.exports.closed = closed;

