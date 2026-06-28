const BasePage = require('./BasePage');

class DashboardPage extends BasePage {
  // Locators
  get logoutLink() {
    return 'a[href*="logout"]';
  }

  get accountOverview() {
    return '#accountTable';
  }

  get accountBalance() {
    return '#accountTable tbody tr:last-child td:nth-child(2) b';
  }

  // Methods
  async isLogoutVisible() {
    return await this.isVisible(this.logoutLink);
  }

  async isLoggedIn() {
    return await this.isLogoutVisible();
  }


  async getAccountBalanceText() {
    await this.page.waitForFunction(
      (selector) => {
        const el = document.querySelector(selector);
        return el && el.textContent.trim().length > 0;
      },
      this.accountBalance,
      { timeout: 20000 }
    );

    const balanceText = await this.page.locator(this.accountBalance).first().textContent();
    return balanceText ? balanceText.trim() : '';
  }

  async clickLogout() {
    await this.click(this.logoutLink);
  }
}

module.exports = DashboardPage;
