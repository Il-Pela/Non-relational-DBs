# Exercise: give the assistant a memory

**Goal:** write the Redis commands that an AI study assistant needs.
**Time:** 100 minutes

The app is ready. You only work in the folder [`queries`](queries): each file holds one or two Redis commands.

| Command | What it does |
|---|---|
| `npm run app 02` | Start the assistant (press `Ctrl+C` to stop it) |
| `npm run check 02` | Check your queries |
| `npm run cli redis` | Try commands by hand (type `exit` to leave) |

**Tip:** press **+** in the terminal panel to open a second terminal. Keep the app in one and use the other for the checks.

Want to see the finished result first? Type `npm start` and open the demo **assistant**.

---

## How a query file works

```
# Lines with # are notes for you.
RPUSH chat:{user} {message}
```

The app puts the real values in place of `{user}` and `{message}`. Each file tells you which ones you can use. When you save a file, the app uses it at once: no need to restart.

---

## 1. Run it

1. Start the app with `npm run app 02` and open it in the browser.
2. Ask: **What is a primary key?**
3. Look at the panel **What Redis was asked**. Can you find your message?
4. Open [`1-save-message.redis`](queries/1-save-message.redis). It's the line you saw in the panel.

Now look at your chat by hand. In the second terminal type `npm run cli redis`, then quickly, because it disappears after 10 seconds:

```
LRANGE chat:anna 0 -1
```

## 2. Change it

**The AI gets too much.** AI models are paid by the amount of text they read, so we send only the end of the chat.

- [`2-read-chat.redis`](queries/2-read-chat.redis): read only the **last 6** messages.

**The assistant forgets too fast.**

- [`2-forget-chat.redis`](queries/2-forget-chat.redis): keep the chat for **30 minutes**.

Test it in the app: say **My favourite topic is graphs**, then ask **What is my favourite topic?**

## 3. Write it

**The same question costs twice.** Ask **What is Redis?** two times: the AI needs two seconds each time. Let's keep the answer.

- [`3-read-answer.redis`](queries/3-read-answer.redis): read the key `answer:{question}`.
- [`3-save-answer.redis`](queries/3-save-answer.redis): save `{answer}` in that key for **10 minutes**.

Ask again two times. How long does the second answer take?

**One user can ask too much.** We allow 5 questions in one minute.

- [`3-count-question.redis`](queries/3-count-question.redis): count the questions of `{user}` in `limit:{user}`, and let the counter disappear after **60 seconds**.

Ask six questions in a row. What happens? Then switch to Bruno: can he ask?

<details>
<summary>Hint 1: which commands do I need?</summary>

`GET`, `SET` with `EX`, `INCR`, `EXPIRE` with `NX`.
</details>

<details>
<summary>Hint 2: how do I write SET with an expiration?</summary>

An example with other names: `SET code:luca 4821 EX 120` keeps the code for two minutes.
</details>

<details>
<summary>Hint 3: why NX in the counter?</summary>

Without it, every new question restarts the 60 seconds. With `NX` the time is set only once, by the first question.
</details>

When everything is green, **commit and push** your work.

## 4. Extra (optional)

Which topics do students ask about most? Use a **sorted set** called `topics`.

- [`4-count-topic.redis`](queries/4-count-topic.redis): give one more point to `{topic}`.
- [`4-top-topics.redis`](queries/4-top-topics.redis): read the 3 topics with the most points.

---

## Stuck?

| You see | Try this |
|---|---|
| `Redis is not answering` | `npm run db redis` |
| `I don't know {usr}` | Look for a typing mistake. The names you can use are written in the file |
| `wrong number of arguments` | Something is missing or there is one word too many |
| `value is not an integer` | Redis wanted a number there |
| `has no command yet` | Write the command on a line without `#`, then save |
| Nothing changes in the app | Did you save the file with `Ctrl+S`? |
