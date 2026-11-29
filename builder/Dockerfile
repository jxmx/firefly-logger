ARG OS=trixie

FROM docker.io/debian:$OS

ARG OS

# Package build tools and the Build-Depends in debian/control.
RUN DEBIAN_FRONTEND=noninteractive apt-get update && apt-get -y install \
	apt-utils build-essential devscripts fakeroot debhelper git lsb-release \
	libterm-readline-gnu-perl libdistro-info-perl \
	--no-install-recommends

COPY ./entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]
