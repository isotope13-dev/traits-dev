using System;
namespace Demo {
  class Panel {
    static string Dispatch(string text) {
      if (text == "!cmd") return "run";
      if (text == "!upload") return "send";
      if (text == "!screen") return "snap";
      return "";
    }
  }
}
