## Print metafields on labels

Print your own product details, such as an FNSKU, material or short name, from the metafields on your Shopify products and variants.

### Before you start

- A metafield on your products or variants in Shopify, with a value filled in.
- A saved design. See [Create a label design](/category/designing-labels/create-label-design).

### Add a metafield to text

1. In the record panel, choose a product or variant that has a value in the metafield.
2. Choose **Text** in the toolbar. On a narrow screen, choose **Add object** (+), then **Text**.
3. Click inside the text box and type **@**.
4. Choose the metafield, shown as **Variant.Metafield(custom, fnsku)** or **Product.Metafield(custom, material)**.
5. Choose **Save** in the **Unsaved changes** bar.

### What happens

The field appears highlighted in the text box, and the label shows that record's value. Each label prints its own value.

### Ways to use it

- **A barcode from a metafield:** for a code such as an FNSKU, insert the metafield in the barcode's **Content** with **Attribute**. See [Add a barcode](/category/designing-labels/adding-barcodes).
- **A short name for small labels:** keep it in a metafield and print it instead of the full title. See [Fit long product names on a label](/category/designing-labels/flex-regions).

### If something goes wrong

- **Your metafield is not in the list:** the list shows a metafield only when the record chosen in the record panel has a value for it. Choose a record that has one.
- **Some labels print blank:** those records have no value. Fill it in Shopify, or tick **Hide when empty**.
- **Sidekick left the metafield out:** Sidekick does not add list, reference or rich text metafields.

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Show product data on a label](/category/designing-labels/dynamic-product-data)
- [Format values with formulas](/category/designing-labels/formulas-and-expressions)
