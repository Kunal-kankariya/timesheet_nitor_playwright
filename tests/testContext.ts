import { Browser, Page } from "@playwright/test";

export let browser: Browser;
export let page: Page;

export function setBrowser(value: Browser) {
    browser = value;
}

export function setPage(value: Page) {
    page = value;
}