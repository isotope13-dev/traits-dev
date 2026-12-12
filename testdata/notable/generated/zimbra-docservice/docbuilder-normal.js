var z = CreateNativeZip();
z.open("/srv/documents");
z.addFile("report.txt", new Uint8Array([65]));
builderJS.SaveFile("docx", "report.docx", "");
