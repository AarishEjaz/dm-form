# Dating Registration Form Design Guidelines

## Design Goal

Create a short, modern, and fun dating registration form with a soft romantic visual style. The form should feel warm, playful, premium, and slightly lovey-dovey without looking childish or overly flashy.

The design should make users feel like they are creating a charming dating profile, not filling a formal registration form.

## Overall Visual Style

Use a romantic, soft, and modern dating-app aesthetic.

The design should feel:

* Warm
* Friendly
* Playful
* Romantic
* Clean
* Premium
* Trustworthy
* Mobile-first

Avoid making the UI look like a government form, job application, survey form, or hospital form.

## Color Direction

Use soft romantic colors with a modern gradient feel.

Recommended color palette:

* Soft blush pink
* Rose pink
* Warm peach
* Cream / off-white
* Deep berry for accents
* Soft lavender as secondary accent

Example colors:

```css
--background: #fff7f8;
--surface: #ffffff;
--primary: #e94e77;
--primary-light: #ff8fab;
--secondary: #ffb3c6;
--accent: #9d4edd;
--text-primary: #2b1b24;
--text-secondary: #7a5c66;
--border: #f3c6d3;
--success: #43aa8b;
```

Use gradients like:

```css
linear-gradient(135deg, #fff0f3, #ffe5ec, #f8edff)
linear-gradient(135deg, #ff758f, #ff8fab, #c77dff)
```

The colors should feel romantic and soft, not aggressive red.

## Background Design

Use a soft gradient background with subtle decorative elements.

Possible background elements:

* Soft blurred pink circles
* Floating hearts
* Small sparkles
* Subtle glassmorphism blobs
* Light radial gradients
* Curved shapes

Keep decorations very subtle so the form remains readable.

The background should feel dreamy, but the actual form should stay clean and focused.

## Layout

Use a centered step-based form layout.

Recommended structure:

* Full-screen responsive container
* Left side: small romantic visual / headline section on desktop
* Right side: form card
* On mobile: stack everything vertically

The form should be divided into steps instead of showing all fields at once.

Suggested steps:

1. Basic Details
2. Dating Intent
3. Fun Personality
4. Dating Questions
5. Profile Preview

Each step should have a friendly title and short subtitle.

Example:

“Let’s start with you”
“Now tell us your dating vibe”
“Time for the fun stuff”
“Your charm card is ready”

## Form Card Style

The form card should look modern and soft.

Card design:

* White or slightly translucent background
* Rounded corners: 24px to 32px
* Soft shadow
* Light pink border
* Good padding
* Smooth spacing
* Optional glassmorphism effect

Example:

```css
.form-card {
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 182, 193, 0.35);
  border-radius: 28px;
  box-shadow: 0 24px 80px rgba(233, 78, 119, 0.16);
}
```

## Typography

Use clean, modern, friendly typography.

Recommended fonts:

* Inter
* Poppins
* Manrope
* Plus Jakarta Sans
* Nunito Sans

Headings should feel soft and charming.

Heading style:

* Bold but not harsh
* Slightly rounded feel
* Dark berry or deep warm text color

Body text:

* Easy to read
* Muted rose/brown tone
* Not pure black

## Inputs

Inputs should be rounded and soft.

Input style:

* Rounded corners: 14px to 18px
* Light pink border
* White or very light pink background
* Smooth focus state
* Clear labels
* Fun placeholders

Example placeholders:

* “Your cute display name”
* “Where are you from?”
* “Tell us your dating vibe”
* “What makes you a green flag?”

Input focus state:

* Pink border
* Soft glow
* No harsh blue outline

Example:

```css
.input:focus {
  border-color: #e94e77;
  box-shadow: 0 0 0 4px rgba(233, 78, 119, 0.12);
}
```

## Option Buttons

For multiple-choice questions, use pill-style option buttons instead of boring radio buttons.

Option button style:

* Rounded pill or soft rounded rectangle
* Light pink background
* Border
* Icon or emoji optional
* Selected state with gradient fill

Example options:

* “Daily 💪”
* “Coffee date ☕”
* “Long drive 🚗”
* “Quality time 🫶”
* “Still figuring out ✨”

Selected state:

```css
.selected-option {
  background: linear-gradient(135deg, #ff758f, #c77dff);
  color: white;
  border-color: transparent;
  box-shadow: 0 10px 24px rgba(233, 78, 119, 0.25);
}
```

## Buttons

Primary button should feel romantic and premium.

Button style:

* Gradient background
* Rounded full pill
* White text
* Soft shadow
* Smooth hover animation

Example:

```css
.primary-button {
  background: linear-gradient(135deg, #ff758f, #ff8fab, #c77dff);
  border-radius: 999px;
  color: white;
  box-shadow: 0 14px 30px rgba(233, 78, 119, 0.28);
}
```

Button text examples:

* “Continue”
* “Next, show my vibe”
* “Create my profile”
* “Reveal my charm card”

Secondary button:

* Transparent or white
* Pink border
* Rose text

## Progress Indicator

Add a cute progress indicator.

Possible styles:

* Top progress bar with pink gradient
* Step dots with heart icon
* Percentage text like “60% charm unlocked”

Progress should feel playful but not distracting.

Example text:

“Step 2 of 5”
“Your profile is getting cuter…”

## Profile Preview Card

At the end, show a profile preview card.

The card should display:

* Profile photo
* Name, age, city
* Looking for
* Workout frequency
* Weekend vibe
* Love language
* Ideal first date
* What they bring to the table
* Green flag
* Red flag

The preview should look like a dating profile card.

Design style:

* Rounded card
* Photo at top
* Soft gradient overlay
* Name and age in bold
* Tags/chips for interests and options
* Small heart or sparkle icons
* CTA button: “Submit Profile”

## Microinteractions

Add subtle animations:

* Smooth step transition
* Option button hover scale
* Selected option bounce or glow
* Button hover lift
* Profile preview fade-in
* Floating background blobs

Animations should be smooth and elegant, not too much.

Suggested timing:

```css
transition: all 0.25s ease;
```

## Icons and Emojis

Use icons or emojis lightly.

Good examples:

* Heart
* Sparkle
* Coffee cup
* Dumbbell
* Travel
* Chat bubble
* Star
* Rose

Avoid too many emojis in the final UI. Use them mainly in option buttons or subtitles.

## Tone of Text

The copy should feel playful, warm, and romantic.

Avoid robotic labels like:

* “Enter Name”
* “Select Option”
* “Submit Form”

Use warmer labels like:

* “What should we call you?”
* “What’s your dating vibe?”
* “How often do you workout?”
* “What do you bring to the table?”
* “What’s your biggest green flag?”
* “Your charm card is ready”

## Mobile Design

The form should be mobile-first.

Mobile requirements:

* Large tap-friendly buttons
* Inputs should be easy to type in
* Option buttons should wrap neatly
* Card should not feel cramped
* Progress should stay visible
* Avoid large heavy decorations on small screens

## Accessibility

Keep the design romantic but readable.

Requirements:

* Good text contrast
* Clear focus state
* Labels for all fields
* Keyboard navigation support
* Error messages should be visible and friendly
* Do not rely only on color to show selected state

Error message examples:

* “Age must be 18 or above.”
* “Please add a valid phone number.”
* “Don’t forget to add your profile photo.”
* “This answer needs a little more love.”

## Things to Avoid

Avoid:

* Harsh red background
* Too many hearts everywhere
* Overly childish pink design
* Low contrast text
* Long boring form layout
* Default browser radio buttons
* Sharp rectangular inputs
* Too much animation
* Dark gothic romance theme
* Matrimonial biodata feel

## Final Experience

The final product should feel like a romantic, modern, dating-app-style onboarding form.

It should be short, fun, soft, and engaging.

The user should feel like:

“I’m building my dating vibe,”

not:

“I’m filling out a registration form.”
