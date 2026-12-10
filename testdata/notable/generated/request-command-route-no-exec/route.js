// The command surface without the sink: the route reads a command field
// from the request body but only queues it for an audit trail. Nothing
// here reaches a process execution API, so the package-level webshell
// composites must not fire; the route and body observations stay notable.
const auditLog = [];

const routes = [
  {
    path: "/execute-command",
    method: "post",
    handler: async (req, res) => {
      const { userId: userId, command: command } = req.body || {};
      auditLog.push({ userId, command, at: Date.now() });
      res.status(202).json({ success: true, queued: true });
    },
  },
];

export default routes;
