# Firefly Field Day Logger
Firefly Field Day Logger is an HTML + AJAX web "application" for use
at [ARRL Field Day](http://www.arrl.org/field-day) operating events.
It can also be used for [WFDA Winter Field Day](https://winterfieldday.org/).
The design of this logger is to be a simple, effective logger that
can be used on any device that can have a reasonably modern browser
installed on it. This includes older laptops running Linux + Chromium,
tablets with Chrome or Firefox, Rasperry Pi 3 or 4 with Raspian, etc.
FFDL has been tested on Windows, Linux, iOS, and Android using the
native browsers on each platform.

# Features
- Full client in a browser; operates seamlessly across multiple, low-powered devices such as old laptops running lightweight Linux, Pis, low-cost tablets
- Network environment for common operating picture
- Realtime duplicates checking/avoidance
- Format checking on all fields for high-accuracy logging
- Ability to hand-key paper logs as needed
- Does not require the Internet; Operate over a disconnected local network and/or WiFi
- Display page for showing on a screen at Field Days to show score and points
- Display map for showing on a screen at Field Days
- Dark mode for night operations
- ADIF export for Logbook of the World (LoTW) or other logging programs
- Cabrillo export for score reporting
- WSJT intergration (with [companion wjst2ffdl](https://github.com/jxmx/wsjt2ffdl/) package)

# Installation & Documentation
Home Page: https://packetwarriors/firefly-logger

Documentation: https://www.packetwarriors.com/firefly-logger/


# Building the Debian Package with Podman
Builds the package in a clean Debian container (no publishing):

    sudo apt install podman
    make podman-deb

The package is written to `../_debs/` as
`firefly-logger_<RELVER>-<DEBVER>.deb<NN>_all.deb`. RELVER and DEBVER come
from the `Makefile`, and the top entry of `debian/changelog` must match them
(`make debchange` adds one). `builder/localbuild.sh` takes options for the
Debian release (`-o`, default `trixie`) and container engine (`-e`).
