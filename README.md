<div align="center">

<pre>
 █████                  █████ 
█████████            █████████
███████████        ███████████
██████  █████    █████  ██████
██████    ██████████    ██████
██████      ██████      ██████
██████        ██        ██████
██████                  ██████
██████                  ██████
██████                  ██████
 █████                  █████ 
</pre>

# google-mail-TUI

A fast, colorful, full-screen Terminal User Interface (TUI) for managing Gmail right from your terminal.

</div>

---

## 1. Overview & Features

> **Important Note on Authentication:**
> **google-mail-TUI** connects directly via **standard SMTP / IMAP** using a Google **App Password**. It does **NOT** use Google OAuth2, Google Cloud Console, or the Gmail API. No tokens, no browser redirects, no API quotas.

* **Full-Screen Responsive TUI:** Automatically fits your terminal window (minimum `100x20`), with a 2×2 grid menu, Truecolor Hex ASCII icons, and zero-flicker rendering.
* **Keyboard & Mouse Ready:** Navigate with arrow keys, `Tab` / `Shift+Tab` / `Ctrl+Tab`, scroll wheel, or click directly on menu tiles, fields, and buttons.
* **Send Emails (SMTP):** Multi-recipient tag chips (blue tags), multi-line message editor, and file attachments.
* **Browse & Read Sent Mail (IMAP):** Clean `[Time] - [Preview]` list, full detail reader, expandable recipient list, and quick delete.
* **Delete Sent Mail (IMAP):** Remove sent copies by `Message-ID` (move to Trash or delete permanently).
* **Local Logging & Discord Webhook:** Toggleable disk logging (`log.txt`) and optional Discord embeds with custom bot name (`google-mail-TUI`) and ASCII mail avatar.
* **Multi-Language Support:** Built-in English (`en`) and Vietnamese (`vi`), easy to edit at the top of `mail.js`.
* **Clean UX Touches:** Centered ASCII spinner with live status in the terminal title bar, minimum-size warning screen, and a Truecolor Gmail ASCII goodbye banner on exit.

---

## 2. Installation & Setup

### 2.1 Prerequisites

* **Node.js v18 or higher**.
* A terminal supporting Truecolor & mouse input (e.g., Windows Terminal, Konsole, iTerm2, Kitty, Alacritty).
---

### 2.2 Get Your Gmail Credentials (App Password)

Because this app uses **SMTP / IMAP** instead of OAuth2, you need a 16-character **App Password** (your normal Gmail password will not work).

#### 2.2.1 Enable 2-Step Verification
1. Go to your [Google Account Security page](https://myaccount.google.com/security).
2. Under **How you sign in to Google**, turn on **2-Step Verification**.

#### 2.2.2 Generate an App Password
1. Visit [Google App Passwords](https://myaccount.google.com/apppasswords) (or search `"App passwords"` in your Google Account search bar).
2. Enter an app name (for example: `google-mail-TUI`) and click **Create**.
3. Copy the **16-character password** shown on screen (e.g., `abcd efgh ijkl mnop`).

---

### 2.3 Install & Configure the App

#### 2.3.1 Clone & Install Dependencies
```bash
git clone https://github.com/AppleSang/google-mail-TUI.git
cd google-mail-TUI
npm install nodemailer imapflow mailparser dotenv
```

#### 2.3.2 Create the `.env` File
Create a `.env` file in the same folder as `mail.js`:

```env
GMAIL_USER=google.mail.TUI@gmail.com
GMAIL_PASS=
SENDER_NAME=

# Optional settings
log=false
language=en
DISCORD_WEBHOOK_URL=
DISCORD_AVATAR_URL=
```

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `GMAIL_USER` | Yes | — | Your Gmail address. |
| `GMAIL_PASS` | Yes | — | Your 16-character Google App Password. |
| `SENDER_NAME` | No | `GMAIL_USER` | Display name shown to recipients. |
| `log` | No | `true` | `true` saves history to `log.txt`; `false` disables disk logging (does not affect Discord). |
| `language` | No | `vi` | Interface language: `en` (English) or `vi` (Vietnamese). |
| `DISCORD_WEBHOOK_URL` | No | *(empty)* | Discord Webhook URL for live logs. Leave empty to disable. |
| `DISCORD_AVATAR_URL` | No | ASCII mail icon | Custom avatar image URL for the Discord Webhook bot. |

#### 2.3.3 Run the App
```bash
node mail.js
```

---

## 3. Feature Guide & Controls

### 3.1 Main Menu (2×2 Grid)
* **Move:** `↑` `↓` `←` `→`, `Tab`, `Shift+Tab`, or press `1`–`4`.
* **Open:** `Enter` or **Left-Click** any tile.
* **Exit:** `q` or `Ctrl+C` (displays the Gmail ASCII goodbye screen).

---

### 3.2 Send Email (SMTP)

#### 3.2.1 Recipients (`To`)
* Type an email address and press **`Tab`**, **`,` (comma)**, or **`Space`** to turn it into a blue tag chip.
* Repeat to add as many recipients as you need (pasting multiple emails also works).
* Press `Backspace` on an empty input to remove the last tag.

#### 3.2.2 Subject & Multi-Line Body
* Type freely in **Subject** and **Body**.
* In **Body**, press `Enter` to add a new line and use arrow keys or mouse scroll to move around.

#### 3.2.3 File Attachments
* Type or **drag-and-drop** a file path into the **Attachments** box, then press `Tab` or `Enter` to attach it.
* Quotes around paths are stripped automatically, and file size is shown next to the filename.
* Press `Backspace` on an empty input to remove the last attachment.

#### 3.2.4 Navigation & Sending
* Switch fields with **`Ctrl+Tab`**, **`Shift+Tab`**, **`Ctrl+↑/↓`**, or **Click** directly on any field.
* Press **`Ctrl+S`** or click **SEND EMAIL** to send.
* Press **`Ctrl+C`** (or click the top-left yellow tooltip) to return to the Main Menu.

---

### 3.3 Browse & View Sent Emails (IMAP)

#### 3.3.1 Loading the List
* Enter how many recent emails to load (press `Enter` for default `15`, or type `all` to load everything).
* Browsing the list only writes to `log.txt` (if enabled) — it does **not** spam your Discord Webhook.

#### 3.3.2 Navigating the List
* Each row shows `[YYYY-MM-DD HH:mm:ss] - [Message Preview]`.
* Use `↑` / `↓`, `PageUp` / `PageDown`, or **Mouse Wheel** to scroll smoothly.
* Press `Enter` (or click a highlighted item) to open full details. Press `q` to return to the Main Menu.

#### 3.3.3 Email Detail Screen
* **`m`**: Toggle the recipient list (defaults to total count; press `m` to list 1 email per line).
* **`↑` / `↓` / Mouse Wheel**: Scroll long messages.
* **`d`**: Delete the currently open email (`y` = Trash, `p` = Permanent).
* **`q`**: Return to the email list.

---

### 3.4 Delete Sent Email (IMAP)
> **Note:** Standard SMTP cannot unsend/recall an email from a recipient's inbox. Deleting removes the copy stored in your own Gmail account.

1. Paste the email's **`Message-ID`** (with or without `< >`).
2. Toggle **Permanently delete from Trash** using `Space`, `Enter`, or a **Click**.
3. Click **DELETE THIS EMAIL** (or press `Enter` on the button).
4. Press **`Ctrl+C`** (or click the top-left tooltip) anytime to go back to the Main Menu.

---

### 3.5 Logging & Discord Webhook

* **Local Log (`log.txt`):** Controlled by `log=true/false`. Each entry is separated by `====================` followed by a timestamp.
* **Discord Embeds:** Sent automatically when `DISCORD_WEBHOOK_URL` is set:
  * **Send Email:** Green embed on success, red on error.
  * **Delete Email:** Always sent as a **red** embed.
  * **View Email Details:** Sends **3 separate embeds** — *(1) General Information*, *(2) Recipients (one per line)*, and *(3) Content*.

---

## 4. Preview

<div align="center">


<img width="1920" height="1040" alt="preview" src="https://github.com/user-attachments/assets/797b0912-3e65-4ac9-927e-c4fe210a6710" />


</div>

---

<div align="center">

### Thank you for using **google-mail-TUI**!

If you find this tool useful, feel free to leave a ⭐ on the repository.

</div>
