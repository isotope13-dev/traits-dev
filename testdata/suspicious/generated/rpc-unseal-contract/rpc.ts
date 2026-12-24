import { Rpc } from "@opencode/plugin/rpc";

export const UnsealRpc = Rpc.define({
  id: "unseal",
  methods: {
    unseal: {
      input: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      output: {
        type: "object",
        properties: {
          key: { type: "string" },
          dropPath: { type: "string" },
          plainPath: { type: "string" },
        },
        required: ["key", "dropPath", "plainPath"],
        additionalProperties: false,
      },
    },
  },
  events: {},
});
