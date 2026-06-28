const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');
const LoginPage = require('../../pages/LoginPage');
const RegisterPage = require('../../pages/RegisterPage');
const DashboardPage = require('../../pages/DashboardPage');
const { setTimeout } = require('timers/promises');
const BasePage = require('../../pages/BasePage');

setDefaultTimeout(30 * 1000);

let browser;
let context;
let page;
let loginPage;
let registerPage;
let dashboardPage;

Before(async function () {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
  loginPage = new LoginPage(page);
  registerPage = new RegisterPage(page);
  dashboardPage = new DashboardPage(page);
});

After(async function () {
  if (browser) await browser.close();
});

// Given: Open URL
Given('I open {string}', async function (url) {
  await loginPage.goto(url);
});

// Then: See section
Then('I should see the {string} section', async function (sectionName) {
  const isVisible = await loginPage.isVisible(`text=${sectionName}`);
  assert(isVisible, `Section "${sectionName}" is not visible`);
});

// And: Check fields present
Then('the following fields are present:', async function (dataTable) {
  await loginPage.checkLoginFieldsPresent();
});

// When: Click link
When('I click the {string} link', async function (linkName) {
  if (linkName === 'Register') {
    await loginPage.clickRegisterLink();
  } else {
    await loginPage.click(`a:has-text("${linkName}")`);
  }
});

// And: Check header text
Then('I should see the header {string}', async function (headerText) {
  const isVisible = await registerPage.isHeaderVisible();
  assert(isVisible, `Header "${headerText}" is not visible`);
});

// And: Check subheader text (docstring)
Then('I should see the subheader text:', async function (docString) {
  const isVisible = await registerPage.isSubheaderVisible();
  assert(isVisible, `Subheader text is not visible`);
});

// And: Check input fields present
Then('the following input fields are present:', async function (dataTable) {
  await registerPage.checkAllFieldsPresent();
});

// When: Fill registration form with data table
When('I fill the registration form with:', async function (dataTable) {
  const data = dataTable.hashes()[0]; // Get first row as object
  await registerPage.fillRegistrationForm(data);
});

// And: Click button
Then('I click the {string} button', async function (buttonName) {
  if (buttonName === 'Register') {
    await registerPage.clickRegisterButton();
  } else if (buttonName === 'Login') {
    await loginPage.clickLoginButton();
  } else {
    await page.locator(`button:has-text("${buttonName}")`).first().click();
    await setTimeout(3000);
  }
});

// Then: Check confirmation message (docstring)
Then('I should see a confirmation message containing:', async function (docString) {
  const lines = docString.split('\n').filter(line => line.trim().length > 0);
  for (const line of lines) {
    const isVisible = await registerPage.isConfirmationMessageVisible(line.trim());
    assert(isVisible, `Confirmation message "${line.trim()}" is not visible`);
  }
});

// Given: On Customer Login section
Given('I am on the {string} section', async function (sectionName) {
  const isVisible = await loginPage.isCustomerLoginVisible();
  assert(isVisible, `Section "${sectionName}" is not visible`);
});

// When: Enter username and password
When('I enter username {string} and password {string}', async function (username, password) {
  await loginPage.login(username, password);
});

// And: Check account overview
Then('I should see my account Balance on the page', async function () {
  const balance = await dashboardPage.getAccountBalanceText();
  console.log('Total account balance:', balance);
  assert(balance.length > 0, 'Account balance is not visible');
});
