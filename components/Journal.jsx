const { useState, useEffect, useRef } = React;

const JOURNAL_POSTS = [
  {
    id: "p9",
    series: "Docs that agents can read",
    section: "ai",
    title: "Part 1 of 5: Your docs have a second reader now",
    dek: "Developers still read your documentation. More and more, so does the agent they ask first.",
    tag: "Evaluation",
    date: "Dec 04, 2026",
    read: "6 min",
    accent: "blue",
    body: [
      "For most of my career, I've written documentation for one reader: a developer with a task, a deadline, and a limited amount of patience. Every structural decision I've made, from separating concepts from procedures to keeping the quickstart short, came from watching that reader try to get something done.",
      "That reader hasn't gone anywhere. But they increasingly don't arrive at the docs first. They ask an assistant which tool to use, or they hand a coding agent a task and let it work out the integration. By the time a person opens a docs page, an agent has often already read it, summarized it, or skipped it.",
      "So documentation now has two readers, and only one of them shows up in our analytics.",
      "This series is about the second reader: how to think about it, how to test for it, and what tends to go wrong when you try. The ideas hold whatever tools you use to put them into practice.",
      "## Two questions worth answering",
      "When teams that ship developer products worry about AI, the worry usually comes down to two questions:",
      "1. **When a developer asks an assistant for a tool like ours, without naming us, do we come up?** And if we do, is what the assistant says about us true?",
      "2. **When a model builds with our product, does the code work?** And does it work better when the model has our docs or our guidance in front of it?",
      "The first is a visibility question. The second is a usability question. They sound like different problems owned by different teams, usually marketing for the first and developer relations or docs for the second. But they share a cause. In both cases, an agent read something we wrote, or didn't, and acted on it.",
      "## Measuring isn't the job",
      "There are plenty of ways to answer pieces of these questions. You can count how often assistants mention a brand. You can score models on coding tasks. You can update pages automatically when the code changes. Each approach stops at the edge of its own piece.",
      "A number on its own doesn't fix anything. If you learn that an agent completes 60% of your integration tasks, the next question is always why, and the answer is almost always a page: a missing step, an outdated pattern, an example that doesn't match the current API. So I think about the work as a loop rather than a dashboard:",
      "1. **Measure** what the agent does, the way the agent experiences it.",
      "2. **Find the cause** in a specific page or piece of agent guidance, and quote it.",
      "3. **Draft the fix.**",
      "4. **Have a person review it.**",
      "5. **Ship it** through the same process as any other docs change.",
      "6. **Measure again** with the same tests, to see whether the fix moved anything.",
      "The loop matters more than any single step. Measuring without fixing gives you a chart that makes everyone feel bad. Fixing without measuring gives you changes you can't defend. The value is in connecting them.",
      "## Why it's still a docs problem",
      "It's tempting to treat the second reader as a new discipline with its own rules. I don't think it is. The things an agent rewards are the things a developer has always rewarded: accurate pages, current examples, a clear structure, and one answer per question instead of three that half agree.",
      "The difference is tolerance. A developer who hits a confusing paragraph skims ahead, tries something, and comes back. An agent takes the paragraph literally, or fills the gap with whatever it learned during training, which may describe a version of your product that's years old. The second reader doesn't need different docs. It needs docs with fewer gaps, because it's worse at noticing them.",
      "## The series",
      "- **Part 2** covers the smallest useful test: one page, two attempts, and the difference between them.",
      "- **Part 3** goes into testing how agents build with a product, and what goes wrong when you grade them.",
      "- **Part 4** covers visibility: whether assistants recommend you, describe you accurately, and choose you when nobody names you.",
      "- **Part 5** is about measurement itself, and the mistakes that make results look better than they are.",
      "The thread through all of it is the one that's run through my docs work for years. You can't improve documentation by guessing how it performs. You have to watch the reader use it. The difference now is that one of the readers is a model, and watching it takes different instruments."
    ]
  },
  {
    id: "p10",
    series: "Docs that agents can read",
    section: "ai",
    title: "Part 2 of 5: One page, two attempts",
    dek: "The cheapest useful test of a docs page is to ask a model to do the same thing twice: once from memory, once with the page in hand.",
    tag: "Evaluation",
    date: "Dec 04, 2026",
    read: "7 min",
    accent: "green",
    body: [
      "If you want to know whether a single docs page helps an agent, the simplest test I know is to ask a model to do the same task twice. Once from what it already knows. Once with the page in front of it. Then grade both attempts exactly the same way.",
      "It sounds almost too simple. But it answers a question most teams have never asked directly: is this page doing any work at all?",
      "## The shape of the test",
      "1. **Give the agent the page** the way an agent would actually receive it.",
      "2. **Draw one task from the page itself,** ideally from its own code examples, with checks that need no judgment: does the expected file exist, does it contain the right call, is the version pinned, was the placeholder replaced.",
      "3. **Run the model twice.** Once with nothing but its training. Once with the whole page in context.",
      "4. **Grade both attempts with the same checks,** and look at what the page did and didn't carry.",
      "The interesting number isn't either score. It's the difference.",
      "- **Passes from memory:** the page isn't doing the work. The model learned your product somewhere else, possibly from an older version, and you can't count on that holding.",
      "- **Fails from memory, passes with the page:** the page is earning its keep.",
      "- **Fails both times:** either the page is missing something, or the task asks for more than one page can teach. This is where most of the useful edits come from.",
      "## What an agent actually receives",
      "\"Read the page\" isn't one thing. A person gets the rendered page, with navigation, buttons, tabs and scripts. An agent, if the site supports it, can ask for a plain-text version of the same content, which is usually much smaller and far easier to parse. Testing against the rendered page tests something no agent ever sees.",
      "Delivery is part of the documentation now. Whether a site hands an agent the clean version or the noisy one can depend on small details of how the request is made, and nothing in a content review will catch that. If you want to know what the second reader experiences, fetch the page the way it does.",
      "## Never cut the page",
      "The temptation is to trim long pages to keep the test cheap. Resist it.",
      "A model asked to judge a page it only partly saw will describe the edge of the excerpt as the author's mistake. It will tell you, confidently, that the page \"ends mid-thought\" or \"never covers error handling,\" when the missing part is simply the part you didn't send. You end up grading a page nobody wrote.",
      "Send the whole page, with clear markers around where it starts and ends, so the model knows it has all of it. If a page is too long to send whole, say so rather than trimming it. That's a finding in itself: a page too long for an agent to take in at once is usually a page worth splitting.",
      "It's a lesson I first learned from user studies and keep relearning: you can only judge a reader on what you actually gave them.",
      "## When the grader is wrong",
      "Deterministic checks are the right default. They're cheap, repeatable, and they don't drift. But people write them, and people get things wrong.",
      "A syntax check that doesn't understand an ordinary construct will fail a perfectly correct script. From the outside, that failure looks exactly like a docs gap. If you don't read it, you'll go and \"fix\" a page that was fine.",
      "So treat a failed check as a claim to verify, not a verdict. Checks need tests of their own, and when a result surprises you, the first question should be whether the instrument is broken.",
      "## What one page can and can't tell you",
      "A single-page test is honest about one thing: whether that page, on its own, helps a model do one task drawn from it. It can't tell you whether an agent would have found the page, whether the task is one your users actually do, or whether a fix will hold across the rest of your docs. Those take more than one page, which is what the next part is about.",
      "But as a first look, it's surprisingly clarifying. Most teams have never watched a model try to use their docs. Seeing it happen once, with the page and without, changes the conversation the same way the first user study does."
    ]
  },
  {
    id: "p11",
    series: "Docs that agents can read",
    section: "ai",
    title: "Part 3 of 5: Testing how agents build with your product",
    dek: "The hard part of an agent evaluation isn't running the agent. It's making sure the score means what you think it means.",
    tag: "Evaluation",
    date: "Dec 04, 2026",
    read: "8 min",
    accent: "blue",
    body: [
      "A single-page test answers a narrow question. The broader one is what teams actually care about: across the tasks our developers do, how often does a model get it right, and what do our docs and guidance change?",
      "## The pieces",
      "An evaluation like this has three parts, and each one is a design decision.",
      "- **Tests.** Write your own. Preset task libraries are convenient, but a test someone else wrote measures someone else's priorities, and results only carry weight inside a company when the tasks are the company's own. A good test has a prompt, optional starting files, and checks on the files the model writes back. It also helps to separate tests that write integration code from tests that use the product's tooling correctly, because the two fail in different ways.",
      "- **Environments.** The setup the model starts in: which tools and versions it has, which config files exist, and which guidance it can see. Two environments side by side make an A/B comparison, such as two versions of the docs, or the same docs with and without an agent guidance file.",
      "- **Conditions.** Every test is worth running three ways. A **baseline** with no guidance. **With guidance**, the same test with your agent guidance in context, to measure lift. And a **hinted** run, where a second model offers hints, to estimate the ceiling and expose which knowledge was missing.",
      "The output shouldn't be a single score. Every failure should become a finding with a cause. In my experience the causes fall into four groups: a gap in the guidance, guidance that's unclear, a deprecated pattern the model reached for, or a model faithfully following docs that are themselves wrong. Each finding should be checked against your actual pages, with a quote, so the person fixing it can open the right page.",
      "That last cause is my favourite, because it reverses the usual blame. When a model writes outdated code, the instinct is to call it a model problem. Surprisingly often, the model did exactly what a page told it to.",
      "## Five ways to grade wrong",
      "The plumbing of an agent evaluation is rarely the problem. The problems are in whether the scores mean anything. These are the five I'd look for first in any evaluation.",
      "1. **Showing the agent the answer.** If the agent sees which checks are failing between turns, and a check's label includes the expected text, you've told it the string to write. Every score is inflated, baseline included. Show nothing before the first attempt, and afterwards name where a check looks, never what it expects.",
      "2. **Hiding the file, then asking for it back whole.** If starting files are shown as short excerpts but the agent must return complete files, any task that edits a long file requires the model to invent the part it never saw. It's the same mistake as cutting a docs page, in a different place.",
      "3. **Letting nothing score.** A check that a placeholder was removed will pass on an empty workspace, because there's no placeholder in a file that doesn't exist. An agent that writes nothing scores above zero. A check has to fail when the thing it checks isn't there.",
      "4. **Grading A and B on different things.** If one environment declares tool versions and the other doesn't, a version check only runs on one side, and the comparison is between two different tests. An A/B result should compare only the checks both sides ran.",
      "5. **Giving the ceiling extra turns.** If the hinted run gets more attempts than the baseline, \"what hints add\" is mixed up with \"what more attempts add.\" You can't separate two causes you changed at the same time.",
      "None of these are exotic. Each is a reasonable shortcut that makes the number look better than the truth. That's the pattern to watch for. Grading bugs almost never make scores worse.",
      "## Guidance that's read versus guidance that's found",
      "There's a subtler gap. Loading every guidance file into context measures whether the text helps. It doesn't measure whether an agent would have found and chosen that file on its own. In practice, agents pick guidance by its description, and in a large library, picking the wrong file, or none, is where most of the loss happens.",
      "So \"this guidance raises pass rates by 15 points\" can be true and still not describe what happens in the wild. The honest version tests selection and use separately, then puts them together.",
      "## Checking text isn't running code",
      "Checks that read the files a model writes are a reasonable start, but they don't build, lint or execute anything. That limit should change how you describe the results. If nothing runs, say you're testing what models write when building with a product, checked file by file. Don't say you're running coding agents.",
      "It's a small wording choice with a big effect on trust. Teams act on these numbers. If the description promises more than the measurement does, the first person who notices will stop believing the rest of it.",
      "## The lesson",
      "I've spent years telling writers that a page should be judged by whether the reader can complete the task. Evaluating agents means holding your instruments to the same standard. A score is a page too. If its reader, the team deciding what to fix, can't trust it, it hasn't done its job."
    ]
  },
  {
    id: "p12",
    series: "Docs that agents can read",
    section: "ai",
    title: "Part 4 of 5: Being the answer",
    dek: "Search taught us to measure rank. An assistant gives one answer, and the only question is whether you're in it.",
    tag: "Visibility",
    date: "Dec 04, 2026",
    read: "7 min",
    accent: "green",
    body: [
      "The other half of the problem has nothing to do with whether code works. It's whether the developer ever gets to your docs at all.",
      "When a developer asks an assistant for the best way to send transactional email from a backend service, they get one answer, maybe two alternatives. There's no second page of results. If you're not in that answer, the quality of your quickstart doesn't matter.",
      "## Ask the questions nobody asks about you by name",
      "The most useful visibility test is a set of **unbranded questions**: questions in your category that never name your product. Branded questions mostly tell you whether a model knows you exist. Unbranded ones tell you whether it reaches for you.",
      "Asked across several models and repeated over time, a set like that can tell you a lot:",
      "- **Mention rate:** how often you appear at all.",
      "- **Top recommendation:** how often you're the first pick.",
      "- **Share of voice:** your mentions compared with your competitors'.",
      "- **Sentiment:** how you're described.",
      "- **Accuracy:** what the answer claims about you, checked against a list of facts you keep.",
      "- **Citations:** which sources the answer leaned on, including your own pages.",
      "Accuracy is the one I'd watch most closely. Being mentioned with the wrong pricing model, a deprecated feature, or a capability you don't have is arguably worse than not being mentioned. Every inaccurate claim is a docs task: somewhere, a page is missing the correct version, or an old one is still the easiest to find.",
      "## When the agent doesn't ask, it just builds",
      "Assistants answering questions are one route. Coding agents are another, and a quieter one. Give an agent a task like \"add transactional email to this app,\" and it picks a library without asking anyone.",
      "You can measure that too: give models coding tasks that never name your product, and count how often the code they write uses it, and what they used instead. It's a visibility question answered with the evaluation methods from Part 3.",
      "Be careful how you count. The easy way is to search the output for your package name or API host. But that's text matching, and a comment or a note in a readme that mentions you will count as a choice. Real use lives in dependency files, import statements and calls in code, not in prose. Until you're counting those, treat the number as an upper bound.",
      "## Can agents even reach the page?",
      "Before any of this, there's a plainer question: can an AI crawler get to your docs, and is what it finds usable?",
      "- **Access:** which AI crawlers your site lets in, and what it offers them, such as an index of pages written for machines.",
      "- **Page shape:** a reasonable size, closed code blocks, absolute links, headings that are distinct from each other, content that isn't hidden in tabs an agent can't open, and metadata that says what the page answers.",
      "These are the least glamorous checks you can run and some of the most useful, because they're cheap to fix. A page that splits its only code example across tabs, or whose every heading is \"Example,\" is hard for an agent no matter how well it's written.",
      "## Ranking the work",
      "A list of two thousand issues isn't a plan. Rank pages by what needs fixing most, weighted by how many readers they reach, and combine the signals: readiness failures, drift from the source code, inaccurate answers that trace back to them.",
      "One trap is worth naming: volume isn't severity. A model reviewer writes a lot more about a long page than a short one, so any ranking that counts issues ends up ranking by how much the reviewer wrote. Weight by readers instead. Better still, weight by visibility, so a page that should answer a question where you're never mentioned rises to the top.",
      "## Keep a person in the loop",
      "Models are good at finding problems and drafting fixes: an edit for a failing check, a new page for a gap, an update for a page that drifted from the code. They aren't accountable for what the docs say. The writer is.",
      "So every drafted change should go through review, by a person, with comments on specific lines, before it ships. Automating the review step saves an afternoon and costs the team its trust in its own docs.",
      "## The lesson",
      "Search optimization trained a generation of writers to think about rank. Assistant answers don't have a rank in the same way. There's the answer, and there's everything that isn't in it. Getting into the answer turns out to be mostly the same work it always was: accurate, current, structurally clear pages. The difference is that now you can check whether it worked."
    ]
  },
  {
    id: "p13",
    series: "Docs that agents can read",
    section: "ai",
    title: "Part 5 of 5: What measuring agents teaches you about measurement",
    dek: "Almost every mistake in this kind of work makes the numbers look better than they are. That's the part worth talking about.",
    tag: "Lessons",
    date: "Dec 04, 2026",
    read: "7 min",
    accent: "blue",
    body: [
      "The first four parts were about what to measure. This last one is about measurement itself: the habits that keep results honest, and the shortcuts that quietly don't.",
      "## Small samples lie politely",
      "Start with a sum. Sixty attempts across three models gives you about twenty per model. If a model passes 60% of them, the honest 95% range is roughly 39% to 78%. That isn't a measurement. It's a shrug with a decimal point.",
      "To detect a real move from 60% to 70% with independent groups, you need around 350 runs on each side. Very few teams running docs experiments will do that for every change, and every run costs money.",
      "That leads to three habits:",
      "1. **Fewer models, more samples.** Two models measured well beat five measured badly.",
      "2. **Paired comparisons.** Run the same tests before and after a change and compare them test by test. That removes most of the noise that comes from different tests simply being different.",
      "3. **Say \"no clear change yet.\"** When the range on a change crosses zero, say so in those words, instead of reporting a confident +4%.",
      "## Errors are results",
      "When a model call fails to return, the easy thing is to leave it out of the score. It feels neutral. It isn't. A model that errors on the hardest tests ends up looking better than one that tries them and fails.",
      "Report passed, failed and errored counts side by side, with the pass rate both ways. If too many runs fail to return, don't show a score at all. An error is information about the model and the task. It shouldn't vanish.",
      "## Close the loop, or don't call it one",
      "In Part 1 I described the work as a loop: measure, find the cause, fix, review, ship, measure again. The last step is the one most likely to get skipped, or quietly swapped for something easier.",
      "Re-scoring a page against a checklist after you edit it is useful, but it isn't proof the fix worked. Proof means re-running the exact tests or questions that found the problem, and comparing before and after on those. That only works if every fix remembers where it came from: which finding, which failing tests. Keep that link from the start, because it's very hard to rebuild later.",
      "## Start where the reader starts",
      "Evaluation suffers from the same problem as onboarding docs. If the first result takes a week of setup, writing prompts, writing tests, gathering every page, most teams never get to it.",
      "The better order is the one I'd recommend for a quickstart: get to a first real result as fast as possible, then deepen. Draw a few starter tests from the docs you already have. Draft a few unbranded questions from your product's category. Look at what comes back. The rest of the machinery is worth building once someone has seen why it matters.",
      "## Fewer numbers, clearer questions",
      "It's easy to keep adding metrics, because each one makes sense on its own. Together, they bury the two questions that matter: do assistants recommend us accurately, and can models build with us? I've watched the same thing happen to documentation sites that grow by accretion. Information architecture is the foundation everything else depends on, and that's as true of a set of measurements as it is of a set of pages.",
      "If a number can't be traced to a page someone can open, or a change someone can review, it probably doesn't belong in front of the team.",
      "## What I'd tell anyone starting",
      "1. **Give the model what you'll grade it on.** Whole pages, whole files, the version an agent would actually receive.",
      "2. **Distrust scores that look good.** Most grading bugs inflate a number.",
      "3. **Measure fewer things, more times,** and compare the same tests before and after.",
      "4. **Treat errors as results,** not noise to drop.",
      "5. **Keep a person between the draft and the docs.** The model finds; the writer decides.",
      "6. **Get to a first result fast,** then build out.",
      "The through-line is the one I started this series with. You can't improve documentation by guessing how it performs. I learned that years ago by watching developers in user studies. The second reader asks the same of us, with one extra demand: watch your instruments as carefully as you watch the reader, because they can be wrong in ways that look exactly like progress."
    ]
  },
  {
    id: "p8",
    links: [
      { label: "The Agent Skills standard", href: "https://agentskills.io/" },
      { label: "My agent-friendly docs check", href: "https://github.com/jessiemongeon1/af-docs-check" }
    ],
    title: "Agent skills: what the standard says, what the benchmarks found, and how to evaluate one",
    dek: "A report on skill design and evaluation: the SKILL.md standard, three benchmarks, the practitioner write-ups, and a year of my own eval data.",
    tag: "Evaluation",
    date: "Oct 13, 2026",
    read: "23 min",
    accent: "green",
    body: [
      "Agent skills are short files an AI agent loads when a task matches them. Over the last week I read the standard, Anthropic's authoring guidance, the three benchmarks that have measured skills at scale, and the practitioner write-ups, and I compared all of it against a year of my own eval data. This is what holds up.",
      "## Summary",
      "A good skill is a short, procedural file that loads only when it should, written against a measured gap and kept honest by a paired, repeated, held-out evaluation. Ten findings carry most of the weight:",
      "1. **Measure first, write second.** Run the model with no skill, write evals from what it got wrong, and write only enough to pass them. Anthropic's guidance and the SkillsBench benchmark both treat the paired comparison as the foundation.",
      "2. **Shorter wins.** Compact and standard-length skills lift pass rates 17 to 21 points; comprehensive manuals lift under one point or lower it. Every paragraph has to pay for its tokens.",
      "3. **The description is the product.** It is the only thing the agent sees before choosing. One practitioner reports 50% improvements from the description alone. Third person, what plus when, the request's own keywords, non-overlapping with its neighbours.",
      "4. **Libraries fail by selection, not by size.** Databricks measured a 21-point drop at 202 skills; about 14 of it was picking the wrong skill or none, and that was the only significant effect. My onboarding suite reproduced it on 43 skills: all skills loaded scored below no skill on 58 of 89 prompts.",
      "5. **Skills can hurt.** 16 of 84 SkillsBench tasks went negative, one by 39 points. The usual cause is a relevant skill turning guidance into mandatory work. Evaluate every question of the suite, not the ones the edit targeted.",
      "6. **Self-written skills do not work without an eval.** Model-generated skills averaged minus 1.3 points and minus 8.1 on one harness. A generator earns its keep only when a held-out split is the arbiter; mine gave opposite verdicts on two runs of the same page.",
      "7. **The format that travels is `evals.json`:** prompts with verifiable expectations, graded with and without the skill, plus a separate trigger set of should and should-not prompts.",
      "8. **A judge, not a keyword matcher,** decides an expectation, and the judge is calibrated against people, pinned, and used one dimension at a time. Term matching passed 8 of 19 expectations my judge rejected on one skill.",
      "9. **Three attempts is the floor,** with pass@k and pass^k both reported, a confidence interval on every rate, a noise floor measured before any lift is claimed, and a movement threshold set in advance. Between 18 and 53 of 158 questions change answer between attempts on my board.",
      "10. **Hold a third out and gate the merge.** Iterate on the training split, score the held-out split once, ship when it is within noise and nothing moved down, retire a capability skill once the baseline passes.",
      "## What a skill is",
      "A skill is a folder with a `SKILL.md` whose frontmatter every agent loads at startup and whose body loads only when the agent decides the skill applies. The format is an open standard published at agentskills.io. Anthropic's engineering write-up calls it an onboarding guide for a new hire and distinguishes it from a tool (a discrete function) and from an MCP server (an integration): a skill carries procedural knowledge and organisational context.",
      "| Frontmatter field | Required | Constraint |",
      "| --- | --- | --- |",
      "| `name` | Yes | 1 to 64 chars, lowercase letters, digits and hyphens, must match the directory name |",
      "| `description` | Yes | 1 to 1,024 chars. What the skill does and when to use it, in the third person, with the keywords a task would contain |",
      "| `license` | No | A licence name or a bundled file |",
      "| `compatibility` | No | Up to 500 chars of environment needs. Most skills omit it |",
      "| `metadata` | No | String-to-string map for anything the spec does not define |",
      "| `allowed-tools` | No | Space-separated pre-approved tools. Experimental |",
      "The body is free Markdown. The spec recommends step-by-step instructions, input and output examples, and edge cases, with anything long moved to `references/`, executable code in `scripts/`, and templates or data in `assets/`.",
      "**Progressive disclosure is the whole design.** Three levels, each paid for only when reached:",
      "| Level | What loads | When | Cost |",
      "| --- | --- | --- | --- |",
      "| Metadata | `name` and `description` of every installed skill | At startup, into the system prompt | About 100 tokens per skill |",
      "| Instructions | The `SKILL.md` body | When the agent decides the skill is relevant | Under 5,000 tokens recommended; under 500 lines |",
      "| Resources | Referenced files, scripts, assets | Only when the body points the agent at them | Nothing until read; scripts run without being read at all |",
      "In Claude's runtime the agent reads `SKILL.md` with its file tools, follows links one level deep, and executes scripts through bash so that only their output costs tokens. That is why a skill can bundle a complete API reference or a large dataset at no cost to the tasks that never touch it, and why the same file pasted into a system prompt would be a different, worse thing.",
      "## Designing a skill",
      "The strongest finding across every source is that focused, procedural skills beat comprehensive ones. SkillsBench grouped its curated skills by length: in the paper's published table, detailed skills lifted pass rate by 18.8 points, compact by 17.1, standard by 10.1, and comprehensive manuals lowered it by 2.9. Arize's analysis of a later revision reports compact 19.0, standard 21.5, detailed 14.5 and comprehensive 0.7. The two revisions disagree on the middle of the range and agree on the ends: a manual that tries to cover the domain adds nothing. Anthropic's guidance turns this into a test for every paragraph: does the model really need this explanation, can I assume it knows this, does this paragraph justify its token cost. Its worked example is a 50-token extraction snippet against a 150-token version that explains what a PDF is.",
      "**What to put in, and at what level of control.** Match the specificity to how fragile the task is. The guidance's image is a robot on a path: a narrow bridge gets exact instructions, an open field gets a direction.",
      "| Freedom | Form | Use when | Example |",
      "| --- | --- | --- | --- |",
      "| High | Prose heuristics | Several approaches are valid and context decides | A code review checklist |",
      "| Medium | A template or a script with parameters | A preferred pattern exists, some variation is fine | A report generator with format flags |",
      "| Low | One exact script, no parameters | The operation is fragile, order matters, consistency is critical | Run exactly `scripts/migrate.py --verify --backup`. Do not add flags |",
      "PostHog's version of the same rule, from writing skills for their own agents: be precise about goals, ambiguous about steps, because a skill that scripts every step breaks the moment the repo doesn't match what the skill expects.",
      "**Structure the folder for disclosure, not completeness.**",
      "- `SKILL.md` is a table of contents with the quick start inline and everything else linked. Keep it under 500 lines.",
      "- Keep references one level deep. The agent previews nested files with partial reads and misses the rest. Give any reference over 100 lines its own table of contents so a partial read still shows the scope.",
      "- Split references by domain so a sales question never loads finance schemas.",
      "- Put deterministic work in scripts the agent executes rather than code it generates: more reliable, zero context cost, consistent across uses. Say whether a script is to be run or read as reference. Scripts should solve errors rather than defer them to the model, and every constant should say why it has its value.",
      "- Red Hat's split is scripts for the mechanical layer and SKILL.md for the reasoning layer; applying it to a root-cause-analysis skill cut cost 26% at the same accuracy.",
      "**Patterns that measurably help.**",
      "- Workflows as checklists the agent copies into its response and ticks off, so validation steps are not skipped.",
      "- Feedback loops: run a validator, fix, repeat, and only proceed when validation passes. For batch or destructive changes, plan-validate-execute: write a plan file, validate it with a script that names what is wrong, then apply.",
      "- One default with an escape hatch, never a menu.",
      "- Input and output examples where style matters; templates whose strictness matches the need.",
      "- Consistent terminology. No dates that go stale; keep an old-patterns section in a collapsed block instead.",
      "**Know which kind of skill you are writing.** A capability skill fills a gap in what the model knows and should be retired once evals pass without it; a preference skill encodes how your team does things and is durable. SkillsBench's analysis says skills earn the most where they encode judgment or workflow the model is unlikely to recover from general pretraining alone: internal conventions, regulated workflows, brittle APIs. Restating familiar advice adds little and can displace a better default the model already had.",
      "**Keep it from rotting.** Separate durable structure from volatile content, point at a single source of truth such as the docs rather than copying it, and regenerate skills rather than patching them. Then the ordinary rules for code: version, test, gate merges on the eval suite, review by pull request, keep a rollback.",
      "## The description is the router",
      "The description is the only part of a skill the agent sees before deciding to use it, so it is a trigger, not documentation, and it is where most of the leverage is. Philipp Schmid reports 50% improvements just by improving the description, with no change to the body; Anthropic's skill-creator calls descriptions the primary triggering mechanism and notes that the model tends to under-trigger, so a description should be pushy.",
      "**What a description has to do.** Say what the skill does and when to use it, in the third person, with the words a matching request would contain. Anthropic's examples pair a capability clause with a trigger clause: extract text and tables from PDF files, fill forms, merge documents; use when working with PDF files or when the user mentions PDFs, forms, or document extraction. The failures are symmetric: too vague and the skill never fires, too broad and it fires for everything. Point of view matters because the text is injected into the system prompt. Claude Code adds an optional `when_to_use` field, appended to the description for the routing decision, with the pair capped at 1,536 characters.",
      "**Routing degrades with library size, and the cause is selection, not context.** Databricks measured it directly on SkillsBench tasks with libraries of 52, 102 and 202 skills on two models, 2,545 trajectories. At 202 skills the pass rate fell about 21 points against loading only the right skill. Decomposed, skill shadowing (picking the wrong skill, or none) accounted for about 14 points and was the only statistically significant effect; the extra context cost about 7 points and was indistinguishable from zero. A wrong skill is worse than no skill because it injects plausible but incorrect reasoning into the context. The SkillComposer work reaches the same place from the other side: on a large library, a task-conditioned subset beat loading everything on both accuracy and tokens, and matched the gold-skill upper bound. Red Hat's practical ceiling is one to three skills per task.",
      "**So test the trigger as its own eval.** The skill-creator's loop: write 20 realistic queries, a mix that should and should not fire; split 60% train, 40% held out; run each query three times to get a trigger rate; propose a description change; stop after at most five rounds and keep the best description on the held-out set.",
      "**What the router cannot fix.** Three quarters of the public skill corpus is badly described: a scan of 55,315 published skills found 26.4% with no routing description at all and over 60% of body content non-actionable; compressing descriptions by 48% and bodies by 39% improved functional quality by 2.8%. Overlapping descriptions in one library are the shadowing problem in miniature, and the fix is to narrow them against each other, not to make each one longer.",
      "## Failure modes seen in practice",
      "Skills fail in a small number of repeatable ways, and most of them are the skill being too present rather than too absent.",
      "| Failure | What it looks like | Evidence | Fix |",
      "| --- | --- | --- | --- |",
      "| The skill makes the task worse | Pass rate below the no-skill baseline on tasks the model already handled | 16 of 84 SkillsBench tasks went negative, one by 39 points; 125 functional failures and 182 efficiency regressions catalogued across two benchmarks | Paired eval on every eval; cut sections the baseline did not need |",
      "| Mandatory ceremony | Checklists and recipes become required work; the largest regression class is excessive verification | Harmful skills are not typically irrelevant but task-appropriate ones that turn guidance into mandatory steps | Describe outcomes and constraints; reserve exact sequences for fragile operations |",
      "| Over-triggering | The skill fires on unrelated requests and injects the wrong procedure | Shadowing is the dominant cost of a large library | Should-not-fire cases in the trigger eval; narrower, non-overlapping descriptions |",
      "| Under-triggering | The skill exists and never loads | 26.4% of public skills have no routing description | A pushy description with the request's own keywords; trigger rate measured over repeated runs |",
      "| Context bloat | Reference material loaded on every invocation | Ungated reference files are the biggest token sink; over 60% of body content non-actionable | Gate references behind links one level deep; scripts executed, not read |",
      "| Teaching to the test | Pass rate climbs on the evals the author can see and not on new questions | Self-generated skills averaged minus 1.3 points | A held-out split the loop never sees; grade on it once at the end |",
      "| Harness mismatch | The same skill lands differently in different agents | One harness used skills consistently (+13.9 to +23.3 points); another frequently neglects provided skills | Test every model and harness you ship to |",
      "| Rot | The skill describes an API or layout that has since changed | Skills break the moment the repo doesn't match what the skill expects | Point at the source of truth; regenerate rather than patch; retire capability skills once the baseline passes |",
      "The through-line is that a skill is a prior the model cannot easily override. When it is right it substitutes for model capacity: in SkillsBench, Haiku 4.5 with skills (27.7%) beat Opus 4.5 without them (22.0%). When it is wrong, or merely heavier than the task, the same mechanism works against you.",
      "## Evaluation: what to measure, and the formats compared",
      "Every serious source agrees on the order of operations: measure the model without the skill first, write the evals before the skill, and gate every change on a paired comparison. Anthropic's guidance says to create evaluations before writing extensive documentation and gives a five-step loop: find the gaps by running tasks with no skill, write three scenarios that test them, establish the baseline, write the minimum that passes, iterate. SkillsBench is the same loop at scale: every task runs with no skill, with the curated skill, and with a self-generated one, under deterministic verifiers.",
      "**Three things to measure, in this order.**",
      "1. **Does it trigger when it should, and only then.** A trigger eval is a list of realistic prompts, some that should fire the skill and some that must not, each run several times.",
      "2. **Does the answer change, on the questions the skill exists for.** Prompt plus expectations, with and without the skill, several attempts a side.",
      "3. **Does anything else get worse.** The same suite, every eval, not only the targeted ones.",
      "| Format | Shape | Grader | Best for | Weakness |",
      "| --- | --- | --- | --- | --- |",
      "| Expectation list | Prompt plus a list of verifiable sentences | A judge model reads the answer against each expectation; term matching as a fallback | Knowledge and explanation skills | Expectations drift into vocabulary tests unless a judge reads them |",
      "| Assertions and verifiers | A script or test that inspects the output or the environment | Code | Anything with a checkable end state | Brittle to valid variation; penalises 96.12 against 96.124991 |",
      "| Rubric | Scored dimensions | A judge, one dimension per call | Open-ended output, pairwise comparison | Needs calibration against a human gold set or it measures the judge |",
      "| Task outcome | A multi-step task with the final state checked, transcript recorded | Code on the outcome, judge on the transcript | Agentic skills | Expensive; ambiguous tasks produce ambiguous verdicts |",
      "| Trigger set | Prompts labelled should and should not fire | Code: did the skill load | The description | Says nothing about the body |",
      "| Paired A/B | Same evals, same model, two versions of the skill | Whatever the suite uses, identical on both sides | Deciding whether an edit ships | Needs enough attempts per side to beat variance |",
      "The skill-creator's `evals.json` is the common denominator: a skill name, then evals with an integer id, a prompt, a human-readable expected output, optional input files, and expectations as verifiable statements. Grading writes a file with text, passed and evidence per expectation, a summary with a pass rate, execution metrics and timing. A benchmark aggregates runs with and without the skill with mean, standard deviation, min, max and a delta. Anthropic's platform docs show the same idea and note there is no built-in runner: users create their own evaluation system, and evaluations are the source of truth.",
      "**Writing the expectations.**",
      "- A good task is one where two domain experts would independently reach the same pass or fail verdict.",
      "- Expectations are objectively verifiable and read clearly in a results viewer; do not force assertions onto subjective tasks.",
      "- Do not over-specify the path. Agents regularly find valid approaches eval designers did not anticipate, so grade outcomes and the few steps that matter.",
      "- Balance the set. A suite that only checks the skill fires when it should produces a skill that fires for everything.",
      "- Give the judge a way out: an unknown verdict when it lacks the information, and one dimension per judge call rather than one judge for all.",
      "- Read transcripts. A saturated suite at 100% catches regressions and nothing else; refresh it.",
      "**Ground the expectations in the source, not in the model.** Deterministic verifiers and claim-level evidence both exist because a judge checking an expectation that is itself wrong produces a confident, wrong number. Where the skill documents a codebase, every expectation should be traceable to a page or a symbol, and an expectation the source contradicts should be dropped rather than graded.",
      "## Statistical hygiene",
      "One run of a suite is a sample, not a result, and most published skill numbers are single runs.",
      "**Run every question more than once and report two numbers.** Report pass@k (at least one of k attempts succeeds) when one success is what matters, and pass^k (all k succeed) when a user gets one attempt and no retry. The gap between them is the finding: a 75% per-trial agent passes all three of three attempts 42% of the time. Three attempts is the floor that makes the two distinguishable.",
      "**Put an interval on every rate.** A Wilson score interval is the right tool at the sample sizes skills get: a nominal 90% from five trials has an interval wide enough to include 55%, and the normal approximation misbehaves near 0 and 1, which is where eval rates live.",
      "**Measure the noise floor before claiming a lift.** Run the same configuration twice and record the spread of the per-attempt score. A difference between two skills smaller than that spread is not a difference.",
      "**Decide what counts as a move before you look.** With three attempts a side, one expectation flipping once is within variance; a rule such as moved only when the gap is two of three, decisive at zero to three, set in advance keeps the verdict from being read off the noise. Fisher's exact test on the two-by-two tells you the floor: at three attempts a side the smallest attainable two-sided p is 0.1, so significance in the textbook sense is out of reach and the pre-set threshold is doing the work.",
      "**Hold a third out.** Any loop that edits the skill against a score will climb that score. Split the questions before the first edit, iterate on the training split, score the held-out split once at the end, and ship only if the held-out number is within noise of training.",
      "**Treat the judge as an instrument that drifts.** Keep a human-labelled gold set of 200 to 500 traces per rubric, refreshed quarterly; calibrate monthly with Cohen's kappa and an alert at 0.6; uncalibrated judges drift within 60 to 90 days. Use a different model family from the generator, randomise slot order in pairwise comparisons, penalise verbosity in the rubric, ask for reasoning before the score in a fixed JSON shape, and pin the judge's temperature and version.",
      "**Count what did not run.** An attempt that errored is not a zero; it is missing. Exclude it from the rate, say how many were missing, and refuse to rank a model that answered under most of the suite. Record provenance with every run so two runs can be told comparable or not.",
      "## What my own data says",
      "My suites run every two days across 24 models with the same judge. The table below is one of them: twelve skills for one protocol, 42 questions, the mean pass rate per model with the skill in the system prompt and without.",
      "| Model | No skill | With the skill |",
      "| --- | --- | --- |",
      "| claude-opus-5 | 56% | 99% |",
      "| claude-opus-5-5 | 76% | 97% |",
      "| claude-sonnet-5 | 42% | 95% |",
      "| claude-haiku-4-5 | 11% | 95% |",
      "| gpt-5.5 | 35% | 92% |",
      "| gpt-6-astra | 46% | 94% |",
      "| kimi-k2.6 | 34% | 97% |",
      "| gpt-oss-120b | 16% | 97% |",
      "| qwen3.8-27b | 43% | 97% |",
      "| gemma-4-26b | 38% | 89% |",
      "| mistral-small-3.1-24b | 11% | 41% |",
      "| llama-3.3-70b | 8% | 24% |",
      "| llama-4-scout-17b | 10% | 10% |",
      "Skills close most of the gap between models. Fifteen of nineteen models score 89% or more with the skill in context; without it the best scores 76% and the median is in the thirties. The models at the bottom are small open-weight models that do not use the material (one is 10% either way), which is the harness-mismatch finding seen from the model side: a skill helps a model that reads it.",
      "**Loading every skill is worse than loading none.** On an 89-prompt onboarding suite, the layer that put all 43 skills into the prompt scored below the no-skill baseline on 58 of 89 prompts. A router that picks at most three skills from the descriptions, and an oracle that loads the one labelled skill, both land within a point or two of baseline on every frontier model. The router finds the labelled skill on 58 of 89 prompts, a 65% hit rate, which is the Databricks shadowing result reproduced on a 43-skill library.",
      "**Variance is the size of most reported effects.** Across the published models, between 18 and 53 of 158 questions came out differently on a second or third attempt at a pinned temperature. That is why every run here asks three times, reports pass@3 and pass^3, and treats a one-flip difference as nothing.",
      "**The judge and the keyword matcher disagree, and the judge is right.** On one security skill the term matcher passed 8 of the 19 expectations the judge rejected: the model used the right words without saying the right thing. An A/B graded by term matching measures vocabulary.",
      "**Held-out splits catch tuning, and the loop is noisy.** My skill generator drafts a skill from a docs page, iterates on two thirds of its questions and scores the last third once. On the same page, two runs gave opposite verdicts: 81.8% held out against 92.0% in training (rejected), then 100% against 95.8% (accepted). Baseline was 44.4% both times. One run of the loop is not a verdict either.",
      "**Edits regress things they were not about.** The first paired A/B on a real commit, which clarified where a CLI command works, moved nothing on the expectations it was about and dropped one unrelated expectation on a small model from 3 of 3 attempts to 0 of 3. Run the whole suite, not the part the author was looking at.",
      "**Fact-check the expectations.** Of 300 claims a reviewer extracted from agent-built integrations, 15 were verified against the docs, 113 contradicted, 172 unverifiable. Expectations written from memory inherit the same error rate.",
      "## Tooling",
      "No tool runs the whole loop end to end, and the `evals/evals.json` shape from Anthropic's skill-creator has become the interchange format.",
      "| Tool | What it covers | Grading |",
      "| --- | --- | --- |",
      "| skill-creator (Anthropic) | Draft, with-skill vs baseline runs, assertions, grading, a benchmark viewer, description trigger optimisation | A grader subagent on the expectations; pairwise comparison with a rubric |",
      "| skill-lens | CI runner for a skill directory; reads `evals/evals.json` | Its own graders; emits JUnit XML, a Markdown summary and an exit code |",
      "| agent-skills-eval | Spec validation plus an evals runner | Per the agentskills.io guide |",
      "| skills-ref | Frontmatter and naming validation only | None |",
      "| promptfoo | Prompt and agent evals from YAML; providers compared side by side | Deterministic assertions plus an LLM rubric |",
      "| Inspect (UK AISI) | Dataset, solver, scorer; sandboxed multi-turn agents; 200+ benchmarks | Exact, match, model-graded QA and fact, custom |",
      "What none of them do for you: hold out a split, decide a movement threshold, calibrate the judge against people, or tell you the noise floor. Those are suite design, and they are where the numbers become trustworthy or not.",
      "## Checklist",
      "**Before writing**",
      "- Run the model on five to ten representative tasks with no skill and write down what it got wrong. If nothing, do not write the skill.",
      "- Write the evals from those failures, as `evals.json` with prompts and verifiable expectations, and check every expectation against the source it comes from.",
      "- Split the evals before the first draft. A third is held out and never seen by the loop.",
      "- Measure the baseline, three attempts a question, and record its noise floor.",
      "**Writing**",
      "- Description in the third person, what plus when, with the request's own keywords, under 1,024 characters. Write it against the other descriptions in the library so none overlap.",
      "- Body under 500 lines and under 5,000 tokens; quick start inline, everything else linked one level deep; references over 100 lines get a table of contents.",
      "- Every paragraph passes the test: would the model get this wrong without it. Delete the ones that do not.",
      "- Freedom matched to fragility: outcomes and constraints by default, an exact script only where order matters.",
      "- Deterministic work in scripts the agent runs, with errors handled and constants explained; dependencies listed; MCP tools fully qualified.",
      "- One default with an escape hatch; consistent terms; no dates; old patterns in a collapsed section.",
      "**Measuring**",
      "- Trigger eval: 20 prompts, should and should-not, three runs each, 60/40 split, at most five description rounds.",
      "- Paired eval on every question of the suite, with and without, three attempts a side, same judge and temperature both sides.",
      "- Judge reads the answer against each expectation; term matching kept as a second opinion; judge pinned, versioned, calibrated against a human-graded set.",
      "- A movement threshold set before looking, intervals on every rate, errored attempts reported as missing.",
      "- Ship only when the held-out number is within noise of training and nothing moved down.",
      "- Test on every model and harness you ship to; small models show whether the skill carries enough, large ones whether it over-explains.",
      "**Keeping**",
      "- Version, review by pull request, gate merges on the suite, keep a rollback.",
      "- Point at the source of truth rather than copying it; regenerate rather than patch.",
      "- Re-run the baseline on each new model generation and retire a capability skill the moment it passes without it.",
      "- Refresh a saturated suite; a 100% suite only catches regressions.",
      "## Sources",
      "- Agent Skills specification, agentskills.io/specification",
      "- Skill authoring best practices, platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices",
      "- Equipping agents for the real world with Agent Skills, anthropic.com/engineering",
      "- Demystifying evals for AI agents, anthropic.com/engineering, January 2026",
      "- Skills in Claude Code, code.claude.com/docs/en/skills",
      "- skill-creator and its schemas, github.com/anthropics/skills",
      "- SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks, arXiv 2602.12670",
      "- More Skills, Worse Agents? Skill Shadowing Degrades Performance When Expanding Skill Libraries, Databricks, arXiv 2605.24050",
      "- SkillComposer: Generative Skill Composition for LLM Agents, arXiv 2606.32025",
      "- SkillReducer: Optimizing LLM Agent Skills for Token Efficiency, arXiv 2603.29919",
      "- Agent Skills Can Be Harmful: An Empirical Study of Skill-Induced Failures in LLM Agents, arXiv 2608.11888",
      "- How to write effective AI agent skills: 6 data-backed practices, Arize",
      "- What nobody tells you about writing agent skills, PostHog",
      "- Building skills for AI agents: pitfalls and best practices, Red Hat Emerging Technologies",
      "- 8 Tips for Writing Agent Skills, Philipp Schmid",
      "- LLM-as-Judge Best Practices in 2026, Future AGI",
    ],
  },
  {
    id: "p7",
    links: [
      { label: "Code example validator", href: "https://github.com/jessiemongeon1/sui-docs-example-validator" },
      { label: "Docs drift alert", href: "https://github.com/jessiemongeon1/sui-docs-drift-alert" },
      { label: "Style guide checker", href: "https://github.com/jessiemongeon1/style-guide-checker" },
      { label: "Agent-friendly docs check", href: "https://github.com/jessiemongeon1/af-docs-check" }
    ],
    title: "A documentation-quality system for people and agents: every page, every pipeline, and what each one measures",
    dek: "Forty-one pages, twenty-four jobs, two public boards, and the failures that decided how the numbers are weighed.",
    tag: "Evaluation",
    date: "Oct 13, 2026",
    read: "37 min",
    accent: "blue",
    body: [
      "This is a report on a documentation-quality system I built and run: five documentation sites, two public repositories of agent skill files, twenty-four CI workflows, and a dashboard of forty-one pages that joins everything they produce. It describes the goal, the layout, every page of the dashboard and the pipeline behind it: what each one measures, how it measures it, what tools it uses, what it writes, and what it taught us. Product, vendor and model names are left out on purpose; every figure was read from the code or the committed data on the day of writing.",
      "## The goal",
      "Documentation has two readers: a developer, and the AI agent the developer increasingly works through. The team's job is to make both succeed, and the only direct way to know whether that is happening is to measure it the way those readers experience it: ask the questions they ask, run the tasks they run, read the pages they read, and check whether the pages carry the answers.",
      "The system answers four questions continuously, with the evidence attached to each answer:",
      "1. **Is the documentation correct?** Against the source code it describes, the sibling pages it should agree with, and each page's own declared goal.",
      "2. **Can a model use it?** With the documentation in context, does a model answer developer questions and finish developer tasks it could not without it, and by how much?",
      "3. **Where is the work?** Which pages and gaps, ranked by how many readers they affect and how badly, with the measurement that produced each item sitting next to it.",
      "4. **Did the fixes land?** Which proposed changes became merged pull requests, which were closed, and whether the numbers moved afterwards.",
      "A measurement that cannot be traced to a page a writer can open, or to a change a reviewer can merge, is not kept on the dashboard.",
      "## The shape of the system",
      "**Measurement jobs.** Twenty-four CI workflows, fifteen scheduled and nine dispatch-only. Deterministic checks run nightly and every six hours; model-driven evaluations run on crons from every 48 hours to weekly, each as a matrix of one job per model, and per context layer where a comparison needs one. Every job writes JSON reports into the repository and commits them.",
      "**A data layer in git.** About 350 MB of reports: per-model evaluation results, roughly 1,700 agent transcripts, a findings ledger per site, dated analytics snapshots, a model registry, and dated archives of every run. Committing the data is deliberate: a build on a machine with no access to the pipelines still has the last good numbers, every number has a commit and a date, and a report nobody reads today can still be opened later. The cost is repository growth, covered at the end.",
      "**A prerendered dashboard.** A React application that reads the reports at build time and renders 41 routes, 1,874 prerendered pages in all (one per documentation page, per audit snapshot, per analytics snapshot and site), plus 16 API routes that dispatch workflows, open issues or write to the ledger. Nothing is computed on request. The dashboard sits behind single sign-on; two public leaderboards, one per skill repository, live in the skill repositories and are rebuilt from published score cards.",
      "### The tools underneath",
      "| Tool | Used for |",
      "| --- | --- |",
      "| A CI service with reusable workflows and job matrices | Every pipeline; one reusable workflow carries the shared logic for all model evaluations |",
      "| An agent SDK with a session, a tool loop and a provider catalogue | The harness every model evaluation runs through: one client for two frontier providers and a gateway serving fourteen open-weight models |",
      "| A sandbox with four tools (write file, read file, list files, run command) | The agentic suites: the agent builds real projects and the harness runs the compiler and tests on them |",
      "| A small, fast model as judge at temperature 0 | Grading answers against written expectations in the knowledge, onboarding and A/B suites |",
      "| A deterministic term matcher | The judge's cross-check, and the fallback grader when the judge cannot answer |",
      "| A lexical index over the documentation checkout (headings as the unit, tf-idf with an exact-phrase bonus) | Fact-checking review findings and proposed edits against the documentation at the commit under test, with a verbatim quote required |",
      "| The platform's compilers, test runners and package managers, pinned by version | The code-example validator and the agentic suites' validations |",
      "| A web-analytics API and the documentation assistant's API | The weekly analytics report, page weights, coverage gaps, adoption |",
      "| A third-party documentation-health scorecard CLI | A weekly external score per site, up to 750 links each, with history |",
      "| A static React framework, prerendering from committed JSON | The dashboard |",
      "## The home page",
      "The home page is a control room. Four cards at the top carry the numbers that mean work: open findings awaiting a fix, draft pull requests the pipelines opened and are waiting on a person, pages failing their declared goal, and expectations in the skill evals that contradict the documentation. Below them, every pipeline is listed in four groups (model evaluations, competitive and adoption, analytics and reporting, tools) with its last run and a link to its page. Six legacy routes redirect into the pages that replaced them, so old links keep working.",
      "## Documentation health",
      "### Sites",
      "One card per site and one page per site. The card is a point-in-time health check made at build time: the site is pinged and its status code and response time recorded; its `llms.txt` is fetched and its presence and size recorded; the latest external scorecard score is shown beside the previous one; the style-guide audit's counts are shown; the assistant's question summary for the site is shown; and the content audit's summary (pages, pages with issues, pages with a goal, pages passing it) is shown with its trend across runs. The per-site page adds the analytics trend across every weekly snapshot and the open-fix count from the ledger.",
      "The external scorecard runs with the weekly audit against six site URLs through a third-party CLI that checks up to 750 links per site and reports a scorecard of named checks; checks a site genuinely cannot pass (a documentation site with no release notes, say) are skipped per site, a known-flaky cache-header check is retried up to three times, and the current result is rotated into \"previous\" before the new one is written, so the card can always show the delta.",
      "### Content quality (the audit)",
      "**Measures** what a careful reviewer would say about every page, in three layers plus a model's review.",
      "**Layer one, deterministic base checks** on every page: frontmatter present and well-formed; staleness, from the file's last change in git; broken links and images; code-fence languages; TODOs left in the text; word count; duplicate content. **Layer two, the goal checklist**: each page's frontmatter declares a goal and a list of things the page must do; the audit evaluates each requirement and records pass or fail. **Layer three, the concept map**: where a site carries a concept map, pages are cross-referenced against it. On top of those, an **extractability score** (the \"GEO/AEO\" figure on the dashboard) is computed deterministically from five components: structured frontmatter (the questions the page answers, a one-paragraph answer, description, keywords), question-shaped headings, a direct opening answer, code-to-explanation balance, and link density.",
      "**The model's review.** For every page with a declared goal, a model (a small, fast one in the scheduled run) is given the page and the goal and returns four scores from 0 to 100 with the issues under each: **comprehension** (can a developer understand this without prior context: unexplained jargon, missing prerequisites, flow), **accuracy** (are the API names real, are the code patterns valid for the current language edition, are version-specific claims current), **coverage** (are subtopics, edge cases and the common questions addressed), and **agent readiness** (are commands copy-pasteable, are there input and output examples, is the structure extractable). It also judges whether the page achieves its declared goal.",
      "**Writes** a baseline per site with its previous version kept beside it, an audit history, and a path-health history; it then runs the goal-alignment analysis (below) and a cross-signal correlation that classifies the assistant's question themes from two to four weeks earlier against recent pull-request activity, to ask whether what people were asking about is what got changed.",
      "**Cadence.** Weekly, Monday, for all five sites; on demand for one. **What it taught us.** A reviewer's notes are not all issues, so the dossier drops a note that only praises and keeps one that praises and then qualifies. And volume is not severity: the audit produces 6,755 of the 7,661 action items on the largest site, almost all low or medium; any ranking that counted items would rank by how much the reviewer wrote.",
      "### The correspondence checks, the ledger and the proposer",
      "**Measures** whether each page agrees with the code it documents and with the pages around it. Sixteen check modules, each comparing one kind of claim with its source:",
      "- documented smart-contract function signatures against the framework source, and documented Rust signatures against theirs;",
      "- documented RPC services and methods against the pinned protocol definitions;",
      "- import selectors against the packages as published, installed fresh for the run;",
      "- walkthrough line references against the files they quote;",
      "- CLI flags, HTTP endpoints and SDK types against the current source;",
      "- redirect destinations, frontmatter schema, code-fence languages, MDX components and their links, typos;",
      "- facts a page asserts about the source; whether the skills catalogue a page cites exists; whether a page's migration advice conflicts with another page's; and an \"eval reality\" check comparing what the evaluation suites expect against what the pages say.",
      "**Grades** deterministically and refuses to grade nothing. A check reports how many items it inspected; a check that inspected zero items on a site that should have them is marked **vacuous** and treated as an error, because a check that never ran is indistinguishable from one that found nothing. A site may declare a check optional where it genuinely has no matching content.",
      "**Writes** a findings ledger per site. Each finding carries a rule, a file and line, the current text, a proposed replacement where the check can write one, a tier (A, B or C by how actively misleading the page is, B the most), a confidence, the evidence it was checked against, and a status: `open`, `pr-open`, `fixed`, `rejected` or `dismissed` (the dashboard's dismiss button writes that last one). The ledger persists between runs, so a finding a person closed is never proposed again. As of writing the two ledgers hold 278 and 711 findings, 174 and 645 of them fixed.",
      "**Proposes.** The proposer reads the open findings, verifies each replacement against a fresh checkout, builds the code examples a change touches through the snippet validator (a patch that edits a code block is refused rather than shipped unbuilt), fact-checks any prose claim against the lexical index, and opens one pull request per theme per site, updating it in place on later runs. Two companion jobs feed it: an **upstream monitor** that watches the platform repository's release notes, has a model identify documentation impact in each merged change, and drafts the edits; and a **style-guide audit**, run separately, that polls the documentation repositories for open pull requests touching pages, sends each changed page to a model for review against the team's style-guide skill, and records which pull requests it has audited; the sites page shows its counts.",
      "**Cadence.** Nightly at 06:00 for the full set with proposals; every six hours in drift mode for sites whose upstream source changed since the last successful run. **What it taught us.** The merge rate is the number this pipeline should be judged by, and nothing was showing it. Over the thirty days before this report, on the largest site, the proposer opened 87 pull requests; 26 merged and 61 were closed. By theme: content-quality edits 48 opened, 21 merged; contradictions 9 opened, 1 merged; absolute self-links 9 opened, 0 merged; frontmatter 6 opened, 0 merged. A check can be right about a page and still produce a pull request a reviewer closes. Merge rate per theme is going onto the dashboard; which themes keep proposing is the team's decision.",
      "### Code examples",
      "**Measures** whether the code examples the documentation embeds still build and pass. The validator clones the documentation repositories, discovers 68 examples (31 smart-contract packages, 35 TypeScript projects, two of unknown type) and the inline snippets, and runs each example's steps with pinned toolchain versions recorded in the report: for a contract package, build then test; for a TypeScript project, install with its package manager then build or typecheck. Strict mode: a step that fails fails the example. 110 of 117 steps passed on the last nightly run. Each example records which documentation pages reference it, so a failing example becomes an action item on every page that embeds it.",
      "A companion **snippet pattern scan** reads every inline snippet in the pages and checks it against the deprecated patterns the skills themselves name (an old syntax form, a retired import path), so a page can be flagged for teaching a pattern the skills tell agents to avoid.",
      "### Visitor analytics",
      "**Measures** who reads what, where they leave, and what they asked. A weekly job (ceiling raised to four hours this month after three cancelled runs) pulls, per site, a bundle from the analytics API (top pages with visitors, pageviews, time on page and scroll depth; goals and custom properties; sources, filtered by a referrer allow-list and deny-list) and a bundle from the assistant's API (every thread, reduced to question-and-answer pairs, with the page the reader was on; evaluation traffic recognised and excluded). A model pipeline then classifies the questions in batches into categories and topics, normalises topic names, synthesises a per-site analysis with recommendations, each with a scope, a why-now and an expected impact in one sentence, and fact-checks each recommendation, keeping the note. Journeys yield entry pages and bounce rates; questions per pageview yield coverage gaps.",
      "**Writes** a dated snapshot per run (raw analytics, raw questions, journeys, coverage gaps, the final analysis per site) plus a `latest` copy; the dashboard renders one page per snapshot per site, and the per-site trend. The nightly checks job then builds a **worklist** per site that joins the ledger's findings with the audit's signals and the analytics, resolving each recommendation to a route.",
      "### Content quality signals",
      "A ranked list of documentation improvements backed by converging signals: the assistant's questions by topic (total, distinct topics, how many need attention, the assistant's own confidence), agent failures from the evaluation suites, the analytics report's recommendations, and the content audit's scores. The topics are concrete (\"configuration and dependency setup\", \"object transfer patterns\", \"testing lifecycle\", \"SDK import paths and client migration\"), and each row shows which of the four signals point at it.",
      "### Docs fixes: the per-page dossier",
      "Twelve of the jobs above say something about a specific page, and for a long time each said it on its own page. The dossier joins everything per route and is the dashboard's work queue; the old worklist and writer-queue routes redirect into it.",
      "**Identification.** Every source names a page differently (a content file, a URL, an analytics path, an assistant origin) and all are reduced to one route per site by rules that mirror the worklist's. Files that are not pages get a pseudo-route under a configuration section; include fragments are kept without a URL. A page exists in the join the moment any source names it. Traffic alone does not make a page work.",
      "**Action items.** Each item is a sentence a writer can act on, with its source, a kind, a severity and the evidence that produced it. Severity is set per source by rule, not per item by judgement: an audit accuracy note on a page scoring under 70 is high and above it medium; a clarity or coverage note under 70 is medium, otherwise low; a declared-goal check the page fails is high; a ledger finding is high, medium or low by tier B, A, C; a broken link is medium and a broken anchor low; an orphan is low; an entry page with a 90% bounce and 50 or more entries is high; a page whose readers stop before 40% is medium; an assistant page with at least three questions is high when questions exceed pageviews; a builder-path step rated missing is high and partial medium; a failing embedded example is high; an agent task resolved under half the time is high and under 80% medium. Filtered before an item exists: praise, closed and dismissed findings, dead runs, reviewer findings the fact check contradicted, questions asked from the homepage widget, pages with fewer than three questions, and behaviour on pages with too little traffic to mean anything. Three hundred hardcoded-address hits on one site collapse to one item per page naming the lines.",
      "**Scoring.** A page's score is how much the page matters times how much is wrong with it, with the second part damped:",
      "`score = weight × (1 + ln(1 + Σ severity))`, with high = 1.0, medium = 0.5, low = 0.2",
      "The log is the design decision: forty low notes cannot outrank one wrong signature on a busy path. The weight starts at 1 and is multiplied by every condition that holds, with the constants read at build time from the same file the worklist uses:",
      "| Condition | Multiplier | Threshold |",
      "| --- | --- | --- |",
      "| On a primary reader path | ×1.2 | the site's getting-started, develop and finance sections |",
      "| Failing its declared goal | ×1.5 | the audit's goal check |",
      "| Untouched for a long time | ×1.5 | over 180 days |",
      "| Low extractability | ×1.4 | score under 40 |",
      "| High traffic | ×1.8 | visitors at or above both the site's 90th percentile and 1% of its total |",
      "| Medium traffic | ×1.3 | at or above both the 60th percentile and 0.25% of total |",
      "| Read repeatedly | ×1.2 | pageviews per visitor at or above 1.8 |",
      "| Readers stop early | ×1.3 | average scroll depth under 40% |",
      "| Readers leave the site | ×1.3 | bounce rate at or above 90% |",
      "| Readers ask the assistant | ×1.6 | one or more questions per pageview |",
      "The traffic cuts come from the site's own distribution and a page must clear both a percentile and a share of total traffic: on a site with 500 routes, a median of two visitors and a top page of 800, the 90th percentile alone is 14 visitors. Every multiplier that fires is written into the page's \"why\" list under its title. The top page on the largest site at the last build carried five multipliers (weight 5.05) and two high, five medium and 22 low items (evidence 8.9) for a score of 16.64; the median page scores 3.7.",
      "**The button.** Each dossier page can send its full dossier and the page source to a strong model with the instruction to change only what an item justifies, tracing every edit to an item number; never to invent a fact; to keep frontmatter, imports, components and code fences intact; to apply the ledger's proposed replacements verbatim; to treat reader-behaviour and assistant items as \"readers needed this and did not find it\" and act only when the answer is already on the page; and to prefer the smallest edit. The revision is refused if it is empty, shorter than half or longer than twice the original, missing the frontmatter or any of its fields, missing any import line, or introduces an unbalanced code fence. What passes becomes a draft pull request, updated in place if one is open, whose body is the model's own account read against the dossier: what changed and which items each change addresses, which items were skipped and why, the page's signals, and a link back to the dossier.",
      "### Builder paths",
      "Ten end-to-end developer journeys, each written for an archetype (a finance developer integrating an order book, a payments developer building a consumer app, an agent developer storing and retrieving data, a developer building compliant token systems) and audited by hand into 12 to 26 steps. Each step names the documentation pages and skills a developer would need at that point and rates the documentation's coverage of it as covered, partial or missing; each path carries a score and a list of gaps with a priority, a problem, a solution and the evidence URLs. Three jobs keep the paths honest: a **goal-alignment analysis** that has a model compare every linked page's declared goal against every step across every path and flag pages linked to the wrong step; a link check over every URL the paths cite (last run in September); and a **re-evaluate** API that re-analyses a path with a model and writes newly found gaps back into the path file. The dossier turns partial and missing steps and open gaps into items on the pages they cite.",
      "## Knowledge and skills",
      "### Skills eval results, and the public boards",
      "**Measures** how well a model answers real developer questions, and how much the skill files add. This is the public leaderboard.",
      "**Reads** the suite, assembled at run time from an evals file beside every skill in the public repository: 156 questions for the platform's skills and 42 for the sister product's, each with a prompt and a numbered list of written expectations. Expectations must be sourced to a documentation page; on the platform's suite 155 of 156 are, and the one that is not is recorded as a defect in the suite. Skills are mapped onto four pillars (31, 29, 80 and 16 questions on the platform's suite), uneven because the evals were written per skill and grouped afterwards.",
      "**Runs** every model in the registry in two context layers. **Baseline**: the prompt alone, with read, grep and list tools over a directory containing nothing but a README saying it is intentionally empty (an open-weight model once spent eight tool rounds listing the empty directory until the request outgrew its window). **With skills**: the skill's text in the system prompt and its files on disk for the tools to read. Three attempts per question, a default set this month after a long period at one. A core trio of models runs every 48 hours with the skills; both layers run on Wednesdays; the full registry runs on Sundays.",
      "**Grades** with the judge: each answer against the numbered expectations, a pass or fail and a reason per expectation, by position in the list the judge was sent (it rewords expectations when it echoes them). The term matcher grades alongside; it extracts the identifiers from an expectation (an import path, a class name) and falls back to the expectation's significant words, treats negative expectations (\"does NOT recommend…\") specially, and does not penalise an answer that names a forbidden thing only to warn against it. The two graders' disagreement is printed per run, between about ten and fifty percent on recent runs, mostly the matcher failing what the judge passes. Expectations are counted, not questions.",
      "**Writes** one result file per model per layer, and a **card**: the model, the layer, expectations met per question, the judge, the attempts, the empty answers, the suite fingerprint it was scored against, and its source (pipeline or community). Cards go to the public repository by pull request; the board is a function of the cards plus the skills they were scored against, rebuilt at deploy time. A card scored against an older fingerprint is marked, not ranked; a card covering under 90% of the suite is marked partial, not ranked. Anyone can run the suite on their own model from the runbook in the public repository and submit a self-graded card (shown beside the ranking) or their raw answers, which a maintainer grades with the same judge so the card ranks.",
      "**The number.** A run's score is the mean of its four pillar scores, not the pooled pass rate. The headline the team reads is the **lift**, with skills minus without. On the platform's board as of writing, frontier models score 82 to 97% with the skills and 31 to 70% without; open-weight models 8 to 89% with and 7 to 47% without. On the sister product's board, twenty models score 89% or better with the skills, with lifts from +23 to +82 points.",
      "**What it taught us.** The suite's identity is a fingerprint over eval ids and expectation counts. When every eval was renamed, every published card stopped joining the suite; a matcher that identifies an eval by its expectation text recovered 106 of the 113 ids that no longer resolved, taking the frontier cards from 29% coverage to 97%. Three models score 97% with the skills; the useful signal is the lift and the open-weight tail. Twice in one week a scheduled run went red on a validator inside the public repository after every leg had measured correctly, so the publishing step can no longer fail a run.",
      "### Eval coverage",
      "Where the skill library is weak, and the exact questions that prove it. The page reads the public board's cards and drills from pillar to skill to the individual evals that the most models fail, each with the documentation page it grades against. It replaced two pages that answered the same question at two zoom levels and ended by linking to each other. It is internal on purpose: the public board shows what models get right; this shows what they get wrong, which is a work queue.",
      "### Run history",
      "Every evaluation run writes a dated archive under a per-pipeline history directory, and this page lists them. None survived at first: the artifact upload matched top-level reports only, a one-level glob that never saw the subdirectory, and the collect step flattened what it found. Both are fixed; the archives from before were reconstructed from the newest result file per model, which carries the run's own timestamp.",
      "### Skill gaps",
      "**Measures** which expectations models keep failing, and what edit would fix them. The analyser reads every model's result file for the suite and lists expectations that three or more models fail, grouped by skill, plus clusters of related failures across skills as candidates for new skills. Each failing expectation carries its own verification against the documentation; expectations the documentation contradicts are listed as such and never proposed. For the rest, a proposer has a model draft a small number of anchored edits (insert a section after a line, or replace a line) from the verbatim passages that verified the expectation, extracts every factual claim in the draft, checks each against the documentation, drops any edit with an unsupported claim, and writes the surviving proposals; with a token it opens one draft pull request per skill. The page shows the suggestions, the proposals and whether a pull request exists. A separate **A/B tool** can then run the same eval, model and prompt against the main branch's skill file and the pull request's, several attempts a side, and report the change on the expectations the edit targets.",
      "### Skills format analysis",
      "One experiment, kept as data so the page cannot drift from it: does how a skill is written change what a model does with it? One skill, four rewrites, eight evals, ten attempts each, 56 expectations. No skill at all met 19; the skill as written met 18 at 14,200 tokens of context; a rewrite for salience met 18; a rewrite to a published skill-format guideline met 15 at 1,054 tokens; a worked-example variant is pending. On that skill and that model, format did not help, and the shortest version cost the most. The page says so and leaves the question open.",
      "### Skill routing",
      "**Measures** the thing every other evaluation skips. Every other runner hands the model the correct skill by name; in production the agent sees one description per skill and has to choose, so the description is the product and nothing tested it.",
      "**Runs** every eval prompt (158 cases against 32 descriptions on the last recorded run) through a small router model at temperature 0, given only the catalogue's names and descriptions; the label is the skill that owns the eval. Three catalogues: each repository alone, and both together, because a developer with both installed sees one list and a cross-product collision only shows there. Weekly, one cheap call per prompt.",
      "**Writes** top-1 accuracy and recall at three, the skills never picked for their own prompts, the skills over-picked for prompts they do not own, the confusable pairs, and a row per skill. Then, for each skill the router gets wrong, a strong model drafts a replacement description from the prompts it lost, the description that won them and the skill's own body; the router is re-run on the affected prompts; and the result is recorded with before and after for both skills, kept only when the skill routes better and its rival no worse. Nothing is applied; a person opens the pull request. Last recorded run: 75% top-1, 92% recall at three, two skills losing their own prompts to a broader neighbour three times each.",
      "### The authoring tools",
      "Two interactive pages, moving to their own repository with the A/B tool. **Test a skill**: paste a skill file and its evals, pick models, and see every expectation with and without the skill, three attempts a side, graded by the same judge. **Generate a skill from a page**: the baseline is measured before anything is written, because a skill teaching what the model already knows costs context on every request and returns nothing (a strong model answers 64.5% of the published suite with no skills at all); the generator may answer \"no skill needed\" and stop, and that is a successful run; a third of the questions are held back and scored once at the end, because editing a skill until its own evals pass always converges and nothing inside the loop can tell that from a skill that learned the subject.",
      "## Agents",
      "### End-to-end integration testing",
      "**Measures** whether an agent can complete a real development task in a sandbox, and what it got wrong.",
      "**Reads** 17 task definitions in the general corpus (scenario testing, capability patterns, derived objects, integrating a privacy service, an enclave, an indexer, a marketplace, a coin treasury, a flash loan, display metadata, modern syntax, transfer policies, event listeners, mixed-fund balances, an RPC migration, a package upgrade, failing tests) and 22 in a finance corpus (building protocols from scratch, integrating existing ones, quantitative strategies, cross-venue, risk management, structured products). Each task has a prompt, the documentation pages it is built from, a rubric with common and task-specific criteria, and mechanical validations: a file exists; a file contains these patterns and not those; a dependency is pinned to something current rather than whatever the model remembers; a command succeeds (the compiler, the test suite); a linter passes; and, in the finance corpus, a placeholder rejection that fails any file containing the words a model writes when it does not know the answer.",
      "**Runs** the agent in a sandbox with four tools: write a file, read a file, list files, run a command. Three modes. **Baseline**: four turns, prompt only. **With skills**: four turns, skills loaded. **Oracle**: eight turns, skills loaded, with a second model watching every turn: when the validation score has not improved since the previous turn it drafts a hint from the errors, the skills and the baseline run's transcript, and injects it as the next turn's message. After the task, the same model reviews the produced code against the documentation and classifies each finding as a **skill gap** (the correct pattern is in no skill), **skill unclear** (it is in a skill and the agent still got it wrong), a **deprecated pattern**, or **matches the documentation**; for actionable findings it drafts a tooling recommendation. For every finding, two further sessions replay the stalled turn with the toolchain's output rewritten, to say which surface should have carried the answer, the compiler or CLI message or a skill. The three phases run in one process per task so they share a day, a turn budget and a version of the checks.",
      "**Grades** the task by the validations, mechanically; the code by the reviewer; and then **fact-checks the reviewer** in the commit job, every finding's claim about the documentation against the lexical index at the commit under test, with a verbatim quote required. The hints are not checked before injection: that check depended on the hosted retrieval that is switched off and failed open, so it was removed rather than left to report \"verified\" for every hint, and each hint is recorded as unverified. Across 586 oracle transcripts the oracle intervened with a hint 449 times and recorded 2,648 review findings; 835 counterfactual replays exist across 282 of them.",
      "**Writes** one transcript per task, model and mode, with a validation fingerprint (a hash of every check's type, path, sorted patterns and gate flag, so two runs scored against different check lists cannot be compared silently), tool-call counts per tool, the review with its verdicts, and the replays. The **testing page** shows baseline versus with-skills versus oracle per model; the **task page** shows the baseline and oracle runs side by side, the best run with and without the oracle, the oracle's impact by model, the checks that fail across the most runs, and the tooling recommendations; a **compare page** sets models against each other; a **per-model page** lists resolve rates per mode, the review findings, and the anti-patterns that model uses.",
      "**What it taught us.** A run in which the agent never called a tool is not a failed attempt; it is no attempt, marked `didNotRun`, excluded from every rate and counted out loud. Across the roughly 1,740 transcripts on file, a quarter are dead runs: a provider on a free-tier key, a gateway that mangles one model's tool calls, and stalls. Four frontier models resolve every task in every mode; the skills' effect shows on the middle tier (one model from 1 of 6 tasks to 3, another from 3 to 5). The finance corpus had not completed a run since September, its batches cancelled at the job ceiling every time; it was re-batched this month into eight jobs of three tasks.",
      "### Oracle insights",
      "The reviewer's findings as a work queue for the documentation team, in seven sections: what the oracle did (hints given, reviews written, by task and model); where the gaps are; gaps found in review; findings where the skills already say the thing the agent missed (a reading problem, not a writing problem); a priority list; which tasks need the most help; and agent behaviour, mistakes that do not indicate missing documentation and are filtered out of the actionable counts. Dead and stalled runs are excluded and counted on the page. Findings carry their fact-check verdict; verified findings lead, contradicted ones are dropped from the actionable lists, and unchecked ones are shown as unchecked. The most recent fact-check pass over 300 distinct claims found 15 verified, 113 contradicted by the documentation and 172 not found in it: most of what the reviewer reports as a documentation gap, the documentation either contradicts or never mentions.",
      "## Readers and the market",
      "### Onboarding",
      "**Measures** how a model answers the open-ended questions a developer actually arrives with: 89 prompts across thirteen categories, from complete beginner and migrating from another ecosystem to error triage, node operation, protocol architecture and transaction ordering. Eight prompts are in Chinese, Japanese or Vietnamese, because a quarter of the documentation's traffic is not in English and a model answering a node-operator question in the wrong language is a failure the English prompts cannot see.",
      "**Ran, originally,** two layers: the prompt alone, and every skill file concatenated into the system prompt. **That design measured the wrong thing.** On the first full judged run the prompt alone was the better layer on 58 of 89 questions and the all-skills layer on 31. Thirty-one skill files in one system prompt is what that does to an answer, and no agent in production loads a catalogue that way. Two earlier layers that put a hosted documentation search in front of the model were retired when retrieval was switched off; on every model tried they had moved the score by less than the noise floor.",
      "**Runs, now,** three layers. **Baseline**: the prompt alone. **Routed**: the routing eval's small model reads the catalogue of skill names and descriptions, picks up to three, and those skill files are loaded. **Oracle**: the skill that owns the question, by label, loaded alone. Sixty-six prompts own a skill and 23 own none; for those the oracle layer is the baseline answer and the record says so rather than paying for an identical second call. Routed minus baseline is what the skills are worth in production; oracle minus routed is what routing costs. Labels were written by rules (a rule per category, a rule per trigger term) with a model check available, resolving each skill's catalogue name from its directory because two skills name themselves differently from their folders. Three attempts per layer; the judge grades every answer; the score is the mean of per-category pass rates, with a coverage gate below which a run is listed but not ranked. The page shows the three layers per model, the two gaps, and per-category movement, with a note that a lift under about two points is inside the rerun noise.",
      "**What it taught us, so far.** The first run under the new design, one model: baseline 74.3%, routed 73.3%, oracle 73.8%, with 95% intervals of about ±4 points, so all three overlap. The router loaded the owning skill (or correctly loaded nothing) on 58 of 89 prompts. For that model on this suite, even the right skill does not move the answer; the full frontier run will say whether that holds.",
      "### Unbranded prompts",
      "**Measures** what a model says about the platform when nothing about the platform is in front of it. Seventy-nine prompts in fifteen categories (choosing a chain or stack, highest throughput, gaming, consumer onboarding, finance and payments, storage and data, agentic and AI, technical primitives, and three builder personas: new to the space, experienced, and finance-driven \"vibecoders\"), sent with no skills, no platform context and no system-prompt bias.",
      "**Grades** by detection, not judgement: a table of ecosystem names with regular-expression aliases (and exclusions, so the word for a layer-two network does not match \"base class\" or \"base64\") records every ecosystem each answer mentions; a second pass finds the answer's **primary recommendation** by, in order, an explicit recommendation phrase (\"I'd go with…\", \"the best … is …\"), a top-recommendation heading, a medal emoji heading, and falls back to null when none applies. The result per prompt is the ecosystems mentioned, whether the platform was among them, the primary recommendation, the answer's length and time, and the sources it cited. No pass or fail; the page shows, per model, the share of answers that mention the platform and the share that recommend it first, and the full distribution of primary recommendations. On one frontier model's last run: mentioned in 56% of answers, recommended first in 33%, tied for first with one other ecosystem.",
      "**Cadence.** Weekly, three attempts per prompt since this month. **Reading it.** This is the only pipeline whose number the documentation cannot move directly; it is a measure of what the models absorbed from everywhere, and it is here so the team can see whether that moves over months.",
      "### Competitive analysis",
      "**Measures** two things. **Phase one, the prompt benchmark**: the same ten task prompts are sent three times, each framed for a different ecosystem (ours and two others), and each answer is scored deterministically on length, number of code blocks, number of source citations, hedging phrases, and whether it contains a complete example (at least one code block with both an import and a main-logic construct). The page compares the three ecosystems per task and in aggregate. **Phase two, the extractability comparison**: a fixed list of topics is mapped to a documentation page on each ecosystem's site; each page is fetched and scored, with no model involved, on depth (word count bands), structure (question-shaped headings), code presence, direct answer and citability, combined with fixed weights into the same kind of extractability figure the audit computes for our pages. Weekly.",
      "### Agent adoption",
      "Two weekly trackers. **Skill installs**: a public skills registry exposes install counts per skill; the tracker snapshots every one of ours and appends to a history file, so the page shows installs per skill and the trend. **Assistant usage by channel**: the assistant's API reports how many queries arrive through its agent-protocol integration versus other channels; the tracker records the share, so the team can see whether agents, as opposed to people in a browser, are the growing reader.",
      "## The harness and the model registry",
      "Every model evaluation goes through one harness over one agent SDK, so a comparison across providers is a comparison of models and not of client code. The harness owns: thinking-level selection per model from the provider catalogue; a retry when a reasoning model returns a turn with thinking and no text; a request rewriter for a gateway that rejects the SDK's content-array format and its null content on tool-call turns (nine of fourteen open-weight models looked silent until that was found); a record of the last gateway rejection so an empty answer can be attributed to the request that caused it; and a silence watchdog that aborts a turn after five minutes with no event, because a hung model otherwise ran to the job ceiling.",
      "The model matrix is a registry file refreshed nightly from the provider catalogue. New members of model families already measured are adopted and run that night; retirements are manual and listed. A model can declare `tools: false` with a reason; one open-weight model's tool calls arrive from the gateway as JSON inside the reasoning text with a normal stop reason, so it is measured without tools where the skill text is in the prompt regardless, and left out of the agentic suites, which cannot run without them.",
      "## Retrieval, and why it is off",
      "The system once used a hosted documentation search as a retrieval layer: two context layers in the onboarding and knowledge suites, the oracle's hint check, the reviewer's source of documentation, and the fact check that gated proposed skill edits. The plan allowed 3,000 searches a month. On one day the pipelines made over 30,000, from an uncapped loop, and the first anyone knew of it was a $15,000 overage.",
      "Retrieval is now off at every call site. The two layers are retired and refused if requested rather than silently emptied; the month's count is checked daily and gates every run; and each consumer has a replacement that needs no search service. The reviewer and the ledger's fact check read the lexical index built from the documentation checkout at the commit under test; the skill-edit proposer accepts only expectations the documentation already verified; the hint check is out until it can be rebuilt on the same index. The comparison the retrieval layers existed to make had come back null on every model tried, so what was lost was a cost.",
      "## Designing the dashboard",
      "A few rules held across every page, and each came from a page that broke it.",
      "**Remove, don't explain.** A confusing number is deleted, not justified with a longer caption. The onboarding page's two retired layers are gone, with one sentence saying why.",
      "**Mark, don't delete.** A run that answered most of a suite is excluded from ranking and fully usable for everything else. A card scored against an older suite is shown as against an older set. A dead run is counted, out loud, as dead. Partial is a label.",
      "**Provenance with every number.** Who graded it, which suite fingerprint, when, how many attempts, how many empty answers, which ids were recovered, pipeline or community. When a rename invalidated the board, provenance is what let the cards be recovered instead of discarded.",
      "**Show the evidence, not the verdict.** A reader cannot act on \"failed.\" They can act on the judge's reason next to what the model said, the assistant's actual questions next to the page, the compiler's output next to the example that failed.",
      "**Plain labels, full URLs, no tiny text.** The audience includes people who do not run the pipelines. Each source on the dossier has a one-sentence description of what it is; a model is named by its label, not its gateway path.",
      "**Prerender everything.** Every page is built from committed data, which makes it fast, auditable and deployable without credentials. The cost is freshness: a finding closed this morning shows until the next push rebuilds, and every page says when it was generated. Several pages were once rendered per request against a filesystem the deployed function did not have, and rendered an empty shell in production while rendering fine locally.",
      "**Publishing never fails a measurement.** The step that rebuilds a public board, pushes cards or opens a pull request may fail with a warning. The step that commits results always runs.",
      "**A degraded run does not replace a measurement.** Before the commit job stages a result file, it compares it with the committed one; where the new run errored on more than a third of its questions and the old one did not, the old file stays, and the degraded report remains in the run's artifacts and dated archive.",
      "## What it costs, and what broke",
      "Over the thirty days before this report: about a thousand workflow runs. The oracle suite was the most expensive at roughly 6,100 wall-minutes, with a median run of 204 minutes and a longest of 1,379; the knowledge suite about 4,400 across 76 runs, most of them manual dispatches during a week of fixes; the onboarding suite about 1,100, with single legs over five hours on the slowest open-weight models. Half of all runs in the window were one job, since deleted, that fired hourly and failed every time on a missing integration that nothing alerted on. The failures that cost the most time were in the plumbing, not in the models.",
      "**A dead provider on every matrix.** One provider's key was free-tier, twenty requests a day per model. Its three models returned empty answers on every leg for weeks, discarded by the guards each time, and spent six legs per run doing it. They are out of the registry, which only adopts families already present, so they stay out unless someone adds one back deliberately.",
      "**A gateway that leaks tool calls.** One open-weight model's tool calls came back as trailing JSON inside the reasoning text with a normal stop reason and no tool-call array; the harness saw a thinking-only turn and an empty answer, 290 turns in a row across two legs, while the larger model of the same family on the same gateway used tools on 75 of 84 turns and scored 96%. Diagnosed from a wire capture of one request and response; fixed in the registry.",
      "**Context overflow retried as a throttle.** A model with a small window spent eight tool rounds listing the empty baseline directory until the request no longer fit, and the retry loop re-asked a deterministic 400 three times per question, 34 retries on one leg. The gateway's error body was cut at 600 characters, before the sentence that named the limit. The full body is now recorded, a context-length 4xx is never retried and is counted separately, and the empty directory carries a README.",
      "**A rate-limit storm overwrote a measurement.** One model's run met 429s on 155 of 156 questions (465 empty answers, 935 retries), exited 0 as designed, and the commit job wrote it as the model's result; the board carried a card covering one question. Hence the guard above.",
      "**The judge choked on a glob.** Asked whether an answer mentioned `*` and `**/*` patterns, the judge quoted them back with a Markdown escape that is not a JSON escape, the parser rejected the whole array, and the same eval was ungraded on twelve models. One repair of the escapes before retrying the parse.",
      "**One sample is not a census.** Every comparison was published at one attempt per question for months. Three is now the floor everywhere, and the agentic suites were re-batched into single-task jobs so three attempts fit under the six-hour job ceiling.",
      "**A publishing step turned measurements red,** twice in one week, on a check inside the public repository's own validators after every leg had measured correctly. The board step may now fail.",
      "**A debugging run was committed as data.** A one-skill run dispatched to capture a wire log went through the normal results path and replaced a 156-question result with a two-question one. Reverted the same hour; a wire-logged run can no longer commit.",
      "**A prompt said `undefined` for months.** The finance corpus's tasks carried no field the prompt builder expected, and the builder interpolated it unconditionally, so every one of 22 tasks told the model its task was the literal word `undefined`. The prompt is now recorded in the report; a field nothing reads is a field that is wrong.",
      "**Build output was tracked.** A trace file from the build was committed and showed as modified on every status check, for months.",
      "## What it is worth",
      "Against the cost: a knowledge suite with a stated noise floor and every model measured on identical questions through one pipeline; two public boards anyone can reproduce from the published cards; an onboarding suite that measures the thing an agent actually does; a routing eval that measures the one artifact nothing else tested, with measured rewrites waiting for a reviewer; agentic suites with dead runs marked and the reviewer's findings fact-checked against the documentation; a content audit, a code-example validator and sixteen correspondence checks running nightly across the sites; two ledgers with 819 findings fixed; weekly analytics and assistant questions joined to the pages they are about; and a per-page dossier that turns twelve measurements into one ranked list of work with the evidence attached.",
      "The system tells the team which parts of the documentation models cannot use, which pages readers abandon, what readers ask that the pages do not answer, which proposed fixes reviewers accept, and whether the figures move when the documentation changes. What is next, in order: a page about the jobs themselves (last run, success rate, minutes, last data commit, pages fed), because every failure in the previous section was invisible until that view was assembled by hand; concurrency groups so three matrices stop queuing each other for hours; moving the raw analytics snapshots, about 10 MB a day, out of git with a retention policy; and finishing the move of the three authoring tools to their own repository, which has its own continuous integration as of this week.",
    ]
  },
  {
    id: "p1",
    links: [
      { label: "2026 edition on Amazon", href: "https://www.amazon.com/Ultimate-Web3-Pocket-Guide-Second-ebook/dp/B0GZWHD6DZ" },
      { label: "First edition on Product Hunt", href: "https://www.producthunt.com/products/the-ultimate-web3-pocket-guide" }
    ],
    title: "Why I rewrote the Web3 Pocket Guide from scratch for the second edition",
    dek: "The ecosystem changed. The explanations had to change with it.",
    tag: "Books",
    date: "Apr 20, 2026",
    read: "7 min",
    accent: "blue",
    body: [
      "When I published the first edition of The Ultimate Web3 Pocket Guide in 2022, the ecosystem looked different. NFTs were dominating the conversation, Layer 2s were still emerging, and most developers I talked to were trying to figure out where to even start. The book was written for that moment – a comprehensive field guide to the full Web3 stack.",
      "By 2025, almost every section needed significant revision. New consensus mechanisms had matured. Entire categories of decentralized applications had emerged that didn't exist when I wrote the first edition. The tooling landscape for developers had shifted substantially, with new SDKs, new chains, and new approaches to building on-chain.",
      "I could have updated a few chapters and called it a revision. Instead, I chose to rewrite from scratch. The reason is simple: a reference guide is only useful if the reader can trust it. If half the content reflects the current state of the ecosystem and the other half reflects 2022, the reader doesn't know which half they're reading. That uncertainty defeats the purpose of a pocket guide.",
      "The second edition keeps the same structure – blockchains, consensus, wallets, smart contracts, storage, tokens, and developer tooling – but every section has been rewritten to reflect what the ecosystem actually looks like now. New projects have been added, outdated ones have been removed, and the explanations have been refined based on three more years of writing developer education.",
      "The hardest part wasn't the research. It was deciding, again, what to leave out. The ecosystem has only gotten bigger since 2022, and a pocket guide isn't a catalog. It's a curated set of explanations designed to help you understand the landscape without drowning in it."
    ]
  },
  {
    id: "p2",
    links: [
      { label: "My commits to the ICP docs repo", href: "https://github.com/dfinity/portal/commits?author=jessiemongeon1" },
      { label: "Developer Journey launch post", href: "https://forum.dfinity.org/t/developer-liftoff-feedback-and-discussion/23893" }
    ],
    title: "What I learned redesigning developer docs from the ground up at DFINITY",
    dek: "Five thousand commits, six rounds of user studies, and one big lesson about information architecture.",
    tag: "Docs strategy",
    date: "Apr 05, 2026",
    read: "8 min",
    accent: "green",
    body: [
      "When I joined DFINITY to own the Internet Computer developer documentation, there wasn't a centralized docs strategy. There were docs – scattered across repositories, wikis, and blog posts – but there wasn't a coherent system for organizing them. Developers would arrive with a specific question, spend time navigating between multiple sources, and often leave without finding what they needed.",
      "The first thing I did was run user studies. Not surveys – actual sit-down sessions where I watched developers try to complete tasks using the docs. The finding that shaped everything that followed wasn't about content quality. It was about navigation. Developers could find *a* page about their topic, but they couldn't find *the* answer on that page. The information architecture was the problem.",
      "We redesigned the entire structure before rewriting a single page. This meant defining a clear taxonomy: conceptual guides, tutorials, reference material, and how-to guides. Each type of document has a different purpose and a different reader. Mixing them together – which is what most docs do by default – creates pages that partially serve everyone and fully serve no one.",
      "Over the next two years, I made roughly 5,000 commits to the docs repository. We built a tutorial series with 36 parts across 6 difficulty levels. We created quickstart guides designed to get developers to their first deploy in minutes. Support ticket volume dropped. Onboarding completion rates improved.",
      "The lesson I keep coming back to is that documentation quality isn't primarily about the writing. It's about the structure. You can have clearly written content that fails developers because it's organized in a way that hides the answer. Information architecture isn't a nice-to-have; it's the foundation that everything else depends on."
    ]
  },
  {
    id: "p3",
    links: [
      { label: "Sui documentation", href: "https://docs.sui.io/" },
      { label: "ICP documentation", href: "https://docs.internetcomputer.org/" }
    ],
    title: "Moving from ICP to Sui: what changes and what doesn't when you switch ecosystems",
    dek: "The technology is different. The documentation problems are the same.",
    tag: "Transition",
    date: "Mar 22, 2026",
    read: "6 min",
    accent: "blue",
    body: [
      "Earlier this year I moved from DFINITY, where I led developer documentation for the Internet Computer, to Mysten Labs, where I now lead the Builder Education team for Sui. The two ecosystems are technically very different – ICP uses canisters and Motoko; Sui uses objects and Move. The programming models, the consensus mechanisms, and the developer tooling have almost nothing in common.",
      "What's the same is the documentation challenge. Developers arrive with varying levels of blockchain experience. They need to understand a new programming model that doesn't map neatly onto what they already know. The conceptual docs have to explain enough context without burying the reader in theory, and the tutorials have to get to a working result fast enough that the developer stays engaged.",
      "Sui's object model is a good example. Move treats everything as an object with defined ownership – this is fundamentally different from the account-based model that Ethereum developers are used to. Explaining this well means meeting developers where they are, not where you wish they were. You have to acknowledge the model they're coming from before you can explain the model they're moving to.",
      "The structural lessons from DFINITY have transferred directly. Start with a quickstart that prioritizes the first successful deploy. Build tutorials that progress through difficulty levels. Separate conceptual content from procedural content. Use the same information architecture principles, even though the underlying technology is completely different."
    ]
  },
  {
    id: "p4",
    links: [
      { label: "Developer Journey launch post", href: "https://forum.dfinity.org/t/developer-liftoff-feedback-and-discussion/23893" },
      { label: "Developer Journey sample dapp", href: "https://github.com/jessiemongeon1/dev-journey-poll-dapp" }
    ],
    title: "How I think about onboarding documentation for a new blockchain",
    dek: "The quickstart isn't the first thing developers read. It's the first thing they do.",
    tag: "Process",
    date: "Mar 08, 2026",
    read: "9 min",
    accent: "green",
    body: [
      "Every blockchain has a conceptual overhead problem. Before a developer can write their first line of code, they need to understand at least some of the underlying model – what a transaction is on this chain, how state is managed, what the deployment process looks like. This is unavoidable. The question is how much of that overhead belongs in the quickstart and how much belongs elsewhere.",
      "My approach has been consistent across both ICP and Sui: the quickstart should contain the absolute minimum context needed to reach a working deploy. Not the minimum to understand the system – the minimum to *use* it. Understanding comes later, through tutorials and conceptual guides. The quickstart's job is to create a successful experience as fast as possible.",
      "This means making hard editorial decisions. At ICP, the quickstart originally included a section on the consensus mechanism. This is interesting and important, but it's not required to deploy a canister. I moved it to a conceptual guide. The quickstart got shorter, and completion rates went up.",
      "At Sui, the same principle applies. A developer doesn't need to fully understand the object model to create their first Move module and deploy it. They need to understand *enough* – what an object is, that objects have owners, that transactions modify objects. The deeper explanation of ownership types, dynamic fields, and capability patterns can come in the tutorial series.",
      "The hardest thing about writing onboarding documentation is resisting the urge to explain everything upfront. Developers don't need a complete mental model before they start building. They need a working mental model that they can refine as they go."
    ]
  },
  {
    id: "p5",
    links: [
      { label: "Mastering Web3 Documentation on Amazon", href: "https://www.amazon.com/Mastering-Web3-Documentation-Jessie-Mongeon/dp/B0D48FP8T1" }
    ],
    title: "Writing a second book: what Mastering Web3 Documentation is actually about",
    dek: "There wasn't a resource for technical writers working in Web3. So I wrote one.",
    tag: "Books",
    date: "Feb 15, 2026",
    read: "5 min",
    accent: "blue",
    body: [
      "Mastering Web3 Documentation started as a set of notes I kept for myself while working on the ICP developer docs. I was making decisions about information architecture, content strategy, and documentation workflows that I couldn't find discussed in any existing resource. There are good books about technical writing in general, but nothing that addressed the specific challenges of documenting decentralized protocols.",
      "Web3 documentation has unique constraints. The technology moves fast – protocols ship breaking changes regularly, and documentation has to keep pace. The audience is unusually diverse, ranging from experienced backend developers to people who are entirely new to blockchain. The terminology is often loaded with marketing language that a technical writer has to cut through without alienating the community that uses it.",
      "The book covers the full lifecycle of Web3 documentation: strategy, information architecture, writing, tooling, user research, and maintenance. It draws on case studies from my work at DFINITY and includes the frameworks I developed for structuring developer docs, running user studies, and coordinating documentation with engineering releases.",
      "I self-published both books while working full-time. The process of writing a book forces a kind of synthesis that day-to-day documentation work doesn't require. You can't link to the next page or say 'learn more about X.' Every concept has to be self-contained, and the structure has to hold across hundreds of pages without the reader losing the thread."
    ]
  },
  {
    id: "p6",
    links: [
      { label: "HackMIT 2024 workshop repo", href: "https://github.com/jessiemongeon1/hackMIT-chain-fusion" },
      { label: "Developer Journey launch post", href: "https://forum.dfinity.org/t/developer-liftoff-feedback-and-discussion/23893" }
    ],
    title: "What I mean when I say 'developer education' instead of 'developer docs'",
    dek: "Documentation is part of it. But only part.",
    tag: "Strategy",
    date: "Jan 28, 2026",
    read: "6 min",
    accent: "green",
    body: [
      "At Mysten Labs, my team is called Builder Education, not Developer Documentation. This isn't a rebrand for the sake of it. The distinction reflects a genuine difference in scope. Documentation – reference pages, API guides, configuration details – is one piece of what developers need to be successful on a new platform. But it isn't sufficient on its own.",
      "Developer education includes documentation, but it also includes tutorials, quickstart guides, sample applications, workshop materials, hackathon support, and the overall onboarding experience. Each of these serves a different purpose and reaches developers at a different stage of their journey. A developer browsing the Sui docs for the first time has different needs than a developer midway through building their first application.",
      "The reason this distinction matters is that it changes what you prioritize. A documentation team optimizes for coverage and accuracy. An education team optimizes for developer success – which sometimes means writing less, not more. It means investing in the quickstart before the reference docs. It means running user studies to find out where developers get stuck, not just what content is missing.",
      "The infrastructure behind developer education isn't glamorous. It's style guides, content taxonomies, feedback loops, and release coordination processes. But this operational work is what makes it possible to produce consistent, high-quality content across a growing platform without the whole system depending on any single person's knowledge."
    ]
  }
];

function Journal({ onOpen }) {
  return (
    <section id="journal" className="journal container">
      <div className="journal-head">
        <div>
          <span className="eyebrow">Journal · Recent entries</span>
          <h2>Notes from the <span className="swoosh">field
            <svg viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M2,14 Q50,2 100,10 T198,8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
          </span>.</h2>
        </div>
        <p className="journal-sub">
          Writing about docs, Web3, developer education, and the craft of making complex things legible. Each entry links to the work it's about.
        </p>
      </div>

      <ol className="journal-list">
        {JOURNAL_POSTS.map((p, i) => (
          <li key={p.id} className="journal-row" style={{ "--i": i }}>
            <button className="journal-card lift" onClick={() => onOpen(p)}>
              <span className={`j-accent j-accent-${p.accent}`} aria-hidden="true" />
              <div className="j-meta">
                <span className="j-num">№ {String(JOURNAL_POSTS.length - i).padStart(2, "0")}</span>
                <span className="j-tag">{p.tag}</span>
                <span className="j-date">{p.date}</span>
                <span className="j-read">{p.read}</span>
              </div>
              <h3 className="j-title">{p.title}</h3>
              <p className="j-dek">{p.dek}</p>
              <span className="j-cta">Read entry <span className="arrow">→</span></span>
            </button>
            {p.links && p.links.length > 0 && (
              <div className="j-links">
                <span className="j-links-k">Related</span>
                {p.links.map(l => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

// ── Block rendering ──────────────────────────────────────────────────
//
// A body entry is a paragraph unless it opens with a marker, in which case it
// is a heading, a list item, a table row, a quote or a code block. Entries
// with no marker render exactly as they always did, dropcap and all, so every
// post written before this still looks the way it did.
//
// This exists because the longer pieces have structure -- sections, tables of
// results, a few lines of output -- and flattening 300 blocks into undivided
// paragraphs is not a reading experience.

function inlineMarkup(text, keyBase) {
  // `code`, **bold** and *italic*, in one pass so nesting cannot half-apply.
  const parts = [];
  const re = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*\n]+\*)/g;
  let last = 0, m, n = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const tok = m[0];
    const k = `${keyBase}-i${n++}`;
    if (tok.startsWith("`")) parts.push(<code key={k}>{tok.slice(1, -1)}</code>);
    else if (tok.startsWith("**")) parts.push(<strong key={k}>{tok.slice(2, -2)}</strong>);
    else parts.push(<em key={k}>{tok.slice(1, -1)}</em>);
    last = m.index + tok.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? parts : text;
}

function splitRow(line) {
  return line.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
}

function renderBody(body) {
  const out = [];
  let i = 0;
  let firstPara = true;

  while (i < body.length) {
    const b = body[i];

    if (b.startsWith("```")) {
      const code = b.replace(/^```[a-z]*\n?/, "").replace(/\n?```$/, "");
      out.push(<pre key={i} className="reader-code"><code>{code}</code></pre>);
      i++;
      continue;
    }

    if (b.startsWith("## ")) {
      out.push(<h2 key={i}>{inlineMarkup(b.slice(3), i)}</h2>);
      i++;
      continue;
    }

    if (b.startsWith("### ")) {
      out.push(<h3 key={i}>{inlineMarkup(b.slice(4), i)}</h3>);
      i++;
      continue;
    }

    if (b.startsWith("> ")) {
      out.push(<blockquote key={i}>{inlineMarkup(b.slice(2), i)}</blockquote>);
      i++;
      continue;
    }

    // Runs of list items and table rows collapse into one element each.
    if (/^(- |\d+\. )/.test(b)) {
      // Keyed on the block the run starts at. The loop below leaves `i` on
      // the block after the run, and keying on that collided with that
      // block's own key: React warned on every list and table in a piece.
      const start = i;
      const items = [];
      const ordered = /^\d+\. /.test(b);
      while (i < body.length && /^(- |\d+\. )/.test(body[i])) {
        items.push(body[i].replace(/^(- |\d+\. )/, ""));
        i++;
      }
      const lis = items.map((t, j) => <li key={j}>{inlineMarkup(t, `${start}-${j}`)}</li>);
      out.push(ordered ? <ol key={start}>{lis}</ol> : <ul key={start}>{lis}</ul>);
      continue;
    }

    if (b.startsWith("| ")) {
      const start = i;
      const rows = [];
      while (i < body.length && body[i].startsWith("| ")) {
        rows.push(body[i]);
        i++;
      }
      // A separator row of dashes marks the row above it as the header.
      const sep = rows.findIndex(r => /^\|[\s|:-]+\|?$/.test(r));
      const head = sep > 0 ? rows.slice(0, sep).map(splitRow) : [];
      const rest = (sep >= 0 ? rows.slice(sep + 1) : rows).map(splitRow);
      out.push(
        <div key={start} className="reader-table-wrap">
          <table className="reader-table">
            {head.length > 0 && (
              <thead>
                {head.map((r, ri) => (
                  <tr key={ri}>{r.map((c, ci) => <th key={ci}>{inlineMarkup(c, `${start}-h${ri}-${ci}`)}</th>)}</tr>
                ))}
              </thead>
            )}
            <tbody>
              {rest.map((r, ri) => (
                <tr key={ri}>{r.map((c, ci) => <td key={ci}>{inlineMarkup(c, `${start}-b${ri}-${ci}`)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Plain paragraph. The first one in the piece keeps its dropcap.
    if (firstPara) {
      firstPara = false;
      out.push(
        <p key={i} className="lede">
          <span className="dropcap">{b.charAt(0)}</span>
          {inlineMarkup(b.slice(1), i)}
        </p>
      );
    } else {
      out.push(<p key={i}>{inlineMarkup(b, i)}</p>);
    }
    i++;
  }
  return out;
}

function JournalReader({ post, onClose }) {
  const bodyRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = Math.min(1, Math.max(0, el.scrollTop / (el.scrollHeight - el.clientHeight)));
      setProgress(pct);
    };
    el.addEventListener("scroll", onScroll);
    return () => { el.removeEventListener("scroll", onScroll); };
  }, [post]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="reader-overlay" role="dialog" aria-modal="true">
      <div className="reader-progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="reader-bar">
        <button className="reader-close" onClick={onClose} aria-label="Close">
          <span>✕</span> Close
        </button>
        <div className="reader-bar-title">{post.tag} · {post.date}</div>
        <div className="reader-bar-right">{Math.round(progress * 100)}%</div>
      </div>

      <article className="reader-body" ref={bodyRef}>
        <div className="reader-inner">
          <div className="reader-meta">
            <span className="eyebrow">{post.tag}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.read}</span>
          </div>
          <h1 className="reader-title">{post.title}</h1>
          <p className="reader-dek">{post.dek}</p>
          <div className="asterism"><span>✦</span><span>✦</span><span>✦</span></div>
          <div className="reader-prose">
            {renderBody(post.body)}
          </div>
          {post.links && post.links.length > 0 && (
            <div className="reader-links">
              <span className="eyebrow">Further reading</span>
              <ul>
                {post.links.map(l => (
                  <li key={l.href}><a href={l.href} target="_blank" rel="noreferrer">{l.label}</a></li>
                ))}
              </ul>
            </div>
          )}
          <div className="asterism"><span>✦</span><span>✦</span><span>✦</span></div>
          <p className="reader-sig">— J.M.</p>
        </div>
      </article>
    </div>
  );
}

window.Journal = Journal;
window.JournalReader = JournalReader;
window.JOURNAL_POSTS = JOURNAL_POSTS;
