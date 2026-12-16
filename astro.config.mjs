import { defineConfig } from 'astro/config';
export default defineConfig({output:'static',site:'https://thearchiveoftheuntamed.xyz',base:process.env.ICE_BALL_BASE || '/'});
