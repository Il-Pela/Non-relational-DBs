---
marp: true
theme: course
paginate: true
---

<!-- _class: title -->
<!-- _paginate: false -->

# {{title}}

Key-value databases and Redis
{{teacher}}, {{year}}

<!--
⏱ 2 min

SAY
• Our first real database. Today you write commands from the first half hour.
• At the end, the assistant will remember what you tell it.

BEFORE CLASS
• Open your own codespace and type npm run hello.
• Type npm run app 02 once, to check that the page opens in the browser.
-->

---

# Today

| | What we do | Time |
|---|---|---|
| 1 | Meet Redis | 55 min |
| 2 | The structures: strings, lists, hashes, sets | 120 min |
| 3 | Real uses: cache and limits | 65 min |
| 4 | Exercise: give the assistant a memory | 130 min |
| 5 | Compare, recap and quiz | 50 min |

By the end, **the AI assistant remembers what you tell it**.

<!--
⏱ 2 min

SAY
• The longest part is the exercise, and it's the most important one.
• Parts 1 to 3 give you all the commands you need for it.

TIP
Seven hours fit well in two lessons: parts 1 and 2, then parts 3 to 5. Breaks are not in the table.
-->

---

<!-- _class: practice -->

# What do you remember?

<p class="time">8 minutes, books closed</p>

1. We compared key-value databases to a **cloakroom**. Why?
2. What are they good at? What are they bad at?
3. Which part of our AI assistant needs one?

<!--
⏱ 8 min: 3 alone, 5 together

ANSWERS
1. You show the ticket (the key) and you get the coat (the value).
2. Good: very fast if you know the key. Bad: searching inside the values, like "all the red coats".
3. This conversation: the last messages, needed at every question.

DO
Ask for the other three families too. If they forgot them, repeat the images: folder, diary, map.
-->

---

<!-- _class: lead -->

# Meet Redis

<!--
⏱ 1 min

SAY
"Today we open the cloakroom."

Part 1 takes 55 minutes, with 20 minutes of practice.
-->

---

# A database that lives in memory

![w:900](images/memory.svg)

**Redis** keeps its data in **memory**, so most answers take **less than one millisecond**.

It's more than "one key, one text": the value can also be a list, a set, a ranking...

<div class="src">[1] [2]</div>

<!--
⏱ 6 min

SAY
• When you cook, you keep on the counter what you need now. The rest stays in the cellar.
• The counter is fast, but small, and at the end of the day you clear it.
• Redis lives on the counter. Many other databases live in the cellar.
• One millisecond is one thousandth of a second. When you blink, Redis can answer more than a hundred times.

ASK
"What happens to the data if the computer restarts?" Let them worry. We answer in part 3.

IF ASKED ABOUT THE NAME
Redis means REmote DIctionary Server. Its author, Salvatore Sanfilippo, is Italian, from Sicily.
-->

---

# What people use it for

<div class="cards">
<div>

## Cache

Keep a copy of slow answers

</div>
<div>

## Sessions

Remember who is logged in

</div>
<div>

## Counters and limits

Likes, views, "too many attempts"

</div>
<div>

## Rankings

The best players, the most read news

</div>
</div>

<br>

Redis often works **next to** another database, not in its place.

<div class="src">[1] [3]</div>

<!--
⏱ 5 min

SAY
• You use Redis every day without knowing it.
• Cache: the phone number you use most is in your head, not in the phone book.
• Limits: after five wrong passwords the website says "try again later". Somebody is counting.

ASK
"In Instagram, what could live in Redis?" The number of likes, who is online, the login.

KEY MESSAGE
Next to another database, not instead of it. The fridge and the cellar.
-->

---

# When it's not the right tool

| You need | Better choice |
|---|---|
| To search by any field | Document or relational |
| Joins and reports | Relational |
| Much more data than your memory | A database on disk |
| Data that you can never lose | A database on disk, with Redis next to it |

Redis can do some of these things too, but they're not what it's best at.

<div class="src">[3] [4]</div>

<!--
⏱ 5 min

SAY
• Every tool has its limits, and knowing them is part of the job.
• If I need "all the users in Ferrara", Redis alone is not the best choice.
• Memory costs more than disk, so we don't put everything there.

ASK
"Would you keep the only copy of the bank transfers in Redis?" No. But the page that shows your last transfers, for one minute, why not.
-->

---

<!-- _class: practice -->

# Your first conversation with Redis

<p class="time">20 minutes</p>

In the terminal: `npm run db redis`, then `npm run cli redis`

```redis
PING            → PONG
SET name Anna   → OK
GET name        → Anna
GET surname     → (nil)
EXISTS name     → 1
DEL name        → 1
GET name        → (nil)
```

What does `(nil)` mean? Now save your favourite film, read it, change it and delete it.

Type `exit` to leave.

<!--
⏱ 20 min: 5 with you, 12 alone, 3 together

DO
Type the first three commands on the projector while they do the same. Then let them continue.

ANSWERS
• (nil) means "nothing here". It's not an error, and it's not an empty text.
• EXISTS answers 1 for yes and 0 for no.
• The film: SET film "Inception", GET film, SET film "Matrix", DEL film. SET again replaces the old value.

WATCH OUT
• A text with spaces needs quotes: SET film "La vita è bella".
• Commands can be written in small letters. Keys can't be mixed: Name and name are two different keys.
• If they see a new line with dots or nothing happens, a quote is still open.

IF THE CONSOLE DOESN'T OPEN
Type npm run db redis again and wait for the green tick.
-->

---

# Give your keys good names

Redis has no tables. **The name of the key** tells you what's inside.

| Key | What it holds |
|---|---|
| `user:7:name` | The name of user 7 |
| `cart:anna` | Anna's cart |
| `likes:photo:77` | The likes of photo 77 |

- From the general to the detail, separated by **`:`**
- Everybody in the team uses the **same pattern**

The `:` is only a habit. For Redis it's a letter like any other.

<div class="src">[5]</div>

<!--
⏱ 6 min

SAY
• In SQL the name of the table tells you what a row is. Here only the key can do it.
• Read it like an address: country, city, street. From general to detail.
• If I write cart:anna and you write anna_cart, our programs never find each other's data. No error, just nothing.

ASK
"What name would you give to the last login of user 7?" For example user:7:last-login.

NEXT
"Now let's see what we can put behind a key." Good moment for a break.
-->

---

<!-- _class: lead -->

# The structures

Choose the one that fits your question

<!--
⏱ 1 min

SAY
"You don't keep soup in a basket. The container depends on what you put inside."

Part 2 takes two hours, half of it practice.
-->

---

# Strings: text and numbers

```redis
SET likes:photo:77 10     → OK
INCR likes:photo:77       → 11
INCRBY likes:photo:77 5   → 16
DECR likes:photo:77       → 15
GET likes:photo:77        → 15
```

- `INCR` adds 1. If the key doesn't exist, it starts from 0
- No need to read, add and write back: Redis does it **in one step**

**Good for:** counters, saved answers, codes

<div class="src">[2] [6]</div>

<!--
⏱ 9 min

DO
Type the commands live. Before each Enter, ask for the answer.

SAY
• The most simple structure: one key, one text. A number is a text that Redis can count with.
• INCR comes from increment. You don't need to create the counter first.

ASK
"How would you do it without INCR?" Read, add one, write back: three steps. In part 3 we see why three steps are dangerous.
-->

---

<!-- _class: practice -->

# Count the visits

<p class="time">12 minutes: first guess, then try</p>

```redis
SET visits 5
INCR visits
INCRBY visits 10
SET visits hello
INCR visits
```

1. What does each line answer? Write your guess first.
2. What happens at the last line? Why?
3. Create a counter for the views of video 12, with a good name. Bring it to 3.

<!--
⏱ 12 min: 3 to guess, 6 to try, 3 together

ANSWERS
1. OK, 6, 16, OK, then an error.
2. "value is not an integer": you can't add 1 to a word. Redis tells you clearly, and the value stays "hello".
3. INCR views:video:12, three times. Or SET views:video:12 3, but that's not counting!

SAY
"Errors are friends. Read them: they almost always say what's wrong."
-->

---

# Keys that disappear

```redis
SET code:anna 4821 EX 120   → OK
TTL code:anna               → 120
EXPIRE code:anna 30         → 1
TTL code:anna               → 30
```

- **EX 120** at the end of `SET`: disappear after 120 seconds
- **EXPIRE**: give a time to a key that already exists
- **TTL** (time to live): how many seconds are left

`TTL` answers `-1` if the key never disappears, and `-2` if it's already gone.

<div class="src">[7]</div>

<!--
⏱ 8 min

DO
Type SET with EX 15 and then TTL many times. Watch the numbers go down together until -2.

SAY
• It's the date on the yogurt. After that date Redis throws it away, you don't have to clean up.
• Two ways: together with SET, or later with EXPIRE.

THE TWO STRANGE NUMBERS
• -1: it exists and never disappears.
• -2: it doesn't exist (anymore).

ASK
"What in an app should disappear?" Login sessions, codes, carts that nobody finishes.
-->

---

<!-- _class: practice -->

# A code that expires

<p class="time">10 minutes</p>

Your bank sends you a code. It's valid for only 20 seconds.

1. Save the code `7391` for `luca`, valid for 20 seconds.
2. Look at the time left, two or three times.
3. Wait, then read the code. What do you get?
4. Save it again, then write `SET code:luca 5555` **without** `EX`. What does `TTL` say now?

<!--
⏱ 10 min

ANSWERS
1. SET code:luca 7391 EX 20
2. TTL code:luca
3. (nil)
4. TTL says -1. A new SET without EX removes the expiration!

KEY POINT
Number 4 is a classic bug at work: somebody updates the value and forgets the EX, so the key stays there forever. Spend a moment on it.
-->

---

# Lists: things in order

![w:900](images/list.svg)

```redis
RPUSH queue Anna Bruno   → 2
RPUSH queue Carla        → 3
LPOP queue               → Anna
LLEN queue               → 2
```

Add on the **R**ight, take from the **L**eft: that's a queue at the bakery.

<div class="src">[2]</div>

<!--
⏱ 9 min

DO
Draw the queue at the bakery on the board. New people arrive on the right, the baker serves from the left.

SAY
• L is left, the beginning. R is right, the end.
• PUSH adds, POP takes away and gives you the element.
• Look at the numbers in the picture: every element has two positions, from the start and from the end.

ASK
"And if I add on the right and also take from the right?" It's a pile of plates: the last one arrives, the first one leaves.
-->

---

# Lists: read a part

```redis
RPUSH chat:anna hi hello how are you   → 5
LRANGE chat:anna 0 -1                  → hi, hello, how, are, you
LRANGE chat:anna 0 1                   → hi, hello
LRANGE chat:anna -2 -1                 → are, you
```

- Give the **first** and the **last** position
- Positions start from **0**
- Negative numbers count **from the end**: `-1` is the last one

`LRANGE key -2 -1` means "the last two". You'll need this in the exercise!

<div class="src">[2]</div>

<!--
⏱ 6 min

SAY
• LRANGE only reads. Nothing is removed.
• First position and last position, and both are included.
• 0 to -1 means "from the first to the last", so everything.

ASK
• "How do I read the last three?" LRANGE chat:anna -3 -1.
• "And if the list has only two elements?" You get two, no error.

IMPORTANT
This is the key to step 2 of the exercise. Don't say it's the solution, only that they'll need it.
-->

---

# Hashes: one thing, many fields

```redis
HSET user:7 name Anna city Cento points 5   → 3
HGET user:7 city                            → Cento
HINCRBY user:7 points 1                     → 6
HGETALL user:7                              → name, Anna, city, Cento, points, 6
```

It looks like **one row of a table**:

| | name | city | points |
|---|---|---|---|
| **user:7** | Anna | Cento | 6 |

**Good for:** profiles, products, settings

<div class="src">[2] [8]</div>

<!--
⏱ 8 min

SAY
• A string is a note, a hash is a form with many fields.
• In SQL terms: the key is the row, the fields are the columns. But every row can have different columns.
• You can read or change one field without touching the others.

ASK
"Could I store the user as text, in JSON?" Yes, but to change the points you must read and rewrite everything.

IN THE CONSOLE
HGETALL shows one line for the field and one line for the value, so three fields are six lines.
-->

---

<!-- _class: practice -->

# Lists and hashes

<p class="time">14 minutes</p>

**A playlist**

1. Create `playlist:anna` with three songs, in order.
2. Add a song at the **beginning**.
3. Read only the **last two** songs.

**A profile**

4. Create `user:12` with a name, a city and 0 points.
5. Give 3 points to the user, with one command.
6. Read only the city.

<!--
⏱ 14 min: 11 alone, 3 together

ANSWERS
1. RPUSH playlist:anna song1 song2 song3
2. LPUSH playlist:anna song0
3. LRANGE playlist:anna -2 -1
4. HSET user:12 name Luca city Cento points 0
5. HINCRBY user:12 points 3
6. HGET user:12 city

WATCH OUT
• With LPUSH a b c the order is c, b, a: each one goes in front of the others. Ask who got the songs in reverse order.
• WRONGTYPE appears if they reuse a key with another structure. DEL it and start again.
-->

---

# Sets: no doubles

![w:760](images/sets.svg)

```redis
SADD tags:photo:77 sea beach summer   → 3
SADD tags:photo:77 sea                → 0
SISMEMBER tags:photo:77 sea           → 1
SADD tags:photo:78 summer mountain    → 2
SINTER tags:photo:77 tags:photo:78    → summer
```

No order and no doubles. **Good for:** tags, unique visitors, friends in common

<div class="src">[2] [8]</div>

<!--
⏱ 7 min

SAY
• A set is a bag: things are inside or outside, there's no first and no last.
• You can put "sea" in ten times, there's still one. The answer 0 means "nothing new".
• SINTER is what the two circles have in common.

ASK
"How do I find the friends that Anna and Bruno have in common?" SINTER friends:anna friends:bruno.

IF ASKED
SUNION gives everything from both, SDIFF what is only in the first.
-->

---

# Sorted sets: a ranking

![w:640](images/ranking.svg)

```redis
ZADD ranking 850 anna 980 bruno 620 carla   → 3
ZINCRBY ranking 200 anna                    → 1050
ZRANGE ranking 0 1 REV                      → anna, bruno
```

- Every member has a **score**, and Redis keeps them in order
- `REV` means from the highest score. `WITHSCORES` also shows the points

<div class="src">[2] [8]</div>

<!--
⏱ 8 min

SAY
• A set where every member has points, and Redis keeps the order for you.
• When Anna gets 200 points she jumps to the first place. Nobody has to sort anything.

WATCH OUT
• The score comes before the name: ZADD ranking 850 anna.
• Without REV the lowest score comes first.

ASK
"Where have you seen it?" Games, "most read" on news sites, trending songs.

LINK
The optional part of the exercise uses it: the most popular topics.
-->

---

<!-- _class: practice -->

# Play with the structures

<p class="time">15 minutes</p>

<a class="demo" href="demos/structures.html" target="_blank">Open the demo: four structures</a>

1. **List:** serve the people in the right order. Which side do they enter from?
2. **Set:** add "sun" two times. What does Redis answer?
3. **Sorted set:** make Carla win. How many clicks?
4. **Hash:** change the city. Do the other fields change?

<!--
⏱ 15 min: 12 for the students, 3 together

ANSWERS
1. They enter from the right and leave from the left. Bakery!
2. 0: it was already there.
3. With two clicks she reaches 30, like Bruno, and she's already on top: with equal scores Redis uses the alphabet, from the end because of REV. With three clicks she wins clearly.
4. No, only the city changes.

SAY
"Under every box you see the real command. You can type the same one in the console."
-->

---

<!-- _class: practice -->

# Which structure would you use?

<p class="time">Groups of three: 13 minutes</p>

| | You need to store |
|---|---|
| A | The number of views of a video |
| B | The 10 best players of a game |
| C | The people who liked a photo, each one only once |
| D | The last messages of a chat |
| E | A product with name, price and colour |
| F | A code valid for 5 minutes |

<!--
⏱ 13 min: 8 in groups, 5 together

ANSWERS
A. String, with INCR.
B. Sorted set, with the points as score.
C. Set: nobody can like twice.
D. List: the order matters.
E. Hash: one thing with many fields.
F. String with EX 300.

ACCEPT OTHER ANSWERS
C can also be a sorted set with the time as score, if you want to know who liked first. Good students often find it.

NEXT
Good place to stop if you split the module in two lessons.
-->

---

<!-- _class: lead -->

# Two real uses

Cache and limits

<!--
⏱ 1 min

SAY
"You know the pieces. Now two things that almost every website builds with them."

IF THIS IS A NEW LESSON
Start with 5 minutes of questions: string, list, hash, set, sorted set, one example each.

Part 3 takes 65 minutes.
-->

---

# Cache: don't ask twice

![w:920](images/cache.svg)

- **Hit:** the copy is in Redis. Fast!
- **Miss:** no copy. Ask the slow source, then **save a copy** for next time

The slow source can be another database, a website or an **AI model**.

<div class="src">[9]</div>

<!--
⏱ 8 min

SAY
• You ask a friend for a phone number. The second time you don't ask again: you wrote it on your hand.
• Hit: it's on my hand. Miss: I have to ask, and then I write it down.
• Follow the numbers 1, 2 and 3 in the picture. Our app does exactly this.

WHY FOR AI
An AI model needs seconds and every answer costs money. If a hundred students ask "What is Redis?", we pay once.

ASK
"When does a cache not help?" When every question is different.
-->

---

<!-- _class: practice -->

# See a cache at work

<p class="time">12 minutes</p>

<a class="demo" href="demos/cache.html" target="_blank">Open the demo: a cache with an expiration</a>

1. Ask for the price two times. How long does each answer take?
2. Ask, change the price in the shop, then ask again. What do you see?
3. Try with 0 seconds and with 20 seconds. What gets better? What gets worse?

<!--
⏱ 12 min: 9 for the students, 3 together

ANSWERS
1. The first one takes 1.5 seconds, the second about one millisecond.
2. The old price. Redis doesn't know that the shop changed it.
3. 0 seconds: always right, always slow. 20 seconds: almost always fast, but the old price lives longer.

ASK
"So what's the right number?" There isn't one. It depends on the data, and that's the next slide.
-->

---

# How long should we keep a copy?

| Data | Keep it for | Why |
|---|---|---|
| Weather forecast | 30 minutes | It changes slowly |
| Price in a shop | A minute, or less | An old price is a problem |
| Bank balance | Don't cache it | It must always be right |
| Answer of an AI about your notes | Hours | The notes don't change often |

- **Longer:** faster and cheaper, but the data can be **old**
- **Shorter:** fresher data, but more work for the slow source

<div class="src">[9]</div>

<!--
⏱ 6 min

DO
Cover the second column and ask the class for a number, one line at a time. Then compare.

SAY
• The question is always the same: how bad is it, if this is a bit old?
• These numbers are examples, not rules.

LINK
Remember "wrong answer or no answer?" from the introduction. It's the same choice again.

IF ASKED
When you know that something changed, you can also DEL the copy yourself. Then the next person gets the new value.
-->

---

# Limits: "too many attempts"

![w:940](images/limit.svg)

```redis
INCR limit:anna           → 1
EXPIRE limit:anna 60 NX   → 1
```

- The app runs these two lines at **every** question. More than 5? Stop
- **NX:** set the time only if there is none yet, so the 60 seconds don't restart

<div class="src">[6] [7]</div>

<!--
⏱ 8 min

SAY
• A nightclub with a counter at the door. After the maximum, you wait.
• Line 1 counts. Line 2 starts the clock, but only the first time.
• After 60 seconds the key disappears by itself, and the count starts from zero. Nobody has to reset it.

ASK
"Why don't we need to create the key?" INCR starts from 0 if it doesn't exist.

WHY FOR AI
Every question to an AI model costs. Without a limit, one user can spend the money of everybody.

FOR CURIOUS STUDENTS
The newest Redis versions have a single command for both lines, INCREX. Almost everything you find online still uses these two.
-->

---

<!-- _class: practice -->

# What will the counter say?

<p class="time">In pairs, with pen and paper: 10 minutes</p>

The limit is **5 questions in 60 seconds**. Anna asks at these moments:

| Second | 0 | 10 | 20 | 30 | 40 | 50 | 65 |
|---|---|---|---|---|---|---|---|
| **Counter** | ? | ? | ? | ? | ? | ? | ? |
| **Allowed?** | ? | ? | ? | ? | ? | ? | ? |

Then: what changes if we forget **NX**?

<!--
⏱ 10 min: 6 in pairs, 4 together

ANSWERS
• Second 0 to 40: counter 1, 2, 3, 4, 5. All allowed.
• Second 50: counter 6. Stop!
• Second 65: the key disappeared at second 60, so the counter is 1. Allowed.

WITHOUT NX
Every question restarts the 60 seconds. At second 65 the counter is 7, still stopped. If Anna keeps trying, she's blocked forever.

DO
Draw the line of time on the board and let a pair fill it in.
-->

---

# What if the power goes off?

Memory is empty after a restart, so Redis can also write to **disk**:

| | How it works | You could lose |
|---|---|---|
| **Snapshot** (RDB) | A photo of everything, now and then | The changes after the last photo |
| **Log** (AOF) | Writes down every change | Usually about one second |

- For a **cache**, losing everything is fine: it fills up again
- You can use both together

<div class="src">[4]</div>

<!--
⏱ 6 min

SAY
• Here's the answer to our question from part 1: Redis can write to disk too.
• Snapshot: a photo of the room every now and then. What moved after the photo is lost.
• Log: a diary where you write every single change. Safer, but bigger.

ASK
"For our assistant, what happens if we lose the saved answers?" Nothing bad: we ask the AI again. "And the chat?" Anna will be a bit annoyed.

PRECISION
By default Redis takes snapshots. The log must be switched on.
-->

---

# What if the memory is full?

You set a maximum, and you choose what happens when you reach it:

- **refuse** new data, with an error
- **throw away** some keys, for example the ones **nobody used recently**

This is called **eviction**. For a cache, throwing away is usually the right choice.

But the first rule is simple: **give an expiration to everything that can be temporary**.

<div class="src">[10]</div>

<!--
⏱ 5 min

SAY
• The counter in the kitchen is full. Either nobody can put anything there anymore, or we throw something away.
• What do you throw away? The things you haven't touched for the longest time.
• If everything has an expiration, this problem almost never comes.

IF ASKED ABOUT THE NAME
This choice is called LRU, least recently used. They'll meet it again in other subjects.
-->

---

# One command at a time

Two people like the same photo at the same moment. The counter says 10.

<div class="cols">
<div>

## Read, then write

Anna reads 10
Bruno reads 10
Anna writes 11
Bruno writes 11

**11: one like is lost!**

</div>
<div>

## INCR

Anna: `INCR` → 11
Bruno: `INCR` → 12

**12: correct**

</div>
</div>

<br>

Redis runs each command from start to finish. Nobody can get in the middle.

<div class="src">[6]</div>

<!--
⏱ 9 min

DO
Act it out. Write 10 on the board. Two students read it, turn around, add one, and write their result. The board says 11.

SAY
• Nobody made a mistake, but one like is lost.
• With INCR you don't read and write: you ask Redis to do it, and Redis serves one person at a time, like one cashier.

ASK
"Where would this be a serious problem?" The last ticket for a concert, the money on an account.

IF ASKED ABOUT TRANSACTIONS
Redis can also run a group of commands together, with MULTI and EXEC. We don't need it today.
-->

---

<!-- _class: lead -->

# Exercise

Give the assistant a memory

<!--
⏱ 1 min

SAY
"Now you build something. All the pieces are already in your hands."

Part 4 takes 130 minutes, 100 of them for the exercise. Plan a break in the middle.
-->

---

# What you will build

![w:1000](images/assistant-parts.svg)

An AI model **remembers nothing** by itself. At every question, the app must send it the old messages again. Redis keeps them ready.

The app is finished. **You write the commands.**

<!--
⏱ 5 min

SAY
• A surprise: an AI model forgets everything after each answer. When it seems to remember you, somebody sent it the old messages again.
• That somebody is our app, and the place where it finds them is Redis.
• Four boxes, four things you know: a list, an expiration, a string, a counter.

ASK
"Why only the last messages and not all of them?" AI models are paid by the amount of text, and they can read only a limited amount.
-->

---

# How a query file works

```text
# 1. RUN IT: this query is ready.
# You can use: {user} {message}

RPUSH chat:{user} {message}
```

- Lines with `#` are notes for you
- The app puts the real values in place of `{user}` and `{message}`
- **Save the file and ask again:** no need to restart the app

If Anna writes "hello", Redis receives `RPUSH chat:anna "you: hello"`

<!--
⏱ 6 min

DO
Open one file in VS Code and show the notes at the top: when it runs, what to do, which names you can use.

SAY
• Curly brackets are holes. The app fills them with the real values.
• You write only Redis commands. No JavaScript, no other files to touch.

ASK
"If Bruno writes 'ciao', what does Redis receive?" RPUSH chat:bruno "you: ciao".
-->

---

<!-- _class: practice -->

# First, see the finished assistant

<p class="time">8 minutes</p>

<a class="demo" href="demos/assistant.html" target="_blank">Open the demo: AI study assistant</a>

1. Ask **What is Redis?** two times. What changes?
2. Tell it your favourite topic, then ask for it.
3. Switch to Bruno. Does he see Anna's chat? And her saved answers?
4. Ask more than 5 questions in a minute.

<!--
⏱ 8 min

DO
Let them play freely, then go through the questions.

ANSWERS
1. The second time the answer comes from Redis, in a moment.
2. It remembers, because the message is in the memory it received. Show the box "What the AI received".
3. He doesn't see the chat, because the key has the name of the user. But he does get the saved answers, because that key has the question.
4. Stop at number 6.

IMPORTANT
The answers are ready-made examples, there's no real AI behind them. That's why nobody needs an account, and why it knows only a few topics.
-->

---

<!-- _class: practice -->

# Exercise: give the assistant a memory

<p class="time">100 minutes</p>

Open `modules/02-redis/exercise/README.md`

1. **Run it:** find your messages inside Redis
2. **Change it:** only the last 6 messages, for 30 minutes
3. **Write it:** save the answers and limit the questions
4. **Extra:** the most popular topics

```bash
npm run app 02
npm run check 02
```

<!--
⏱ 100 min: 5 to explain, 85 to work, 10 of margin

DO FIRST
Show how to open two terminals: one for the app, one for the checks.

A GOOD RHYTHM
• After 15 minutes: everybody has seen their own message inside Redis.
• After 35 minutes: step 2 is green.
• After 80 minutes: step 3 is green, or almost.

USUAL PROBLEMS
• They search for the chat by hand but it's gone: at the beginning it lives only 10 seconds. Ask again and be quick.
• 30 minutes: EXPIRE wants seconds, so 1800.
• They forget {question} in the key: then every question gets the same answer. Let them see it in the app, it's funny and they learn from it.
• "running" in the app only means that Redis accepts the command. The check says if it's right.

IF A STUDENT IS STUCK
Ask, don't tell: "What do you want to do, in English? Which structure is it? Which command did we use?"

SOLUTIONS
instructor/solutions/02-redis/queries
-->

---

# If something goes wrong

| You see | Try this |
|---|---|
| `Redis is not answering` | `npm run db redis` |
| `wrong number of arguments` | A word is missing, or there's one too many |
| `I don't know {usr}` | Copy the name from the notes in the file |
| `WRONGTYPE` | You use a list command on a string, or the opposite. `DEL` the key |
| `has no command yet` | Did you write on a line without `#`? Did you save? |

<!--
⏱ 10 min, during the exercise

DO
Keep this slide on the screen while they work.

MOST COMMON
• The file isn't saved: a dot on its tab.
• The command is on a line that starts with #.
• The app was stopped with Ctrl+C. Start it again: npm run app 02.
• WRONGTYPE: they tried something by hand with the same key. DEL chat:anna solves it.
-->

---

<!-- _class: practice -->

# Compare your queries

<p class="time">20 minutes</p>

Sit with another pair and look at your files together.

1. Are your commands the same? If not, do both work?
2. What happens if two students both call themselves "anna"?
3. Bruno asks a question that Anna already asked. Is it a problem that he gets the saved answer? When would it be?
4. What should happen to the chat if Redis restarts?

<!--
⏱ 20 min: 10 in groups, 10 together

ANSWERS
1. The keys must be the same, but SET with EX and SET plus EXPIRE both work.
2. They share the same chat and the same limit! That's why real apps use a number that is unique for each user.
3. For "What is Redis?" it's perfect. For "What is my favourite topic?" it would be a disaster: Bruno would get Anna's answer. The app never saves personal answers.
4. Discuss. For a study assistant it's fine to lose it. For the chat with your doctor it isn't.

DO
Ask one pair to explain step 3 on the projector. Choose somebody who had problems and solved them.
-->

---

# Recap

- Redis keeps data in **memory**: very fast, but limited
- Everything starts from the **key**, so choose good names
- **String, list, hash, set, sorted set:** choose by the question
- **EXPIRE** makes a key disappear, and **TTL** tells you when
- **Cache:** look in Redis first, then ask the slow source
- **INCR + EXPIRE:** a limit in two lines

**Next time:** the chat disappears after 30 minutes. What if we want to keep millions of messages, forever?

<!--
⏱ 30 min: 5 recap, 15 quiz, 10 answers

ASK, DON'T TELL
• Give me a structure for a ranking, for tags, for a queue.
• What is a hit? What is a miss?
• TTL says -1. What does it mean?

DO
Share the quiz (the Google Form made from instructor/quizzes/02-redis.yaml). Explain only the questions with many mistakes.

CLOSE
"Commit, push, and stop your codespace."

NEXT TIME
Read the last sentence and leave it open. The answer is Cassandra, the diary.
-->

---

<!-- _class: lead -->

# Extra

Only if you want to know more

<!--
⏱ Optional

Two topics for curious students. They're not in the quiz and not needed for the next modules.
-->

---

# Extra: count millions with almost no memory

How many **different** people visited a website today?

```redis
PFADD visitors:today anna bruno carla   → 1
PFADD visitors:today anna               → 0
PFCOUNT visitors:today                  → 3
```

- A **set** would remember every name: exact, but it grows and grows
- A **HyperLogLog** uses at most **12 KB**, even for billions of people
- The price: the count is not exact. The typical error is **0.81%**

<div class="src">[11]</div>

<!--
⏱ Optional, 5 min

SAY
• How many people were at the concert? "About twenty thousand" is often good enough.
• A set writes down every name. A HyperLogLog only keeps a very small summary, and from that it can guess the total.
• With one million visitors, the answer is usually less than ten thousand wrong.

ASK
"When is 'about' not good enough?" Votes, money, medicines.

PRECISION
You can only ask how many, never who.
-->

---

# Extra: search by meaning in Redis

Redis 8 has a structure for embeddings: the **vector set**.

```text
VADD notes VALUES 2 0.9 0.1 pizza
VADD notes VALUES 2 0.8 0.2 lasagne
VADD notes VALUES 2 0.1 0.9 train

VSIM notes ELE pizza COUNT 2
```

"Which 2 notes are closest to **pizza**?" Pizza itself, then lasagne.

Here each note has only 2 numbers. Real embeddings have hundreds. We'll search by meaning in the MongoDB module.

<div class="src">[2] [12]</div>

<!--
⏱ Optional, 5 min

SAY
• Remember the map with pizza and lasagne near each other? This is the same map, inside Redis.
• Each note has two numbers, its position. VSIM asks: who is close?
• Pizza is the closest to pizza, of course. That's why it comes first.

DO
They can type these lines in the console. It works from Redis 8, the version of our course.

LINK
In the MongoDB module the assistant will use this idea to find the right course notes.
-->

---

<!-- _class: sources -->

# Sources

1. Redis, "What is Redis?: An Overview". [redis.io](https://redis.io/tutorials/what-is-redis)
2. Redis Docs, "Redis data types". [redis.io/docs](https://redis.io/docs/latest/develop/data-types/)
3. P. Sadalage and M. Fowler, *NoSQL Distilled*, chapter 8, "Key-Value Databases", Addison-Wesley, 2012. [martinfowler.com](https://www.martinfowler.com/bliki/NosqlDistilled.html)
4. Redis Docs, "Redis persistence". [redis.io/docs](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/)
5. Redis Docs, "Keys and values". [redis.io/docs](https://redis.io/docs/latest/develop/using-commands/keyspace/)
6. Redis Docs, "INCR", with the counter and rate limiter patterns. [redis.io/docs](https://redis.io/docs/latest/commands/incr/)
7. Redis Docs, "EXPIRE". [redis.io/docs](https://redis.io/docs/latest/commands/expire/)
8. Redis Docs, "Compare data types". [redis.io/docs](https://redis.io/docs/latest/develop/data-types/compare-data-types/)
9. Redis Docs, "Redis cache-aside". [redis.io/docs](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
10. Redis Docs, "Key eviction". [redis.io/docs](https://redis.io/docs/latest/develop/reference/eviction/)
11. Redis Docs, "HyperLogLog". [redis.io/docs](https://redis.io/docs/latest/develop/data-types/probabilistic/hyperloglogs/)
12. Redis Docs, "Redis vector sets". [redis.io/docs](https://redis.io/docs/latest/develop/data-types/vector-sets/)

Web pages checked in December 2026. Diagrams made for this course.

<!--
Leave this slide in the material for the students. You don't need to present it.

IF SOMEBODY WANTS TO GO FURTHER
• "Redis data types" (2) explains each structure with examples.
• The page about INCR (6) shows the limit that we built, with more versions.
-->
