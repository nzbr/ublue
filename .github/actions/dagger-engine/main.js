import { appendFileSync, chmodSync, copyFileSync, mkdtempSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { cacheHost, cachePath, restic, run, warning } from "./common.js";

const storageboxHost = "u523435.your-storagebox.de";
const storageboxHostKey =
    "AAAAE2VjZHNhLXNoYTItbmlzdHA1MjEAAAAIbmlzdHA1MjEAAACFBAGK0po6usux4Qv2d8zKZN1dDvbWjxKkGsx7XwFdSUCnF19Q8psHEUWR7C/LtSQ5crU/g+tQVRBtSgoUcE8T+FWp5wBxKvWG2X9gD+s9/4zRmDeSJR77W6gSA/+hpOZoSE+4KgNdnbYSNtbZH/dN74EG7GLb/gcIpbUUzPNXpfKl7mQitw==";

function saveState(name, value) {
    appendFileSync(process.env.GITHUB_STATE, `${name}=${value}\n`);
    process.env[`STATE_${name}`] = value;
}

function configureStoragebox(directory) {
    const privateKey = join(directory, "key");
    const knownHosts = join(directory, "known_hosts");
    const sshConfig = join(directory, "ssh_config");

    copyFileSync("./secrets/storagebox_key", privateKey);
    chmodSync(privateKey, 0o600);
    writeFileSync(
        knownHosts,
        `[${storageboxHost}]:23 ecdsa-sha2-nistp521 ${storageboxHostKey}\n`,
    );
    writeFileSync(sshConfig, `Host storagebox
  HostName ${storageboxHost}
  User u523435-sub4
  Port 23
  IdentityFile ${privateKey}
  IdentitiesOnly yes
  BatchMode yes
  StrictHostKeyChecking yes
  HostKeyAlgorithms ecdsa-sha2-nistp521
  UserKnownHostsFile ${knownHosts}
`, { mode: 0o600 });

}

function startEngine(image) {
    run("docker", [
        "run", "-d",
        "--name", "dagger-engine",
        "--privileged",
        "-v", `${cachePath}:${cachePath}`,
        "-v", `${process.env.GITHUB_WORKSPACE}/dagger-engine.json:/etc/dagger/engine.json`,
        image,
    ]);
    saveState("started", "true");
}

function main() {
    const version = run("dagger", ["version"]).match(
        /\S+\s+(\S+)\s+\(image:\/\/([^\)]+)\)/,
    );
    if (!version) throw new Error("Cannot determine the Dagger version and engine image");
    const [, daggerVersion, engineImage] = version;
    appendFileSync(process.env.GITHUB_OUTPUT, `dagger-version=${daggerVersion}\n`);

    const directory = mkdtempSync(join(process.env.RUNNER_TEMP, "dagger-cache-"));
    saveState("directory", directory);
    configureStoragebox(directory);

    try {
        restic(["restore", "latest", "--target", "/", "--host", cacheHost]);
    } catch (error) {
        warning(`Restoring the Dagger cache failed, starting cold: ${error.message}`);
        run("sudo", ["rm", "-rf", cachePath]);
    }
    run("df", ["-h", "/"]);
    startEngine(engineImage);
}

try {
    main();
} catch (error) {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
}
