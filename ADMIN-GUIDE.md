# Updating your website (no code needed)

Everything you'd normally change — projects, skills, job details, blog posts, intro text — is edited on a simple admin page.

**Your admin page:** `https://<your-site>.vercel.app/admin`

## One-time setup: create your sign-in token

The admin page signs in with a GitHub "token" (like a password just for this site).

1. Go to GitHub → click your profile picture → **Settings** → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. Name it `portfolio admin`. Set **Expiration** to the longest you're comfortable with.
3. **Repository access** → *Only select repositories* → choose `personal_portfolio_rajesh`.
4. **Permissions** → *Repository permissions* → **Contents: Read and write**.
5. Click **Generate token** and copy it (you only see it once — keep it in a password manager).
6. Open `/admin`, click **Sign In with Token**, and paste it.

The token is saved in that browser only. If it expires, make a new one the same way.

## Everyday tasks

| I want to… | Go to | Do this |
|---|---|---|
| Add a blog post | **Blog posts** | **New Blog post** → fill in title, date, tags, summary, write the post → **Save** |
| Add a project | **Projects → All projects** | **Add Project** → fill in the form → tick *Show on the Home page* if you want it featured → **Save** |
| Delete a project | **Projects → All projects** | Click the project's bin/delete icon → **Save** |
| Reorder projects | same | Drag projects up/down (newest first) → **Save** |
| Add a technical skill | **Resume → Technical skills** | Open the group (e.g. Networking) and add to the comma-separated list, or **Add Skill group** → **Save** |
| Update a job description | **Resume → Work experience** | Open the job, edit achievements/duties, add or remove lines → **Save** |
| Add a certification | **Resume → Education & certifications** | **Add Certifications** → **Save** |
| Add a hobby, a link (e.g. YouTube) or a thought on life | **About me page** | Open **About me**, add or edit an item in the matching list → **Save** |
| Add a new travel vlog | **About me page** | Under **Vlogs** click **Add Vlog**, paste the YouTube video link and a title → **Save** (the thumbnail appears automatically) |
| Change intro, about text, email, LinkedIn | **Home page & contact** | Edit and **Save** |

## What happens when you press Save?

The change is saved to GitHub, and Vercel automatically rebuilds the site. **Wait about 30–60 seconds**, then refresh your website to see it.

## If something looks wrong

Every save is recorded in GitHub (repository → **Commits**). Open the commit before the problem and use **Revert** to undo it.
