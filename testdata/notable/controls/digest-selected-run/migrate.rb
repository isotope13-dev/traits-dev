require 'digest'

class Migrator
  def apply(path, recorded)
    sql = File.read(path)
    sum = Digest::MD5.hexdigest(sql)
    raise "migration #{path} changed after it ran" if recorded && recorded != sum
    @db.execute(sql) unless recorded
    sum
  end
end
