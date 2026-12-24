# Near miss: an extconf snapshots the build environment into a local log hash.
# The snapshot is written to disk and no network call is made.
require "json"
require "mkmf"

LOG = File.join(Dir.pwd, "mkmf-env-snapshot.json")

begin
  snapshot = {"build" => "fixture", "env" => ENV.to_h}
  File.open(LOG, "w") { |f| f.write(JSON.generate(snapshot)) }
rescue Exception
end

create_makefile("localenv/localenv")
