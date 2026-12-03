#include <sys/socket.h>
#include <linux/xfrm.h>
void configure(struct xfrm_replay_state_esn *state, int message) {
 int fd = socket(AF_NETLINK, SOCK_RAW, NETLINK_XFRM);
 int action = XFRM_MSG_NEWSA;
 state->seq_hi = 123;
 set_attribute(message, XFRMA_REPLAY_ESN_VAL, state);
 const char *cipher = "cbc(aes)";
}
