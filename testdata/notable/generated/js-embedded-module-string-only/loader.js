const sample = {
  payload: 'export const run = () => 1;\n',
  describe() {
    return "module source kept in memory only: " + this.payload.length;
  },
};

export default sample;
