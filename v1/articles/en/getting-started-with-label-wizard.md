## Start here: print your first label

Print your first barcode label: match your label stock, add your product's barcode and name, and print.

### Before you start

- Label Wizard installed from the Shopify App Store.
- A product with a barcode (or a SKU) in Shopify.
- Your label stock, with the part number or size on its pack, for example Avery 5160.
- A printer. Start Free includes 20 free labels every 30 days. See [How do plans and label credits work?](/category/getting-started/plans-and-credits)

### The fastest way: ask Sidekick

1. In **My designs**, choose **Design a label**, then **Create with Sidekick**.
2. Tell Sidekick the size and what the label shows, for example "Create a 2 x 1 in price label with the product name, price and barcode."
3. Sidekick lays out the design in the editor. Check it, choose **Save**, then go to step 3 below to print.

See [Design a label with Shopify Sidekick](/category/getting-started/sidekick-labels). If you don't see **Create with Sidekick**, or you'd rather build the label yourself, follow the steps below.

### 1. Find your label stock

1. In your Shopify admin, open **Apps**, then **Label Wizard**. The **Dashboard** opens.
2. In the sidebar, open **Sheets and rolls**.
3. In **Search sheets and rolls**, type the part number on your pack, for example **5160**.
4. On the matching card, choose **Design a label**.
5. Type a name in **Design name**, for example "Product barcode label", and choose **Create**.

The label editor opens at your stock's label size.

![screenshot:Sheets and rolls page searched for 5160, with the search box and the Design a label button on the Avery 5160 card outlined](SheetsAndRollsSearch-v3.png)

If your stock is not listed, see [Add a label size that isn't listed](/category/sheets-rolls-templates/custom-label-template).

### 2. Add the barcode and the product name

1. In the **Variant** panel, choose one of your products. The label previews with its data.
2. Choose **Add object** (the **+** button), then **Barcode**.
3. The barcode's **Content** already holds **Variant.Barcode**, so the barcode shows your product's number.
4. Choose **Add object** again, then **Text**.
5. In the text box, type **@** and choose **Variant.DisplayName**.
6. Drag the barcode and the text where you want them on the label.
7. Choose **Save** in the **Unsaved changes** bar.

![screenshot:Label editor for Shoebox Label, with the outlined toolbar above the canvas, the product name and SKU on the label, and One label per variant under it](StartHereEditor-v3.png)

### 3. Print

1. Choose **Print** at the top right of the editor. The **Print labels** page opens.
2. In **Search products by title or barcode**, find your product and tick its rows.
3. Check the number in each row's quantity box, and change it if you need more or fewer labels.
4. Choose **Print N labels** (for example **Print 2 labels**). The **Select a sheet or roll to print** window opens with your stock chosen.
5. Choose **Print N labels** in the window.
6. In your browser's print dialog, set scale to 100% and print.

### What happens

Label Wizard generates your labels and shows "Successfully Printed N labels from N selected products". Your design is saved in **My designs**, so next time you only repeat step 3.

![screenshot:A printed label for Canvas Tote with the SKU QM-CT-NAT, the price $32.00 and a barcode reading 05065023978496](StartHerePrintedLabel.png)

### If something goes wrong

- **The quantity is 0:** your **Default print quantity** setting is **Inventory on hand**, and the product has no stock at that location. Type the number of labels you want.
- **Your sheet is not in the print window:** the sheet's size does not match the design. See [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing).
- **The label prints without a barcode:** that variant has no barcode in Shopify. Add it to the variant and print again.

### Related articles

- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Find your label sheet or roll (Avery, Online Labels, Dymo, Uline)](/category/sheets-rolls-templates/sheets-and-rolls)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
