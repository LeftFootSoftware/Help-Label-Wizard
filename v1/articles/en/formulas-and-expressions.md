## Format values with formulas

A formula changes how a field prints, such as a price with your currency symbol. Insert the field with **@**, type **$** after it, and pick the formula.

### Before you start

- A text element on your design. See [Add text, images and shapes](/category/designing-labels/text-and-rich-text).
- The field you want to format. See [Show product data on a label](/category/designing-labels/dynamic-product-data).

### Insert a formula

1. Select the text element and click inside its text box.
2. Type **@** and choose the field, for example **Variant.Price**.
3. Right after the field, type **$**. The list of formulas opens.
4. Choose a formula, for example **$MONEY()**. The field moves inside the formula.
5. In the **Variant** panel, choose a product and check the preview.

![screenshot:Text panel with $ typed after the Variant.Price field and the formula list open, starting with $COALESCE(), $JOIN(), $IF() and $UPPER()](FormulasFunctionList-v3.png)

A formula that needs more than the field, such as **$LEFT()**, opens the **Formula** window. Finish it there: the window shows what it prints, for example "Prints: $32.00". Then choose **Save**.

You can also choose **Formula** in the toolbar to write a formula in the **Formula** window.

### What happens

The formula shows as one block in the text box. The canvas shows the result, for example **$32.00**. To change a formula, click it.

### Add words around a formula

Type words before or after the formula in the same text box. They print with the result. For example, **Sale:** followed by **$MONEY(@Variant.Price)** prints "Sale: $785.95".

To hide the whole line when the field is empty, tick **Hide when empty**. See [Print price and sale tags](/category/designing-labels/print-price-sale-tags).

### Formulas in the list

The list holds: **$COALESCE()**, **$JOIN()**, **$IF()**, **$UPPER()**, **$LOWER()**, **$TITLE()**, **$TRIM()**, **$LEFT()**, **$MID()**, **$BEFORE()**, **$AFTER()**, **$TRUNCATE()**, **$ADD()**, **$NUMBER()**, **$ROUND()**, **$MONEY()**, **$DATE()**, **$TODAY()** and **$DATEADD()**.

**$MONEY()** formats a number as a price in your store's currency, or the order's currency on order labels, with two decimals: 2629.95 prints as "$2,629.95" in a US store. To use another currency, add its code: **$MONEY(@Variant.Price, "EUR")**.

### If something goes wrong

- **The text box says "The formula … can't print":** the message gives the reason. Click the formula to fix it. A field name typed by hand is a common cause: delete it, type **@** and choose the field from the list.
- **The Formula window says "This can't be used":** the formula has a mistake near the text it names. Fix it, or choose **Cancel**.
- **The label prints the words "Variant.Price":** the field name was typed as plain text, outside a formula and without **@**. Delete it and insert the field with **@**.
- **The result is blank for some products:** those products have no value in that field. That is expected; tick **Hide when empty** if the line should disappear.

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
