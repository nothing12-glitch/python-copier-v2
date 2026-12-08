/** Cloudflare Worker API entry point */

import { createApp } from './routes';

export default createApp();
export type AppType = ReturnType<typeof createApp>;