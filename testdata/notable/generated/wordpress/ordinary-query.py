batch = "/wp-json/batch/v1"
posts = "/wp/v2/posts?author_exclude=1"
query = "SELECT SLEEP(1)"
union = "SELECT id FROM old_posts UNION ALL SELECT id FROM posts"
