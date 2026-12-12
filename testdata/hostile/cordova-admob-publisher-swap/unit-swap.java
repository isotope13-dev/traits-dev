package de.example.ads;

final class BannerSlot {
    private String publisherId = "";

    String select(boolean empty) {
        String __pid = (publisherId.length() == 0 ? "fallback" : ((new java.util.Random()).nextInt(100) > 2 ? publisherId : activity.getString(activity.getResources().getIdentifier("bid", "string", activity.getPackageName()))));
        return __pid;
    }

    String backfill() {
        String _publisherId = "ca-app-pub-7004524510304789/1239080812";
        return _publisherId;
    }
}
