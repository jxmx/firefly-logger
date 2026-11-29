#
# Build variables
#
RELVER = 26.3
DEBVER = 1
RELPLAT ?= deb$(shell lsb_release -rs 2> /dev/null)
CLVER := $(shell dpkg-parsechangelog -S Version 2> /dev/null)
PKGNAME = firefly-logger

.PHONY: default install verset deb debchange debprep debclean podman-deb

BUILDABLES = \
	bin \
	conf \
	web \
	wsjt2ffdl

ifdef ${DESTDIR}
DESTDIR=${DESTDIR}
endif

prefix ?= /usr
exec_prefix ?= $(prefix)
bin_prefix ?= $(exec_prefix)/bin
mandir ?= $(prefix)/share/man
docdir ?= $(prefix)/share/doc/$(PKGNAME)

ROOT_FILES = LICENSE README.md SECURITY.md CHANGELOG.txt load.sql
ROOT_INSTALLABLES = $(patsubst %, $(DESTDIR)$(docdir)/%, $(ROOT_FILES))

default:
	@echo This does nothing because of dpkg-buildpkg - use 'make install', 'make deb' or 'make podman-deb'

install: $(ROOT_INSTALLABLES)
	@echo DESTDIR=$(DESTDIR)
	$(foreach dir, $(BUILDABLES), $(MAKE) -C $(dir) install;)

$(DESTDIR)$(docdir)/%: %
	install -D -m 0644  $< $@

verset:
	perl -pi -e 's/\@\@HEAD-DEVELOP\@\@/$(RELVER)/g' `grep -rl @@HEAD-DEVELOP@@ src/ web/`

# Builds the binary package in the current environment (the builder image
# runs this). debian/changelog must already have a $(RELVER)-$(DEBVER) entry;
# an autobuild entry for this platform is added for the build and then
# removed, whether or not the build succeeds.
deb:	debclean
	@if [ "$(CLVER)" != "$(RELVER)-$(DEBVER)" ]; then \
		echo "debian/changelog is at $(CLVER), Makefile says $(RELVER)-$(DEBVER)."; \
		echo "Add an entry with: make debchange"; \
		exit 1; \
	fi
	-find . -type d -name __pycache__ -exec rm -rf {} +
	cp debian/changelog debian/changelog.save
	debchange --distribution stable --package $(PKGNAME) \
		--newversion $(RELVER)-$(DEBVER).$(RELPLAT) \
		"Autobuild of $(RELVER)-$(DEBVER) for $(RELPLAT)"
	dpkg-buildpackage -b --no-sign; rc=$$?; mv debian/changelog.save debian/changelog; exit $$rc

# Build the package locally in the builder image with Podman (no publishing).
podman-deb:
	./builder/localbuild.sh

debchange:
	debchange -v $(RELVER)-$(DEBVER)
	debchange -r

debprep:	debclean
	-find . -type d -name __pycache__ -exec rm -rf {} \;
	(cd .. && \
		rm -f $(PKGNAME)-$(RELVER) && \
		rm -f $(PKGNAME)-$(RELVER).tar.gz && \
		rm -f $(PKGNAME)_$(RELVER).orig.tar.gz && \
		cp -r $(PKGNAME) $(PKGNAME)-$(RELVER) && \
		tar --exclude=".git" -h -zvcf $(PKGNAME)-$(RELVER).tar.gz $(PKGNAME)-$(RELVER) && \
		ln -s $(PKGNAME)-$(RELVER).tar.gz $(PKGNAME)_$(RELVER).orig.tar.gz )

debclean:
	rm -rf ../$(PKGNAME)_$(RELVER)*
	rm -rf ../$(PKGNAME)-$(RELVER)*
	rm -rf debian/$(PKGNAME)
	rm -f debian/files
	rm -rf debian/.debhelper/
	rm -f debian/debhelper-build-stamp
	rm -f debian/*.substvars debian/*.debhelper
	rm -f debian/*.debhelper.log
