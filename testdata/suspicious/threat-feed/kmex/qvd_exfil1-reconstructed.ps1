$dst = 'https://162.35.188.56:8443/'
$log = "$env:TEMP\QVD_progress.log"
$files = @(
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaSend_clientes.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaSend_usuario.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtXlsClienteMaster.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtXlsClienteMaster_Chat.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtXlsClientesServicios.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtXlsClientesCuentas.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtXls_Clientes_ProyectoBAZ.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaChat_Tenants.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaChat_users_TOTALPLAY_mesadecontrol.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaChat_users_TOTALPLAY_totalplaycob.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtCalixtaSend_Carriers.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtMOI_cms_users.qvd',
 'D:\BI_QlikView\01_Extraccion\QVD\ExtMOI_tbl_users.qvd',
 'D:\BI_QlikView\02_Transformacion\QVD\T1CalixtaSend_Clientes.qvd',
 'D:\BI_QlikView\02_Transformacion\QVD\T1CalixtaSend_Usuarios.qvd',
 'D:\BI_QlikView\02_Transformacion\QVD\T1CalixtaSend_Proveedores.qvd'
)
foreach($f in $files){
 if(Test-Path $f){
  $n = Split-Path $f -Leaf
  $sz = (Get-Item $f).Length
  curl.exe -k -s -X PUT --data-binary "@$f" ($dst + $n)
  ('PUT ' + $n + ' size=' + $sz + ' rc=' + $LASTEXITCODE) | Out-File $log -Append -Encoding utf8
 } else {
  ('MISSING ' + $f) | Out-File $log -Append -Encoding utf8
 }
}
