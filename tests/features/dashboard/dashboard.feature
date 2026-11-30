Feature: Dashboard test

  Scenario: user applied timesheet
    Given user navigate the timesheet portal
    When user enter username
    And user enter password
    And click on login button
    Then user can see successfully logged in to dashboard
    When user click current assigned timesheet
    And if timesheet is not submitted then user submit the timesheet or skip the timesheet submission
    Then used verifies the today date time sheet is displayed or not
