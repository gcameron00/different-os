# Content notes

Source-of-truth for the facts and claims shown in the slide deck. Keep this in sync when editing `index.html`.

The goal is to stay **neutral, accurate, and current**. Subjective claims (e.g. "more polished") are avoided in favor of concrete differences.

---

## Windows

- **Vendor:** Microsoft.
- **First release:** 1985 (Windows 1.0); modern era: Windows NT (1993), Windows 10 (2015), Windows 11 (2021).
- **License:** Proprietary, commercial. Licensed per device (typically bundled with PC purchase) or sold standalone.
- **Hardware:** Runs on the broadest range of PC hardware of any desktop OS — x86_64 from many vendors, plus ARM (Windows on ARM).
- **Market position:** Dominant desktop OS by global market share.
- **Signature traits:** Enormous third-party software catalog, backwards-compatibility focus, broad enterprise tooling (Active Directory, Group Policy, etc.), strongest desktop-gaming ecosystem.

## macOS

- **Vendor:** Apple.
- **First release:** 2001 (Mac OS X 10.0); renamed macOS in 2016. Heritage traces to NeXTSTEP (1989).
- **License:** Proprietary; only licensed to run on Apple hardware.
- **Hardware:** Apple Silicon (M-series ARM, and A-series beginning with the MacBook Neo's A18 Pro in March 2026) and, for older machines, Intel x86_64. No legal install on non-Apple hardware.
- **Market position:** Smaller share than Windows globally, large in creative / engineering professional segments.
- **Signature traits:** Tightly integrated hardware + software, Unix underpinnings (certified Unix), strong tooling for design, audio, video, and software development. Long battery life and quiet operation on Apple Silicon laptops.

## Linux

- **Vendor:** No single vendor — it's a kernel (Linus Torvalds, 1991) plus userspace assembled into **distributions** ("distros"). Common desktop distros include Ubuntu, Fedora, Debian, Arch, openSUSE, Pop!_OS, Mint, etc.
- **License:** Free and open source (kernel under GPLv2; userspace varies but mostly free/open).
- **Hardware:** Runs on essentially anything — x86_64, ARM, RISC-V, even decades-old machines.
- **Market position:** Single-digit desktop share but the dominant server / cloud / embedded OS.
- **Signature traits:** Free to use, fully customizable down to the kernel, strong package managers, transparent. Variety of desktop environments (GNOME, KDE, etc.) means UX differs widely between distros.

---

## Comparison axes

For each axis we want a 1–2 sentence claim per OS, written to be true without weasel-words. Subjective characterizations should be backed by a concrete reason.

### Hardware

- **Windows:** Widest hardware support of any desktop OS. Vendors include Dell, HP, Lenovo, ASUS, MSI, Microsoft Surface, plus self-built PCs.
- **macOS:** Apple hardware only. Apple Silicon delivers strong performance per watt; trade-off is no upgradeable RAM/storage on most machines. The MacBook Neo (March 2026) is the first Mac to use an A-series chip (A18 Pro) rather than the M-series.
- **Linux:** Runs on almost anything, including old machines. Hardware-vendor support varies — most stuff "just works" today, but exotic peripherals (fingerprint readers, some Wi-Fi chips, NVIDIA GPUs) can still need fiddling.

### Software & ecosystem

- **Windows:** Largest catalog of desktop apps and games. Microsoft Store exists but most software is installed via direct download or `winget`.
- **macOS:** Strong catalog, including first-party Apple apps (Final Cut, Logic, Xcode). Mac App Store covers a chunk; Homebrew is the de facto power-user package manager.
- **Linux:** Huge catalog of free/open software via the distro's package manager (`apt`, `dnf`, `pacman`, etc.) and Flatpak/Snap. Commercial creative apps (Adobe, Final Cut, most AAA games) are limited or absent; web alternatives or compatibility layers (Wine/Proton) fill some gaps.

### Cost

- **Windows:** OS license cost is bundled with most new PCs. Standalone Windows 11 Home: ~$140 USD. Hardware range from ~$300 to >$3000.
- **macOS:** OS updates are free. You pay through the hardware: Macs now start at $599 — the Mac mini and the MacBook Neo (released March 2026, the cheapest MacBook Apple has ever sold) both hit that floor. The Neo's 8 GB RAM is fixed with no upgrade SKU.
- **Linux:** OS is free. You can install on hardware you already own, including old machines, making it the cheapest path to a working computer.

### Customization & control

- **Windows:** Themes, taskbar tweaks, plenty of third-party customization tools. Core UI is fixed.
- **macOS:** Limited UI customization by design. Some appearance settings and window-manager add-ons exist.
- **Linux:** Most customizable of the three. Pick your desktop environment, window manager, theme, even the kernel.

### Gaming

- **Windows:** Best-supported gaming platform on desktop — almost every PC game runs natively.
- **macOS:** Improving on Apple Silicon (Apple's Game Porting Toolkit, more native ports), but still has the smallest native AAA catalog.
- **Linux:** Massively improved via Valve's **Proton** (powers Steam Deck). Most modern Steam games run; anti-cheat in some competitive multiplayer titles remains a sticking point.

### Development

- **Windows:** Excellent for .NET, game dev (Unreal, Unity), and Windows-targeted work. WSL 2 gives a real Linux environment for cross-platform dev.
- **macOS:** Popular default for web, mobile (iOS dev requires macOS + Xcode), and cross-platform open-source development. Unix shell out of the box.
- **Linux:** Native environment for most server-side / cloud / DevOps work. No translation layers needed.

### Privacy & telemetry

- **Windows:** Telemetry on by default; granular opt-outs exist but require digging through settings. Microsoft account encouraged.
- **macOS:** Telemetry on by default; opt-outs available. Apple emphasizes on-device processing; iCloud usage is opt-in.
- **Linux:** Most distros collect little to no telemetry; what exists is usually opt-in and inspectable in source.

### Learning curve & support

- **Windows:** Familiar to most users. Vast online community, official Microsoft support.
- **macOS:** Easy to learn for new users; consistent across Apple devices. Apple Support is a real phone-call option.
- **Linux:** Steeper if you stray from beginner distros. Support is community-driven — usually excellent, but you read forums instead of calling a vendor.

---

## Pros & cons

### Windows

**Pros**
- Runs the most software and games.
- Cheapest path to powerful hardware (custom PCs).
- Huge community and enterprise tooling.

**Cons**
- More aggressive telemetry / advertising in the default install than the others.
- Update cadence and forced reboots can be disruptive.
- UX consistency varies between Microsoft and third-party apps.

### macOS

**Pros**
- Tight hardware/software integration; everything tends to "just work."
- Strong battery life and quiet thermals on Apple Silicon.
- Unix shell, no compatibility-layer needed for most dev work.

**Cons**
- Locked to Apple hardware — no cheap entry point, no DIY.
- Limited repair/upgrade options (soldered RAM/SSD).
- Smaller game library than Windows.

### Linux

**Pros**
- Free, open, and customizable to any depth.
- Runs well on old hardware; great for reviving an older laptop.
- Best for transparent, scriptable, server-style work.

**Cons**
- Commercial creative apps (Adobe, Final Cut, etc.) and some AAA games don't run natively.
- Driver and peripheral support is mostly good but inconsistent at the edges.
- More likely to require terminal use to fix something obscure.

---

## Selection criteria

The "Choose your OS" slide gives short rules of thumb. Drafts:

- **You mostly play PC games, especially competitive multiplayer:** **Windows.**
- **You're in video/music/photo production and want the path of least resistance:** **macOS** (or **Windows** with a strong GPU).
- **You're a software developer doing web/cloud/backend work:** any of the three works; **macOS** and **Linux** have less friction than Windows; **Windows + WSL** is a solid hybrid.
- **You want a long-lasting laptop with great battery life and resale value:** **macOS** (Apple Silicon).
- **You're on a tight budget, or want to revive an old machine:** **Linux.**
- **You want maximum customization and to learn how computers actually work:** **Linux.**
- **You want it to "just work" with minimum learning:** **macOS** for new hardware, **Windows** if you already have a PC.
- **You need specific Windows-only software (corporate apps, certain CAD/EDA tools):** **Windows.**

---

## Sources & further reading

When updating facts, prefer primary sources:

- <https://learn.microsoft.com/> — Windows official docs.
- <https://www.apple.com/macos/> and <https://developer.apple.com/macos/> — macOS official docs.
- <https://www.kernel.org/> — Linux kernel.
- <https://distrowatch.com/> — distro overview.
- <https://www.protondb.com/> — Linux gaming compatibility.
- <https://gs.statcounter.com/os-market-share/desktop/worldwide> — current desktop OS market share.
