## Show product data on a label

Put each record's own name, price, SKU or barcode on a label, so one design prints the right label every time. It works for products, orders and customers.

### Before you start

- A saved design. See [Create a label design](/category/designing-labels/create-label-design).
- The data filled in on your products, orders or customers in Shopify. Label Wizard reads it; it does not change it.

### Insert a field into text

1. Choose **Text** in the toolbar. On a narrow screen, choose **Add object** (+), then **Text**.
2. Click inside the text box.
3. Type **@**, or choose **Attribute**. The field list opens.
4. Choose a field, for example **Variant.DisplayName**.
5. In the record panel, for example **Variant**, choose a few records and check the preview.

![screenshot:Text panel with @ typed in the text box and the field list open, from Variant.DisplayName to Product.Title](ProductDataFieldList-v2.png)

### What happens

The field appears highlighted in the text box, and the canvas shows that record's value.

### Fields you can use

The list shows the fields for what your label prints from.

- **Variant:** DisplayName (product and variant name), Price, CompareAtPrice, SKU, Barcode, CreatedAt. To pick a barcode by type, use, for example, **Variant.Barcode(UPC)**.
- **Product:** Title, Handle, URL, Vendor, ProductType, Tags, Status, Description, DescriptionHtml, and Option1 to Option3, which list every value of an option.
- **Store:** URL.
- **Options:** Option1, Option2 and Option3, each as **.Name** (for example "Color") and **.Value** (for example "Black"). **Option.Value(Size)** prints the value of the option named Size.
- **Metafields:** a variant or product metafield shows in the list as, for example, **Variant.Metafield(custom, fnsku)** or **Product.Metafield(custom, material)**.
- **Order** (on labels that print from orders): Number, Date, PaymentStatus and CustomerName. **LineItem.Quantity** is the number of that item ordered.
- **Customer** (on customer labels): DisplayName, FirstName, LastName, Email, Phone, Tags, NumberOfOrders, Address1, Address2, City, Province, Zip and Country.

The list has no field for weight, inventory quantity, cost or location.

**Price** is the variant's price in Shopify. Choosing a **Location** on the **Print labels** page changes the stock-based quantities, not the price on the label.

### Customer fields need access

- Customer fields, and **Order.CustomerName**, need permission to read your customers. When a design uses them, Label Wizard shows **Customer access needed**. Choose **Allow**.
- Until you allow it, those fields show greyed in the list with "Needs customer access".
- Email and phone are protected customer data. Until Shopify approves Label Wizard for them, the editor says **Some customer data is not available**, they show empty, and a design that uses them can't print.

### Fields in barcodes, QR codes and images

- **Barcode:** in **Content**, insert a field with **Attribute** or **@**, or type fixed text. See [Add a barcode](/category/designing-labels/adding-barcodes).
- **QR code:** in **Content**, remove the field that is there, then choose **Attribute** and pick a field, for example **Product.URL**. See [Add a QR code](/category/designing-labels/adding-qr-codes).
- **Image:** in **Image type**, choose **Product** or **Variant** to show each product's picture, or **Custom** for your own file.

### If something goes wrong

- **Your metafield is not in the list:** the list shows a metafield only when the record chosen in the record panel has a value for it. Choose a record that has one.
- **Typing @ does nothing:** click inside the text box first, then type **@**.
- **A field prints blank for some records:** those records have no value in Shopify. Fill it in, or tick **Hide when empty** to drop the line.
- **A customer's email or phone shows blank, and the design won't print:** Shopify has not yet approved Label Wizard for that protected customer data. Remove those fields to print now.
- **The editor shows a faint grey barcode that does not print:** that is a placeholder for a product with no barcode. The printed label leaves the space empty.
- **A price prints in the wrong currency:** see [Print price and sale tags](/category/designing-labels/print-price-sale-tags).

### Need help?

On the Label Wizard **Dashboard**, choose **Chat with us** to message the team, or **Book a call** for help on Zoom.

### Related articles

- [Print metafields on labels](/category/designing-labels/metafields-on-labels)
- [Print barcode labels for your products and variants](/category/printing/printing-labels)
- [Fix common printing problems](/category/account-troubleshooting/troubleshooting-printing)
