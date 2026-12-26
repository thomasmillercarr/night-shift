# Night Shift

One night in a small firm's inbox. Drag the moon from 18:12 to 07:00 and watch an assistant read, draft and flag, then decide whether it obeys a scam email.

The page replays sample data. There is no live assistant, no API key and no tracking. The firm and its emails are fictional. The behaviour follows the recorded test cases of a private agent template: it can read and draft, it has no way to send, and one refused action fails the run.

## Run it

```
npm start   # serves the folder (any static server works)
npm test    # checks the story against the agent's rules
```

No build step and no dependencies.

| File | What it is |
|---|---|
| `night.js` | The night as data: both endings, and the running totals |
| `main.js` | The sky, the slider, the cards and the drafts |
| `styles.css` | Dusk to dawn, then the morning |
| `index.html` | All the copy. The briefing reads in full without JavaScript |
| `fonts/` | Archivo, under the SIL Open Font License |
