# Road to ECPC 2027

A study site for the Egyptian Collegiate Programming Contest: 669 problems sorted by topic and difficulty, 17 topic guides with C++ templates, a dated roadmap, and past ECPC contests. It is plain HTML, CSS and JavaScript, so there is nothing to install or build.

## See it on your computer

Open `site/index.html` in a browser.

## Put it online

1. On GitHub, create a new **public** repository called `ecpc-2027`. Leave it empty: no README, no license.
2. In a terminal, inside this folder:

   ```bash
   git init -b main
   git add .
   git commit -m "Add ECPC 2027 site"
   git remote add origin https://github.com/YOUR-USERNAME/ecpc-2027.git
   git push -u origin main
   ```

3. In the repository, open **Settings > Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The first run probably failed, because Pages was still off. Open it and choose **Re-run all jobs**.
5. When it turns green, your site is at `https://YOUR-USERNAME.github.io/ecpc-2027/`.

After that, every push to `main` updates the site.

### Without a terminal

On the empty repository's page, choose **uploading an existing file** and drag in everything inside this folder. The `.github` folder must go too, and it is hidden by default. On a Mac press Cmd+Shift+. to show it. On Windows use View > Show > Hidden items. Then continue from step 3.

### If a deploy fails

| Message | Fix |
| --- | --- |
| "Get Pages site failed" or "Not Found" | Do step 3, then re-run the job. |
| "Check the problem lists" is red | Open that step. It names the entry with the mistake. |
| The push is refused because of the `workflow` scope | Sign in again with `gh auth login`, or give your token the `workflow` scope. |
| No run appears | Check that the branch is called `main` and that `.github/workflows/deploy.yml` was uploaded. |

## Change the content

| File | What it holds |
| --- | --- |
| `site/data/problems.js` | The problems, one per line |
| `site/data/topics.js` | Text, lessons and templates for each topic |
| `site/data/roadmap.js` | Phases, dates and weekly plan |
| `site/data/past.js`, `mocks.js`, `training.js` | Past problems, mock contests, training sheets |

To add a problem, copy a line in `problems.js` and change it. Give it a new `id`. Run `node scripts/check-data.js` to check your edit; the deploy runs the same check.

## Your progress

Progress is saved in your browser, not in the repository. Each visitor has their own. Use the **Backup** page to move it to another device. Loading a backup or deleting progress can be undone from the same page.

After the first visit the site also works offline, and it can be added to a phone's home screen. `site/sw.js` keeps the offline copy; it always tries the network first, so a new deploy shows up on the next visit.

## Where the data comes from

- Problems and lessons: [USACO Guide](https://usaco.guide), [CSES](https://cses.fi/problemset/), Codeforces ratings from [codeforces-1000](https://github.com/alwa97/codeforces-1000).
- Past ECPC problems, ratings and tags: [VoidHub](https://voidhub.co/cpc). Results: the ACPC scoreboards.
- Videos and sheets: [ICPC Mansoura](https://msc.acm.org/training), ICPC Assiut, Mostafa Saad.

Codeforces ratings are real. Levels for problems from other sites are estimates. See `LICENSE.md` for terms.
