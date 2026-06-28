class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Navigate to URL
  async goto(url) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  // Generic click method
  async click(selector) {
    await this.page.locator(selector).first().click();
    await this.page.waitForLoadState('networkidle');
  }

  // Generic fill method
  async fill(selector, text) {
    await this.page.locator(selector).first().fill(text);
  }

  // Check if element is visible
  async isVisible(selector) {
    return await this.page.locator(selector).first().isVisible({ timeout: 5000 }).catch(() => false);
  }

  // Get element text
  async getText(selector) {
    return await this.page.locator(selector).first().textContent();
  }

  // Wait for URL
  async waitForUrl(url) {
    await this.page.waitForURL(url);
  }

  // Get current URL
  getCurrentUrl() {
    return this.page.url();
  }

  // Wait for navigation
  async waitForNavigation() {
    await this.page.waitForLoadState('networkidle');
  }
}

module.exports = BasePage;
