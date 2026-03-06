# EmailJS Setup Instructions

Your contact form is now ready to send emails! Follow these steps to get it working:

## 1. Create EmailJS Account
- Go to https://www.emailjs.com/
- Sign up for a free account

## 2. Add Your Email Service
- After login, go to **Email Services**
- Click "Add Service" (Gmail is recommended)
- Connect your Gmail account (aryanrana816813@gmail.com)
- Name it something like "gmail_service"
- Copy the **Service ID** (you'll need this)

## 3. Create Email Template
- Go to **Email Templates**
- Click "Create New Template"
- Copy this template structure:

```
Name your template: "contact_form" (or anything you prefer)

Subject: {{subject}}

From: {{from_email}}

Message:
Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}
```

- Save and copy the **Template ID**

## 4. Get Your Public Key
- Go to **Account** → **API Keys**
- Copy your **Public Key**

## 5. Update Your Portfolio Code
Open `src/pages/Contact.tsx` and replace these three values:

```javascript
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')  // Line 12
// Replace 'YOUR_EMAILJS_PUBLIC_KEY' with your actual public key

await emailjs.send(
  'YOUR_SERVICE_ID',    // Replace with your Service ID
  'YOUR_TEMPLATE_ID',   // Replace with your Template ID
  { ... }
)
```

## Example:
If your credentials are:
- Public Key: `abc123xyz`
- Service ID: `gmail_service123`
- Template ID: `contact_form456`

Then it should look like:
```javascript
emailjs.init('abc123xyz')
```

And:
```javascript
await emailjs.send(
  'gmail_service123',
  'contact_form456',
  { ... }
)
```

## 6. Test Your Form
- Run `npm run dev`
- Go to the Contact page
- Fill out and submit the form
- You should receive an email at aryanrana816813@gmail.com

## Need Help?
- EmailJS Docs: https://www.emailjs.com/docs/
- Test your setup in browser console for errors
