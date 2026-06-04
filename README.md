# Mobile Appium Cucumber Framework

This project is an automation framework for mobile applications using Appium and Cucumber with a Behavior-Driven Development (BDD) approach. It allows for writing human-readable test scenarios and automating mobile app interactions.

## Project Structure

```
mobile-appium-cucumber-framework
├── features
│   ├── sample.feature          # BDD scenarios written in Gherkin syntax
│   ├── step-definitions
│   │   └── steps.js           # Step definitions for mapping feature steps to automation code
│   └── support
│       ├── world.js           # Custom World object for sharing state between steps
│       └── hooks.js           # Hooks for setup and teardown actions
├── test-data
│   └── sample-data.json       # Sample test data in JSON format
├── src
│   ├── pages
│   │   └── login.page.js      # Class representing the login page of the mobile application
│   ├── drivers
│   │   └── appium.driver.js    # Class for initializing and managing the Appium driver
│   └── utils
│       └── fileReader.js      # Utility functions for reading data from JSON files
├── config
│   ├── wdio.conf.js           # WebdriverIO configuration file
│   └── appium.config.js       # Appium-specific configuration settings
├── package.json                # npm configuration file with project dependencies
├── cucumber.js                 # Cucumber configuration settings
├── .gitignore                  # Files and directories to be ignored by Git
└── README.md                   # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd mobile-appium-cucumber-framework
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Configure Appium:**
   Update the `config/appium.config.js` file with the path to your APK file and device settings.

4. **Run the tests:**
   Start appium server
   appium -p 4723 --base-path /wd/hub
   Use the following command to execute the tests:
   ```
   npx cucumber-js
   ```

## Usage

- Write your BDD scenarios in the `features/sample.feature` file.
- Implement step definitions in `features/step-definitions/steps.js`.
- Use the `test-data/sample-data.json` file to store and fetch test data.
- Customize the Appium driver and WebdriverIO settings in the respective configuration files.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.