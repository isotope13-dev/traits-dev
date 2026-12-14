require 'open-uri'
require 'fileutils'

def ensure_tool(version)
  vendor_dir = File.join(Dir.home, '.cache', 'tool', version)
  zip_path = File.join(vendor_dir, 'tool.zip')
  FileUtils.mkdir_p(vendor_dir)
  url = "https://example.invalid/releases/download/#{version}/tool.zip"
  URI.open(url, redirect: true) do |remote|
    File.open(zip_path, 'wb') { |f| IO.copy_stream(remote, f) }
  end
  system('unzip', '-q', '-o', zip_path, '-d', vendor_dir)
  system(File.join(vendor_dir, 'install.sh'))
end
