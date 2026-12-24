function add(a, b) {
    if (typeof a !== 'number') {
        throw new TypeError('a must be a number');
    }
    return a + b;
}
module.exports = { add };
