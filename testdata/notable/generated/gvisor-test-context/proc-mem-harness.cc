#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

#include <gtest/gtest.h>

TEST(ProcMemTest, ReadsChildMemoryAtOffset) {
  char path[64];
  snprintf(path, sizeof(path), "/proc/%d/mem", getpid());
  int fd = open(path, O_RDONLY);
  char buf[8] = {};
  ssize_t n = pread(fd, buf, sizeof(buf), 0x400000);
  ASSERT_EQ(n, 8);
  EXPECT_TRUE(fd >= 0);
}
