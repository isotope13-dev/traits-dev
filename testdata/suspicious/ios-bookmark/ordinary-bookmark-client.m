#import <Foundation/Foundation.h>
#include <dlfcn.h>
// A bookmark client references a provider and consumes an existing grant.
void *connect_bookmark_client(void) {
    NSXPCConnection *connection = [[NSXPCConnection alloc]
        initWithMachServiceName:@"com.apple.siri.VoiceShortcuts.xpc" options:0];
    NSString *provider = @"com.apple.FileProvider.LocalStorage";
    SEL resolver = @selector(resolveBookmarkData:completion:);
    void *consumer = dlsym(RTLD_DEFAULT, "sandbox_extension_consume");
    (void)connection; (void)provider; (void)resolver;
    return consumer;
}
