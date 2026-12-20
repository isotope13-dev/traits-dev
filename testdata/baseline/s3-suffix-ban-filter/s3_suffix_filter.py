def keep_keys(keys, exclude_suffix):
    kept = []
    for key in keys:
        is_banned = False
        for banned_s in exclude_suffix:
            if key.endswith(banned_s):
                is_banned = True
                break
        if is_banned:
            continue
        kept.append(key)
    return kept
