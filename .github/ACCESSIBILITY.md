# Accessibility

These notes should work for everyone studying for GH-900, whether you move around with a keyboard, listen with a screen reader, zoom in a long way or use any other assistive technology. This statement sets out what the site does today, how I last checked it, where it still falls short and how to tell me about a barrier.

> [!NOTE]
> **Target: [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/).** That's the goal I work towards, not a claim that the site conforms to it. The check behind this statement is my own, described under [Latest Check](#-latest-check), not a third-party audit.

---

## ✅ What's in Place

- **Keyboard:** every link and control can be reached and used with the keyboard, and shows where focus is. A **Skip to content** link is the first stop on every page. On narrower screens the navigation drawer takes focus when it opens, **Esc** closes it and returns you to the menu button, and its links leave the Tab order while it's closed. Tables and code blocks that are too wide for the screen can take focus, so the arrow keys scroll them.
- **Search:** press **Ctrl+K** (**Cmd+K** on a Mac) or **/** to open it. It's a native dialog that keeps focus inside until you close it with **Esc**, a screen reader announces how many results there are as you type, and the arrow keys move through the results without each one being a separate Tab stop.
- **Screen readers:** every page declares its language and has header, navigation, main and footer landmarks. The sidebar, the breadcrumb, **On This Page**, the previous/next links and the floating **Home** and **Back to top** buttons are each a labelled navigation region, and the sidebar and breadcrumb mark the page you're on. Headings run in order without skipping a level, buttons that show only an icon have a text name, and the animated background is hidden from assistive technology.
- **Images:** every image has alt text. A logo or icon that sits next to text naming the same thing has empty alt text, so a screen reader doesn't read the name twice.
- **Colour and contrast:** all text reaches at least the 4.5:1 WCAG AA contrast ratio, including the gradient heading on the home page, the search highlights and the tooltips. Links in running text are underlined, and every callout starts with a symbol (💡, ⓘ or ⚠) as well as its colour, so colour is never the only way to tell them apart.
- **Motion:** the drifting background stops after 5 seconds. If your device asks for reduced motion, it never moves at all, and smooth scrolling, the drawer's slide and the hover lift on cards are turned off too.
- **Zoom and small screens:** the pages reflow down to 320 pixels wide, the equivalent of 400% zoom, without the page scrolling sideways. Below 900 pixels the sidebar becomes a drawer behind the ☰ button, and on the narrowest screens the header's **Star** button shrinks to its ⭐ so the menu button stays on screen.
- **Print:** printing leaves out the header, sidebar, background and page links, so only the notes are printed.

## 🔍 Latest Check

**December 3, 2026.** This was the first full check of the site, and I fixed everything it found before writing this statement.

I scanned all nine pages with [axe-core](https://github.com/dequelabs/axe-core) 4.14.1 against the WCAG 2.0, 2.1 and 2.2 Level A and AA rules and axe's best-practice rules, at desktop width (1,280 pixels) and at 320 pixels, loading each page fresh. The site has a single dark theme, so there was only one to check. I also scanned each page with the search dialog showing results at both widths, with the navigation drawer open at 320 pixels, and scrolled down with the floating buttons showing at both widths.

axe can't measure every piece of text, so I measured these by hand: the gradient heading on the home page at widths from 320 to 1,600 pixels, the floating buttons' tooltips, the keyboard hints and highlights in search, the sidebar badges, and the background text. I also checked by hand the Tab order forwards and backwards from the top of each page, that nothing hidden could take focus, the skip link, the drawer's focus handling, the focus indicator in the search box, scrolling wide tables with the keyboard, reflow at 320 pixels, table headers, alt text and the heading structure.

It found these WCAG failures:

- **Info and relationships (1.3.1):** screen readers read out the Git words in the animated background before the page itself
- **Use of colour (1.4.1):** links in running text stood out from the text around them by colour alone
- **Contrast (1.4.3):** the muted grey used for the sidebar headings and badges, **On This Page**, the breadcrumb, the previous/next labels, the footer and other small labels, and the text inside search highlights
- **Reflow (1.4.10):** at 320 pixels the ☰ button was pushed off the edge of the screen, so the navigation drawer couldn't be opened
- **Keyboard (2.1.1):** wide tables that scroll sideways on a narrow screen couldn't take keyboard focus
- **Pause, stop, hide (2.2.2):** the background moved for as long as the page was open, with no way to stop it, even with reduced motion turned on
- **Focus order (2.4.3):** the closed drawer's links stayed in the Tab order while off the screen, opening the drawer didn't move focus into it, and **Esc** didn't close it
- **Focus visible (2.4.7):** the search box showed no focus indicator
- **Label in name (2.5.3):** the search button and the search dialog's **Esc** button had names that didn't match their visible text
- **Name, role and value (4.1.2):** each search result put a link inside a list option, and the ☰ button didn't say whether the drawer was open

Checking the fixes turned up one more failure: **Focus not obscured (2.4.11)**, where the fixed header covered the breadcrumb at the top of every page. It also flagged some best-practice issues: heading levels that skipped a step, navigation regions without a name, an empty table header, no skip link, and logos whose alt text repeated the site's name.

All of them were fixed. A re-check of the same pages, widths and states found no violations, and every text I measured by hand reaches at least 4.5:1.

Automated tools find only some of the problems that matter, so treat this as a self-assessment, not a guarantee.

## 💻 Supported Environments

The site is built for current versions of Microsoft Edge, Google Chrome, Mozilla Firefox and Apple Safari, on desktop and mobile. If something doesn't work with NVDA, JAWS, Narrator, VoiceOver, TalkBack or any other assistive technology, it's a bug, and I'd like to hear about it.

## ⚠️ Known Limitations

- **Not yet tested by a screen-reader user.** The checks above were automated or done with a keyboard. Nobody has worked through the notes with NVDA, JAWS or VoiceOver yet.
- **No automated check runs when the site is published,** so a later change could bring in a problem that stays until the next check.
- **Dark theme only.** The site doesn't switch to a light theme when your device uses one, and it hasn't been checked with Windows contrast themes.
- **The background moves for its first 5 seconds** on each page, unless your device asks for reduced motion.
- **Wide tables scroll sideways** on narrow screens instead of shrinking their text. You can scroll them with the keyboard, but it can still be awkward with a screen magnifier.
- **English only.** The notes follow the English version of the exam and GitHub's English documentation.

## 🐞 Reporting a Barrier

If something gets in your way, please [open an issue](https://github.com/marcogrimaldi29/gh-900-study-notes/issues/new?template=ISSUE_TEMPLATE.md), choose **Site bug** (or **Device issue** if it only happens on one device), and start the title with **"Accessibility:"**.

It helps to include:

- What you were trying to do, and what stopped you
- A link to the page or section
- Your device, operating system and browser
- Any assistive technology you use, and its version if you know it
- A screenshot or recording, but only if you're comfortable sharing one

You never need to share anything about your own functional diversity, only what went wrong. If you can't use GitHub, send me a private message on [LinkedIn](https://www.linkedin.com/in/marco-grimaldi29/) instead, starting it with **"Accessibility: GH-900 Study Notes"**.

## 🔄 What Happens Next

A barrier that stops you reading or getting around the notes goes ahead of other site bugs and content suggestions. I maintain the site on my own, so fixes are best effort, as the [contributing guide](https://github.com/marcogrimaldi29/gh-900-study-notes/blob/main/.github/CONTRIBUTING.md) explains. If a fix is going to take a while, I'll suggest a workaround on the issue where there is one.

---

*Last reviewed: December 3, 2026.*
