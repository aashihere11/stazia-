module.exports = (fn) => {
  return function(req, res, next) {
    fn(req, res, next).catch(next); // async errors next() ko pass karte hain
  }
}
