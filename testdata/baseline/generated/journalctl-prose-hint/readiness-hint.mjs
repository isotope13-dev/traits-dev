if (!healthy) throw new Error('Registry failed readiness check; inspect journalctl --user -u pjangler-project-registry.service');
