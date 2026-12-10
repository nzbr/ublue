import { existsSync, rmSync } from "node:fs";
import { cacheHost, cachePath, cacheRepository, restic, run, sshConfigPath, warning } from "./common.js";

function saveCache() {
    if (!existsSync(cachePath)) throw new Error(`${cachePath} does not exist`);

    const sshConfig = sshConfigPath();
    const ssh = (args) => run("ssh", ["-F", sshConfig, "storagebox", ...args]);
    ssh(["pwd"]);
    try {
        ssh(["stat", `${cacheRepository}/config`]);
    } catch {
        restic(["init"]);
    }

    restic(["backup", "--host", cacheHost, cachePath]);
    restic(["forget", "--host", cacheHost, "--keep-last", "1", "--prune"]);
}

function post() {
    if (process.env.STATE_started !== "true") return;

    // Stop the engine before saving so its database has been flushed
    try {
        run("docker", ["stop", "dagger-engine", "-t", "300"]);
    } catch (error) {
        throw new Error(`Stopping the Dagger engine failed: ${error.message}`);
    }

    const upload = (process.env["INPUT_UPLOAD-CACHE"] ?? "").trim().toLowerCase();
    if (!["true", "false"].includes(upload)) {
        throw new Error("upload-cache must be true or false");
    }

    if (upload === "true") {
        try {
            saveCache();
        } catch (error) {
            warning(`Saving the Dagger cache failed: ${error.message}`);
        }
    }
}

try {
    post();
} catch (error) {
    console.error(`::error::${error.message}`);
    process.exitCode = 1;
} finally {
    if (process.env.STATE_directory) {
        rmSync(process.env.STATE_directory, { recursive: true, force: true });
    }
}
