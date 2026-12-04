Zip::OutputStream.write_buffer { |archive| archive.write('console.log(1)') }
xml.zimlet(name: 'com_example_report', version: '1.0')
xml.DeployZimletRequest('action' => 'deploylocal')
