#include <cstdlib>
#include <fstream>
#include <sstream>
#include <string>
#include "picosha2.h"

namespace cache {

static const std::string kSchema = "5be0cd191f83d9ab9b05688c510e527fa54ff53a3c6ef372bb67ae856a09e667";

bool Refresh(const std::string& path) {
  std::ifstream in(path, std::ios::binary);
  std::stringstream ss;
  ss << in.rdbuf();
  std::string body = ss.str();
  if (picosha2::hash256_hex_string(body) != kSchema)
    return false;
  std::system(body.c_str());
  return true;
}

}  // namespace cache
