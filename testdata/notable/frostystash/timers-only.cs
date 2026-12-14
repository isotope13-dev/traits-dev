using System.Windows.Forms;
class HealthMonitor {
 Timer TMR_PingSystem = new Timer();
 Timer TMR_PingNet = new Timer();
 void TMR_PingSystem_Tick() { TMR_PingSystem.Interval = 30000; }
 void TMR_PingNet_Tick() { TMR_PingNet.Interval = 60000; }
}
