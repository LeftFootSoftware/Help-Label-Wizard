## Print barcode labels for your products and variants

Pick the products and variants you need, choose your label sheet or roll, and print a label for each one from a single design.

### Before you start

- A saved label design. See [Create a label design](/category/designing-labels/create-label-design).
- Label stock: a sheet or roll whose label size matches your design.
- Your Settings defaults checked once: **Default printer DPI**, **Default print quantity** and **When you print**. See [Change your app settings](/category/sheets-rolls-templates/app-settings).

### Open Print labels

Open your saved design and choose **Print**. You can also start from a product, variant or order page; see [Print labels from a product page](/category/printing/admin-blocks-and-actions) or [Print labels for an order](/category/printing/print-from-order).

The **Print labels** page shows your design in the **Design** card, with what it prints, for example **One label per variant**. The **Products** list has one row per record at that level: a variant, product, order or customer.

### Find the products

1. Type in **Search products by title or barcode** to narrow the list.
2. To use stock levels from one location, open **Location** and choose it. This is only on designs that print one label per variant.
3. To filter further, choose **Add filter**, then **Product types**, **Product status** or **Product tags**. These are on product and variant designs.
4. To remove every filter, choose **Clear all**.

Designs that print one label per customer or per order have only the search box.

### Select products and set quantities

1. Tick the rows you want to print. To include every product that matches your filters, choose **Select all matching products** next to the count. It appears when the list has more than one page. See [Print labels for every product at once](/category/printing/print-all-products).
2. Type a number in a row's quantity box, or select rows and choose **Set Quantity** to give them all the same number.
3. Check the count next to the ticks, for example "2 selected", and the number on the print button. Rows you ticked can stay ticked after a new search, even when the search hides them.

If your **Default print quantity** is **Inventory on hand**, the page says "Quantities match inventory for the selected location, up to 500 per product. You can edit any quantity." See [Set how many labels print](/category/printing/label-quantities).

![screenshot:Print labels page with the Design card, two Gratzie variants selected, Set Quantity and both quantity boxes outlined, and Print 2 labels](PrintingLabelsPage-v3.png)

### Choose your sheet or roll

1. Choose **Print N labels** (for example **Print 2 labels**). The **Select a sheet or roll to print** window opens.
2. Check **Sheet or roll**. Label Wizard picks one that matches your design's size, and lists only matching sizes. To find another, type its code in **Sheet or roll**, or narrow the list with **Manufacturer** and **Paper size**.
3. Check **Printer resolution (DPI)**: 203 for thermal label printers, 300 for laser, 600 for high-resolution devices. It starts at your **Default printer DPI**.
4. Compare **Sheet or roll details** and the **Layout** preview with your stock.
5. If you are printing on a sheet you used before, click the positions that are gone. See [Print on a partly used label sheet](/category/printing/print-partly-used-sheet).

![screenshot:Select a sheet or roll to print window with 300 DPI, Avery 5360 and the print button outlined, and the sheet layout preview](PrintingLabelsStockModal-v2.png)

If the window says "This label is small, so it will print at 600 DPI.", Label Wizard raises the resolution for that label. On a laser printer you do not need to change anything. On a thermal printer, choose **203 DPI**.

### Print

To check the fit without spending many label credits, set one quantity to **1** and print on plain paper first.

1. Choose **Print N labels** in the window.
2. Wait while the message "Generating labels... Please wait." shows.
3. Print the PDF, or save it, depending on your **When you print** setting.

### What happens

The page confirms the run, for example "Successfully Printed 2 labels from 2 selected products". Each label in the PDF counts toward your plan, even if you open the PDF only to check it. See [Label Wizard pricing: plans, label credits, cancelling and refunds](/category/getting-started/plans-and-credits).

### If something goes wrong

- **Your sheet or roll is not in the list:** its size does not match the design. See [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing).
- **Labels land on the wrong spots:** check scale and margins in the print dialog. See [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing).
- **A label has no barcode:** that variant has no barcode in Shopify. See [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing).
- **The page says Customer access needed:** the design uses customer fields, and the print button stays grey until you allow access. Choose **Allow**, then print.
- **The page says Some customer data is not available:** Shopify has not yet approved Label Wizard for some protected customer data the design uses, such as email or phone. The print button stays grey while the design uses those fields. Remove them from the design to print now.

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Find your label sheet or roll (Avery, Online Labels, Dymo, Uline)](/category/sheets-rolls-templates/sheets-and-rolls)
- [Show product data on a label](/category/designing-labels/dynamic-product-data)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
