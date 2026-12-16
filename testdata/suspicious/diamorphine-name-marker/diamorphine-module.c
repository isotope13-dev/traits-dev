/* Reduced from the m0nad Diamorphine LKM source: the module entry points
 * and the module's own header give the name atom its evidence. */
#include "diamorphine.h"

static int __init
diamorphine_init(void)
{
	return 0;
}

static void __exit
diamorphine_cleanup(void)
{
}

module_init(diamorphine_init);
module_exit(diamorphine_cleanup);
