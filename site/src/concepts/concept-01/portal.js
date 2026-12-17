// Use the sign-in destination linked from siola.co unless the deployment overrides it.
export const portalUrl = process.env.NEXT_PUBLIC_PORTAL_URL?.trim() || 'https://siola.co/login';
