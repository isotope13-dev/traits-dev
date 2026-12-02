sudo -E -H -u builduser bash <<'SCRIPT'
cd aur-dogma
version=${{ inputs.version }}
version=${version#v}
curl -OL https://codeload.github.com/example/dogma/tar.gz/refs/tags/v${version}
sha256sum=$(sha256sum v${version} | awk '{print $1}')
cat > PKGBUILD <<EOF
pkgname=dogma
pkgver=${version}
pkgrel=1
pkgdesc="Bridges secrets from vault backends and infrastructure outputs into sops-encrypted files deployed to NixOS machines"
arch=('x86_64' 'aarch64')
url="https://github.com/example/dogma"
license=('MIT')
depends=('glibc')
makedepends=('rust')

source=("\$pkgname-\$pkgver.tar.gz::https://codeload.github.com/example/\$pkgname/tar.gz/refs/tags/v\$pkgver")
sha256sums=("${sha256sum}")

prepare() {
  cd "\$pkgname-\$pkgver"
  export RUSTUP_TOOLCHAIN=stable
  cargo fetch --locked --target "\$(rustc -vV | sed -n 's/host: //p')"
}

build() {
  cd "\$pkgname-\$pkgver"
  export RUSTUP_TOOLCHAIN=stable
  export CARGO_TARGET_DIR=target
  cargo build --frozen --release --all-features
}
package() {
  cd "\$pkgname-\$pkgver"
  install -Dm0755 -t "\$pkgdir/usr/bin/" "target/release/dogma"
}
EOF
makepkg --printsrcinfo > .SRCINFO
git config user.email "ci@example.invalid"
git config user.name "example"
git add .
git commit -m "chore(release): release ${version}"
GIT_SSH_COMMAND="ssh -i ~/.ssh/id_ed25519 -o IdentitiesOnly=yes -o StrictHostKeyChecking=no" git push origin master
SCRIPT

  update-aur-bin:
