# Near miss: an extconf records build-host identity in a local log and makes no network call.
require "socket"
require "mkmf"

LOG = File.join(Dir.pwd, "mkmf-build.log")

begin
  host = Socket.gethostname rescue "unknown"
  File.open(LOG, "a") { |f| f.puts "build host=#{host} user=#{ENV['USER']}" }
rescue Exception
end

create_makefile("localbuild/localbuild")
