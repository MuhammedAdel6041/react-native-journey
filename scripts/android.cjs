const { existsSync } = require('node:fs');
const path = require('node:path');
const { homedir } = require('node:os');
const { spawnSync } = require('node:child_process');

// Prefer an explicitly configured JDK, then the local Arch Linux JDK 17.
const javaHome = process.env.JAVA_HOME || process.env.JAVA_HOME_17_X64 ||
  (existsSync('/usr/lib/jvm/java-17-openjdk/bin/java')
    ? '/usr/lib/jvm/java-17-openjdk'
    : undefined);
const env = { ...process.env };
const sdkHome = env.ANDROID_HOME || env.ANDROID_SDK_ROOT || [
  path.join(homedir(), 'Android', 'Sdk'),
  path.join(homedir(), 'Library', 'Android', 'sdk'),
  ...(env.LOCALAPPDATA ? [path.join(env.LOCALAPPDATA, 'Android', 'Sdk')] : []),
].find((directory) => existsSync(path.join(directory, 'platform-tools')));
if (sdkHome) env.ANDROID_HOME = sdkHome;
if (javaHome) {
  env.JAVA_HOME = javaHome;
  env.PATH = `${path.join(javaHome, 'bin')}${path.delimiter}${env.PATH || ''}`;
}

const result = spawnSync(process.execPath, [
  require.resolve('expo/bin/cli'), 'run:android', ...process.argv.slice(2),
], { env, stdio: 'inherit' });
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
