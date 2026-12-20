package com.example.root;

import android.os.Bundle;

public final class RootCheck {
  public void run() throws Exception {
    Runtime.getRuntime().exec("su");
  }
}
