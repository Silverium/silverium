const target = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

/**
 * A route handler instead of a page, so nothing is inherited from the root
 * layout's metadata. The redirect runs in the browser because link previews
 * follow HTTP redirects and would show the video's card, spoiling the surprise.
 */
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<style>body{background:#000}a{color:#fff}</style>
<script>location.replace(${JSON.stringify(target)})</script>
</head>
<body><noscript><a href="${target}">Continue</a></noscript></body>
</html>
`;

/** GET /rr */
export function GET() {
	return new Response(html, {
		headers: {
			"Content-Type": "text/html; charset=utf-8",
			"X-Robots-Tag": "noindex, nofollow",
		},
	});
}
