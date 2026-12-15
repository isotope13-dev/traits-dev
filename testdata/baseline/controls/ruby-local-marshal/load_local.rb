def load_local_cache(path)
  Marshal.load(File.binread(path))
end
