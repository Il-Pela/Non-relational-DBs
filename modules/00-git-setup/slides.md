---
marp: true
theme: course
paginate: true
---

<!-- _class: title -->
<!-- _paginate: false -->

# {{title}}

Git and setup
{{teacher}}, {{year}}

<!--
⏱ 3 min

SAY
• Welcome. Introduce yourself: your name, your job, one project where you use databases every day.
• Today there is almost no database. We set up the tools for the whole course.
• Nobody needs to know Git already. Mistakes are fine today, nothing can break.

ASK
"Who has already used Git or GitHub?" Count the hands, and mix those students into the pairs later.

BEFORE CLASS
• The repository is marked as a template on GitHub (Settings, General, Template repository).
• Everyone has a GitHub account.
-->

---

# Today

| | What we do | Time |
|---|---|---|
| 1 | Why version control exists | 40 min |
| 2 | The daily routine: stage, commit, push | 60 min |
| 3 | Your online workspace | 50 min |
| 4 | Your first exercise | 70 min |
| 5 | Recap and quiz | 20 min |

By the end, **your own work is saved on GitHub**.

<!--
⏱ 3 min

SAY
• First we understand why, then we try it in a safe demo, then we do it for real.
• The last line is the only goal of the day: your work, on GitHub, sent by you.

TIP
Breaks are not in the table. A good moment is after part 2, before opening the workspace.
-->

---

# How every exercise works

<div class="cards three">
<div>

## 1. Run it

Everything is ready. Try it and look at the result.

</div>
<div>

## 2. Change it

Make a small change and see what happens.

</div>
<div>

## 3. Write it

Now it's your turn, with hints.

</div>
</div>

<br>

In the database modules the app is already built. **You only write the queries.**

There is always an optional extra if you finish early.

<!--
⏱ 4 min

SAY
• Every exercise in the course has the same three steps, so you always know where you are.
• Steps 1 and 2 are for everybody. Step 3 is where you really learn.
• You won't build an app. In the database modules you only write the queries, like you did with SQL.
• There is an automatic check that tells you if it works and gives you a hint.

IF THEY WORRY
"I can't program": you don't need to. The app is already written.

NEXT
"Before the tools: what problem are we solving?"
-->

---

<!-- _class: lead -->

# Why version control?

<!--
⏱ 1 min

SAY
"Let's start from something that happened to all of you."

Part 1 continues for about 30 minutes.
-->

---

<!-- _class: practice -->

# Which file is the right one?

<p class="time">Discuss in pairs: 5 minutes</p>

```text
project_final.docx
project_final_v2.docx
project_final_v2_FIXED.docx
project_REALLY_final.docx
project_final_v2 (copy of Marco).docx
```

- Which one would you send to the teacher?
- What changed between them?
- What if two people edit it at the same time?

<!--
⏱ 10 min: 5 in pairs, 5 together

SAY
"This is a real folder. Well, almost."

ASK AND EXPECT
• Which one do you send? They will disagree, and that's the point.
• What changed? Nobody knows without opening them all.
• Two people together? One overwrites the other.

WRITE ON THE BOARD
Three problems: what changed, who changed it, how to go back.

NEXT
"Git solves exactly these three."
-->

---

# Git saves snapshots of your project

![w:1100](images/history.svg)

Each snapshot is called a **commit**. It records:

- **what** the project looked like
- **who** saved it, and **when**
- **why**, in a short message

You can always look back at any of them.

<div class="src">[1]</div>

<!--
⏱ 7 min

SAY
• Think of save points in a video game. You try something risky because you can go back.
• Each yellow dot is one save. Read the messages from left to right: they tell the story of the project.
• Git doesn't save by itself. You decide when, and you write why.

LINK
Point at the three problems on the board. What, who and why are all inside a commit.

ASK
"How often should I commit?" Every time one small thing works.
-->

---

# Git and GitHub are not the same

<div class="cols">
<div>

## Git

The **tool** that saves the snapshots.

It works on your machine, even without internet.

</div>
<div>

## GitHub

The **website** that keeps an online copy.

It lets you share your work and get it back from any computer.

</div>
</div>

<br>

Like a camera and an online photo album: one takes the pictures, the other stores and shares them.

<div class="src">[1] [2]</div>

<!--
⏱ 5 min

SAY
• Git is the camera, GitHub is the online album.
• You can take pictures without internet. To share them, you need the album.

COMMON CONFUSION
Many people use the two names as if they were the same. If you delete the photo from the album, it's still in the camera, and the other way round.

IF ASKED
There are other websites like GitHub, for example GitLab and Bitbucket. Git is the same everywhere.
-->

---

# Five words to remember

| Word | Meaning |
|---|---|
| **Repository** | A project folder that Git is watching ("repo") |
| **Stage** | Choose which changes go in the next snapshot |
| **Commit** | Save the snapshot, with a message |
| **Push** | Send your commits to GitHub |
| **Pull** | Get the newest commits from GitHub |

<div class="src">[1] [3]</div>

<!--
⏱ 7 min

SAY
• Don't memorise them now. You'll use them so often that they will stick.
• Stage: put things in the box. Commit: close the box and write a label. Push: send the box.
• Pull is the opposite of push: you receive.

ASK
Cover the right column with your hand and ask for the meaning of one word at a time.

NEXT
"Four of these words are your daily routine."
-->

---

<!-- _class: lead -->

# The daily routine

Edit, stage, commit, push

<!--
⏱ 1 min

SAY
"Four steps, always in this order. Say them with me: edit, stage, commit, push."

Part 2 takes about one hour.
-->

---

# From your files to GitHub

![w:1100](images/git-flow.svg)

A commit is **not** on GitHub yet. Only a push sends it there.

<div class="src">[1] [3]</div>

<!--
⏱ 10 min

SAY
• Follow the arrows from left to right. The first three boxes are on your side, only the last one is on the internet.
• Why the staging area? You changed five files but only two belong together: you choose those two.
• Read the last sentence twice: a commit is not on GitHub yet.

ASK
"I committed and I went home. Can my teacher see my work?" No.

WATCH OUT
This is the most common mistake: commit, but no push.
-->

---

<!-- _class: practice -->

# Try it without risk

<p class="time">15 minutes</p>

<a class="demo" href="demos/git-flow.html" target="_blank">Open the demo: Git flow</a>

1. Edit a file, then stage, commit and push it.
2. Edit again, commit, but **don't push**. Press "My laptop broke". What did you lose?
3. Can you push something that you haven't committed?

<!--
⏱ 20 min: 15 for the students, 5 together

DO
Open the demo on the projector first and do one full round: edit, stage, commit, push. Then let them try.

ANSWERS
2. They lose the commit that was never pushed. Everything pushed comes back.
3. No. Push only sends commits, so the button stays grey.

ASK AT THE END
"So when is your work really safe?" After the push.

IF THE LINK DOESN'T OPEN
Open the file modules/00-git-setup/demos/git-flow.html in the browser.
-->

---

# In VS Code it's all buttons

1. Open **Source Control** in the left bar (or press `Ctrl+Shift+G`)
2. Press **+** next to a file: it's now **staged**
3. Write a message and press **Commit**
4. Press **Sync Changes**: it does a pull, then a push

A letter next to each file tells you its state: **M** means modified, **U** means new (untracked).

<div class="src">[3]</div>

<!--
⏱ 12 min

DO
Show it live, slowly, twice. The first time they only watch, the second time you say each step aloud.

SAY
• The demo and the real thing have the same steps, only the buttons look different.
• M means modified, U means new. After the commit the letters disappear: everything is saved.
• Sync Changes does two things: it receives, then it sends.

WATCH OUT
If you press Commit without a message, VS Code opens a text file and waits. Write the message on the first line, save and close it.
-->

---

# Write messages for your future self

<div class="cols">
<div>

## Not helpful

- `update`
- `asdasd`
- `final version`
- `fix`

</div>
<div>

## Helpful

- `Add my profile`
- `Fix the city in order 1002`
- `Write the query for new users`
- `Correct a typo in the README`

</div>
</div>

<br>

Start with a verb and say **what changed**, in one short line.

<!--
⏱ 5 min

SAY
• In three weeks you'll have forgotten everything. The message is a note to yourself.
• A good test: "This commit will..." and then your message. "This commit will add my profile" works. "This commit will asdasd" doesn't.

ASK
"You corrected the price of the water in an order. What do you write?" For example: Fix the price of the water.
-->

---

# I made a mistake!

| Situation | What to do |
|---|---|
| I changed a file and want the old one back | **Discard Changes** (the ↶ arrow next to the file) |
| I staged the wrong file | Press **−** next to the file |
| I committed something wrong | Fix it and make a **new commit** |

**Careful:** Discard Changes deletes your unsaved work for good. Everything you committed stays in the history.

<div class="src">[3]</div>

<!--
⏱ 7 min

SAY
• Everybody makes mistakes, professionals too. Git was made for this.
• To repair a commit we don't erase the past. We make a new commit that fixes it.

WATCH OUT
Discard Changes is the only dangerous button here. Those changes were never committed, so Git can't bring them back.

ASK
"Why is a new commit better than hiding the mistake?" Because the others can see what happened.
-->

---

# What never goes on GitHub

**Passwords, keys and personal data.** Old commits stay in the history, so deleting the file later is not enough.

- Secrets go in a file called `.env`
- The file `.gitignore` lists what Git must ignore, and `.env` is in it

If a password ends up on GitHub, **change the password first**. Then tell your teacher.

<div class="src">[4]</div>

<!--
⏱ 5 min

SAY
• Imagine writing the PIN of your card on a public wall, then erasing it. Somebody already took a photo.
• The history is that photo. Deleting the file later is not enough.
• First change the password, then clean up. In this order.

REASSURE
In this course the databases run in your workspace, so you'll have almost no real passwords.

NEXT
"Theory is over. Let's open your workspace." Good moment for a break.
-->

---

<!-- _class: lead -->

# Your online workspace

<!--
⏱ 1 min

SAY
"In the next 50 minutes everyone gets a computer inside the browser."

DO
Check that everybody is signed in to GitHub before you continue.
-->

---

# "It works on my computer!"

Every computer is different: another system, other versions, missing programs.

A **container** solves this. It's a closed box with a program and **everything it needs to run**.

- Same box, same result, on any computer
- Throw it away and open a new one in seconds

Our databases run in containers. **Docker** is the tool that opens the boxes.

That's all you need to know: the course starts them for you.

<div class="src">[5]</div>

<!--
⏱ 5 min, no more

SAY
• Think of a lunch box prepared at home. You can eat it anywhere, you don't need a kitchen.
• A container is a lunch box for a program: the program plus everything it needs.
• You don't have to learn Docker for this course. You only need to know that it's there.

IF ASKED "IS IT A VIRTUAL MACHINE?"
Similar idea, but lighter. A virtual machine brings a whole operating system, a container shares the one that's already there.
-->

---

# Codespaces: a computer in your browser

![w:1040](images/codespace.svg)

<br>

GitHub gives you a small computer, already set up for this course.

<div class="src">[6]</div>

<!--
⏱ 4 min

SAY
• Your laptop only shows the screen. The work happens on a computer at GitHub.
• So an old laptop is fine, and everybody has the same setup.
• The yellow box is the container from the last slide, with the database inside.

ASK
"What do you need to work from home?" Only a browser and your GitHub account.
-->

---

# It's free, up to a limit

- A free account includes **60 hours a month** on the small machine
- The clock runs while your codespace is **on**
- It turns itself off after **30 minutes** without activity

**When you finish, stop it:** go to `github.com/codespaces`, press **⋯** and choose **Stop codespace**.

Always **push** before you stop: GitHub deletes codespaces that nobody uses for a while.

<div class="src">[7]</div>

<!--
⏱ 4 min

SAY
• Think of a rental car: you pay for the time you keep it, even if it's parked with the engine on.
• 60 hours are more than enough, if you stop it at the end of the lesson.
• Without a payment method on your account you can't get a bill. When the free hours finish, it just stops until next month.

DO
Show where to stop it: github.com/codespaces, three dots, Stop codespace.

REMEMBER
Repeat it at the end of every lesson.
-->

---

<!-- _class: practice -->

# Step 1: make your own copy

<p class="time">10 minutes</p>

1. Sign in to **github.com**
2. Open the course repository (your teacher shares the link)
3. Press **Use this template**, then **Create a new repository**
4. Name it `nosql-course` and choose **Public**
5. Press the green button to create it

Look at the address: it now starts with **your** username. You can change anything here.

<div class="src">[8]</div>

<!--
⏱ 10 min

DO
Do it together, one step at a time. Wait for everybody before the next step. Walk around the room.

SAY
• You're making your own copy. Whatever you do there, you can't break mine.
• Check the address: you must see your username, not mine.

WATCH OUT
• No "Use this template" button? They're not signed in, or the repository isn't a template yet.
• Some students press "Open in a codespace" by mistake. They have to choose "Create a new repository".

IF YOU PREFER PRIVATE REPOSITORIES
Ask them to add you in Settings, Collaborators.
-->

---

<!-- _class: practice -->

# Step 2: open your workspace

<p class="time">10 minutes</p>

1. In **your** repository, press the green **Code** button
2. Choose the **Codespaces** tab
3. Press **Create codespace on main**
4. Wait: the first time takes a few minutes

Next time, open the same codespace from `github.com/codespaces`. Don't create a new one.

<div class="src">[6]</div>

<!--
⏱ 12 min

DO
• Before they start, check again that they're in their own repository.
• The first start takes a few minutes. Use the time to explain the next slide.

SAY
"If it looks stuck, it's probably installing. Don't close it, don't create a second one."

WATCH OUT
Two or three codespaces for the same student use up the free space. Delete the extra ones from github.com/codespaces.
-->

---

# Find your way around

| Where | What it's for |
|---|---|
| **Explorer** (left, top icon) | Your files and folders |
| **Editor** (centre) | Where you read and write |
| **Source Control** (left bar) | Stage, commit and sync |
| **Terminal** (bottom) | Where you type commands |

No terminal? Open the menu **☰**, then **Terminal**, then **New Terminal**.

<!--
⏱ 5 min

DO
Show each part on the projector and ask them to point at it on their own screen.

SAY
• It looks like a lot, but we use four things.
• The terminal is a chat with the computer: you write one line, it answers.

ASK
"Where do I go to commit?" Source Control, on the left.
-->

---

# The only commands you need

| Type this | To do this |
|---|---|
| `npm run hello` | Test that everything works |
| `npm run check 00` | Check your exercise |
| `npm start` | Open the interactive demos |
| `npm run db redis` | Start a database |

Type the command and press **Enter**. To stop a command that keeps running, press `Ctrl+C`.

<!--
⏱ 4 min

SAY
• These are all the commands of the course. Leave this slide open while you work.
• Capital letters, spaces and dashes matter. If it doesn't work, first compare it letter by letter.
• The number after "check" is the number of the module.

WATCH OUT
npm start keeps running, so the terminal looks blocked. Press Ctrl+C to get it back.
-->

---

<!-- _class: practice -->

# Step 3: say hello

<p class="time">5 minutes</p>

In the terminal, type:

```bash
npm run hello
```

You should see:

```text
✅ Node.js is working
✅ Redis answered PONG

🎉 You're ready for the course!
```

<!--
⏱ 5 min

DO
Let everybody type it. Celebrate the first green result.

SAY
"PONG is Redis answering you. You just talked to your first NoSQL database."

IF REDIS IS NOT ANSWERING
Type npm run db redis, wait until it finishes, then try again.

TIP
Whoever is ready helps a neighbour. Don't start the exercise until everybody sees the party icon.
-->

---

<!-- _class: practice -->

# Your first exercise

<p class="time">45 minutes</p>

Open `modules/00-git-setup/exercise/README.md` and follow the steps:

1. **Run it:** check your workspace
2. **Change it:** fill in your profile, then commit and push
3. **Write it:** create a new file, then commit and push

Check yourself as often as you like:

```bash
npm run check 00
```

<!--
⏱ 60 min: 5 to explain, 45 to work, 10 to compare

SAY
• Open the README and read it. Reading the instructions is part of the exercise.
• Run the check often, not only at the end.
• Use a nickname: the file will be public.

DO WHILE THEY WORK
• After 10 minutes ask: "Who has the first commit on GitHub?" Help the others first.
• The next slide has the usual problems. Leave it on the screen.

AT THE END
Open two or three repositories on the projector (ask first) and look at the history together. Keep their lists in my-app.txt: they're a good start for the next module.
-->

---

# If something goes wrong

| You see | Try this |
|---|---|
| `Redis is not answering yet` | `npm run db redis`, then try again |
| `command not found` or `Missing script` | Look for a typing mistake |
| The check doesn't see my change | Save the file with `Ctrl+S` |
| My change isn't on GitHub | Did you press **Sync Changes**? |
| Git opens a strange file after Commit | Write your message on the first line, save it, close the tab |

<!--
⏱ 10 min, during the exercise

DO
Keep this slide on the screen while they work.

SAY
"Before you call me: read the message, look at this table, ask your neighbour. Then call me."

MOST COMMON
• The file isn't saved: a dot appears on its tab.
• They're in the wrong repository. Look at the address.
• Committed but not synced.
-->

---

# Recap

- **Git** saves snapshots, and **GitHub** keeps them online
- The routine is always the same: **edit, stage, commit, push**
- If you didn't **push**, it's not on GitHub
- **Passwords** never go in a commit
- **Stop** your codespace when you finish

<!--
⏱ 20 min: 5 recap, 10 quiz, 5 answers

ASK, DON'T TELL
Read the first words of each line and let them finish it. "If you didn't push..."

DO
• Share the quiz (the Google Form made from instructor/quizzes/00-git-setup.yaml).
• Look at the results together and explain only the questions with many mistakes.

CLOSE
"Now stop your codespace." Wait until everybody has done it.

NEXT TIME
"You know the tools. Next time: why do we need other databases, if SQL works so well?"
-->

---

<!-- _class: lead -->

# Extra

Only if you want to know more

<!--
⏱ Optional

Use this part only if there is time, or if somebody asks about the commands. Otherwise skip it.
-->

---

# Extra: the same routine with commands

| Button | Command |
|---|---|
| See what changed | `git status` |
| **+** | `git add file.txt` |
| **Commit** | `git commit -m "Add my profile"` |
| **Sync Changes** | `git pull`, then `git push` |
| See the history | `git log --oneline` |

Buttons and commands do the same thing, so you can mix them.

<div class="src">[1] [3]</div>

<!--
⏱ Optional, 5 min

SAY
• The buttons run these commands for you.
• You'll meet the commands in tutorials and at work, so it's good to recognise them.
• The part after -m is your message, between quotes.

DO
Change a file and run git status before and after git add. They'll see the same words as in the buttons.
-->

---

<!-- _class: sources -->

# Sources

1. S. Chacon and B. Straub, *Pro Git*, "What is Git?". [git-scm.com/book/en/v2](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)
2. GitHub Docs, "Getting started with Git". [docs.github.com](https://docs.github.com/en/get-started/learning-to-code/getting-started-with-git)
3. Visual Studio Code Docs, "Staging and committing changes". [code.visualstudio.com](https://code.visualstudio.com/docs/sourcecontrol/staging-commits)
4. GitHub Docs, "Removing sensitive data from a repository". [docs.github.com](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
5. Docker Docs, "What is a container?". [docs.docker.com](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)
6. GitHub Docs, "What are GitHub Codespaces?". [docs.github.com](https://docs.github.com/en/codespaces/about-codespaces/what-are-codespaces)
7. GitHub Docs, "GitHub Codespaces billing". [docs.github.com](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)
8. GitHub Docs, "Creating a repository from a template". [docs.github.com](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-repository-from-a-template)

Web pages checked in December 2026. Diagrams made for this course.

<!--
Leave this slide in the material for the students. You don't need to present it.

IF SOMEBODY WANTS TO GO FURTHER
Suggest the first two chapters of Pro Git (source 1). It's free to read online.
-->
