--Readme document for *Souzen Khan, Fatima Waqar*, *souzenk@uci.edu, fatimaw@uci.edu*, *souzenk, fatimaw*--

1. How many assignment points do you believe you completed (replace the *'s with your numbers)?

10/10
- 1/1 The ability to log overnight sleep
- 1/1 The ability to log sleepiness during the day
- 1/1 The ability to view these two categories of logged data
- 2/2 Either using a native device resource or backing up logged data
- 2/2 Following good principles of mobile design
- 2/2 Creating a compelling app
- 1/1 A readme and demo video which explains how these features were implemented and their design rationale

2. How long, in hours, did it take you to complete this assignment?

-It took us approximately 15 hours to complete this assignment.

3. What online resources did you consult when completing this assignment? (list specific URLs)

- https://ionicframework.com/docs
- https://ionicframework.com/docs/api/datetime
- https://ionicframework.com/docs/angular/storage
-https://developer.apple.com/design/human-interface-guidelines/designing-for-ios

4. What classmates or other individuals did you consult as part of this assignment? What did you discuss?

- We collaborated as teammates throughout the assignment. We discussed UI layout choices, selected a dark theme for readability,
  divided responsibilities for implementing overnight sleep logging and daytime sleepiness logging, and agreed on using 
  Option 2 (backing up logged data with Ionic Storage). We worked together using peer programming to ensure all features 
  functioned consistently across the app. 

5. Is there anything special we need to know in order to run your code?

To successfully run the application, follow these steps: 
- [Ionic CLI] First, install the Ionic Command Line Interface from the project root with npm install -g @ionic/cli
- [Database] In the sleeptracker folder run: npm install @ionic/storage-angular 
- [Necessary packages] While still in the sleeptracker folder run npm install 
- [Run the program] Then from the sleeptracker folder run ionic serve

--Aim for no more than two sentences for each of the following questions.--


6. Did you design your app with a particular type of user in mind? If so, whom?

-Yes, we designed the app for young adults and college students who often struggle with maintaining
 healthy sleep habits and want a simple way to track both sleep duration and their daily sleepiness level.

7. Did you design your app specifically for iOS or Android, or both?

-We designed it for both platforms, but with a focus on iOS' best design guidelines including a clean flow, easy to access buttons, 
seamless adaptation focusing on clean design, ability to revert decisions (editing log history) among others. 


8. How can a person log overnight sleep in your app? Why did you choose to support logging overnight sleep in this way?

- Users select their bedtime and wake-up time using the built-in mobile time picker and then tap “Save Sleep.”
We chose this approach because the time picker is quick, and well-suited for our target audience while reducing errors since the input is only through buttons.

9. How can a person log sleepiness during the day in your app? Why did you choose to support logging sleepiness in this way?

- Users choose a sleepiness level from 1–7 [with an emoji cue] using a dropdown and select the time using a datetime picker.
- This follows the official Stanford Sleepiness Scale and keeps input simple and quick for frequent daily use.


10. How can a person view the data they logged in your app? Why did you choose to support viewing logged data in this way?

-All logged entries, overnight sleep and sleepiness, appear immediately in a unified “Log History” list.
- This lets users see patterns at a glance without navigating between multiple screens, which improves usability on mobile.

11. Which feature choose--using a native device resource, backing up logged data, or both?

- We chose to back up logged data using Ionic Storage.

12. If you used a native device resource, what feature did you add? How does this feature change the app's experience for a user?

- We implemented local data backup rather than adding a native hardware feature.

13. If you backed up logged data, where does it back up to?

-We use Ionic Storage, which saves data on the device using a local, persistent key-value store so logs remain available across app restarts.

14. How does your app implement or follow principles of good mobile design?
-Our app uses a simple single-column layout with large, easy-to-tap buttons (following ios guidelines), strong contrast through dark mode, a consistent aesthetic, and clear visual hierarchy. 
The card-based sections make the app easy to scan and reduce input effort. Our app also allows editing previously entered data and deletion through the ability to modify previously entered logs 
(which then reflects in the database, see 1:14 timestamp for demo (reloading the screen still retains info in the data base)).