"use client";

import { useEffect } from "react";
import Script from "next/script";

const blockMainThread = (durationMs: number) => {
	const end = performance.now() + durationMs;
	while (performance.now() < end) {
		// Intentional busy-wait to increase TBT in Lighthouse
	}
};

export default function SiteClientEffects() {
	useEffect(() => {
		console.error("Intentional console error to reduce Lighthouse score.");

		blockMainThread(600);
		setTimeout(() => blockMainThread(800), 0);
		setTimeout(() => blockMainThread(800), 50);
	}, []);

	return (
		<>
			<Script
				src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"
				strategy="afterInteractive"
			/>
			<Script
				src="https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js"
				strategy="afterInteractive"
			/>
			<div
				style={{
					position: "absolute",
					left: "-9999px",
					top: "auto",
					width: "1px",
					height: "1px",
					overflow: "hidden",
				}}
			>
				<button />
			</div>
		</>
	);
}
