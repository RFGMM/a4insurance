# Netlify Forms — Setup & Configuration Guide

## How Netlify Forms Work

Netlify automatically detects HTML forms with the `data-netlify="true"` attribute during the build process. When a visitor submits a form, Netlify intercepts the submission, stores it in your dashboard, and can send email notifications — **no backend code required**.

This project uses **static site generation (SSG)**, which is exactly what Netlify Forms needs. The forms are rendered as plain HTML at build time, making them fully detectable.

---

## Forms in This Project

| Form Name | Page              | File                          | Purpose                    |
|-----------|-------------------|-------------------------------|----------------------------|
| `quote`   | `/get-a-quote`    | `src/pages/get-a-quote.astro` | Insurance quote requests   |
| `contact` | `/contact-us`     | `src/pages/contact-us.astro`  | General inquiries          |
| `careers` | `/careers`        | `src/pages/careers.astro`     | Job applications           |

---

## How Each Form Is Built

Every form in the project follows this exact pattern:

```html
<form name="FORM_NAME" method="POST" data-netlify="true" netlify-honeypot="bot-field" action="/success">

  <!-- 1. Honeypot: Hidden field for spam protection -->
  <p class="hidden">
    <label>Don't fill this out: <input name="bot-field" /></label>
  </p>

  <!-- 2. Hidden form-name: Required for Netlify to identify the form -->
  <input type="hidden" name="form-name" value="FORM_NAME" />

  <!-- 3. Hidden subject: Sets the email notification subject line -->
  <input type="hidden" name="subject" value="New Submission – A4 Insurance Website" />

  <!-- 4. Your visible form fields go here -->
  <input type="text" name="name" required />
  <input type="email" name="email" required />
  <!-- etc. -->

  <button type="submit">Submit</button>
</form>
```

### Critical Attributes Explained

| Attribute                     | Purpose                                                              |
|-------------------------------|----------------------------------------------------------------------|
| `name="FORM_NAME"`           | Identifies the form in the Netlify dashboard                         |
| `data-netlify="true"`        | Tells Netlify to process this form                                   |
| `netlify-honeypot="bot-field"` | Enables spam protection (bots fill hidden fields, humans don't)    |
| `action="/success"`          | Redirects the user to `/success` after submission                    |
| `name="form-name"` (hidden)  | **Required** — must match the form's `name` attribute exactly        |

---

## Form Fields Reference

### Quote Form (`/get-a-quote`)
```
Fields:
  - name        (text, required)
  - email       (email, required)
  - phone       (tel, required)
  - policyType  (select: "Commercial Lines" / "Personal Lines", required)
  - details     (textarea, optional)

Notification target: quote@a4insurance.com
```

### Contact Form (`/contact-us`)
```
Fields:
  - name     (text, required)
  - email    (email, required)
  - phone    (tel, optional)
  - message  (textarea, required)

Notification targets: admin@a4insurance.com AND quote@a4insurance.com
```

### Careers Form (`/careers`)
```
Fields:
  - name     (text, required)
  - email    (email, required)
  - phone    (tel, required)
  - message  (textarea, required)

Notification target: admin@a4insurance.com
```

---

## Deployment & Activation Steps

### Step 1: Deploy to Netlify

Push the repository to GitHub/GitLab/Bitbucket and connect it to Netlify:

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select your repository
4. Build settings are auto-detected from `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**

### Step 2: Verify Forms Are Detected

After the first successful deploy:

1. Go to your site in the Netlify dashboard
2. Click **"Forms"** in the left sidebar
3. You should see three forms listed:
   - `quote`
   - `contact`
   - `careers`

> **If forms don't appear:** Netlify only detects forms after a successful build. Make sure the build completed without errors. Also verify that `data-netlify="true"` exists in the HTML output.

### Step 3: Set Up Email Notifications

This is the critical step that routes submissions to the correct email addresses.

1. Go to **Site settings** → **Forms** → **Form notifications**
2. Click **"Add notification"** → **"Email notification"**
3. Create **one notification per form per email**:

#### For the Quote form:
```
Form:              quote
Email to notify:   quote@a4insurance.com
Subject (optional): New Quote Request – A4 Insurance Website
```

#### For the Contact form (needs TWO notifications):
```
Notification 1:
  Form:              contact
  Email to notify:   admin@a4insurance.com
  Subject (optional): New Contact Message – A4 Insurance Website

Notification 2:
  Form:              contact
  Email to notify:   quote@a4insurance.com
  Subject (optional): New Contact Message – A4 Insurance Website
```

#### For the Careers form:
```
Form:              careers
Email to notify:   admin@a4insurance.com
Subject (optional): New Career Inquiry – A4 Insurance Website
```

### Step 4: Test the Forms

1. Visit your live site
2. Submit a test entry on each form
3. Verify:
   - You are redirected to the `/success` thank-you page
   - The submission appears in **Netlify Dashboard → Forms**
   - The correct email(s) receive the notification

---

## Notification Summary

| Form      | Email Notification(s)                              |
|-----------|----------------------------------------------------|
| `quote`   | → `quote@a4insurance.com`                          |
| `contact` | → `admin@a4insurance.com` + `quote@a4insurance.com`|
| `careers` | → `admin@a4insurance.com`                          |

---

## Spam Protection

This project uses two layers of spam protection:

1. **Honeypot field** — A hidden field (`bot-field`) that real users never see. If a bot fills it out, Netlify silently discards the submission.
2. **Netlify's built-in spam filtering** — Netlify automatically filters submissions using machine learning. You can review flagged submissions in the dashboard under the "Spam" tab.

### Optional: Add reCAPTCHA

If spam becomes an issue, you can add Netlify's built-in reCAPTCHA:

1. Replace `netlify-honeypot="bot-field"` with `data-netlify-recaptcha="true"` in the form tag
2. Add `<div data-netlify-recaptcha="true"></div>` inside the form where you want the widget to appear
3. Remove the honeypot hidden field

---

## Success Page

All forms redirect to `/success` after submission (defined in `src/pages/success.astro`). This page shows:

- A green checkmark confirmation
- "Your submission has been received" message
- Links back to Home and Get a Quote

To customize the redirect per form, change the `action="/success"` attribute to a different page path.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Forms not showing in Netlify dashboard | Redeploy the site. Forms are detected at build time. |
| Submissions not triggering emails | Check **Site settings → Forms → Form notifications**. Notifications must be added manually. |
| Getting spam submissions | Enable reCAPTCHA (see above) or review the Spam tab in Forms. |
| Form submits but shows blank page | Make sure `action="/success"` points to an existing page. |
| "Form not found" error on submit | The `form-name` hidden input value must exactly match the form's `name` attribute. |
| Forms work locally but not on Netlify | `data-netlify="true"` only works on Netlify. Local dev won't process forms. |

---

## Modifying Forms

### Add a new field to an existing form:
1. Open the form's `.astro` file
2. Add the new HTML input inside the `<form>` tag
3. Rebuild and redeploy — Netlify will automatically detect the new field

### Create a new form:
1. Create a new `.astro` page
2. Add a `<form>` with `data-netlify="true"` and a unique `name`
3. Include the honeypot and hidden `form-name` fields (see pattern above)
4. Rebuild, deploy, then add email notifications in the Netlify dashboard

### Change notification emails:
1. Go to **Netlify Dashboard → Site → Forms → Form notifications**
2. Edit or delete existing notifications
3. Add new ones as needed
