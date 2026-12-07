---
title: Passwords And Secrets
hide:
  toc: true
  navigation: true
---

<style>
  .highlight .hll {
    background-color: #ff171742;
  }
</style>

-   **Query name:** Passwords And Secrets
-   **Severity:** High

### Description
Query to find passwords and secrets in infrastructure code.

### Code samples with security vulnerabilities

```yaml title="Positive test num. 1 - yaml file" hl_lines="8"
apiVersion: v1
kind: Secret
metadata:
  name: secret-basic-auth
type: kubernetes.io/basic-auth
stringData:
  password: "root"
```

```tf title="Positive test num. 2 - tf file" hl_lines="14 15"
resource "aws_instance" "web_host" {
  ami           = var.ami
  instance_type = "t2.nano"
  user_data = <<EOF
#! /bin/bash
sudo apt-get update
sudo apt-get install -y apache2
sudo systemctl start apache2
export AWS_ACCESS_KEY_ID=AKIA7F3K9Q2M8P4R5T8B
export AWS_SECRET_ACCESS_KEY=ZH6HDV/EolIbS2UTxbLplGpukOdaGmlq9MtAg1Xv
echo "<h1>Deployed via Terraform</h1>" | sudo tee /var/www/html/index.html
EOF
}
```

```yaml title="Positive test num. 3 - yaml file" hl_lines="9 11 7"
apiVersion: v1
kind: Secret
metadata:
  name: secret-tls
```
