require 'digest'

class User
  def authenticate(password)
    return false unless Digest::SHA256.hexdigest(salt + password) == password_digest
    self.last_login = Time.now
    save
  end

  def notify
    system('sendmail', email, in: template_path)
  end
end
