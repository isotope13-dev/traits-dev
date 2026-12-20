package fixture
func worker() {}
func forkBomb() { for { go worker() } }
