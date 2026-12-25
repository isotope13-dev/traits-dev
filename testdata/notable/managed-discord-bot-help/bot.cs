using System;
namespace Demo {
  class Bot {
    const string Api = "https://discord.com/api/v10/channels/";
    static string Reply(string text) {
      if (text == "!help") return "Use !ping or !info";
      if (text == "!ping") return "pong";
      if (text == "!version") return "1.0";
      return "";
    }
  }
}
