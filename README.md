# Firebase Studio

This is a NextJS starter in Firebase Studio.

To get started, take a look at src/app/page.tsx.

## Pushing to GitHub

It looks like you're having some trouble pushing your code to GitHub. The errors you're seeing usually happen when the commands are not entered correctly.

Here is a corrected and simplified set of instructions to push your code. Please copy and paste these commands into your terminal one by one.

**Important:** Before you start, go to [github.com/new](https://github.com/new) and create a new, **empty** repository. Do not add a README or any other files when creating it on GitHub.

---

### Step 1: Set Your Repository URL

First, we need to tell your local project where your GitHub repository is. Copy the command below, but **make sure to replace `YOUR_USERNAME` and `YOUR_REPOSITORY.git`** with your actual GitHub username and repository name.

This command first removes any old, incorrect remote link before adding the new one. It's okay if the first part shows an error like `fatal: no such remote: 'origin'`.

```bash
git remote remove origin; git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

**Example:** If your username is `prakashbabuparamhans729srmt-bit` and your repository is `Kiraana-Pro`, the command would be:
`git remote remove origin; git remote add origin https://github.com/prakashbabuparamhans729srmt-bit/Kiraana-Pro.git`

---

### Step 2: Push Your Code

Now that your project knows where to send the code, run this final command to push it to GitHub:

```bash
git push -u origin main
```

---

That's it! After running these two steps, your code should be on GitHub.
