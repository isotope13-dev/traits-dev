# frozen_string_literal: true

require "socket"

# Local line-echo service for manual protocol tests. It never evaluates input.
class EchoServer
  def initialize(port)
    @server = TCPServer.new("127.0.0.1", port)
    @clients = []
  end

  def run
    loop do
      begin
        @clients.push(@server.accept_nonblock)
      rescue IO::WaitReadable, Errno::EAGAIN
        nil
      end

      @clients.reject! do |client|
        chunk = client.read_nonblock(1024, exception: false)
        next false if chunk == :wait_readable
        next true if chunk.nil?

        client.write("echo: #{chunk}")
        false
      end
      sleep 0.05
    end
  end
end

EchoServer.new(9000).run if __FILE__ == $PROGRAM_NAME
