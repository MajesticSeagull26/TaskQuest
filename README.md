# TaskQuest

## Overview

I often struggle with staying organized on what I have to do. Even when I know what I need to do, I tend to procrastinate due to a lack of motivation. I also noticed that many to-do list applications don’t allow users to create multiple lists or group related tasks together, making organization even more difficult. This is why I created TaskQuest—to make productivity more engaging and rewarding.

TaskQuest is a gamified to-do list application designed to help users stay motivated while managing their tasks efficiently. Users can create multiple task lists, organize tasks into groups, and track their progress. Completing tasks earns experience points (XP), allowing users to level up and unlock achievements. The app promotes consistency through streak rewards, progress tracking, and (potentially) leaderboards for friendly competition.

## Data Model

The application will store Users, Task Lists, Tasks, XP Levels, and Achievements.

- Each User can have multiple Task Lists.
- Each Task List can contain multiple Tasks.
- Each Task has a difficulty level that determines how much XP it grants (or possibly each task just grants the same amount of XP).
- Tasks store due dates.
- Users can unlock **Achievements** and **level up** based on XP accumulation.

An Example of user:

```json
{
  "id": "userId",
  "username": "majesticseagull",
  "email": "majesticseagull@example.com",
  "password": "hashedpassword",
  "xp": 250,
  "level": 3,
  "achievements": ["Task Master", "First Streak"],
  "taskLists": [ "listId1", "listId2" ]
}
```
An Example of Task List:

```json
{
  "id": "listId",
  "user": "majesticseagull",
  "title": "AIT",
  "tasks": [ "taskId1", "taskId2" ],
  "createdAt": "2025-03-17"
}
```

An Example of Tasks:
```json
{
  "id": "taskId",
  "taskList": "listId",
  "title": "Final Project milestone 1",
  "description": "Make changes based on feedback",
  "difficulty": "medium",
  "xp_reward": 15,
  "due_date": "2025-03-25",
  "time": "18:00", 
  "completed": false,
  "createdAt": "2025-03-17"
}
```
## [Link to Commented First Draft Schema](db.mjs)


## Wireframes

/list/create - page for creating a new shopping list

![list create](documentation/main.png)

/main - page showing all the tasks per list. Also allows user to go to other task lists and add task lists.

![list](documentation/login.png)

/login - page for user login and signup

![list](documentation/profile.png)
/profile - page for user to see their profile and acheivements

## Site map

![list create](documentation/sitemap.jpeg)
Site map for the pages. User must first login to get access to the profile and task list pages. User can traverse between profile and task list page.


## User Stories or Use Cases

1. as non-registered user, I can register a new account with the site
2. as a user, I can log in to the site
3. as a user, I can create a new Task List
4. as a user, I can view all of the Task lists I've created
5. as a user, I can add new tasks to a Task list
6. as a user, I can mark a Task as completed, which updates my XP and progress.
7. as a user, I can look at the profile page to check XP and acheivements
8. As a user, I can delete a task or task list if I no longer need it.

## Research Topics

-   (2 points) Tailwind CSS
    - Tailwind CSS is a CSS framework that helps with building responsive designs.
    - This would speed up my development by eliminating the need to write custom CSS
-   (3 points) Unit Testing with Mocha
    - Mocha is a testing framework for running backend tests in Node.js applications.
    - This would allow me to detect bugs by verifying backend logic and ensure that the critical features work before deployment.
-   (3-4 points) Authentication with passport or firebase
    - Passport.js and Firebase are middlewares for authentication in Express applications.
    - Using these middlewares will allow secure login and user authentication and improves security.
-   (2 points) Nodemailer or SendGrid API for email notifications for task reminders
    - Nodemail and SendGrid enables TaskQuest to automatically send email reminders to users when a task is due.
    - This will enhance TaskQuest by notifying users when important tasks are approaching deadlines
-   (1 point, implement if have time) express-validator
    - express-validator is a middleware that allows me to validate and sanitize user input in Express apps.
    - In TaskQuest, it is used to validate registration and login input, ensuring fields like email and password meet the required format and length before proceeding.

10 points total

## [Link to Initial Main Project File](app.mjs)

## Annotations / References Used

Passport documentations: https://www.passportjs.org/
Passport tutorial made by github users: https://github.com/jwalton/passport-api-docs 

