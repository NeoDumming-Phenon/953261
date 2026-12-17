# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | YE ZAW WIN |
| **Nickname** | NEO |
| **Student ID** | 692115511 |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/shop` | 200, the shop details |
| `GET /api/menu` | 200, the café menu |
| `POST /api/orders` | 201, the newly created order |
| `GET /api/orders/:id` | 200, the requested order; 404 if it does not exist |

## Screenshot
_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._
![orders img](image.png)

![My Kad Café order page](screenshot.png)
![my kad cafe page](image-1.png)


## What I learned today
_Write 2–3 sentences in your own words: what is the difference between 400 and 404? Why are your orders gone after a restart?_

I learned how to use express package node.js and handle url routes more gracefully and impeccably with express. I was also able to learn middleware to try to next request if current request is leaned toward error.
## AI-use statement
_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_

ChatGPT for handling errors.