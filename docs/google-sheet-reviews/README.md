# Customer reviews in a Google Sheet

Customers write reviews on the website (www.rgcapitalsolution.com/reviews). Each review is saved as a new row in a Google Sheet that only you can see, and you get an email. To publish a review, tick **Approved** on its row. It appears on the homepage and the reviews page within about 5 minutes.

The sheet stays private. The website only ever receives the public details of approved reviews: rating, review, "Shown as" name, city and loan. It never receives the full name or the mobile number.

The setup takes about 15 minutes and is done once.

## 1. Create the sheet

1. Go to [sheets.new](https://sheets.new) while signed in to the Google account that should own the reviews.
2. Name the spreadsheet, for example **RG Capital Solution reviews**.
3. Keep it private: don't share it with "Anyone with the link". It contains customers' mobile numbers.

## 2. Add the script

1. In the sheet, open **Extensions > Apps Script**.
2. Delete the sample code, then paste in the whole of [`Code.gs`](Code.gs) from this folder.
3. Click **Save** (the disk icon). Name the project, for example **Website reviews**.

## 3. Add the password (token) and your email

1. Make a password of about 40 letters and numbers, with no spaces or symbols. A password manager or any password generator can make one. This is the **token**: the website and the script both use it, so that no one else can add or read reviews.
2. In Apps Script, click **Project Settings** (the gear icon on the left).
3. Under **Script properties**, click **Add script property** and add:
   - Property `TOKEN`, value: the token you made.
   - Property `NOTIFY_EMAIL`, value: the email address that should get "new review" emails.
4. Click **Save script properties**.

## 4. Run the setup once

1. Click **Editor** (the `< >` icon on the left).
2. In the toolbar, choose **setup** in the function list, then click **Run**.
3. Google asks for permission. Choose your account. If you see "Google hasn't verified this app", click **Advanced**, then **Go to Website reviews (unsafe)**: this is your own script, so it's safe. Then click **Allow**.
4. Back in the sheet, a **Reviews** tab now has the column headings and tick boxes.

## 5. Publish the script as a web app

1. In Apps Script, click **Deploy > New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set:
   - Description: **Website reviews**
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, then copy the **Web app URL**. It ends in `/exec`.

"Anyone" only means the website can reach the script. Without the token, the script refuses to add or show anything.

## 6. Connect the website

1. In Vercel, open the project, then **Settings > Environment Variables**.
2. Add two variables for **Production** (and Preview, if you want to test there):
   - `REVIEWS_SCRIPT_URL`: the Web app URL from step 5.
   - `REVIEWS_SCRIPT_TOKEN`: the same token as in step 3.
3. Open **Deployments**, click **⋯** on the latest deployment, then **Redeploy**.

## 7. Test it

1. Open www.rgcapitalsolution.com/reviews and submit a test review.
2. A new row appears in the **Reviews** tab, and you get an email.
3. Tick **Approved** on the row. Within about 5 minutes, refresh the homepage: the review is there.
4. Untick **Approved** (or delete the row) to remove the test review again.

## Day-to-day use

- **Publish:** tick **Approved**.
- **Hide again:** untick **Approved**. It disappears within about 5 minutes.
- **Delete:** delete the row.
- **Name shown:** the "Shown as" column is what visitors see (first name and last initial). You may change it, for example if a customer asks.
- **Review text:** don't change what customers wrote, other than removing personal details. The reviews page promises this, and it also says critical reviews are published as well as positive ones.
- Don't rename the **Reviews** tab or move its columns: the script finds reviews by their position.
- Check that each reviewer is your customer before approving. The mobile number is in the sheet for this.

## If you change the script later

Changes to the code only take effect after you publish a new version. Click **Deploy > Manage deployments**, click the pencil icon, set **Version** to **New version**, then click **Deploy**. The URL stays the same, so nothing needs to change in Vercel.

## If something doesn't work

- **The form says "Your review was not sent":** check that both Vercel variables are set exactly as in steps 3 and 5, with no spaces, and that you redeployed afterwards.
- **Approved reviews don't appear:** wait 5 minutes, then refresh. Check that the tick box on the row is ticked and that the review is in the **Reviews** tab.
- **No email arrives:** check the `NOTIFY_EMAIL` script property and your spam folder. The review is still saved in the sheet.
- If the sheet can't be reached, the website keeps working and still shows any reviews added by hand in `data/pages.ts`.
