# Designernes Julemarked KUBEN — Vendor Registration

Simple registration form for makers interested in exhibiting at the Designernes Julemarked KUBEN in Arendal, Agder.

## What's here

| File | Purpose |
|---|---|
| `index.html` | The form page (hosted on GitHub Pages) |
| `google-apps-script.js` | Google Apps Script webhook that writes form submissions to a Google Sheet |

## Setup (one-time)

### 1. Create the Google Sheet

1. Go to [sheets.new](https://sheets.new) and create a blank spreadsheet.
2. Rename it to **"Julemarked Vendor Registrations"** (or whatever you like).
3. Copy the spreadsheet ID from the URL:
   `https://docs.google.com/spreadsheets/d/`**`THIS_IS_THE_ID`**`/edit`

### 2. Deploy the Apps Script webhook

1. Go to [script.google.com](https://script.google.com) → **New project**.
2. Delete the boilerplate code and paste the contents of `google-apps-script.js`.
3. Find the line `var SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';` and replace it with your actual spreadsheet ID.
4. Click **Deploy → New deployment**.
5. In the dialog:
   - **Type**: Web app
   - **Execute as**: Me (your Google account)
   - **Who has access**: Anyone
6. Click **Deploy** and authorize the script.
7. Copy the **Web App URL** (looks like `https://script.google.com/macros/s/AKfycb.../exec`).

### 3. Update the form

Open `index.html` and find:
```js
const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycb.../exec';
```
Replace it with your actual Web App URL.

### 4. Push to GitHub & enable GitHub Pages

```bash
cd form/
git init
git add .
git commit -m "Vendor registration form"
git remote add origin git@github.com:YOUR_USERNAME/julemarked-form.git
git push -u origin main
```

Then in your GitHub repo:
1. Go to **Settings → Pages**.
2. Set **Source** to "Deploy from a branch".
3. Set **Branch** to `main` and **Folder** to `/ (root)`.
4. Click **Save**.

Your form will be live at:
```
https://YOUR_USERNAME.github.io/julemarked-form/
```

## Form fields

| Field | Required | Type |
|---|---|---|
| Full name | Yes | Text |
| Company / brand name | No | Text |
| Email | Yes | Email |
| Phone | No | Phone |
| Website | No | URL |
| Instagram | No | Text |
| Facebook | No | URL |
| Where located | Yes | Text |
| What do you make (category) | Yes | Dropdown |
| Stall size | Yes | Dropdown (Small/Medium/Large/Not sure) |
| Tell us about your work | No | Textarea |
| How did you hear about us | No | Text |

## Viewing submissions

Open your Google Sheet — each submission appears as a new row with a timestamp.

## Troubleshooting

- **Form says "Something went wrong"**: Check the Apps Script logs (script.google.com → your project → Logs). The most common issue is the Web App URL not being set correctly, or the deployment access level not being set to "Anyone".
- **CORS errors**: The form sends `Content-Type: text/plain` (not `application/json`) to avoid CORS preflight. The Apps Script parses the JSON body on the server side. This is intentional — don't change the Content-Type header.
- **Rate limits**: Google Apps Script web apps have a 6-minute execution limit and quota limits. For a small market registration form, this is more than enough.
