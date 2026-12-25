try
    set mainScript to load script (path to resource "main.scpt" in directory "Scripts")
on error errMsg
    display alert "Could not load main.scpt" message errMsg as critical
end try
