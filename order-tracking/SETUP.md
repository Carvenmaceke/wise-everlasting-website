# Turning on order tracking (about 10 minutes, free)

Orders are kept in a Google Sheet. The website adds each new order to it, and customers see the status you choose.

## 1. Create the sheet
1. Go to sheets.google.com and create a blank sheet. Name it **Wise Everlasting Orders**.
2. Click **Extensions → Apps Script**.
3. Delete what's there, paste everything from `Code.gs`, and click **Save**.

## 2. Publish it
1. Click **Deploy → New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. Click **Deploy**, allow the permissions Google asks for, and copy the **Web app URL** (it ends in `/exec`).

## 3. Connect the website
Open `index.html`, find this line near the bottom and paste your URL between the quotes:

```
const ORDERS_API = "";
```

Upload the site again. New orders now appear in the **Orders** tab.

## Every day
- A new order arrives as **Awaiting payment**.
- When PayFast emails you about a payment, check the amount matches the order's **Total** in the sheet, then set the status to **Paid**.
- Move it along as you work: **Printing → Ready for collection / Sent to PEP store / Out for delivery → Completed**. Customers see each change straight away when they check their order number.
- Use **Cancelled** for orders that won't go ahead.

Customers who look up an order only see its status, items and delivery type, never names, phone numbers or addresses.

## Changing the script later
After editing `Code.gs`, use **Deploy → Manage deployments → Edit → Version: New version → Deploy** so the same URL keeps working.
