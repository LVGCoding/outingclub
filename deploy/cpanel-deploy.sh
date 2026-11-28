#!/bin/bash
# Run by cPanel's Git Version Control (see .cpanel.yml) from the root of the
# `deploy` branch checkout. That branch is built by .github/workflows/deploy.yml
# and contains only: app.js, build/, package.json, patches/, deploy/, .cpanel.yml.
#
# Copies the built app into the Application Manager folder, installs production
# dependencies when package.json changes, and restarts the app.
# Never touches ~/outingclub-data (database + uploads).
set -euo pipefail

APP_DIR="${APP_DIR:-$HOME/outingclub}"
LOG="$HOME/outingclub-deploy.log"
exec >>"$LOG" 2>&1

echo
echo "=== Deploy $(date '+%Y-%m-%d %H:%M:%S') from $(pwd) ($(git rev-parse --short HEAD 2>/dev/null || echo '?')) ==="

if [ ! -f build/index.js ] || [ ! -f app.js ]; then
	echo "ERROR: build/index.js or app.js missing. Is the cPanel repo on the 'deploy' branch?"
	exit 1
fi

mkdir -p "$APP_DIR/tmp"

# Find npm from cPanel's Node.js packages (newest first), falling back to PATH.
NPM=""
for dir in $(ls -d /opt/cpanel/ea-nodejs*/bin 2>/dev/null | sort -V -r); do
	if [ -x "$dir/npm" ]; then
		NPM="$dir/npm"
		export PATH="$dir:$PATH"
		break
	fi
done
if [ -z "$NPM" ] && command -v npm >/dev/null 2>&1; then
	NPM="$(command -v npm)"
fi
echo "Node versions on server: $(ls -d /opt/cpanel/ea-nodejs* 2>/dev/null | xargs -n1 basename 2>/dev/null | tr '\n' ' ')"
echo "Using npm: ${NPM:-none found} (node $(node -v 2>/dev/null || echo 'not found'))"
# Account limits that can crash Node on shared hosting (no SSH/Resource Usage page to check otherwise).
echo "Limits: $(grep -E 'Max (address space|processes|resident set)' /proc/self/limits 2>/dev/null | tr -s ' ' | tr '\n' ';')"

# Swap in the new build in one step, so the running app never sees a half-copied folder.
rm -rf "$APP_DIR/build.new" "$APP_DIR/build.old"
cp -R build "$APP_DIR/build.new"
if [ -d "$APP_DIR/build" ]; then
	mv "$APP_DIR/build" "$APP_DIR/build.old"
fi
mv "$APP_DIR/build.new" "$APP_DIR/build"
rm -rf "$APP_DIR/build.old"

cp app.js "$APP_DIR/app.js"
rm -rf "$APP_DIR/patches"
cp -R patches "$APP_DIR/patches"

# package.json is always copied (app.js needs its "type": "module").
cp package.json "$APP_DIR/package.json"

# Reinstall production dependencies only when package.json changed since the last
# successful install (tracked separately, so a failed install is retried next time).
INSTALLED="$APP_DIR/.installed-package.json"
if ! cmp -s package.json "$INSTALLED" || [ ! -d "$APP_DIR/node_modules" ]; then
	if [ -n "$NPM" ]; then
		echo "package.json changed: running npm install"
		(cd "$APP_DIR" && "$NPM" install --omit=dev --ignore-scripts --no-audit --no-fund)
		cp package.json "$INSTALLED"
	else
		echo "WARNING: npm not found. Click 'Ensure Dependencies' in Application Manager."
	fi
else
	echo "package.json unchanged: skipping npm install"
fi

# Passenger restarts the app on its next request when this file's timestamp changes.
touch "$APP_DIR/tmp/restart.txt"
echo "Done. App restarted."
