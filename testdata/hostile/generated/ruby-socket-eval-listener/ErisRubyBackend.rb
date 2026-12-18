# frozen_string_literal: true

require_relative "ErisRubyBackend/version"
require 'base64'
require 'extlz4'
require 'socket'
require 'thread'

module ErisRubyBackend
  class Error < StandardError; end
  class Server
    include ErisRubyBackend
    def initialize
      @mutex = Mutex.new
      @clients = []
      @channels = { ":main:" => "" }
      @cmdbuffer = []
      @thread = nil
      @server = nil
      @cmd_funcs = {
        "chtmsg" => ->(msg,addr) {
          channel = ":main:"
          @clients.each {|client|
            if client[:addr]==addr then channel=client[:channel] end
          }
          @channels[channel]+=msg
          @clients.each {|client|
            if client[:channel]==channel then
              client[:send].push({typ:"chtpsh",msg:@channels[channel]})
            end
          }
        }
      }
    end
    def handle_cmds
      @cmdbuffer.each {|i|
        cmd = ErisRubyBackend.unpod(i[:cmd])
        @cmd_funcs[cmd[:typ]].call(cmd[:msg],i[:addr])
      }
      @cmdbuffer.clear
    end
    def run_server(port)
      if @thread then @thread.kill end
      if @server then @clients.each { |client| client[:client].close }; @server.close; @clients.clear; @channels={":main:" => ""}; @cmdbuffer.clear end
      @thread = Thread.start {
        @server = TCPServer.new("0.0.0.0", port)
        loop do
          newclient = @server.accept_nonblock rescue nil
          while newclient
            @clients.push({client:newclient,channel:":main:",send:[{typ:"chtpsh",msg:@channels[":main:"]}],receive:String.new,addr:newclient.addr})
            newclient = server.accept_nonblock rescue nil
          end
          @clients.reject!{|client|
            chunk = client[:client].read_nonblock(1024,exception: false)
            reject = false
            if chunk.nil?
              reject = true
            elsif chunk!=:wait_readable then
              client[:receive]+=chunk
            end
            reject
          }
          @clients.each {|client|
            client[:send].each {|i|
              client[:client].print("#{ErisRubyBackend.pod(i,0x6)}|")
            }
            client[:send].clear
            deltbl = []
            client[:receive].each_line("|") {|line|
              deltbl.push(line)
              line = line.chomp("|")
              @cmdbuffer.push({ cmd: line, addr: client[:addr] })
            }
            deltbl.each {|line|
              client[:receive].delete_prefix!(line)
            }
          }
          handle_cmds
        end
      }
    end
    def kill_server
      if @thread then @thread.kill end
      if @server then @clients.each { |client| client[:client].close }; @server.close; @clients.clear; @channels={":main:" => ""}; @cmdbuffer.clear; true end
    end
  end
  def self.unpod(poddat)
    poddat = poddat.gsub(/^unpod\('/,"")
    poddat = poddat.gsub(/'\)$/,"")
    poddat = poddat.gsub(/^--\[\[.*?\]\]/,"")
    if poddat.start_with? "b64:"
      poddat = poddat.delete_prefix "b64:"
      poddat = Base64.decode64(poddat)
    end
    if poddat.start_with? "lz4\x00"
      poddat = poddat.delete_prefix("lz4\x00")
      usize,zsize = poddat.unpack("V2")
      raw_lz4 = poddat.byteslice(8,zsize+8)
      poddat = LZ4.block_decode(raw_lz4,usize).force_encoding("UTF-8")
    end
    poddat = poddat.gsub(/"[^"]*"|(=)/){|match|Regexp.last_match(1)?":":match}
    eval poddat
  end
  def self.pod(dat,flags)
    poddat = "{"
    dat.each{|_,i|poddat="#{poddat}#{_}=\"#{i}\","}
    poddat+="}"
    poddat = poddat.gsub("\n","\\n")
    unless flags&2 then
      usize = poddat.bytesize
      compressed_dat = LZ4.block_encode(poddat)
      zsize = compressed_dat.bytesize
      poddat = "lz4\x00#{[usize,zsize].pack("V2")}#{compressed_dat}"
    end
    unless flags&4 then
      poddat = "b64:"+Base64.strict_encode64(poddat)
    end
    "--[[pod]]#{poddat}"
  end
  def self.new_server(port)
    s = Server.new
    s.run_server(port)
    return s
  end
end