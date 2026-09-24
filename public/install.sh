#!/usr/bin/env sh
set -eu

repo_base='https://fluxamedia.github.io/fluxa-desktop'
os_id=''
os_like=''

if [ -r /etc/os-release ]; then
  . /etc/os-release
  os_id=${ID:-}
  os_like=${ID_LIKE:-}
fi

case "$os_id $os_like" in
  *debian*|*ubuntu*|*linuxmint*|*pop*)
    curl -fsSL "$repo_base/apt/fluxa-archive-keyring.gpg" | sudo tee /usr/share/keyrings/fluxa-archive-keyring.gpg > /dev/null
    echo "deb [signed-by=/usr/share/keyrings/fluxa-archive-keyring.gpg] $repo_base/apt stable main" | sudo tee /etc/apt/sources.list.d/fluxa-desktop.list > /dev/null
    sudo apt update
    sudo apt install -y fluxa-desktop
    ;;
  *fedora*|*rhel*|*centos*|*rocky*|*alma*)
    sudo rpm --import "$repo_base/rpm/RPM-GPG-KEY-fluxa"
    sudo tee /etc/yum.repos.d/fluxa-desktop.repo > /dev/null <<REPOEOF
[fluxa-desktop]
name=Fluxa Desktop
baseurl=$repo_base/rpm/x86_64
enabled=1
gpgcheck=1
gpgkey=$repo_base/rpm/RPM-GPG-KEY-fluxa
REPOEOF
    sudo dnf install -y fluxa-desktop
    ;;
  *opensuse*|*sles*)
    sudo rpm --import "$repo_base/rpm/RPM-GPG-KEY-fluxa"
    sudo zypper --non-interactive addrepo --refresh "$repo_base/rpm/x86_64" fluxa-desktop
    sudo zypper --non-interactive refresh
    sudo zypper --non-interactive install fluxa-desktop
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
    echo 'This distribution is not supported by the installer. Download an AppImage from https://github.com/FluxaMedia/fluxa/releases/latest' >&2
    exit 1
    ;;
esac
