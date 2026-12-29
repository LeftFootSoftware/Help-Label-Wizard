## Add text, images and shapes

Add words, product photos, logos and shapes to a label, and set how each one looks.

### Before you start

- A design open in the editor. See [Find your way around the label editor](/category/designing-labels/label-editor-basics).

### Add text

1. Choose **Text** in the toolbar. On a narrow screen, choose **Add object** (+), then **Text**.
2. Click inside the text box in the panel and type your words. To add a product field, type **@**.
3. In the toolbar under the text box, choose the font, the **Text** colour and the size.
4. Choose **Save** in the **Unsaved changes** bar.

![screenshot:New text element with the formatting toolbar under an empty text box whose hint says Add text or an attribute](TextPanelNewText-v3.png)

For fields and formulas, see [Show product data on a label](/category/designing-labels/dynamic-product-data) and [Format values with formulas](/category/designing-labels/formulas-and-expressions).

### Format text

- **Toolbar:** bold, italic, strikethrough, underline and overline, bullet and numbered lists, alignment, font, size and **Text** colour. Select the words in the text box, then choose the format. A product field works as one piece, so bold on **@Product.Title** makes the whole title bold.
- **Condition:** applies a format only when a condition holds, for example when a field has a value, is empty, or the product is on sale.
- **Horizontal** and **Vertical:** where the text sits inside its box.
- **Size range:** under the text, lets long text shrink to fit between **Min** and **Max**. See [Fit long product names on a label](/category/designing-labels/flex-regions).
- **Edit token:** double-click a product field in the text box to change its **Format**, see a preview, or choose **Remove token**.
- **Shadow:** a **Type** from **None**, **Subtle**, **Medium**, **Strong** or **Very strong**, or **Custom**.
- **Advanced:** **Line height**, **Letter spacing**, **Stroke**, **Padding**, and exact position, **Rotation**, **Flip X** and **Flip Y**.

### Add an image

1. Choose **Image** in the toolbar. On a narrow screen, choose **Add object** (+), then **Image**.
2. In **Select image type**, choose **Product** or **Variant** to show each product's own photo, or **Custom** for an image of your own, such as a logo.
3. Drag the corner handles to size it.
4. In the **Variant** panel, check a few products.

![screenshot:Select image type dialog with Custom, Product and Variant](ImageTypeDialog-v3.png)

Under **Style**, **Opacity** fades the image and **Make background transparent** removes its background. To change the source later, use **Image type** in the panel.

### Add a shape

1. Choose **Shape** in the toolbar. On a narrow screen, choose **Add object** (+), then **Shape**.
2. In **Select shape**, choose **Box**, **Rectangle**, **Circle**, **Ellipse**, **Line**, **Triangle** or **Polygon**.
3. In the panel, set **Fill**, **Stroke**, **Border width** and, for corners, **Corner radius**.

Use shapes for borders, colour blocks and dividers.

### If something goes wrong

- **Typing @ does nothing:** click inside the text box first, then type **@**.
- **You cannot type on the label itself:** edit text in the text box in the panel, not on the canvas.
- **You want only part of a product name in bold:** a product field cannot be part bold. Type those words as plain text instead.
- **A shape or image covers the price or barcode:** select it, choose **Layers**, then **Send to Back**.
- **Text prints too small to read:** raise **Min** under **Size range**, or make the text box larger.
- **You can't find the Rich text box or the Style section for text:** the formatting toolbar under the text box replaces them. Size and colour are in it. Images, barcodes and QR codes still have **Style**.

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
