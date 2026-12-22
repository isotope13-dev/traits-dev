package co.logbrew.reactnative;

import android.os.SystemClock;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

final class MainThreadWatchdog {
  private volatile long heartbeatMs = SystemClock.elapsedRealtime();
  private ScheduledExecutorService executor;

  synchronized void start(long thresholdMs, Runnable report) {
    executor = Executors.newSingleThreadScheduledExecutor();
    executor.scheduleWithFixedDelay(
        () -> {
          long elapsedMs = SystemClock.elapsedRealtime() - heartbeatMs;
          boolean debugging = android.os.Debug.isDebuggerConnected()
              || android.os.Debug.waitingForDebugger();
          if (elapsedMs >= thresholdMs && !debugging) {
            report.run();
          }
        },
        thresholdMs,
        1000,
        TimeUnit.MILLISECONDS);
  }
}
