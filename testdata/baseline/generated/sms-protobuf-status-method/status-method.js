// Protobuf-style status method on a generic operation object.
class Operation {
  ['getStatus']() { return 'OK'; }
}
module.exports = Operation;
