/* ============================================================
   KamalCart: store settings, banners and products
   Edit this file to run your store. No other file needs changes.
   ============================================================ */

window.STORE = {
  name: "KamalCart",
  // Customer orders arrive on this WhatsApp number.
  // Use country code, digits only. Example for Pakistan: "923001234567"
  whatsapp: "923202081108",
  // Prices are hidden everywhere: cards, pop-up, slider, cart and checkout all say "Price on WhatsApp".
  // The prices stay in the product data below and are not changed. Set showPrices to true to show them on cards and pop-ups again.
  showPrices: false,
  // Your public website address, for example "https://kamalcart.netlify.app/". Product links in WhatsApp messages use it.
  // Leave "" to use the address the page is opened from.
  siteUrl: "https://firstaitool78-dotcom.github.io/kamalcart/",
  currency: "$",
  // Shipping depends on the customer's country. While deliveryFee is null, the cart says
  // "quoted on WhatsApp" and you send the shipping cost with the payment link.
  deliveryFee: null,
  freeDeliveryAbove: null,
  payments: "Visa or Mastercard. We send a secure payment link on WhatsApp after you place your order.",
  // Optional: where customers can also send money. Entries with "details" show after the order is sent.
  payOptions: [
    { name: "Bank transfer (SWIFT)", details: "" },
    { name: "Payoneer",              details: "" },
  ],
  // Optional: an online payment link from a payment provider. If set, a "Pay online" button shows after the order.
  paymentLink: "",
};

/* Slider banners at the top of the home page.
   title, sub   text on the slide
   button       button label
   cat          where the button goes: a category name or "All"
   image        (optional) your own banner picture, for example a WebP file in assets/banners (1600 x 500 px)
   theme        colour when there is no image: "sun", "ink", "coral", "mint"
*/
window.BANNERS = [
  { title: "Home decor and lighting",  sub: "LED strips and sunset lamps for a room that feels like yours.", button: "Shop lighting",   cat: "Home Decor & Lighting", theme: "sun" },
  { title: "Home and kitchen",         sub: "Sink strainers and bag sealers for everyday jobs.",              button: "Shop kitchen",    cat: "Home & Kitchen",        theme: "ink" },
  { title: "Keychains and gifts",      sub: "Small gifts for couples, friends and desks.",                    button: "Shop gifts",      cat: "Keychains & Gifts",     theme: "coral" },
  { title: "Order from anywhere",      sub: "Order on WhatsApp and pay by Visa or Mastercard. We quote shipping for your country.", button: "Start shopping", cat: "All", theme: "mint" },
];

/* Products. This list is written by the build script, so edit the master list instead,
   or send changes to Claude.
   slug      the product's own link: your-site-address#slug
   variants  options a customer can pick (for example colours). Empty = no variant picker.
   images    first image is the main photo
   keywords  used by the site search and by search engines
   askPrice  true = no cart button, the customer asks for the price on WhatsApp */
window.CATEGORIES = ["Home & Kitchen", "Home Decor & Lighting", "Tech Accessories", "Beauty & Hair", "Keychains & Gifts", "Pet & Cleaning"];

window.PRODUCTS = [
  { id: 4, slug: "sink-strainer", name: "Stainless Steel Sink Strainer", category: "Home & Kitchen", price: null, askPrice: true, variants: [], images: [["assets/products/sink-strainer-1", "#f3f3f3", "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACwAwCdASoUABQAPu1irVAppSQisBgIATAdiWkAAC51y5LnNeCkQAD+82upQjyu46eQYjGEZsQw+mMH3lD5aZQAAAA=", 240, 480, 800, 1000], ["assets/products/sink-strainer-2", "#b4ad9f", "", 240, 480, 800], ["assets/products/sink-strainer-3", "#d9d6d3", "", 240, 480, 800], ["assets/products/sink-strainer-4", "#9c9289", "", 240, 480, 800], ["assets/products/sink-strainer-5", "#8b8275", "", 240, 480, 800]],
    desc: "Catches food scraps and hair before they block your drain. Easy to rinse.",
    keywords: ["sink strainer", "stainless steel drain filter", "hair catcher", "kitchen accessories"],
    about: [["Stainless steel mesh", "Made of stainless steel mesh for the kitchen sink."], ["Catches food scraps", "The mesh holds back food particles before they go down the drain."], ["Stops hair too", "Hair is caught as well, so it does not block the drain."], ["Easy to rinse", "Rinse the strainer clean under water after use."], ["Single piece", "Sold as 1 pc. A simple sink filter for your kitchen."]],
    specs: [["Material", "Stainless steel mesh"], ["Quantity", "1 pc"], ["Catches", "Food particles and hair"], ["Use", "Sink drain"]],
    seoTitle: "Stainless Steel Sink Strainer for Food and Hair | KamalCart", seoDesc: "Stainless steel mesh sink strainer that catches food particles and hair before they block the drain. Easy to rinse. Sold as 1 pc.", seoKeywords: ["sink strainer", "stainless steel sink filter", "kitchen sink drain filter", "hair catcher", "food scraps strainer", "kitchen accessories"] },
  { id: 10, slug: "mini-bag-sealer", name: "Mini Handheld Bag Heat Sealer", category: "Home & Kitchen", price: null, askPrice: true, variants: [], images: [["assets/products/mini-bag-sealer-1", "#cbc5c2", "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAACwBQCdASoUABQAPu1sqlEppaOiqAqpMB2JQBiea/h5DSD5HJXz+ryXpv7PbeGj+jb6HLxCLsAA/vAQl7Ioveq07wBviL0C88ummZDqE2MQmVW8CYVRg1d9pbUlQwOGdvQ62I7sI7pWXIzvKyQhQNIhkjCevJvoXik7Yf440TbVIWoTKgZBi+EXFg90+e0Lnb5RH0AlMhreEOOuBc8PIBXKztI8sDdRZ2EU/PCqSctMtm2nT5/+i0AA", 240, 480, 800], ["assets/products/mini-bag-sealer-2", "#d6c4b1", "", 240, 480, 800], ["assets/products/mini-bag-sealer-3", "#d2b79c", "", 240, 480, 800]],
    desc: "Reseals snack and food bags to help keep them fresh. Small and battery powered.",
    keywords: ["mini bag sealer", "heat sealer", "food storage gadget"],
    about: [["Compact size", "A small, handheld mini bag sealer."], ["Battery powered", "It is battery powered."], ["Seals short bags", "The sealing length is under 20 cm."], ["Reseals snack bags", "Reseals snack and food bags to help keep them fresh."], ["No vacuum function", "It heat-seals bags only and does not have a vacuum function."]],
    specs: [["Type", "Mini bag heat sealer"], ["Size", "Small"], ["Power", "Battery powered"], ["Sealing length", "Under 20 cm"], ["Vacuum function", "No"], ["Use", "Snack and food bags"]],
    seoTitle: "Mini Handheld Bag Heat Sealer | KamalCart", seoDesc: "Small battery-powered handheld heat sealer for snack and food bags. Sealing length under 20 cm. No vacuum function.", seoKeywords: ["mini bag sealer", "heat sealer", "handheld bag sealer", "food bag sealer", "snack bag sealer", "food storage gadget"] },
  { id: 1, slug: "rgb-led-strip", name: "RGB LED Strip Lights with App Control", category: "Home Decor & Lighting", price: null, askPrice: true, variants: [], images: [["assets/products/rgb-led-strip-1", "#655d73", "data:image/webp;base64,UklGRtoAAABXRUJQVlA4IM4AAACQBQCdASoUABQAPu1qqlEppaOiqAqpMB2JbACdMyS6HYVjldDyN7axay3MA+EPtCPtZmcEAAD9OLttXOlKUNGxzk2Re7P6yY7zKZGKqswL+Ky3QLAZcFXE62qr6Zun99Jrc9A6HZoT49KeOLIe9Uzmym/nTsKSREWKF2e1luuproDznGFXRtq9B6ChgTcCR3Xw3FOU/cd8rRPGHKJIBpyLb9xfMPtVzrVL58ZjN/cp8m34Hvzh+0wpOzwJg3f6fi5YjR/KaUi3cIVNp4gAAA==", 240, 480, 800, 1000], ["assets/products/rgb-led-strip-2", "#554885", "", 240, 480, 800, 1000], ["assets/products/rgb-led-strip-3", "#644967", "", 240, 480, 800, 1000], ["assets/products/rgb-led-strip-4", "#dbddde", "", 240, 480, 800, 1000]],
    desc: "Flexible USB RGB LED strip with phone app control and an IR remote option (24-key or 44-key). Stick-on mood lighting for bedroom, TV backlight and desk.",
    keywords: ["RGB LED strip lights", "app controlled LED lights", "bedroom LED strip", "TV backlight"],
    about: [["RGB color lighting", "An RGB LED strip light that lets you set the mood in a bedroom, behind a TV or on a desk."], ["Phone app control", "Control the lights from your phone with the app."], ["Remote control option", "An IR remote option is available, with a 24-key or a 44-key remote."], ["Flexible and stick-on", "The flexible strip sticks on, so you can use it for bedroom lighting, TV backlight and desk setups."], ["Low-voltage power", "Works on 5V DC and uses 2.88W per meter. The strip length depends on the variant you choose."]],
    specs: [["Type", "RGB LED strip light"], ["Shape", "Flexible strip"], ["Control", "Phone app"], ["Remote", "IR remote option, 24-key or 44-key"], ["Power", "5V DC"], ["Power rating", "2.88 W per meter"], ["Length", "Depends on the variant"], ["Mounting", "Stick-on"]],
    seoTitle: "RGB LED Strip Lights with App Control | KamalCart", seoDesc: "Flexible RGB LED strip lights with phone app control and an optional IR remote. Stick-on lighting for bedroom, TV backlight and desk.", seoKeywords: ["RGB LED strip lights", "app controlled LED lights", "LED strip with remote", "bedroom LED strip", "TV backlight", "flexible LED strip", "stick-on LED lights"] },
  { id: 7, slug: "sunset-projection-lamp", name: "USB Sunset Projection Lamp", category: "Home Decor & Lighting", price: null, askPrice: true, variants: [], images: [["assets/products/sunset-projection-lamp-1", "#ad9595", "data:image/webp;base64,UklGRsoAAABXRUJQVlA4IL4AAADQBACdASoUABQAPu1ur1IppiQiqAgBMB2JbAC7AYxYaAH5+o/eUwaaSpj1LfzYAAD+Czaums7aQYSVMtBAuYv4OUHFs+RFRrqCR4JxE4aC1b/tL+Nvfea1yqJTApK4h7DVSTyA87YYvRETG2Pp1M98Hc6WaCIhShqvYMm4Fhwnz6w0uXRyh6KRJdo8n7Kx6vtTfDtlg2pOugv+ljWHjh5RmwOcXlifE7633qNspWnK8KxzjPU0h52a7aMkYAAA", 240, 480, 800, 900], ["assets/products/sunset-projection-lamp-2", "#c1a179", "", 240, 480, 765]],
    desc: "Sunset projection night light with smart app control. Warm sunset glow for room decor, photos and videos. Bulbs and batteries are not included.",
    keywords: ["sunset lamp", "sunset projector light", "aesthetic room decor", "photography light"],
    about: [["Sunset projection light", "A projector night light that casts a warm sunset glow for room decor, photos and videos."], ["LED light source", "Powered by an LED light source."], ["Smart app control", "Smart app control lets you operate the lamp from your phone."], ["5V power", "Runs on 5V power."], ["What is not included", "Bulbs and batteries are not included."]],
    specs: [["Type", "Projector night light"], ["Light source", "LED"], ["Voltage", "5V"], ["Control", "Smart app control"], ["Not included", "Bulbs and batteries"]],
    seoTitle: "USB Sunset Projection Lamp, LED Night Light | KamalCart", seoDesc: "LED sunset projector night light with smart app control. Warm sunset glow for room decor, photos and videos. Bulbs and batteries not included.", seoKeywords: ["sunset lamp", "sunset projector light", "LED night light", "smart app control lamp", "aesthetic room decor", "photography light"] },
  { id: 5, slug: "magnetic-cable-clips", name: "Magnetic Cable Clips, 12 Pack", category: "Tech Accessories", price: 6.67, variants: [], images: [["assets/products/magnetic-cable-clips-1", "#8d7f75", "data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAABQBQCdASoUABQAPu1ur1IppiQiqAgBMB2JZQDDNYwcXtIMEXRsmIWuuiNz1bEFLnlf9QAA/PlLitvnqChR7DXptO7g8n7AsskSGV1xnUFm4Wnx8zznjd5G4I0oKzSq40AqKrn4VciPaPYML8BewWWH1dle/L1tVhL2G9kAcDHDtdjW8wZ1pHgot4jnBn1CRRF27xffupJRlcNVrPCiCUcCxkpdrPeNtd+pPRrN4v32zAIioGn/nWFawJxP8BaqCAbqoSVFAAA=", 240, 480, 800], ["assets/products/magnetic-cable-clips-2", "#ac9a82", "", 240, 480, 800], ["assets/products/magnetic-cable-clips-3", "#53535a", "", 240, 480, 800], ["assets/products/magnetic-cable-clips-4", "#394d54", "", 240, 480, 800], ["assets/products/magnetic-cable-clips-5", "#d8beb4", "", 240, 480, 800], ["assets/products/magnetic-cable-clips-6", "#737771", "", 240, 480, 800]],
    desc: "Stick-on magnetic clips that keep charging cables tidy and within reach on your desk or bedside.",
    keywords: ["magnetic cable clips", "cable organizer", "desk cord holder"],
    about: [["Magnetic hold", "Magnetic cable clips that keep a charging cable in place and within reach."], ["Adhesive mounting", "The adhesive back sticks onto a surface."], ["Acrylic build", "The clips are made of acrylic."], ["Desk, office or home", "A cable organizer for your desk, office or home, including your bedside."], ["12-piece pack", "Each pack contains 12 clips."]],
    specs: [["Type", "Magnetic cable clip"], ["Mounting", "Adhesive (stick-on)"], ["Material", "Acrylic"], ["Quantity", "12 clips per pack"], ["Use", "Cable organizer for desk, office and home"]],
    seoTitle: "Magnetic Cable Clips, 12 Pack, Cable Organizer | KamalCart", seoDesc: "Magnetic, adhesive acrylic cable clips. A 12-piece cable organizer for your desk, office or home.", seoKeywords: ["magnetic cable clips", "cable organizer", "desk cable holder", "adhesive cable clips", "office cable management", "charging cable holder"] },
  { id: 15, slug: "zink-photo-printer-mt56i", name: "Portable ZINK Photo Printer MT56i, Magnetic Bluetooth Mini Printer for Phone", category: "Tech Accessories", price: null, askPrice: true, variants: [], images: [["assets/products/zink-photo-printer-mt56i-1", "#f6f6f6", "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAADwAwCdASoUABQAPu1qq08ppiOiMBgIATAdiWkAAC511KbuO/reAs5AAP7za/74c81XL6dZF0Fw849hTqa1MAAA", 240, 480, 550], ["assets/products/zink-photo-printer-mt56i-2", "#e4e4e5", "", 240, 480, 550], ["assets/products/zink-photo-printer-mt56i-3", "#b0a691", "", 240, 480, 550], ["assets/products/zink-photo-printer-mt56i-4", "#e6e5e8", "", 240, 480, 550]],
    desc: "Pocket-size ZINK photo printer that prints from your phone over Bluetooth with no ink cartridges. Magnetic back, 300 DPI, Type-C charging, about 200 g. Works with Android and iOS. Needs ZINK photo paper.",
    keywords: ["portable photo printer", "mini photo printer for phone", "ZINK printer", "Bluetooth picture printer"],
    about: [["Ink-free ZINK printing", "Prints with ZINK technology, so there are no ink cartridges. It needs ZINK photo paper."], ["Print from your phone", "Connects over Bluetooth and works with the HeyPhoto app on Android and iOS."], ["Magnetic and light", "Attaches magnetically and weighs about 200 g."], ["Creative photo options", "The app offers AR photos, filters and collage."], ["300 DPI prints", "Prints at 300 DPI. The 550mAh battery charges over Type-C."]],
    specs: [["Model", "MT56i"], ["Printing", "ZINK (no ink)"], ["Paper", "ZINK photo paper required"], ["Connection", "Bluetooth"], ["App", "HeyPhoto"], ["Works with", "Android and iOS"], ["Resolution", "300 DPI"], ["Weight", "200 g"], ["Battery", "550 mAh"], ["Charging", "Type-C"], ["Attachment", "Magnetic"], ["Photo features", "AR photos, filters, collage"]],
    seoTitle: "Portable ZINK Photo Printer MT56i, Bluetooth Mini Printer | KamalCart", seoDesc: "Pocket-size magnetic ZINK photo printer with Bluetooth and the HeyPhoto app. Ink-free printing at 300 DPI, 200 g, 550mAh battery.", seoKeywords: ["portable photo printer", "mini photo printer for phone", "ZINK printer", "Bluetooth picture printer", "magnetic photo printer", "HeyPhoto app"] },
  { id: 6, slug: "travel-makeup-bag", name: "Large Travel Makeup Bag Organizer", category: "Beauty & Hair", price: 12.28, variants: [], images: [["assets/products/travel-makeup-bag-1", "#bfa497", "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAADQBACdASoUABQAPu1mq06ppaOiKA1RMB2JQBbZAZV74eBB69Ekned0s6SLAvRvkAD+4bkHv+jHHFaYjO87vZB+ZFpugq38eXIjttlheS0PQ1gYB9Pk/QLtMi5Z2iVb3qZT92DEqLAWZOm1VkSAFp+u1LQC5Z49T06nVm5CyiKD4gAA", 240, 480, 800, 1000], ["assets/products/travel-makeup-bag-2", "#a28f84", "", 240, 480, 800, 1000], ["assets/products/travel-makeup-bag-3", "#564c4b", "", 240, 480, 800, 1000], ["assets/products/travel-makeup-bag-4", "#b58c73", "", 240, 480, 800, 1000], ["assets/products/travel-makeup-bag-5", "#ccbfb1", "", 240, 480, 800, 1000], ["assets/products/travel-makeup-bag-6", "#bfa28f", "", 240, 480, 800, 1000]],
    desc: "Roomy cosmetic pouch with dividers to keep makeup and toiletries neat at home and on trips.",
    keywords: ["makeup organizer bag", "travel cosmetic bag", "toiletry pouch for women"],
    about: [["Polyester fabric", "Made of polyester."], ["Box shape", "A large, box-shaped makeup bag for your cosmetics and toiletries."], ["Dividers inside", "Dividers keep makeup and toiletries neat."], ["Solid pattern", "Comes in a solid pattern."], ["Home and travel storage", "Use it to store makeup and toiletries at home or on trips."]],
    specs: [["Material", "Polyester"], ["Shape", "Box"], ["Pattern", "Solid"], ["Size", "Large (as in the product name)"], ["Inside", "Dividers"], ["Use", "Makeup and toiletry storage"]],
    seoTitle: "Large Travel Makeup Bag Organizer, Polyester | KamalCart", seoDesc: "Large box-shaped polyester makeup bag with dividers for makeup and toiletries at home and on trips.", seoKeywords: ["makeup organizer bag", "travel cosmetic bag", "toiletry pouch", "makeup bag with dividers", "polyester makeup bag", "cosmetic storage bag"] },
  { id: 11, slug: "elastic-hair-bands", name: "Colorful Elastic Hair Bands, 500 pcs", category: "Beauty & Hair", price: null, askPrice: true, variants: [], images: [["assets/products/elastic-hair-bands-1", "#ad8f7b", "data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAAAwBQCdASoUABQAPu1ur1IppiQiqAgBMB2JaACxG8CA5PPhR0uvxM46fK97NUtenUbhAAD+1gri/1IMm2aD34G5sPGk7ZisLNmPdhOw8jBOtVw7tWzrrKYYG31D1aMf2BleV/or48+i1s0l54BywU1pJmnoDTv9vL11SHo/CzD2lkT9VwOv/Y7FTb7EE+TKwnyDfAprmGYtvPlXYSIB8C9jv0h7i/cQXZiWSuixauClhaun3IYxDQAA", 240, 480, 800, 1000], ["assets/products/elastic-hair-bands-2", "#b9afa9", "", 240, 480, 800, 1000], ["assets/products/elastic-hair-bands-3", "#ae7273", "", 240, 480, 800, 1000], ["assets/products/elastic-hair-bands-4", "#a98469", "", 240, 480, 800, 1000]],
    desc: "Small stretchy bands for ponytails and braids in bright colors. Choking hazard: keep away from children under 3.",
    keywords: ["elastic hair bands", "small rubber bands for hair", "kids hair accessories"],
    about: [["Rubber elastic bands", "Stretchy rubber elastic bands for hair."], ["Solid colors", "The bands come in solid colors."], ["For girls and kids", "Made for the hair of girls and kids, such as ponytails and braids."], ["500-piece pack", "This variant is a pack of 500 pieces."], ["Keep away from young children", "Choking hazard. Keep away from children under 3."]],
    specs: [["Material", "Rubber elastic"], ["Colors", "Solid colors"], ["Suitable for", "Girls and kids"], ["Pack size", "500 pcs"], ["Use", "Ponytails and braids"], ["Safety", "Choking hazard, keep away from children under 3"]],
    seoTitle: "Colorful Elastic Hair Bands, 500 pcs | KamalCart", seoDesc: "Pack of 500 rubber elastic hair bands in solid colors for girls and kids. Choking hazard: keep away from children under 3.", seoKeywords: ["elastic hair bands", "rubber hair bands", "hair bands for girls", "kids hair accessories", "small hair elastics", "ponytail bands"] },
  { id: 12, slug: "bear-panda-keychain", name: "Cute Bear and Panda Couple Keychain", category: "Keychains & Gifts", price: null, askPrice: true, variants: [], images: [["assets/products/bear-panda-keychain-1", "#ebe1dd", "data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAABQBQCdASoUABQAPu1oqk+ppiOiKA1RMB2JZQDA/Lm90AWYtlB1G+XHR0vpD/0+T6JLPwAA/vHig0Gn4k0sCAxRncJ9q8xYWSBBoM1rSG3kgqsUcMYbceZ263ouZHGgerImaDSFcDvaeU1hK1ZgRS7xijePHlqOl4toDNJ7DR5u/w1aGN9570Rho3Qu7C1XWq+Y1UgzqMSCo/Hckgpq+iQA", 240, 480, 800, 1000], ["assets/products/bear-panda-keychain-2", "#f3e8e8", "", 240, 480, 800]],
    desc: "Acrylic keychain with lobster clasp for bags and keys. A sweet small gift for couples and friends.",
    keywords: ["cute couple keychain", "bear panda keyring", "bag charm gift"],
    about: [["Cute couple design", "A bear and panda couple charm made of acrylic."], ["Metal hardware", "Comes with stainless steel or metal hardware."], ["Lobster clasp", "A lobster clasp lets you clip it on."], ["Bags, car keys and keys", "Suited for bags, car keys and keys."], ["A small gift", "A sweet small gift for couples and friends."]],
    specs: [["Charm material", "Acrylic"], ["Hardware", "Stainless steel / metal"], ["Clasp", "Lobster clasp"], ["Use", "Bags, car keys, keys"], ["Gift", "Small gift for couples and friends"]],
    seoTitle: "Cute Bear and Panda Couple Keychain, Acrylic | KamalCart", seoDesc: "Acrylic bear and panda couple keychain with a lobster clasp. A small gift for couples and friends, for bags, car keys and keys.", seoKeywords: ["couple keychain", "bear panda keychain", "acrylic keychain", "bag charm", "car key keychain", "gift for friends", "lobster clasp keychain"] },
  { id: 13, slug: "keyboard-clicker-keychain", name: "Keyboard Clicker Fidget Keychain", category: "Keychains & Gifts", price: null, askPrice: true, variants: [], images: [["assets/products/led-clicker-keychain-1", "#d7dadc", "data:image/webp;base64,UklGRpQAAABXRUJQVlA4IIgAAADwBACdASoUABQAPu1sqlEppaOiqAqpMB2JZwDJTdwAZaac7DqT/gjE01fSNBExmwAA/uutbMIYpFzN/uY29mzBkCcwbTjaQcTk0vawT26OKxedrw8FiuXyJFPo9wCEv9xv/aGLGh/CXaU5dBI+v8hzWucT9l7ioLqL+dcgwJM5LOrS6VMZgAAA", 240, 480, 800, 1000], ["assets/products/led-clicker-keychain-2", "#d6d3d1", "", 240, 480, 800, 1000], ["assets/products/led-clicker-keychain-3", "#817795", "", 240, 480, 800], ["assets/products/led-clicker-keychain-4", "#d7dcdf", "", 240, 480, 800, 1000], ["assets/products/led-clicker-keychain-5", "#a7b0b1", "", 240, 480, 800, 1000]],
    desc: "Clicky keycaps on a keyring. A fun desk fidget and bag charm for ages 14+.",
    keywords: ["keyboard fidget keychain", "clicker keychain", "fidget toy"],
    about: [["Keyboard-style keycaps", "Clicky keycaps on a keyring."], ["Plastic build", "Made of plastic."], ["Black color", "Finished in black."], ["Ages 14 and up", "Suitable for ages 14+."], ["Desk fidget and bag charm", "A fun desk fidget that also works as a bag charm."]],
    specs: [["Type", "Keyboard-style fidget keychain"], ["Material", "Plastic"], ["Color", "Black"], ["Age", "14+"], ["Use", "Desk fidget, bag charm"]],
    seoTitle: "Keyboard Clicker Fidget Keychain | KamalCart", seoDesc: "Plastic keyboard clicker fidget keychain in black for ages 14+. A desk fidget and bag charm.", seoKeywords: ["keyboard fidget keychain", "clicker keychain", "fidget toy", "keycap keychain", "desk fidget", "bag charm"] },
  { id: 8, slug: "pet-hair-remover", name: "Pet Hair and Lint Remover Brush", category: "Pet & Cleaning", price: 9.12, variants: [], images: [["assets/products/pet-hair-remover-1", "#cec8c8", "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAACwBACdASoUABQAPu1mq0+ppSOiMBgIATAdiUAZdIIdhY0e67WGepMfpCOh/JxwAP7v6nnQeIY8XPawJuP5aDSeXWb/faZy+nxUeMkV0iGurL2iNzO/SVI2o2vz0SwPwxQeBjf9g9u1C/qYf06BmT/M2w97/dibkH/1BO6DRiG2gAAA", 240, 480, 800], ["assets/products/pet-hair-remover-2", "#7f7a7b", "", 240, 480, 800], ["assets/products/pet-hair-remover-3", "#8d8887", "", 240, 480, 800], ["assets/products/pet-hair-remover-4", "#36302a", "", 240, 480, 800], ["assets/products/pet-hair-remover-5", "#a99b8a", "", 240, 480, 800]],
    desc: "Removes pet hair and lint from clothes, sofas and car seats. No batteries needed.",
    keywords: ["pet hair remover", "lint brush", "sofa cleaning brush"],
    about: [["Manual, no batteries", "Works by hand, so no batteries are needed."], ["PP material", "Made of PP material."], ["Carpet cleaning", "Lifts lint and hair off carpets."], ["Nylon fabrics", "Also removes lint and hair from nylon fabrics."], ["Pet hair and lint", "Takes pet hair and lint off clothes, sofas and car seats."]],
    specs: [["Material", "PP"], ["Operation", "Manual, no batteries needed"], ["Removes", "Lint and pet hair"], ["Use on", "Carpet, nylon fabric, clothes, sofas, car seats"]],
    seoTitle: "Pet Hair and Lint Remover Brush, Manual | KamalCart", seoDesc: "Manual PP lint and pet hair remover brush for carpets and nylon fabric. Also used on clothes, sofas and car seats. No batteries needed.", seoKeywords: ["pet hair remover", "lint brush", "lint remover", "carpet hair remover", "sofa cleaning brush", "manual lint remover"] },
];
