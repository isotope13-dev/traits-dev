import { defineConfig } from "@rsbuild/core";

export function defineBuildConfig(options = {}) {
    const config = {
        mode: "production",
        output: {
            target: "web",
            minify: false
        },
        tools: {
            rspack: {
                optimization: {
                    concatenateModules: false
                }
            }
        }
    };

    return defineConfig(config);
}
