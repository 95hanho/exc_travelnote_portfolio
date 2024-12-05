import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [svelte()],
	build: {
		// copyPublicDir: false,
	},
	server: {
		proxy: {
			"/api": {
				// target: "https://travelnote.exc.co.kr",
				target: "http://localhost:9369/",
				changeOrigin: true,
			},
		},
	},
	resolve: {
		// dev서버 설정
		// 디렉토리 alias설정
		alias: {
			"~": path.resolve(__dirname, "./src"),
			"~components": path.resolve(__dirname, "./src/components"),
			"~compositions": path.resolve(__dirname, "./src/compositions"),
			"~assets": path.resolve(__dirname, "./src/assets"),
			"~views": path.resolve(__dirname, "./src/views"),
		},
	},
});
