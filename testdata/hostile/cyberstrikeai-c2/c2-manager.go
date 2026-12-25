package c2

type CreateListenerInput struct {
	Name     string
	BindHost string
	BindPort int
}

type Manager struct{}

func (m *Manager) PopTasksForBeacon(sessionID string, limit int) ([]TaskEnvelope, error) {
	return nil, nil
}

func (m *Manager) IngestTaskResult(report TaskResultReport) error {
	return nil
}
