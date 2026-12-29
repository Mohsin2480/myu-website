# Owner's Guide: managing the AWS SBG MYU website

This guide is for chapter admins. You don't need to write code. Everything here is done in the browser at **`/admin`** on the live site (for example `https://your-project.vercel.app/admin`).

## Log in and out

1. Go to `/admin`. You'll be taken to the login page.
2. Enter the admin password. It is the `ADMIN_PASSWORD` value set in Vercel; ask the site owner if you don't have it.
3. You stay logged in for 7 days on that browser. To log out, choose **Log out** at the bottom of the menu (on a phone, open the menu button at the top right first).

After 5 wrong passwords, login is blocked for 15 minutes from that network.

**Changing the password:** in Vercel open **Project → Settings → Environment Variables**, edit `ADMIN_PASSWORD`, then **Deployments → Redeploy**. To log everyone out, also change `SESSION_SECRET` and redeploy.

## The dashboard

The dashboard shows how many events, team members, gallery photos and unread messages there are. Click any box to jump to that section. A notice appears at the top if the database or image storage isn't connected.

## Add an event

1. Go to **Events → New event**.
2. Fill in the **Title**. The **Slug** (the web address, `/events/your-title`) fills in automatically; you can edit it.
3. Write a **Short description**. It shows on event cards and when the link is shared.
4. Optionally write a **Full description**. You can format it with markdown:
   - `## Heading`
   - `**bold**`
   - `- list item`
   - `[link text](https://example.com)`

   Click **Preview** to check how it looks.

5. Under **When and where**, pick the start and end times in Pakistan time, choose **In person**, **Online** or **Hybrid**, and add the venue.
6. Paste the **Registration link** (Meetup, Luma, Google Form…) if there is one.
7. Optionally add **Speakers** with their name and role.
8. Upload a **Cover image**. Wide (16:9) photos look best. You can also add **Event photos**, which appear on the event page.
9. Choose a **Category** (for example Workshop or Hackathon).
10. Tick **Published** to make the event public. Leave it unticked to save a **draft**; drafts never appear on the site.
11. Tick **Featured** to highlight it as the next event on the Home page.
12. Click **Create event**.

Events move from **Upcoming** to **Past** by themselves once their end time has passed. This can take up to 15 minutes.

**Edit, unpublish or delete:** on the **Events** list, use **Edit**, **Publish/Unpublish** or **Delete**. Delete asks you to confirm and also removes the event's uploaded photos.

## Upload gallery photos

1. Go to **Gallery**.
2. Choose the **Album** for the new photos (and optionally the event they belong to).
3. Click the upload area, or drag photos onto it. You can select up to 50 at once. JPG, PNG and WebP are accepted, and large photos are resized automatically.
4. When the upload finishes, each photo appears as a card. Type a **Caption** (it also helps people using screen readers), change the album if needed, and click **Save** on that card.
5. Use the arrow buttons to change the order, untick **Visible** to hide a photo, or **Delete** it. To delete many at once, tick **Select** on each photo, then **Delete selected**.

Albums (the filter buttons on the Gallery page) are managed in **Settings → Gallery albums**.

## Add team members

The site ships with three cards marked **SAMPLE**. Edit them into real people, or delete them.

1. Go to **Team → Add member**.
2. Enter the **Name** and **Role** (for example "Chapter Lead"), and choose the **Group**: Faculty Advisor / Mentors, Chapter Leads, Core Team or Members/Volunteers.
3. Optionally add a short bio, LinkedIn, GitHub, Instagram and email.
4. Upload a **Photo**. Square photos look best.
5. Click **Add member**.

On the Team list, use the arrows to change the order within a group, and **Hide/Show** to take someone off the page without deleting them.

### How the Team page shows members

Each member appears as an ID card hanging from a rod. The page builds the cards from the members you add here, so a new member is a new card; there is nothing to change in code.

- **Leader first:** anyone whose role is exactly "Leader", "Lead", "Chapter Lead", "Chapter Leader" or "Co-Lead" hangs on a separate rod at the top. Roles such as "Design Lead" stay with their group.
- **Order of the other rods:** Core Team next, then the remaining groups in the order set in **Settings → Team groups**.
- **Card text:** the group name is the small label, then the name (first word bold), then the role.
- **Member IDs** (MYU-001, MYU-002, …) are numbered in the order the cards appear, so they change when you add, hide or reorder people. Sample cards show "SAMPLE" instead.
- **Photos:** a cut-out portrait (a PNG with a transparent background) looks best, because the green glow and grid show around the person. A normal photo also works: its edges fade into the card. Without a photo, the card shows the person's initials.

### Profile pages and QR codes

Every visible member has their own page with their photo, role, bio and links, for example `/team/core-team/muhammad-abdullah`. Clicking a member's name on the Team page opens it.

- The **Profile link** field in the member form sets the last part of the address. It fills in from the name; you can shorten it.
- The full address is shown under the field. Copy it from there when you make a QR code for a printed card.
- Don't change the profile link after cards are printed: the old QR codes would stop working. Renaming a group or moving someone to another group is fine, as the old address forwards to the new one.
- Hidden members' pages show "not found" until you show them again.

To rename, reorder, add or remove groups, go to **Settings → Team groups**. A group can only be removed once nobody is in it.

## Change the announcement banner

The banner is the mint strip at the very top of every page.

1. Go to **Settings → Announcement banner**.
2. Tick **Show the banner**, then type the text, for example "Cloud 101 registrations are open!".
3. Optionally add a **Link** and **Link text** (for example "Register now").
4. Click **Save settings** at the bottom. To remove the banner, untick **Show the banner** and save.

The **Giveaway notice** on the Community page works the same way.

## Update links, email and phone

Every button on the site (Become a member, Join on WhatsApp, Claim your rewards, social icons…) reads its link from **Settings**.

1. Go to **Settings → Links** or **Contact details**.
2. Paste the new full link (it must start with `https://`) or type the new email or phone number.
3. Click **Save settings**. The site updates immediately.

The **AWS Builder Center invite** link also drives the QR code in the "Unlock up to $579" section on the Community page. Change the link and the QR code updates on the next page load. After a change, scan the code with a phone once to check it.

## Read contact messages

Messages sent from the Contact page land in **Inbox**.

- New messages are marked **NEW**. Opening one marks it as read.
- Use **Reply by email** to answer from your email app.
- Use **Mark unread** or **Delete** to manage the inbox.

The site doesn't send email notifications, so check the inbox regularly. The dashboard shows the unread count.

## Sponsor and speaker applications

The **Sponsor** (`/sponsor`) and **Speak** (`/speak`) pages have their own application forms. These applications do not appear in the admin **Inbox**. Each one:

- is emailed to **awssbgmyu@gmail.com**, with a subject such as "Sponsorship application: Company (Venue)" or "Speaker application: Talk title (Name)". Click **Reply** in Gmail to answer the applicant directly.
- is added as a new row to the chapter's Google Sheet, on the **Sponsors** or **Speakers** tab. You can add your own columns, for example "Status" or "Notes", to track each application.

Setting this up (Resend, the Google Sheet and Vercel) is described in the README, section "Sponsor and speaker applications".

**Changing the text on the Sponsor and Speak pages:** the four "Ways to support us" cards and the lists beside the page headings are placeholder text. They are not in the admin panel. Edit the `ways`, `reasons` and `formats` lists at the top of `app/(site)/sponsor/page.tsx` and `app/(site)/speak/page.tsx` (on GitHub: open the file, click the pencil icon, change the text between the quotes and commit). Vercel publishes the change in a few minutes.

## If something goes wrong

- **"Database is not configured"** when saving: the Upstash Redis integration isn't connected in Vercel. See the README, "Deploy to Vercel", step 2.
- **"Uploads are off until Vercel Blob is connected"**: connect a public Blob store with a read-write token (README step 3), then redeploy.
- **A change doesn't show on the site:** refresh the page. If it still doesn't appear after a minute, check that the item is published or visible.
- **Forgot the password:** someone with access to the Vercel project can set a new `ADMIN_PASSWORD` and redeploy.
- **Sponsor or speaker forms say "Applications cannot be received online at the moment":** neither Resend nor the Google Sheet is set up in Vercel. Follow the README section "Sponsor and speaker applications" and redeploy.
- **Applications reach the sheet but not Gmail (or the other way round):** in Vercel open **Logs** and search for `[applications]`; the message names the part that failed. The most common causes are a Resend account that was not created with awssbgmyu@gmail.com, and a script `SECRET` that does not match `GOOGLE_SHEETS_WEBHOOK_SECRET`.
