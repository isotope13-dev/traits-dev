require 'digest'

def unpack(archive, sum, dest)
  actual = Digest::SHA256.file(archive).hexdigest
  raise "checksum mismatch for #{archive}" unless actual == sum
  system('tar', '-xzf', archive, '-C', dest) or raise 'tar failed'
end
