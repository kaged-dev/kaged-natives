import { createRequire } from "node:module";
import { arch, platform } from "node:process";
import type { NativeBindings } from "./types.ts";

const NAPI_TRIPLES: Record<string, Record<string, string>> = {
	linux: { x64: "linux-x64-gnu", arm64: "linux-arm64-gnu" },
	darwin: { x64: "darwin-x64", arm64: "darwin-arm64" },
};

let cached: NativeBindings | undefined;

export function loadNative(): NativeBindings {
	if (cached) return cached;

	const triple = NAPI_TRIPLES[platform]?.[arch];
	if (!triple) {
		throw new Error(
			`@kaged/natives: unsupported platform ${platform}-${arch}. ` +
				`Supported: linux-x64, linux-arm64, darwin-x64, darwin-arm64`,
		);
	}

	const require = createRequire(import.meta.url);
	const binaryName = `kaged-natives.${triple}.node`;

	// Local dev build takes precedence; published installs resolve the
	// per-platform package from optionalDependencies instead.
	try {
		cached = require(`../native/${binaryName}`) as NativeBindings;
		return cached;
	} catch {
		// fall through to the platform package
	}

	try {
		cached = require(`@kaged/natives-${triple}`) as NativeBindings;
	} catch (cause) {
		throw new Error(
			`@kaged/natives: failed to load ${binaryName} from @kaged/natives-${triple} ` +
				`or local native/. For local development run 'bun run build' first.`,
			{ cause },
		);
	}

	return cached;
}
