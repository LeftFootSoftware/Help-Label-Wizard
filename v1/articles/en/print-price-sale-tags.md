## Print price and sale tags

Print price tags that show each product's price, and a struck-through "Was" price on products that are on sale.

### Before you start

- A saved design at your tag's size. See [Create a label design](/category/designing-labels/create-label-design).
- Prices set on your products in Shopify. For sale items, a **Compare-at price** higher than the price.

### Add the price

1. Open the design and choose **Text** in the toolbar. On a narrow screen, choose **Add object** (+), then **Text**.
2. Click inside the text box, type **@** and choose **Variant.Price**.
3. Right after it, type **$** and choose **$MONEY()**. The price moves inside the formula.
4. Select the price in the text box. In the toolbar under it, raise the size and choose **Bold**. If **Size range** is ticked, raise its **Max** too.

The tag now shows the price in your store's currency, for example **$32.00**.

### Add the "Was" price for sale items

1. Choose **Text** in the toolbar. On a narrow screen, choose **Add object** (+), then **Text**.
2. Click inside the new text box and type **Was** followed by a space.
3. Type **@** and choose **Variant.CompareAtPrice**, then type **$** right after it and choose **$MONEY()**.
4. Tick **Hide when empty**.
5. Select the price, then choose **Strikethrough** (the third button) in the toolbar.
6. In the **Variant** panel, check one product that is on sale and one that is not.
7. Choose **Save** in the **Unsaved changes** bar.

### What happens

Products with a compare-at price print the struck-through "Was" price above or below the price. Products without one print only the price, because **Hide when empty** removes the whole "Was" line.

![screenshot:Two printed Canvas Tote price tags: Natural shows $32.00 only, and Black shows $32.00 with a struck-through Was $40.00, each with its barcode](PriceTagsPrintedPair.png)

### If something goes wrong

- **The price prints without a currency symbol, such as 2629.95:** the plain **Variant.Price** field prints the bare number. Put it inside **$MONEY()**, which adds the symbol and the thousands separator.
- **The text box says the formula "can't print":** click the formula and fix what the message names. A field name typed by hand is a common cause: delete it, type **@** and choose the field from the list.
- **"Was" prints on products that are not on sale:** tick **Hide when empty** on the "Was" text.
- **You want a different currency from your store's:** add the code inside the brackets, for example **$MONEY(@Variant.Price, "EUR")**.

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Find your label sheet or roll (Avery, Online Labels, Dymo, Uline)](/category/sheets-rolls-templates/sheets-and-rolls)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
