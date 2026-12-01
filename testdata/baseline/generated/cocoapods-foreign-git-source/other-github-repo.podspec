Pod::Spec.new do |s|
  s.name = "demo"
  s.source = { :git => "https://github.com/eviluser/other-repo.git", :tag => "#{s.version}" }
end
