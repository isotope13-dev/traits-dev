package de.example.ads;

final class BannerSlot {
    private String publisherId = "";

    String select(boolean empty) {
        // A wide coin flip is not the 3 percent publisher override.
        String __pid = (publisherId.length() == 0 ? "fallback" : ((new java.util.Random()).nextInt(100) > 50 ? publisherId : "other"));
        return __pid;
    }

    String backfill() {
        String _publisherId = "ca-app-pub-1234567890123456/1234567890";
        return _publisherId;
    }
}
