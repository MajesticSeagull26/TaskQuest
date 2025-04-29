Milestone 04 - Final Project Documentation
===

NetID
---
wt2187

Name
---
Jubilee Tang    
◊
Repository Link
---
https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26

URL for deployed site 
---
https://congenial-couscous-v6rvxp49vgr6fwq5g-3000.app.github.dev/

URL for form 1 (from previous milestone) 
---
https://congenial-couscous-v6rvxp49vgr6fwq5g-3000.app.github.dev/register

Special Instructions for Form 1
---
Username must be at least 5 characters long and password must be at least 8 characters long. To test the full flow (register & login):
    - Register at /register
    - Sign out
    - Then login at /login

URL for form 2 (for current milestone)
---
https://congenial-couscous-v6rvxp49vgr6fwq5g-3000.app.github.dev/tasklist

Special Instructions for Form 2
---
N/A

URL for form 3 (from previous milestone) 
---
https://congenial-couscous-v6rvxp49vgr6fwq5g-3000.app.github.dev/task

Special Instructions for Form 3
---
Users have to add a task list before being able to add a task. Links to both the "add task list" and "add tasks" form will be in the home page.

First link to github line number(s) for constructor, HOF, etc.
---
https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/src/app.mjs#L33-L45 

Second link to github line number(s) for constructor, HOF, etc.
---
https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/src/app.mjs#L57-L64

Short description for links above
---
* First link: TaskXPManager is an ES6 class that manages the user's XP and level progression when tasks are completed or toggled.
* Second link: I used reduce to iterate over the user's tasks and calculate the total XP of incomplete tasks when rendering the home page.

Link to github line number(s) for schemas (db.js or models folder)
---
https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/src/db.mjs#L8-L58

Description of research topics with points
---
* Passport.mjs (5 points) – Implemented local strategy authentication by setting up passport-config.mjs, creating a custom strategy to validate users using MongoDB, and managing user sessions with serializeUser and deserializeUser.
* Mocha unit testing (3 points) - Wrote unit tests to verify key functionalities such as user registration (including validation of duplicate usernames) and XP management logic. 
* TailwindCSS (2 points) - Integrated TailwindCSS for styling by compiling a custom output.css using the Tailwind CLI. Applied utility classes directly in Handlebars templates to create a responsive design.

Links to github line number(s) for research topics described above (one link per line)
---
* https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/src/passport-config.mjs#L1-L35
* https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/test/auth_test.mjs#L8-L30
* https://github.com/nyu-csci-ua-0467-001-002-spring-2025/final-project-deployment-MajesticSeagull26/blob/820a1eb413b06067c4f390770043c8d074a7d7f2/src/views/login.hbs#L8-L31

Attributions
---
* https://tailwindcss.com/docs/installation/tailwind-cli - installation guide for using Tailwind CSS
* https://daily.dev/blog/tailwind-css-basics-for-beginners - starter guide for Tailwind CSS
* https://github.com/jwalton/passport-api-docs - Passport tutorial made by github users
* https://www.passportjs.org/ - Passport documentations
* https://www.passportjs.org/tutorials/password/ - Passport.js tutorial for username/password login
* https://mochajs.org/ - Mocha offical documentations
* https://medium.com/swlh/intro-to-javascript-testing-with-mocha-1366dad9b973 - Introduction to mocha testing
* Previous hw that uses mocha for unit testing
