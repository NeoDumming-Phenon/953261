# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | Ye Zaw Win (Neo) |
| **Nickname** | Neo |
| **Student ID** | 692115511 |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](<img width="1902" height="910" alt="image" src="https://github.com/user-attachments/assets/eb7263d5-960a-4e3f-9ef2-d3927398acb3" />
)

## What I learned today

_Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page show while it waits, and when it fails?_
it is essentailly to use await twice if async function is called in nested methods. it show loading.... while waits and show error message while it fails.
## AI-use statement
Yes, i use chatgpt to find bewildering and undetectable bugs for me.
_Did you use an AI tool in this lab? If yes, which one and for what. If no, write "No AI tools used."_
