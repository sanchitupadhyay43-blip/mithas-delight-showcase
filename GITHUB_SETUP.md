# 🚀 Guide: How to Make this Project Yours & Upload to GitHub

This guide will walk you through the step-by-step process of installing Git on Windows, configuring it, and uploading **Mithas Delight** to your personal GitHub repository!

---

## 🛠️ Step 1: Install Git on Windows

Since Git was not found in your system's path, you first need to install it. You have two easy ways to do this:

### Option A: Using Windows Terminal (Recommended & Fastest)
1. Open **PowerShell** or **Command Prompt** as Administrator.
2. Run the following command:
   ```powershell
   winget install --id Git.Git -e --source winget
   ```
3. Restart your terminal (close and reopen it) for the changes to take effect.

### Option B: Download the Official Installer
1. Visit the official Git download page: **[git-scm.com/download/win](https://git-scm.com/download/win)**
2. Download the **64-bit Git for Windows Setup**.
3. Run the installer and click **Next** for all default options (they are perfectly optimized for Windows).
4. Once installed, restart your terminal.

> [!NOTE]
> To verify that Git is installed successfully, run:
> ```bash
> git --version
> ```

---

## 👤 Step 2: Configure Your Git Identity

Once Git is installed, you need to introduce yourself to Git. Run the following commands in your terminal (replace with your real name and email address):

```bash
git config --global user.name "Sanchit"
git config --global user.email "your.email@example.com"
```

---

## 🌐 Step 3: Create a New Repository on GitHub

1. Go to **[github.com](https://github.com)** and log into your account (or create one for free).
2. In the top-right corner, click the **`+`** icon and select **New repository**.
3. Fill in the repository details:
   - **Repository name**: `mithas-delight-showcase` (or any name you like!)
   - **Description**: `A premium traditional Indian sweets showcase website built with React, Vite, and Tailwind CSS.`
   - **Visibility**: Choose **Public** (so anyone can see your amazing work) or **Private**.
4. ⚠️ **CRITICAL**: Do **NOT** check any of the following options (since they are already in your local project folder):
   - Do NOT check *Add a README file*.
   - Do NOT check *Add .gitignore*.
   - Do NOT check *Choose a license*.
5. Click **Create repository**.

---

## 📤 Step 4: Upload Your Local Code to GitHub

Now, open your terminal directly in this project's root folder (`mithas-delight-showcase-main`) and run the following commands sequentially:

### 1. Initialize Git in your folder
```bash
git init
```

### 2. Stage all your files for commit
```bash
git add .
```

### 3. Create your first commit
```bash
git commit -m "Initial commit: Premium Mithas Delight sweets showcase website"
```

### 4. Set the default branch to `main`
```bash
git branch -M main
```

### 5. Link your local project to your new GitHub repository
```bash
git remote add origin https://github.com/sanchitupadhyay43-blip/mithas-delight-showcase.git
```

### 6. Push your code to GitHub
```bash
git push -u origin main
```

---

## 🔐 Step 5: Authenticate with GitHub (First Time Only)

When you run `git push -u origin main` for the first time, a Windows popup will appear:
1. Click **Sign in with your browser**.
2. A tab will open in your default web browser asking you to authorize Git Credential Manager.
3. Click **Authorize GitHub**.
4. Return to your terminal, and you will see your files uploading!

✨ **Success!** Your project is now officially yours and hosted on your personal GitHub! You can view it at:
`https://github.com/sanchitupadhyay43-blip/mithas-delight-showcase`

---

## 🌐 Bonus: Host it for Free with Vercel or Netlify

Once your code is on GitHub, you can host it live on the web for free with just a few clicks:
1. Go to **[Vercel](https://vercel.com/)** or **[Netlify](https://www.netlify.com/)** and sign in using your GitHub account.
2. Click **Add New** > **Project** (on Vercel) or **Import from Git** (on Netlify).
3. Import your `mithas-delight-showcase` repository.
4. Click **Deploy**!
5. In less than a minute, you'll receive a live URL (e.g., `mithas-delight.vercel.app`) to share with the world!
