export const command = `php -r '$s=fsockopen("127.0.0.1",8080);fwrite($s,"hello");fclose($s);'`;
