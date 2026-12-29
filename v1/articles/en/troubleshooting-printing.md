## Fix common printing problems

Find the problem you see below, follow its steps, and print again. If nothing here fixes it, contact the Label Wizard team. See *Contact support* below.

- **Your sheet or roll is not in the list when you print** (the sheet's label size does not match the design's size): see *Your sheet or roll is not in the list* below.
- **Labels print on spots you already used** (used positions were not skipped): see *Labels print on positions you already used* below.
- **Labels are shifted on the sheet** (browser scale or margins): see *Labels are misaligned on the sheet* below.
- **A date, web address or page number such as "1/1" prints on the page** (browser headers and footers): see *Extra text prints on the page* below.
- **A label prints with no barcode** (the variant has no barcode in Shopify): see *A label prints without its barcode* below.
- **A barcode does not scan** (size or barcode format): see *Barcode will not scan* below.
- **A price prints as words such as "Variant.Price", or with no currency sign** (the field was typed by hand, or is not inside **$MONEY()**): see *A price or formula prints blank* below.
- **A PDF downloads when you expected the print dialog, or the reverse** (the **When you print** setting): see *The print dialog does not open* below.
- **Customer access needed, or a customer's email or phone is missing** (customer permission): see *Customer fields are blocked or blank* below.

### Your sheet or roll is not in the list

The **Select a sheet or roll to print** window lists only sheets and rolls whose label size matches your design. If your stock has a different size, the search shows **No sheets or rolls found**.

1. Read the label size on your stock's packaging.
2. Open your design and check its size.
3. If the sizes differ, create a new design at your stock's size. A copy of a design keeps the original size.
4. If your stock is not in the catalog at all, add it in **Sheets and rolls** with **Add custom**. See [Add a label size that isn't listed](/category/sheets-rolls-templates/custom-label-template).

Your sheet or roll now appears in the list for that design.

### Labels print on positions you already used

On a sheet you have used before, tell Label Wizard which positions are gone before you print.

1. In **Select a sheet or roll to print**, choose your sheet.
2. In the sheet preview, click each position you already used.
3. Check the counter, for example **2 positions skipped on the first sheet**.
4. Print.

The used positions stay blank, and labels start at the first free position. Choose **Clear** to undo the skipped positions. Skipping applies to the first sheet of the run only. See [Print on a partly used label sheet](/category/printing/print-partly-used-sheet).

### Labels are misaligned on the sheet

1. Confirm you selected the same sheet in **Sheet or roll** as your physical stock.
2. In the browser print dialog, set scale to **100%** and margins to **None**.
3. Load the sheet according to your printer tray guides.
4. Print one label on plain paper: set its quantity to **1**, so the test uses one label credit. Hold the page against a label sheet and check the fit before a large run.

If you download a PDF instead of using the print dialog, set the same scale and margins in the program you print the PDF from.

### Extra text prints on the page

Your browser or PDF viewer can add a date, title, web address or page number to the page. It is not part of your design, so you do not see it in the editor.

1. In the print dialog, open **More settings**.
2. Untick **Headers and footers**.
3. Print one test page.

If the text still prints, contact the Label Wizard team. See *Contact support* below.

### A label prints without its barcode

The barcode comes from the field in the barcode's **Content**: the variant's **Barcode** in Shopify, or its **SKU** if you put **Variant.SKU** there. When that field is empty, the label prints with an empty space where the barcode goes.

The editor still draws a faint grey barcode for these variants. That placeholder does not print.

1. Open the product in Shopify admin.
2. Add the barcode (or SKU) to each variant that is missing one, and save.
3. Print the labels again.

Label Wizard prints the barcodes your products already have. It does not create barcode numbers.

### Barcode will not scan

1. Make the barcode larger on the design. In our tests, a barcode that filled the label decoded where a small one did not.
2. Choose the barcode format your retailer or scanner expects (UPC, EAN-13, GTIN-14, Code 128 and so on). **Automatic** can pick Code 128 for an 8-digit or 14-digit value.
3. Print at the DPI that matches your printer: **203** for thermal printers, **300** for laser.
4. Make the barcode as wide as the label allows, and keep clear space on both sides.
5. Print a sample and test it with your scanner.

See [Add a barcode](/category/designing-labels/adding-barcodes).

### A price or formula prints blank

A product field typed by hand is not read as product data. Typed as plain text, it prints the words themselves, for example "Variant.Price". When a formula can't print, the text box says "The formula … can't print", with the reason, and "Click it to fix it."

1. Select the text on your design.
2. Delete the field name you typed, or click the formula to fix it.
3. Type **@** and choose the field from the list. It appears as a highlighted field inside the text.
4. Check the label preview.

The preview now shows the value. Use **$MONEY()** around the price field when you want the price to print with its currency symbol. See [Format values with formulas](/category/designing-labels/formulas-and-expressions).

### The print dialog does not open

The **When you print** setting decides what happens when you print.

1. Open **Settings**.
2. Find **Print action**.
3. Under **When you print**, choose **Open the print dialog** or **Download a PDF**.

The setting saves as soon as you choose it. Your next print follows it.

On an iPhone or iPad, Label Wizard always makes a PDF, whatever the setting. Tap **Open PDF** in **Your PDF is ready**, then use **Share** to print it.

### Customer fields are blocked or blank

- **Customer access needed:** the design uses customer fields, and the print button stays grey until you allow access. Choose **Allow**, then print again.
- **Some customer data is not available:** Shopify has not yet approved Label Wizard for some protected customer data the design uses, such as email or phone. The print button stays grey while the design uses those fields. Remove them from the design to print now.

### Contact support

On the Label Wizard **Dashboard**, the **Free setup help** card has:

- **Chat with us**, to start a chat with the Label Wizard team.
- **Book a call**, to talk to the team on Zoom for setup help, a walkthrough, or feature requests.

The **Help** page has the same actions.

![screenshot:Dashboard Free setup help card: "Talk to our team on Zoom, or chat with us now." with Book a call and Chat with us buttons](TroubleshootingPrintingSupportCards-v2.png)

### Related articles

- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Add a barcode](/category/designing-labels/adding-barcodes)
- [Format values with formulas](/category/designing-labels/formulas-and-expressions)
