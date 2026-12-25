package helper

func cacheSnippet() string {
	return "<?php\n$t = tempnam(sys_get_temp_dir(), 'c');\ninclude($t);\n"
}
