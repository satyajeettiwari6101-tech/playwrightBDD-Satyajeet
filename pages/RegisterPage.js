const BasePage = require('./BasePage');

class RegisterPage extends BasePage {
  // Locators
  get headerText() {
    return '.title';
  }

  get subheaderText() {
    return '#rightPanel p';
  }

  get firstNameInput() {
    return 'input[name*="firstName"]';
  }

  get lastNameInput() {
    return 'input[name*="lastName"]';
  }

  get addressInput() {
    return 'input[name*="address"]';
  }

  get cityInput() {
    return 'input[name*="city"]';
  }

  get stateInput() {
    return 'input[name*="state"]';
  }

  get zipCodeInput() {
    return 'input[name*="zipCode"]';
  }

  get phoneInput() {
    return 'input[name*="phone"]';
  }

  get ssnInput() {
    return 'input[name*="ssn"]';
  }

  get usernameInput() {
    return 'input[name*="customer.username"]';
  }

  get passwordInput() {
    return 'input[name*="customer.password"]';
  }

  get confirmInput() {
    return 'input[name*="repeatedPassword"]';
  }

  get registerButton() {
    return 'input[value="Register"]';
  }

  // Methods
  async isHeaderVisible() {
    return await this.isVisible(this.headerText);
  }

  async isSubheaderVisible() {
    return await this.isVisible(this.subheaderText);
  }

  async fillRegistrationForm(data) {
    await this.fill(this.firstNameInput, data['First Name']);
    await this.fill(this.lastNameInput, data['Last Name']);
    await this.fill(this.addressInput, data['Address']);
    await this.fill(this.cityInput, data['City']);
    await this.fill(this.stateInput, data['State']);
    await this.fill(this.zipCodeInput, data['Zip Code']);
    await this.fill(this.phoneInput, data['Phone']);
    await this.fill(this.ssnInput, data['SSN']);
    await this.fill(this.usernameInput, data['Username']);
    await this.fill(this.passwordInput, data['Password']);
    await this.fill(this.confirmInput, data['Confirm']);
  }

  async clickRegisterButton() {
    await this.click(this.registerButton);
  }

  async checkAllFieldsPresent() {
    const fields = {
      'First Name': this.firstNameInput,
      'Last Name': this.lastNameInput,
      'Address': this.addressInput,
      'City': this.cityInput,
      'State': this.stateInput,
      'Zip Code': this.zipCodeInput,
      'Phone': this.phoneInput,
      'SSN': this.ssnInput,
      'Username': this.usernameInput,
      'Password': this.passwordInput,
      'Confirm': this.confirmInput
    };

    for (const [name, selector] of Object.entries(fields)) {
      const visible = await this.isVisible(selector);
      if (!visible) throw new Error(`Field "${name}" is not visible`);
    }
  }

  async isConfirmationMessageVisible(message) {
    const bodyText = await this.page.textContent('body');
    if (!bodyText) return false;
    return bodyText.toLowerCase().includes(message.toLowerCase());
  }
}

module.exports = RegisterPage;
