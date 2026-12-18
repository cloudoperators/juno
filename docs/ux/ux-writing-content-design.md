[← Back to Contents Overview](0_contents.md)

# Juno UX Writing / Content Design

## Scope, Intended Audience and Tone

Juno UI Components are designed to build technical applications for professional users in the context of working with SAP ConvergedCloud. Our tone should match and respect that audience.
Taking our users seriously and respecting their time and expertise is the underlying principle of our UX Writing guidelines.

## Active or Passive Voice?

Active voice is generally considered to be shorter, more precise, and more friendly, personal, and humane in tone, while passive voice is considered to be longer, more vague, more formal and more "distant" feeling, so it is generally not recommended in UX Writing and Content Design.

In the technical context of our apps however, this is a fine line to walk: We want to be precise and friendly, but at the same time reflect the technical character of our apps, and respect our users as peers with a high level of professionalism and expertise.

In the context of our apps we recommend to use active voice where possible, but avoid sounding personal or like an individual.

A good rule of thumb is to use active voice as long as we can avoid introducing "We", "Us", or similar. If this is impossible, using passive voice is ok. In any event, finding a way to put a message in active tone but impersonal will be the best course forward in most cases.

### Do

"An error occurred while processing your request."

(active, impersonal)

### Don't

"We encountered an error processing your request."

(active, but personal "we". Avoid.)

"Your request could not be processed because of an error."

(passive voice where not necessary, overly verbose.)

## Avoid Substantiations

Substantiations often feel very formal and unwelcoming, also they are much more common in German than in English, where users will perceive this somewhat negative connotation even more. Avoid, and if you can: use a verb.

“Creating an instance may take up to …” is better than “The creation of an instance may take up to …”.

## Take Professional Users Seriously

Our users conduct serious and responsible work, thus we should treat them accordingly. Refrain from using overly colloquial language that may seem adequate in a hip, b2c app built by a start-up, it may be way off in the context we are dealing with.

### Do

“An unknown error occurred. Try again.”

### Don't

“We kinda goofed this up, we just don’t know what we’re doing sometimes really. Wanna try again?”

## Be Precise, Use just Enough Jargon

We speak to technically minded, professional users, and the very subject of applications built with Juno is very technical. This allows and even requires us to speak in a precise, technical manner. Rule of thumb: We are humans speaking to humans, so do not use technical or social jargon where not necessary. We are professionals speaking to professionals and we mutually respect each other accordingly, so we never sound patronizing. When writing, imagine you’re speaking to a capable peer.
However, if a certain term that may be regarded as jargon is established lingo in our field of expertise, or in the context of underlying products and solutions, such as Kubernetes, etc., by all means use it to communicate as clearly and non-ambiguously as possible.
In any event, precison over verbosity.

## "You" vs. "Me"

When directly addressing users, e.g. in notification or error messages we use "You" (see examples above).

When labeling elements of our UI, we avoid possesive pronouns where possible:

### Do

"User Account"

### Don't

"My Account"
"Your Account"

If at all necessary, use "Me"/"My" when labeling UI elements that users may perceive as extensions of their personality, such as user profiles or other representations of personal data. If you can avoid it without losing clarity though, avoid.

## Title Case

These rules are a recommendation. Application authors may apply stricter or different conventions as appropriate for their context, as long as they are consistent within their product.

Title Case applies to:

- Page and section headings
- Modal titles
- Panel titles
- Tab labels
- DataGrid column headers
- Button labels
- Overflow- and popup-menu item labels
- Message and notification titles

Capitalize:

- The first and last word (always, regardless of word class)
- Nouns, verbs, pronouns, adjectives, adverbs
- Numbers, including written numerals (_One_, _Nine_; compound numerals: first part only: _Twenty-one_)
- Subordinating conjunctions (_Although, Because, If, When_)

Do not capitalize unless the word is first or last:

- Articles: _a, an, the_
- Short prepositions (5 letters or fewer): _as, at, by, for, from, in, into, of, off, on, onto, out, over, per, to, up, via, with_
- Short coordinating conjunctions: _and, but, nor, or, so, yet_
- _to_ as part of an infinitive

**Never use All-Caps.**

Do not add punctuation unless it is required to convey actual meaning.

### Do

"Create a New Instance"
"Sort by Name"
"How to Use This Guide"
"Confirm to Terminate an Action"

### Don't

"Create A New Instance" (_A_ is an article; do not capitalize)
"Sort By Name" (_By_ is a short preposition; do not capitalize)
"How To Use This Guide" (_to_ is part of an infinitive; do not capitalize)
"Confirm To Terminate An Action" (_to_ in an infinitive and _an_ as article stay lowercase)

The last-word rule applies even to words that would otherwise stay lowercase. The particle _in_ in "Sign in" illustrates this:

- "Sign in via Application XYZ" — _in_ is not the last word; keep it lowercase
- "Sign In" (button label) — _in_ is the last word; capitalize it

"There was an Error." (no punctuation marks)
"There was an Error!" (no exclamation marks)
"There was an Error!!!" (no double or triple punctuation — note an ellipsis ("…") is a single character and may be useful in some cases)

## Be Ready For Internationalization

While most apps built with Juno UI may use English predominantly, keep in mind this will not always be the case. Don’t use metaphors or figures of speech that are language-specific and presumably hard or impossible to translate.

## Consistency

Keep your language consistent across our UIs.

When using “Terminate Instance” in a Modal title, use “terminate” in any content copy and respective buttons. If that feels overkill or the term seems to appear just too many times, resort to generic terms in a button such as “OK” or “Confirm”.

Do not use different terms for the exact same thing or action. This leaves users in doubt or may raise second thoughts, e.g. "terminating" an instance is not the same as "pausing it", and using "stop" for either of those actions is not 100% clear in terms of what the expected action and the result is.

### Do

Modal Title: “Terminate Instance”
Modal Copy: “Select an instance to terminate and click “Terminate Instance””
Modal Button: “Terminate Instance”

#### Or

Modal Title: “Terminate Instance”
Modal Copy: “Select an instance and click “Confirm” to terminate the selected instance”
Modal Button: “Confirm”

### Don’t

Modal Title: “Terminate Instance”
Modal Copy: “Select an instance you want to stop.”
Modal Button: “Kill Instance”

## Button Labels

Keep these short, use infinitive form of a verb. Don’t add “Click to \[…]” to the button label. Title case rules apply.

Confirm
Delete
Create
Edit
Save
Stop
OK (Use when clicking a button means acknowledgement, otherwise only if nothing else really works)

You may use an ellipsis to indicate another step will be needed to complete an action, such as a modal with options will open.

When referring to a button label in copy, use quotation marks and the exact case as in the label:

“Click “Terminate Instance” to proceed.”

### Confirming Buttons in Modals

For the primary confirming button in a Modal, prefer appending the object type to the verb when the object type is a single, short word: “Delete Image” communicates intent more clearly than a bare “Delete”. If the object type is more than one word or has an unusually high number of syllables, fall back to the verb alone.

Application authors have some flexibility in applying this, but must be consistent within their application — do not use “Delete Image” in one Modal and “Delete” in another for the same type of action.

#### Do

- “Delete Image”
- “Revoke Key”
- “Stop Instance”

#### Fall Back to the Verb Alone

- “Delete” (not “Delete Kubernetes Node Pool”)
- “Stop” (not “Stop Hyperscaler Infrastructure”)

## Name the Action by What It Does

An action label — on a button, an overflow- or popup-menu item, a row action, or a link — must name what the control actually does, and its verb must match the real effect. Do not imply an action the control does not perform: if it only opens a read-only view, drop the editing verb and use the object's noun, or a “Show” verb.

The same label therefore changes with the control's capability — when a user may view an item but not edit it, the action degrades from “Edit X” to “Show X”.

### Do

- “Edit Metadata” — opens an editable form
- “Show Metadata” — opens a read-only view
- “Show Details” — a menu item that opens a detail view

### Don't

- “Edit Metadata” for a control that only shows metadata read-only

## Use “Sign in” over “Log in”, and Be Consistent

Use “Sign in” / “Sign In” over “Log in” / “Log In”. The capitalization of _in_ follows the standard Title Case last-word rule:

- “Sign in via Application XYZ” — _in_ is not the last word; keep it lowercase
- “Sign In” (button label) — _in_ is the last word; capitalize it

Make sure to use the form consistently across your application.

## Rendering Empty or Unknown Values

When a field or data point has no value — because it was not set, is not available, or is unknown — **render two hyphens separated by a space as a visual placeholder: `- -`**, **never** use an en dash (–) or em dash (—). Many code and text editors apply "smart" typography automatically, substituting `--` with an en dash as you type. The space between the hyphens prevents this substitution.

### Do

`- -`

### Don't

`–` or `—` (en/em dash — visually similar, but semantically wrong and easily introduced by tooling)

`--` (adjacent hyphens — may be silently transformed by formatters)

`N/A` or `n/a` (avoid unless firmly established convention in the given context)

### Names as Identifiers: Fall Back to the ID

For fields that serve as a human-readable, human-assigned name for an item — the **Name column** in a DataGrid, a **detail view page title**, and **breadcrumb segments** — do not render `- -` when the name is missing or not set. Instead, display the item's **ID**.

The ID is the next best thing to identify, reference, or communicate about an item: it remains unique, stable, and actionable even when a human-readable name is absent. Rendering `- -` in these positions is ambiguous and prevents the user from distinguishing between items or sharing a link meaningfully.

Apply this wherever a human-readable name is the primary means of identifying an item:

- **Name column in a DataGrid** — show the ID in place of the name, unless the DataGrid already has a dedicated ID column visible. If an ID column is already present, use `- -` instead — the item is already identifiable, and repeating the ID in the name column would be redundant and confusing.
- **Detail view page title** — use the ID as the title
- **Breadcrumb segment** — use the ID as the segment label

Display the ID as-is, without additional decoration beyond what would normally apply to a name in that position.

**Exception: verbatim metadata display.** When rendering an item's raw metadata fields — for example, in a definition list (`<dl>`) that shows all properties of an item as-is — do **not** substitute the ID for the name. Use `- -` as per the rule above. The purpose of verbatim metadata display is to accurately reflect what is stored: substituting the ID would misrepresent the data by implying a name exists when it does not.

## Errors and Error Messages

No exclamation marks. We're talking to professionals, there is no reason to be alarmistic about anything. Never use double or triple punctuations.

## Never Use “Please” or "Thanks"

We’re polite by respecting the time and professionalism of our users, but as an app/ system, we do not pretend to be a human individual, so do not use “please” or “thanks”.
