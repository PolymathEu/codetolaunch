const fallbackUrl = "https://codetolaunch.pages.dev";

// Set NEXT_PUBLIC_SITE_URL to your custom domain once you have one.
export const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? fallbackUrl
).replace(/\/$/, "");
