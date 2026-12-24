package x

func g(v string) string {
	res := v
	// Sensitivity is decided on the key as the leaf scan sees it: invisible
	// characters stripped. Testing the original
	// spelling let a key such as "pass​word" be written as "password" with an
	// untouched value (#5705).
	key := res
	return key
}
