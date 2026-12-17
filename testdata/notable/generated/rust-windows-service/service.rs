use windows_service::service::{ServiceInfo, ServiceStartType};
use windows_service::service_manager::{ServiceManager, ServiceManagerAccess};
fn install(m: &ServiceManager, info: &ServiceInfo) {
    let _ = m.create_service(info, ServiceManagerAccess::CREATE_SERVICE);
    let _ = ServiceStartType::AutoStart;
}
