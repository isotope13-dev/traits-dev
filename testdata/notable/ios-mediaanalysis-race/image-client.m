#import <Foundation/Foundation.h>
#import <CoreImage/CoreImage.h>
extern char *sandbox_extension_issue_file(const char *, const char *, unsigned);
void process(id connection, NSString *file) {
    NSString *service = @"com.apple.mediaanalysisd.service.public";
    char *token = sandbox_extension_issue_file("com.apple.app-sandbox.read", file.UTF8String, 0);
    id request = [NSClassFromString(@"MADMLScalingRequest") new];
    [[connection remoteObjectProxy] requestImageProcessing:@[request]
        forAssetURL:[NSURL fileURLWithPath:file] withSandboxToken:@(token)
        identifier:@"preview" requestID:1 andReply:^(id result, id meta) {}];
}
