CRM newsletter-draft skill — design recap

Purpose and delivery

Build a guided skill for CRM team members to draft low-impact newsletters. Team members will use it in the Abacus AI ChatLLM web interface, not from developer tools.

The source files will be kept in Git for review and version history. For team access, the skill will be imported into ChatLLM and published by an organization admin as a Global Skill. Team members can invoke it from chat without cloning a repository or using the CLI.

Each user will use their own Google Drive connection. The skill does not provide shared Drive credentials.

Inputs

At the start of a run, prompt for:

Send date — use a consistent date format, proposed as YYYY-MM-DD.

Audience type — must match an entry in the audience guidance.

Newsletter theme — must match an entry in the theme guidance.

An unknown theme or audience stops the run and returns a clear invalid-input message.

Guidance and reference files

The skill’s versioned source will include markdown guidance files with clearly marked TODO fields where company-approved content is still needed:

Brand voice — approved voice and writing principles.

Themes — each approved theme’s goal, preferred image type, central topics, and filename-matching keyword or expression.

Audiences — the approved audience list and how to address each audience.

Image selection guide — pass/fail requirements and ranking criteria for hero images.

Copy specification — English (American) only; headline and pre-header limits; body structure and length; allowed personalization tokens; banned terms and required legal copy.

Reviewer brief — the review procedure and verdict format.

Past successful campaigns will remain in Google Drive at a stable URL. Both the drafter and reviewer consult them for patterns, not copy to reuse verbatim. If the document cannot be accessed, the run stops.

Drive folders and image filtering

The date-to-folder rule is not finalized. Once defined, a deterministic function will take the date and return the exact authorized folder names. The agent may have broader Drive read access, but it should list only the folders returned for that run.

For each theme, a keyword or expression in the theme guidance will determine which filenames may be considered. A deterministic function will apply the corresponding regex to filenames. Matching files will be sorted by last-updated time, newest first, and capped to limit the candidate set. The cap and sort will be visible in the run record.

If fewer than three images qualify, present only those that qualify. If none qualify, stop with a clear “no image qualifies” message.

Important implementation gate: ChatLLM’s skill documentation confirms skill creation and organization-wide distribution, but does not establish that a web skill can execute bundled Python code or mediate every Drive call. Also, a skill’s instructions alone are not a hard security boundary. Before relying on the date and filename functions to enforce “only these files may be opened,” we must verify the supported execution and connector workflow. If the platform cannot enforce that boundary, we should not describe the skill as providing strict access control.

Drafting and review

For each qualifying hero image, the drafter produces:

Hero image

Headline

Pre-header

Newsletter body

The copy uses the selected theme and audience guidance, brand voice, copy specification, and past campaign guidance. It must not invent prices, discounts, promo codes, deadlines, or product claims. Where an offer is needed but not supplied, use an obvious placeholder such as [OFFER].

A reviewer then checks each complete proposal against the relevant guidance. It may approve, request corrections, or block a proposal. Corrections must cite the applicable rule. The reviewer does not write copy; the drafter applies corrections in one revision round, followed by a final verdict.

The reviewer should receive only the run inputs, relevant guidance, campaign examples, candidate image and draft—not the drafter’s reasoning. A truly independent reviewer in ChatLLM web is not yet confirmed: the context: fork reviewer mechanism is documented for desktop/CLI skills, but not for web skills. We need to test whether ChatLLM supports an equivalent. If it does not, a separate review phase with a sealed brief is a fallback, but it is not as independent.

The skill should attempt to show an inline image preview in the chat and always include a Drive link and file ID. Preview support through the Drive connector must be tested. If the reviewer cannot inspect the image, its verdict must say so and limit its assessment accordingly.

Output and run record

Show one consistent block per proposal, including:

Image preview if available, Drive link and file ID

Headline, pre-header and body

Reviewer verdict and corrections applied

Show blocked proposals separately with their blocking reason. Keep a short run record in the chat response only: inputs, resolved folders, match count, files opened, whether the cap applied, and guidance version. Do not write run records or copies of content to Drive or elsewhere in v1.

Explicitly out of scope for v1

Sending or pushing the selected draft into the internal CRM Newsletter tool

Defining “low-impact days” or maintaining blackout dates

Persisting run records outside the chat session

Maintenance and release checks

Use a versioned source in Git, then import and publish approved releases as a ChatLLM Global Skill. An organization admin handles Global Skill availability and manages who can create or import skills. Confirm that CRM team members can access the necessary Drive connector through their own accounts.

Before a release, run five representative evaluations:

Two valid newsletter runs

Unknown theme

Unknown audience