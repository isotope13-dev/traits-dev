# SampleFlow - Full Documentation Context

> Auto-generated full documentation context compiled from the SampleFlow Wiki.

---

# Document: Command line

The command line tool is a client for querying the SampleFlow server. It is
available for both .NET and .NET Core and works on Windows, Linux and macOS.

The command line tool is located in C:\Program Files\SampleFlow\Clients.CommandLine.
To run the command line tool, just run the executable C:\Program Files\SampleFlow\Clients.CommandLine\Clients.CommandLine.exe

The configuration file contains the service URI, username and password settings
used by the client to authenticate against the server.

---

# Document: Cron

Cron is a sequential task that schedules other tasks. It can be used to run a
workflow on a periodic basis. The cron expression is specified in the setting
option `cron` and supports standard syntax with five fields: minute, hour, day
of month, month, and day of week. Tasks that are scheduled by the Cron task
are executed in the order they are declared. The Cron task can be disabled by
setting the option `enabled` to false, in which case none of the tasks it
schedules are executed. See the documentation of each task for the settings
options it supports and the files it expects as input.

---

# Document: Build from source

To build the source on Windows, proceed as follows:

- Clone the source down to your machine with git.
- Install Visual Studio 2026.
- **.NET 9.0+ (stable)**: Copy the folders `SampleFlowTesting` in C:\. You can
  download them from [here](https://docs.sampleflow.example/content/test.zip).
- Restore packages with the following command.
- Build the solution.

To build the source on Linux or macOS, install the .NET SDK and run the build
command from the repository root. The test folders are the same ones used by
the Windows build and can be reused across platforms.

---

# Document: HttpNotified

HttpNotified is a sequential task that notifies a HTTP server when the
workflow completes. The server receives a POST request whose body contains
the status of the workflow, the list of files produced, and the error message
when the workflow failed. The URL of the server is specified in the setting
option `url`. Headers may be added with the setting option `headers`.

---

# Document: Unzip

Unzip is a sequential task that extracts ZIP archives. The files extracted
are loaded by the Unzip task so that other tasks can select them through the
selectFiles option.

```xml
<?xml version="1.0" encoding="utf-8" ?>
<Tasks>
  <Task id="$int" name="Unzip" description="$string" enabled="true|false">
    <Setting name="selectFiles" value="$taskId" />
    <!-- Required. Destination directory where the archives will be extracted.-->
    <Setting name="destDir" value="$string" />
    <!-- Optional. The ZIP archive password if necessary.-->
    <Setting name="password" value="$string" />
  </Task>
</Tasks>
```
