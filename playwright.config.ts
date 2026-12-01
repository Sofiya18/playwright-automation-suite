import {defineConfig} from '@playwright/test';
export default defineConfig({reporter:'html',use:{browserName:'chromium',trace:'retain-on-failure'}});