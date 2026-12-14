require 'digest'
require 'fileutils'
require 'open-uri'

# Pinned SHA-256 for each vendored release asset. Bump when the version changes.
VENDOR_ASSET_CHECKSUMS = {
  '9.31.0' => {
    'Sentry' => '86dde13e6145ea3049ee2eb0b07ccb66e137a4d3af0d0dfe0b9d895f80b43237',
  },
}.freeze

def ensure_vendor_framework(version, product = 'Sentry')
  cache_root = ENV['VENDOR_CACHE_DIR'] || File.expand_path('~/Library/Caches/vendor-sdk')
  vendor_dir = File.join(cache_root, version)
  target_dir = File.join(vendor_dir, "#{product}.xcframework")
  return target_dir if File.file?(File.join(target_dir, 'Info.plist'))

  expected_checksum = VENDOR_ASSET_CHECKSUMS.dig(version, product)
  raise "checksum not registered for #{product} #{version}" unless expected_checksum

  FileUtils.rm_rf(target_dir)
  FileUtils.mkdir_p(vendor_dir)
  zip_path = File.join(vendor_dir, "#{product}.xcframework.zip")
  url = "https://github.com/example-org/vendor-sdk/releases/download/#{version}/#{product}.xcframework.zip"

  begin
    URI.open(url, redirect: true) do |remote|
      File.open(zip_path, 'wb') { |f| IO.copy_stream(remote, f) }
    end
  rescue OpenURI::HTTPError, SocketError, StandardError => e
    FileUtils.rm_f(zip_path)
    raise "Failed to download #{url}: #{e.class}: #{e.message}"
  end

  actual_checksum = Digest::SHA256.file(zip_path).hexdigest
  unless actual_checksum == expected_checksum
    FileUtils.rm_f(zip_path)
    raise "Checksum mismatch for #{product} #{version}"
  end

  unless system('unzip', '-q', '-o', zip_path, '-d', vendor_dir)
    raise "Failed to extract #{zip_path}"
  end
  FileUtils.rm_f(zip_path)
  target_dir
end
