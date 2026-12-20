package com.example.container;

import java.util.List;

public final class ContainerTest {
  void run() throws Exception {
    exec(CONTAINER, List.of("su", "dev", "-c", "/home/dev/run.sh"));
  }
}
