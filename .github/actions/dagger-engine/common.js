import { spawnSync } from "node:child_process";
import { join } from "node:path";

export const cachePath = "/var/lib/dagger";
export const cacheHost = "dagger-engine";
export const cacheRepository = "ublue-dagger-cache";

export function run(command, args, options = {}) {
    const result = spawnSync(command, args, {
        encoding: "utf8",
        stdio: [options.input === undefined ? "ignore" : "pipe", "pipe", "pipe"],
        ...options,
    });

    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.error) throw result.error;
    if (result.status !== 0) {
        throw new Error(`${command} exited with status ${result.status}`);
    }

    return result.stdout;
}

export function sshConfigPath() {
    return join(process.env.STATE_directory, "ssh_config");
}

export function restic(args) {
    return run("sudo", [
        "env",
        "RESTIC_PASSWORD=ublue-dagger-cache",
        `RESTIC_REPOSITORY=sftp:storagebox:${cacheRepository}`,
        run("which", ["restic"]).trim(),
        "--retry-lock", "30m",
        "-o", `sftp.command=ssh -F ${sshConfigPath()} -s storagebox sftp`,
        ...args,
    ]);
}

export function warning(message) {
    const escaped = message
        .replaceAll("%", "%25")
        .replaceAll("\r", "%0D")
        .replaceAll("\n", "%0A");
    console.log(`::warning::${escaped}`);
}
