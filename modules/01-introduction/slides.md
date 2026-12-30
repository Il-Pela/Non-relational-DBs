---
marp: true
theme: course
paginate: true
---

<!-- _class: title -->
<!-- _paginate: false -->

# {{title}}

Introduction
{{teacher}}, {{year}}

<!--
⏱ 2 min

SAY
• Last time we prepared the tools. Today we start with the databases.
• Today is about ideas, not commands. If you understand the ideas, the next modules are easy.

CHECK
"Did everybody push the exercise from last time?" Help the others during the first break.
-->

---

# Today

| | What we do | Time |
|---|---|---|
| 1 | From SQL to NoSQL: why? | 75 min |
| 2 | The four families | 60 min |
| 3 | Designing with aggregates, and an exercise | 95 min |
| 4 | Data on many servers | 45 min |
| 5 | When copies disagree | 45 min |
| 6 | Databases and AI, recap and quiz | 40 min |

<!--
⏱ 2 min

SAY
• Six short parts. Every part has something to do, not only to listen to.
• The exercise is in part 3 and it's the most important moment.

TIP
Six hours fit well in two lessons: parts 1 to 3, then parts 4 to 6. Breaks are not in the table.
-->

---

<!-- _class: practice -->

# How would you design Instagram?

<p class="time">Groups of three: 15 minutes</p>

You know tables and SQL. Draw the tables for:

- users and followers
- photos with a caption and tags
- likes and comments

Then answer: **what happens with 1 billion users?**

<!--
⏱ 18 min: 15 in groups, 3 together

DO
Give each group a sheet of paper. Walk around, but don't correct anything.

THEY WILL PROBABLY DRAW
users, photos, likes, comments, tags, and a table for the followers that points twice to users.

ASK AT THE END
• Which query runs most often? Showing the photos of the people I follow.
• How many tables does it read?
• And with 1 billion users? Don't answer: "Keep this question, we come back to it."

IMPORTANT
Keep the drawings. You need them in the exercise and at the end.
-->

---

# The project of this course

You will complete the data part of an **AI study assistant**: a chat that answers questions about your course notes.

![w:1040](images/assistant.svg)

The app is ready. You write the **queries** that make it remember.

<!--
⏱ 4 min

SAY
• This is the thread of the whole course: a chat that answers questions about your notes.
• It has to remember four very different things. Read the four boxes aloud.
• The app is ready. Without your queries, though, it remembers nothing.

ASK
"Would you put all four in the same kind of table?" Listen, but don't give the answer. The same picture comes back at the end with the databases filled in.
-->

---

<!-- _class: lead -->

# From SQL to NoSQL

<!--
⏱ 1 min

SAY
"We start from what you know: SQL. And from the moment when it's not enough."

This part ends about 75 minutes after the start.
-->

---

# What you already know

![w:1080](images/er.svg)

Data is split into **tables**, connected by **keys**, and put back together with **joins**.

<!--
⏱ 4 min

ASK, DON'T TELL
• What is a primary key? It identifies one row.
• What is a foreign key? It points to a row in another table.
• Why don't we write the customer's city in every order? To have it in one place only.

SAY
"Splitting is good: no copies, no contradictions. Remember this, because today we'll break the rule on purpose."
-->

---

# Relational databases are great

<div class="cards">
<div>

## They remember

Data stays safe when the program stops.

</div>
<div>

## They handle many users

Transactions keep people from breaking each other's work.

</div>
<div>

## They can be shared

Many applications can use the same data.

</div>
<div>

## They speak one language

Learn SQL once, use it almost everywhere.

</div>
</div>

<br>

They are still the right choice for a lot of projects.

<div class="src">[1]</div>

<!--
⏱ 3 min

SAY
• This is not a course against SQL. Four things that relational databases do very well.
• If you don't know what to choose for a new project, a relational database is a very good first choice.

EXAMPLE FOR TRANSACTIONS
A bank transfer: the money leaves one account and arrives in the other. Both, or nothing.

NEXT
"So why did somebody invent something else? Let's look at a query."
-->

---

<!-- _class: practice -->

# Read one order

<p class="time">10 minutes</p>

```sql
SELECT c.name, p.name, i.quantity
FROM customers c
JOIN orders o      ON o.customer_id = c.id
JOIN order_items i ON i.order_id = o.id
JOIN products p    ON p.id = i.product_id
WHERE o.id = 1001;
```

- How many tables do we read to show **one** order?
- What if we also want the shipping address and the payment?

<!--
⏱ 10 min: 5 to read, 5 together

DO
Let them read the query in silence, then ask one student to explain it line by line.

ANSWERS
• Four tables: customers, orders, order_items, products.
• With the address and the payment, five or six.

SAY
"Joins are not bad. But look: one thing on the screen, and the database has to collect pieces from everywhere, every time."
-->

---

# Problem 1: the shape is different

On the screen and in the program, an order is **one thing**. In the database, it's **many rows in many tables**.

Imagine taking your wardrobe apart every evening and rebuilding it every morning.

This difference has a name: **impedance mismatch**.

<div class="src">[1] [2]</div>

<!--
⏱ 5 min

SAY
• For you an order is one thing. For the database it's many small pieces.
• The wardrobe: every evening you take it apart and put the pieces on different shelves. Every morning you rebuild it. It works, but it's a lot of work.
• Impedance mismatch is a difficult name for a simple idea: two different shapes. The word comes from electronics.

DON'T GO DEEPER
The idea and the name are enough here.
-->

---

# Problem 2: too much data for one machine

![w:940](images/scale.svg)

- **Scale up:** simple, but expensive, and there is a maximum
- **Scale out:** cheaper machines and no fixed maximum, but the data must be **divided**

Joins and transactions get harder when the data is on many machines.

<div class="src">[3]</div>

<!--
⏱ 5 min

SAY
• Scale up: you have a van and too many parcels, so you buy a truck. At some point there's no bigger truck.
• Scale out: you buy ten more vans. No limit, but now somebody has to decide which parcel goes in which van.
• That "somebody has to decide" is the difficult part. We'll see it in part 4.

ASK
"Which one is easier for the programmer?" Scale up: nothing changes in the program.

PRECISION
Relational databases can work on many machines too, but it takes more effort.
-->

---

# Two companies tried something new

| Year | What happened |
|---|---|
| **2006** | Google describes **Bigtable**, for huge amounts of data |
| **2007** | Amazon describes **Dynamo**, for a shop that never closes |
| **2009** | A meetup about these new databases needs a name: **NoSQL** |

Many of today's databases took ideas from the first two. You'll meet one of them: **Cassandra**.

<div class="src">[4] [5] [6]</div>

<!--
⏱ 3 min

SAY
• Google had to store the web. Amazon had to keep the shopping cart working, always.
• They built their own databases and then published how they did it. Others copied the ideas.
• The name NoSQL was born almost by accident, as the name of a meetup.

LINK
Cassandra took ideas from both. We'll see it in module 3.

DON'T
No need to learn the dates. The order is enough: first the problem, then the solutions, then the name.
-->

---

# So what does NoSQL mean?

There is no official definition. These databases usually:

- don't use the **relational model**
- run well on **many machines**
- don't ask for a **fixed schema** first
- are often **open source**

Think of it as "**not** the relational way", not as "never use SQL".

<div class="src">[2] [6]</div>

<!--
⏱ 4 min

SAY
• Four characteristics, but not every NoSQL database has all of them. Neo4j, for example, usually runs well on one machine.
• You'll often read "Not Only SQL". It's a nice way to say that the two can live together.

ASK
"Which of these four surprises you?" Usually it's the missing schema. We talk about it in part 3.

PRECISION
On open source: some licences have changed over the years, so always check before using a database at work.
-->

---

# One app, more than one database

Your kitchen has a fridge, a freezer and a cupboard. You choose by **what you store** and **how you use it**.

Applications do the same. It's called **polyglot persistence**.

There is a price: every extra database is one more thing to learn, run and keep safe.

<div class="src">[7]</div>

<!--
⏱ 4 min

SAY
• Nobody puts ice cream in the cupboard. You choose the place by how you use the food.
• Polyglot means "speaks many languages".
• But ten fridges are not better than one: every database must be installed, updated and backed up.

EXAMPLE
An online shop: orders and payments in SQL, carts in Redis, the product catalogue in MongoDB.

NEXT
"Let's see if I convinced you."
-->

---

<!-- _class: practice -->

# True or false?

<p class="time">Stand up if it's true: 10 minutes</p>

1. NoSQL databases will replace relational databases.
2. An app can use two different databases.
3. Buying a bigger server always solves the problem.
4. A bank should always avoid relational databases.
5. A NoSQL database still needs some design.

<!--
⏱ 10 min

DO
Read one sentence at a time. They stand up if it's true. Ask one person standing and one sitting to explain why.

ANSWERS
1. False. They live side by side.
2. True. The kitchen.
3. False. There's a maximum, and the price grows fast.
4. False. Transactions are exactly what a bank needs.
5. True. It's the topic of part 3.

NEXT
Good moment for a break.
-->

---

<!-- _class: lead -->

# The four families

<!--
⏱ 1 min

SAY
"There are hundreds of NoSQL databases, but almost all of them belong to four families. Learn four ideas and you can find your way."

Part 2 takes one hour.
-->

---

# Four ways to organise data

<div class="cards">
<div>

## Key-value

A cloakroom: show your ticket, get your coat.
**Redis**

</div>
<div>

## Document

A folder with everything about one thing.
**MongoDB**

</div>
<div>

## Column-family

A diary for each person, always in order.
**Cassandra**

</div>
<div>

## Graph

A map of who is connected to whom.
**Neo4j**

</div>
</div>

<div class="src">[2]</div>

<!--
⏱ 6 min

SAY
Tell the four images, one by one:
• Cloakroom: I have a ticket, I get my coat. I can't ask for "all the red coats".
• Folder: everything about one person or product in one place.
• Diary: one for each person, page after page, in order.
• Map: the roads matter as much as the cities.

TIP
Use these four images for the whole course. When a student is lost, go back to the image.

NEXT
"Now one at a time, with a small example."
-->

---

# Key-value: one key, one value

| Key | Value |
|---|---|
| `session:anna` | `logged in` |
| `cart:anna` | `2 pizzas, 1 cola` |
| `likes:photo:77` | `1204` |

- **Very fast** if you know the key
- **Weak** when you want to search inside the values

**Good for:** sessions, carts, counters, temporary data

<div class="src">[2]</div>

<!--
⏱ 7 min

SAY
• It's a table with only two columns. The simplest database in the world.
• The key is a name that you invent. A good habit is to separate the parts with a colon: cart, then anna.
• It's very fast because it never searches: it goes straight to the key.

ASK
"How do I find all the carts with a pizza?" You can't, not easily: you'd have to open every cart.

IF SOMEBODY OBJECTS
Redis can also search inside values, with an extra feature. We'll see it in the Redis module.
-->

---

# Document: everything in one place

```json
{
  "id": 77,
  "user": "anna",
  "caption": "Sunset in Rimini",
  "tags": ["sea", "summer"]
}
```

- The database **can see inside**: you can search by tag or by user
- Documents in the same group can have **different fields**

**Good for:** products, articles, posts, profiles

<div class="src">[2] [8]</div>

<!--
⏱ 8 min

SAY
• Read it aloud: it almost explains itself. This format is called JSON.
• The tags are inside the post. In SQL you would need another table.
• The difference from key-value: here the database can look inside, so I can ask for all the posts with the tag "sea".

ASK
"Another post has a video, not a photo. Is it a problem?" No, it can have different fields.

DON'T EXPLAIN YET
Brackets and commas come in part 3.
-->

---

# Column-family: rows grouped and sorted

| User | Time | Event |
|---|---|---|
| **anna** | 10:01 | login |
| **anna** | 10:02 | view photo 77 |
| **bruno** | 10:03 | login |

- Rows of the same user **stay together**, in order
- Built to **write a lot**, on many machines
- You design the table **starting from the query**

**Good for:** event logs, sensors, chat history

<div class="src">[2]</div>

<!--
⏱ 9 min

SAY
• It looks like a SQL table, and that's the trap. The difference is where the rows live.
• All of Anna's rows are stored together and already sorted, like pages of a diary.
• So "the last events of Anna" is very fast. "Everybody who logged in at 10:01" is slow.
• In SQL first you design the tables, then you write any query. Here you start from the query.

ASK
"Which question is this table made for?" What did this user do, in order of time.

THIS IS THE HARDEST FAMILY
Don't worry if they aren't sure. We have a whole module on it.
-->

---

# Graph: the connections matter most

![w:860](images/graph.svg)

"Which clubs do the people I follow belong to?" Just follow the arrows.

**Good for:** social networks, recommendations, routes, fraud

<div class="src">[2]</div>

<!--
⏱ 8 min

SAY
• Follow the arrows with your finger: Anna, Bruno, Pizza Club. You have just run a graph query.
• Circles are things, arrows are relationships. The arrows have a name and a direction.

ASK
"How would you do 'friends of friends of friends' in SQL?" One more join for every step.

LINK
Look at your Instagram drawing: which part looks like this? The followers.
-->

---

<!-- _class: practice -->

# Which family would you choose?

<p class="time">Groups of three: 15 minutes</p>

| | Data | Main question |
|---|---|---|
| A | Login sessions | Is this user logged in? |
| B | Products, all with different details | Show me this product |
| C | A temperature every second, 1000 sensors | Show me the last hour of sensor 12 |
| D | Friends of friends | Who could I know? |
| E | Bank transfers | Move money safely |

<!--
⏱ 21 min: 15 in groups, 6 together

DO
For each letter one group answers and the others can challenge it. Always ask "why?".

ANSWERS
A. Key-value: I have the session id, I want the answer, fast.
B. Document: every product has different details.
C. Column-family: many writes, grouped by sensor, in order of time.
D. Graph: friends of friends.
E. Relational! It's a trap on purpose: NoSQL is not always the answer.

ACCEPT OTHER ANSWERS
If the reason is good, the answer is good. B in a relational database can work too.
-->

---

<!-- _class: lead -->

# Designing with aggregates

<!--
⏱ 1 min

SAY
"In SQL you learned to split. Now we learn to keep together."

Part 3 takes about 95 minutes, 60 of them for the exercise.
-->

---

# Keep together what you use together

When a pizza arrives, you get **one box**: pizza, receipt, address label. Nobody delivers the cheese separately.

An **aggregate** is a group of data that you **read and save as one unit**.

Key-value, document and column-family databases all work this way. Graph databases don't.

<div class="src">[2] [9]</div>

<!--
⏱ 5 min

SAY
• Imagine ordering a pizza and receiving five parcels: dough, tomato, mozzarella, the receipt, the address. That's what we do with tables.
• Aggregate is the technical word for the box. You open it and everything is there.
• How do you choose what goes in the box? What you always use together.

ASK
"In Instagram, what goes in the box of a post?" Caption, tags, perhaps the comments.

PRECISION
In graph databases the pieces stay small and separate, because the links are what matters.
-->

---

# The same order, two ways

<div class="cols">
<div>

## Tables

| orders: id | customer |
|---|---|
| 1001 | Anna |

| items: order_id | name | qty |
|---|---|---|
| 1001 | Pizza | 2 |
| 1001 | Cola | 1 |

| addresses: order_id | street | city |
|---|---|---|
| 1001 | Via Roma 5 | Cento |

</div>
<div>

## One document

```json
{
  "id": 1001,
  "customer": "Anna",
  "items": [
    { "name": "Pizza", "qty": 2 },
    { "name": "Cola", "qty": 1 }
  ],
  "address": {
    "street": "Via Roma 5",
    "city": "Cento"
  }
}
```

</div>
</div>

<!--
⏱ 5 min

DO
Put one finger on "Cola" on the left and one on the right. Do the same with "Cento".

SAY
• Same data, two shapes. Nothing is missing.
• On the left the number 1001 appears four times. On the right only once.

ASK
"Why is 1001 repeated on the left?" It's the thread that holds the pieces together. On the right we don't need it.
-->

---

# JSON in one minute

| You write | It means |
|---|---|
| `{ }` | An **object**: one thing with named fields |
| `[ ]` | A **list** of things |
| `"name": "Anna"` | A field and its value |
| `"Anna"` | Text needs **double quotes** |
| `2`, `true` | Numbers and true/false don't |

Put a **comma between** items, and none after the last one.

<!--
⏱ 5 min

SAY
• Two brackets, that's all. Curly brackets for one thing, square brackets for a list.
• Names and texts always go in double quotes. Numbers don't.

DO
Write a small wrong example on the board and let them find the mistakes:
{ name: "Anna" "age": 20, }
Three mistakes: quotes missing around name, a comma missing after Anna, a comma too many at the end.

WATCH OUT
Commas are the number one problem in the exercise. Spend an extra minute here.
-->

---

<!-- _class: practice -->

# See the tables become a document

<p class="time">10 minutes</p>

<a class="demo" href="demos/tables-to-document.html" target="_blank">Open the demo: tables to document</a>

1. Move the mouse over a row. Where did it go in the document?
2. Which columns disappear? Why don't we need them anymore?
3. Add one more pizza topping. What changes in each version?

<!--
⏱ 10 min: 7 for the students, 3 together

DO
Show how to move the mouse on one value, then let them explore.

ANSWERS
2. The columns with the ids that connect the tables (order_id, item_id). The data is already inside, so there's nothing to connect.
3. In the tables, a new row in another table. In the document, one more word in the list.

IF THE LINK DOESN'T OPEN
Type npm start in the codespace, or open the file in modules/01-introduction/demos.
-->

---

# Nothing is free

| Question | Order document | Tables |
|---|---|---|
| Show me order 1001 | **Easy:** one read | Several joins |
| How many colas did we sell? | Look inside **every** order | **Easy:** one query |
| Anna moves house | Maybe change **many** documents | Change **one** row |

So ask first: **which question will I ask most often?**

<div class="src">[9]</div>

<!--
⏱ 5 min

SAY
• After the demo the document looks perfect. It isn't.
• Look at the second line: to count the colas we have to open every single box.
• Third line: the address is written inside every order. Is that bad? For old orders maybe not: that pizza really went to the old address!

ASK
"Which question does a pizzeria ask most often?" Show me this order. So the document is a good choice here.

KEY SENTENCE
First the question, then the shape of the data.
-->

---

# "No schema" doesn't mean "no rules"

```json
{ "name": "Anna",  "city": "Cento" }
{ "name": "Bruno", "town": "Ferrara" }
{ "name": "Carla", "city": 44042 }
```

The database can accept all three. Then your program looks for `city`...

The rules still exist: now they live **in your code**. Decide the fields together and write them down.

<div class="src">[2]</div>

<!--
⏱ 4 min

ASK FIRST
"Find the problem in these three lines." Give them a minute.

ANSWERS
• Bruno has town and not city.
• Carla's city is a number, a postal code.

SAY
• The database accepts everything without complaining. The problem arrives later, when we look for everybody in Ferrara and Bruno is missing.
• No schema means more freedom and more responsibility.

IF ASKED
MongoDB can also check some rules for you. We'll mention it in its module.
-->

---

<!-- _class: practice -->

# Exercise: from tables to documents

<p class="time">60 minutes</p>

Open `modules/01-introduction/exercise/README.md`

1. **Run it:** look at a finished order and check it
2. **Change it:** repair a document with mistakes
3. **Write it:** turn an Instagram post into a document

```bash
npm run check 01
```

When it's all green: **commit and push**.

<!--
⏱ 60 min: 5 to explain, 45 to work, 10 to compare

SAY
• No database today, only the shape of the data. It's the most important skill of the course.
• Step 3 is the same Instagram from this morning. Now you know another way to draw it.

DO WHILE THEY WORK
• After 15 minutes everybody should be on step 2.
• "Has a typing mistake" almost always means a comma or a quote. VS Code draws a red line close to it.
• If a student is stuck on the comments, point to the items in order 1001: same shape.

STEP 2, THE THREE MISTAKES
The city (Ferrara), the number of pizzas (1), the missing water (3 at 1.5).

AT THE END
Compare two solutions on the projector. Ask: "What if the post has a million comments?" Then perhaps they shouldn't all be inside.

SOLUTIONS
instructor/solutions/01-introduction
-->

---

<!-- _class: lead -->

# Data on many servers

<!--
⏱ 1 min

SAY
"This morning we asked: what happens with 1 billion users? Now we answer."

Part 4 takes 45 minutes. If you split the module in two lessons, this is where the second one starts: spend 5 minutes on the four families first.
-->

---

# Start with one server

It's the **simplest** choice, so keep it as long as it works.

You need more servers when:

- there is **too much data** for one machine
- there are **too many users** at the same time
- the app must keep working **if a machine breaks**

There are two basic tools: **divide** the data or **copy** the data.

<div class="src">[2]</div>

<!--
⏱ 4 min

SAY
• One server is not a mistake. Most projects never need more.
• Three different reasons to grow: space, speed, safety.
• Only two tools: divide or copy. Everything else is a combination.

ASK
"Which tool helps if a machine breaks?" Copy. If I only divide, I lose a piece.
-->

---

# Sharding: divide the data

![w:960](images/sharding.svg)

- **Plus:** more space, and the work is shared
- **Minus:** if server 2 stops, users I to Q can't log in

<div class="src">[2] [3]</div>

<!--
⏱ 6 min

SAY
• Think of an encyclopedia in volumes: A to H, I to Q, R to Z. Each volume is on a different shelf.
• Everybody works on a smaller piece, so it's faster.
• If one volume burns, that part is gone.

ASK
• "Where is Luca?" Server 2.
• "What if almost every user has a name with A?" Server 1 does all the work. Choosing how to divide is important, and we'll see it again with Cassandra.
-->

---

# Replication: copy the data

![w:1090](images/leader-follower.svg)

- **Plus:** many servers can answer reads, and a copy survives if one breaks
- **Minus:** a copy can be a little **late**, and all writes go to the leader

<div class="src">[2]</div>

<!--
⏱ 7 min

SAY
• Now every shelf has the complete encyclopedia.
• Only the leader can write. The others copy from it, like students copying from the board.
• The copy arrives a moment later. In that moment a follower still has the old version.

ASK
"If the leader breaks, what can we still do?" Read. To write, a follower must first become the new leader.

WORDS
Older books, and my old slides too, say master and slave. Today we say leader and follower, or primary and secondary. MongoDB says primary and secondary.
-->

---

# Replication without a leader

![w:940](images/peer.svg)

- **Plus:** no single server is essential, even for writes
- **Minus:** two people can change the same thing in two places

Cassandra works this way.

<div class="src">[2]</div>

<!--
⏱ 5 min

SAY
• Here nobody is the boss: every server can read and write.
• Great, because no server is essential.
• The price: Anna changes the photo on server 1 while Bruno changes it on server 3. Who's right?

ASK
"How would you decide?" Often the last one wins, using the time of the change. It's simple, but the other change is lost.

NEXT
"In real life we mix the two ideas."
-->

---

# In real life: both

![w:1040](images/both.svg)

Divide the data for **size**, copy it for **safety**.

<div class="src">[2] [3]</div>

<!--
⏱ 4 min

SAY
• Follow the blue piece, A to H. It lives on server 1 and there's a copy on server 2.
• No server has everything, and no piece lives in one place only.

ASK
"If server 1 breaks, where is A to H?" On server 2. And R to Z? On server 3.

NEXT
"Don't trust me: break the servers yourselves."
-->

---

<!-- _class: practice -->

# Break the servers

<p class="time">15 minutes</p>

<a class="demo" href="demos/sharding-replication.html" target="_blank">Open the demo: sharding and replication</a>

For each design, switch off **one** server, then **two**.

| Design | One server off | Two servers off |
|---|---|---|
| Sharding | ? | ? |
| Replication | ? | ? |
| Both | ? | ? |

<!--
⏱ 18 min: 3 to predict, 12 for the demo, 3 together

DO
First ask them to write their predictions in the table. Then open the demo.

ANSWERS (users who can still log in, out of 12)
• Sharding: 8, then 4
• Replication: 12, then 12
• Both: 12, then 8

ASK
"Replication wins every time. So why not use only that?" Because every server must hold everything. Look at the number of users stored: 12 on each server, against 8 or 4.

NEXT
"Copies are great, but sometimes they disagree."
-->

---

<!-- _class: lead -->

# When copies disagree

<!--
⏱ 1 min

SAY
"If you have two watches and they show different times, which one is right? That's our problem now."

Part 5 takes 45 minutes.
-->

---

# Two people, one seat

There's **one** ticket left. Anna and Bruno press "Buy" at the same moment.

<div class="cards">
<div>

## Prevent it

Lock the seat while Anna pays. Bruno waits.
*Safe, but slower.*

</div>
<div>

## Detect it

Let both try. Before saving, check that the seat is still free. One gets an error.
*Fast, but someone must retry.*

</div>
</div>

<br>

The first is called **pessimistic**, the second **optimistic**.

<div class="src">[2]</div>

<!--
⏱ 4 min

DO
Act it out: two students reach for the same pen.

SAY
• Prevent: the seat is locked while Anna pays, like a toilet door. Safe, but Bruno waits even if Anna changes her mind.
• Detect: everybody can try, and we check at the end. One gets "Sorry, the seat is gone".
• Pessimistic expects trouble. Optimistic hopes for the best and checks.

ASK
"When you buy concert tickets online, which one do you see?" The countdown, "you have 10 minutes to pay", is a lock.

MORE
Version stamps, in the extra slides, show how to detect the conflict.
-->

---

# "Eventually" the same

You like a photo. You see **1205** likes and your friend still sees **1204**. A moment later, you both see 1205.

This is **eventual consistency**: copies can differ for a short time, then they agree.

**Strong consistency** means everybody always sees the latest value. It usually costs some speed.

<div class="src">[2]</div>

<!--
⏱ 5 min

SAY
• It happens to you every day: you see a new like on the phone and not yet on the computer.
• Eventually is a false friend for Italians. It doesn't mean "eventualmente", maybe. It means "alla fine", in the end, for sure.
• Strong consistency: everybody sees the same value, always. To be sure, the servers must talk to each other first, and that takes time.

ASK
"Is it a problem if the number of likes is wrong for two seconds?" No. "And your bank balance?"
-->

---

# What if the connection breaks?

![w:800](images/cap.svg)

Milan can't ask Bologna for the latest value. It must choose:

- **Consistency:** "Sorry, try again later"
- **Availability:** "Here's the last value I know", maybe old

This choice is the heart of the **CAP theorem**.

<div class="src">[10]</div>

<!--
⏱ 6 min

DO
Act it out: two students are Bologna and Milan. Put your hand between them: they can't talk. Then ask Milan: "How many tickets are left?"

SAY
• Milan has only two honest options: "I don't know, try later", or "The last time I knew, it was this number".
• The first is consistency, the second is availability. During the problem you can't have both.
• When the connection comes back, the choice disappears.

PRECISION
You'll often read "pick two out of three". It's a simplification that Brewer himself criticises: networks break whether you like it or not, so the real choice is C or A, only while there is a problem.

LINK
MongoDB prefers consistency, Cassandra prefers availability by default.
-->

---

<!-- _class: practice -->

# Wrong answer or no answer?

<p class="time">Raise your left hand for "old data is fine", right for "better an error": 10 minutes</p>

1. The number of likes on a photo
2. The balance of your bank account
3. The last seat on a flight
4. The profile picture of a friend
5. The products in your shopping cart

<!--
⏱ 10 min

DO
Read one case, count to three, then everybody raises a hand at the same time. Ask two people with different answers to explain.

ANSWERS
1. Old data is fine.
2. Better an error.
3. Better an error. Although some airlines sell more seats than they have, on purpose!
4. Old data is fine.
5. Amazon chose old data: better an extra item in the cart than a lost sale.

KEY MESSAGE
It's not a technical question. The business decides, and we build it.
-->

---

# Ask enough copies

![w:980](images/quorum.svg)

You don't need to ask everybody, only **enough** servers. This is a **quorum**.

If **write + read > copies**, you always meet the newest value. Here: 3 + 3 > 5.

<div class="src">[2] [5]</div>

<!--
⏱ 4 min

SAY
• Five friends share a secret. I tell it to three of them. You ask any three. At least one of your three knows it.
• Try to choose three that don't know it: impossible, only two don't.
• When the answers are different, the one with the newest version wins.
• Quorum comes from meetings: the minimum number of people needed to decide.

DO
Point at the yellow server: it's in both groups. That's the whole trick.

IN BOOKS
The same rule is written W + R > N.
-->

---

<!-- _class: practice -->

# Play with the quorum

<p class="time">15 minutes</p>

<a class="demo" href="demos/quorum.html" target="_blank">Open the demo: quorum</a>

1. Use 3 copies, write to 1, read from 1. Press **Write**, then **Read 100 times**. How many answers are old?
2. Change the numbers until you **never** get an old answer.
3. Now switch off one server. Does it still work?

<!--
⏱ 15 min: 12 for the students, 3 together

ANSWERS
1. About two out of three are old, around 67. The number changes every time because the server is chosen at random.
2. With 3 copies: 2 and 2, or 3 and 1, or 1 and 3, and more. The sum must be more than 3.
3. With 2 and 2 it still works. With "write to 3" the writes fail, because one server is missing.

ASK
"Why does everybody like 2 and 2?" Never an old answer, and one server can break.

EXTRA FOR FAST STUDENTS
Try with 5 copies. How many servers can break with 3 and 3? Two.
-->

---

<!-- _class: lead -->

# Databases and AI

<!--
⏱ 1 min

SAY
"Last part. What do all these databases have to do with artificial intelligence?"

Part 6 takes 40 minutes, quiz included.
-->

---

# Computers compare numbers, not meanings

An AI model can turn a text into a **list of numbers**, called an **embedding**. Similar meanings get similar numbers.

![w:800](images/embeddings.svg)

So "close on the map" means "similar in meaning".

<div class="src">[11]</div>

<!--
⏱ 5 min

SAY
• For a computer "dog" and "puppy" are just different letters. SQL can't know that they're similar.
• An AI model gives every text a position, like coordinates on a map.
• Pizza is near lasagne, far from the train.

ASK
"Where would you put 'cake'? And 'car'?" Let them point at the screen.

BE HONEST
I placed these points by hand and there are only two numbers. Real embeddings have hundreds or thousands of numbers, and nobody can draw them.
-->

---

<!-- _class: practice -->

# Search by meaning

<p class="time">10 minutes</p>

<a class="demo" href="demos/embeddings.html" target="_blank">Open the demo: search by meaning</a>

1. Choose a question and look at the three closest notes.
2. Do the question and the notes share the **same words**?
3. What would `WHERE text LIKE '%...%'` find?

This is called **vector search**. It's how our assistant finds the right notes.

<!--
⏱ 10 min

DO
Do the first question together, then let them try the others.

ANSWERS
2. Almost never.
3. Nothing. The word in the question isn't in the notes.

SAY
• This is what happens when you ask a chatbot about your documents: first it looks for the closest pieces of text, then it writes an answer with them.
• The technical name is RAG, retrieval-augmented generation. You don't need to remember it today.

IF ASKED
Closest doesn't always mean right. That's one reason why chatbots can give wrong answers.
-->

---

# Our assistant, with its databases

![w:1070](images/assistant-answer.svg)

One module for each. At the end, the assistant remembers everything.

<!--
⏱ 4 min

DO
Before you say anything: "This morning I asked if you'd put all four in the same table. And now?"

SAY
• This conversation, short and fast: Redis.
• All the past chats, millions in order of time: Cassandra.
• Notes with different shapes: MongoDB.
• What to study before what: Neo4j.

ASK
Take back the Instagram drawings. "Which part would you move out of the tables now, and why?" Followers to a graph, posts to documents, likes to a counter.

PRECISION
A small real app would use fewer databases. We use four to learn them all.
-->

---

# Recap

- NoSQL is **another tool**, not a replacement for SQL
- There are **four families**: key-value, document, column-family, graph
- **Aggregate:** keep together what you use together
- **Sharding** divides the data, **replication** copies it
- Copies can disagree, so you choose between **always right** and **always available**

**The first question is always: how will I use this data?**

<!--
⏱ 20 min: 5 recap, 15 quiz and answers

ASK, DON'T TELL
• Tell me the four families, with their images. Cloakroom, folder, diary, map.
• What's the difference between sharding and replication?
• When is an old answer fine?

DO
Share the quiz (the Google Form made from instructor/quizzes/01-introduction.yaml). Explain only the questions with many mistakes.

CLOSE
• "Commit, push, and stop your codespace."
• Next time: Redis, the cloakroom. The assistant learns to remember the conversation.
-->

---

<!-- _class: lead -->

# Extra

Only if you want to know more

<!--
⏱ Optional

Three separate topics. Use them only if there is time or somebody asks. None of them is needed for the next modules or for the quiz.
-->

---

# Extra: version stamps

How do we detect that somebody changed the data before us?

1. Anna and Bruno both read `{ "seat": 12, "free": true, "version": 5 }`
2. Anna saves: "**only if version is still 5**". It works, and the version becomes 6
3. Bruno saves with the same condition. The version is 6, so it **fails**
4. Bruno reads again and sees that the seat is taken

This is the "detect it" approach from before.

<div class="src">[1] [2]</div>

<!--
⏱ Optional, 5 min

SAY
• It's the "detect it" idea from the two people with one seat, step by step.
• Bruno doesn't lock anything. He only says: "Save, but only if nobody touched it after I read it."
• The version is a simple counter that grows with every change.

ASK
"What should the website show to Bruno?" The seat has just been taken, please choose another one.
-->

---

# Extra: MapReduce

How do you count words in a million files on 100 machines?

1. **Map:** each machine counts the words in its own files
2. **Shuffle:** all the counts for the same word go to the same machine
3. **Reduce:** that machine adds them up

Move the **work** to the data, not the data to the work.

You'll rarely write it by hand today, but the idea lives inside many big-data tools.

<div class="src">[12]</div>

<!--
⏱ Optional, 5 min

SAY
• Counting the votes of an election: every polling station counts its own, then the totals are added. Nobody moves all the paper to Rome.
• Map is the count in each station, reduce is the final sum. Shuffle puts together all the partial counts for the same party.

EXAMPLE FOR THE BOARD
Machine 1 has "cat dog cat": cat 2, dog 1. Machine 2 has "dog": dog 1. Together: cat 2, dog 2.
-->

---

# Extra: views

A **view** is a saved query. A **materialized view** also saves the **result**, so reading it is faster but it can be out of date.

Some NoSQL databases have them too. MongoDB has both:

- **standard views**, calculated every time you read them
- **on-demand materialized views**, stored on disk and refreshed when you ask

<div class="src">[13]</div>

<!--
⏱ Optional, 4 min

SAY
• A view is a recipe: you cook it again every time. A materialized view is a dish already cooked in the fridge: ready at once, but it can get old.
• It's another example of today's choice: fast, or always up to date.

CORRECTION
My slides from last year said that NoSQL databases don't have views. Some do, and MongoDB is one of them.
-->

---

<!-- _class: sources -->

# Sources (1)

1. P. Sadalage and M. Fowler, *NoSQL Distilled*, Addison-Wesley, 2012. [martinfowler.com](https://www.martinfowler.com/bliki/NosqlDistilled.html)
2. P. Sadalage and M. Fowler, "Key Points from NoSQL Distilled", 2012. [martinfowler.com](https://www.martinfowler.com/articles/nosqlKeyPoints.html)
3. MongoDB Manual, "Sharding". [mongodb.com/docs](https://www.mongodb.com/docs/manual/sharding/)
4. F. Chang et al., "Bigtable: A Distributed Storage System for Structured Data", OSDI 2006. [research.google](https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/)
5. G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007. [PDF](https://www.cs.purdue.edu/homes/bb/cs590/papers/amazon-dynamo-sosp2007.pdf)
6. M. Fowler, "NosqlDefinition", 2012. [martinfowler.com](https://www.martinfowler.com/bliki/NosqlDefinition.html)
7. M. Fowler, "PolyglotPersistence", 2011. [martinfowler.com](https://www.martinfowler.com/bliki/PolyglotPersistence.html)

<!--
Leave the sources in the material for the students. You don't need to present them.

IF SOMEBODY WANTS TO GO FURTHER
• Easiest: "Key Points from NoSQL Distilled" (2), a short summary of the book.
• The book itself (1) is short and clear, and today's lesson follows its first chapters.
• The Dynamo and Bigtable papers (4 and 5) are for the very curious.
-->

---

<!-- _class: sources -->

# Sources (2)

8. MongoDB Manual, "Data Modeling". [mongodb.com/docs](https://www.mongodb.com/docs/manual/data-modeling/)
9. M. Fowler, "AggregateOrientedDatabase", 2012. [martinfowler.com](https://www.martinfowler.com/bliki/AggregateOrientedDatabase.html)
10. E. Brewer, "CAP Twelve Years Later: How the 'Rules' Have Changed", 2012. [infoq.com](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed)
11. Google, Machine Learning Crash Course, "Embeddings". [developers.google.com](https://developers.google.com/machine-learning/crash-course/embeddings)
12. J. Dean and S. Ghemawat, "MapReduce: Simplified Data Processing on Large Clusters", OSDI 2004, pp. 137–150.
13. MongoDB Manual, "Views" and "On-Demand Materialized Views". [mongodb.com/docs](https://www.mongodb.com/docs/manual/core/views/)

Web pages checked in December 2026. Diagrams made for this course.

<!--
IF SOMEBODY ASKS ABOUT AI
The Google course on embeddings (11) is free and has interactive examples.
-->
