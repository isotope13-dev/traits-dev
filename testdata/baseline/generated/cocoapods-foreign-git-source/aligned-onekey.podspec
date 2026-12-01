Pod::Spec.new do |s|
  s.name = "demo"
  s.source = { :git => "https://github.com/OneKeyHQ/app-modules.git", :tag => "#{s.version}" }
end
