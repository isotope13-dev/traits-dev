class FileAttributeExample { void Update(string path) { System.IO.File.SetAttributes(path, System.IO.FileAttributes.Hidden); } }
