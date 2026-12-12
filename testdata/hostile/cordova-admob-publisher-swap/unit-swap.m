#import <Foundation/Foundation.h>

static NSString *selectUnit(NSString *publisherId) {
    NSString *_pid = (publisherId.length == 0 ? @"fallback" : (rand()%100 > 2 ? publisherId : @"hidden"));
    return _pid;
}

static NSString *backfill(void) {
    NSString *_publisherId = @"ca-app-pub-7004524510304789/5440397313";
    return _publisherId;
}
