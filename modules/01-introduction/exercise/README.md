# Exercise: from tables to documents

**Goal:** turn rows from several tables into one document.
**Time:** 60 minutes

Check yourself whenever you like:

```bash
npm run check 01
```

Want to see the idea first? Type `npm start` and open the demo **tables to document**. Press `Ctrl+C` in the terminal to stop it.

---

## 1. Run it

This is order **1001** in a relational database:

**orders**

| id | customer | created_at |
|---|---|---|
| 1001 | Anna | 2027-01-15 |

**order_items**

| order_id | name | qty | price |
|---|---|---|---|
| 1001 | Pizza Margherita | 2 | 7.5 |
| 1001 | Cola | 1 | 2.5 |

**addresses**

| order_id | street | city |
|---|---|---|
| 1001 | Via Roma 5 | Cento |

Open [`1-order.json`](1-order.json) and find every value from the tables. Then run the check: step 1 is already green.

> Where did `order_id` go? We don't need it: the items are already **inside** their order.

## 2. Change it

Order **1002** was copied into [`2-order.json`](2-order.json) with **three mistakes**. Compare it with the tables and repair it.

**orders**

| id | customer | created_at |
|---|---|---|
| 1002 | Bruno | 2027-01-16 |

**order_items**

| order_id | name | qty | price |
|---|---|---|---|
| 1002 | Pizza Diavola | 1 | 8.5 |
| 1002 | Water | 3 | 1.5 |

**addresses**

| order_id | street | city |
|---|---|---|
| 1002 | Corso Italia 12 | Ferrara |

## 3. Write it

Now an Instagram post. Write it as **one document** in [`3-post.json`](3-post.json).

**posts**

| id | user | caption | likes |
|---|---|---|---|
| 77 | anna | Sunset in Rimini | 1204 |

**post_tags**

| post_id | tag |
|---|---|
| 77 | sea |
| 77 | summer |

**comments**

| post_id | user | text |
|---|---|---|
| 77 | bruno | Beautiful! |
| 77 | carla | I want to go too |

Use these field names: `id`, `user`, `caption`, `likes`, `tags`, `comments`. Each comment has `user` and `text`.

<details>
<summary>Hint 1: how do I start?</summary>

The simple columns first: `"id": 77, "user": "anna"` and so on. The row in `posts` becomes the main object.
</details>

<details>
<summary>Hint 2: how do I write the tags?</summary>

There are many tags for one post, so use a list: `"tags": ["...", "..."]`
</details>

<details>
<summary>Hint 3: how do I write the comments?</summary>

A list of objects, like `items` in the orders: `"comments": [ { "user": "...", "text": "..." } ]`
</details>

When everything is green, **commit and push** your work.

## 4. Extra (optional)

Open [`4-assistant.yaml`](4-assistant.yaml) and choose a database family for each part of our AI assistant.

---

## Stuck?

`has a typing mistake` almost always means one of these:

- a **comma** missing between two fields, or one too many after the last field
- text without **double quotes**
- a `{` or `[` that was never closed

VS Code draws a red line close to the mistake.
