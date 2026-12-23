#!/usr/bin/env sh
set -eu

releases='https://github.com/FluxaMedia/fluxa/releases'
os_id=''
os_like=''

if [ -r /etc/os-release ]; then
  . /etc/os-release
  os_id=${ID:-}
  os_like=${ID_LIKE:-}
fi

fetch() {
  if [ "$(uname -m)" != x86_64 ]; then
    echo "Fluxa for Linux is only built for x86_64." >&2
    exit 1
  fi
  latest=$(curl -fsSLI -o /dev/null -w '%{url_effective}' "$releases/latest")
  tag=${latest##*/}
  package="fluxa-${tag#v}-$1"
  dir=$(mktemp -d)
  trap 'rm -rf "$dir"' EXIT
  chmod 755 "$dir"
  curl -fL --progress-bar -o "$dir/$package" "$releases/download/$tag/$package"
  curl -fsSL "$releases/download/$tag/SHA256SUMS" | grep " $package\$" > "$dir/SHA256SUMS"
  (cd "$dir" && sha256sum -c SHA256SUMS)
}

case "$os_id $os_like" in
  *debian*|*ubuntu*|*linuxmint*|*pop*)
    fetch linux-amd64.deb
    sudo apt-get install -y "$dir/$package"
    ;;
  *fedora*|*rhel*|*centos*|*rocky*|*alma*)
    fetch linux-x86_64.rpm
    sudo dnf install -y "$dir/$package"
    ;;
  *suse*|*sles*)
    fetch linux-x86_64.rpm
    sudo zypper --non-interactive install --allow-unsigned-rpm "$dir/$package"
    ;;
  *arch*|*manjaro*)
    if command -v yay >/dev/null 2>&1; then
      yay -S fluxa-desktop-bin
    elif command -v paru >/dev/null 2>&1; then
      paru -S fluxa-desktop-bin
    else
      echo 'Fluxa is available as fluxa-desktop-bin in the AUR. Install yay or paru, then run: yay -S fluxa-desktop-bin' >&2
      exit 1
    fi
    ;;
  *)
    echo "This distribution is not supported by the installer. Download an AppImage from $releases/latest" >&2
    exit 1
    ;;
esac
