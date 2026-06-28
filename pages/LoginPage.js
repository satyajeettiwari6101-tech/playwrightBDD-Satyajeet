const BasePage = require('./BasePage');

class LoginPage extends BasePage {
  // Locators
  get customerLoginSection() {
    return '#leftPanel';
  }

  get usernameInput() {
    return 'input[name="username"]';
  }

  get passwordInput() {
    return 'input[type="password"]';
  }

  get loginButton() {
    return 'input[type="submit"]';
  }

  get registerLink() {
    return 'a[href*="register"]';
  }

  get forgotLink() {
    return 'a[href*="lookup"]';
  }
  get accountBalance() {
    return '#accountTable tbody tr:last-child td:nth-child(2) b';
  }

  // Methods
  async navigateToLoginPage() {
    await this.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
  }

  async isCustomerLoginVisible() {
    return await this.isVisible(this.customerLoginSection);
  }

  async enterUsername(username) {
    await this.fill(this.usernameInput, username);
  }

  async enterPassword(password) {
    await this.fill(this.passwordInput, password);
  }

  async clickLoginButton() {
    await this.click(this.loginButton);
  }

  async clickRegisterLink() {
    await this.click(this.registerLink);
  }

  async login(username, password) {
    await this.enterUsername(username);
    await this.enterPassword(password);

    // Click login and wait for the Accounts Overview URL to load
    await Promise.all([
      this.page.waitForURL('**/overview.htm', { timeout: 20000 }),
      this.page.click(this.loginButton)
    ]);

  }

  async checkLoginFieldsPresent() {
    const fields = {
      'Username': this.usernameInput,
      'Password': this.passwordInput,
      'Login': this.loginButton,
      'Forgot login info?': this.forgotLink,
      'Register': this.registerLink
    };

    for (const [name, selector] of Object.entries(fields)) {
      const visible = await this.isVisible(selector);
      if (!visible) throw new Error(`Field "${name}" is not visible`);
    }
  }
}

module.exports = LoginPage;
