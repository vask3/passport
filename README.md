# Unofficial Hack Club NFC Passport

A custom, 3D-printed biometric-style passport designed for Hack Club hackathons and events powered by **[Attend](https://hackclub.com)**. It combines an embossed flexible nylon cover with a hidden, rewritable **NTAG215 NFC chip** for instant event check-ins and paper pages for collecting event stickers, stamps, and signatures.

> **Disclaimer:** This is an unofficial community/fan-made hardware project. It is intended solely as a fun hackathon souvenir and check-in badge—not an official Hack Club ID or travel document.

---

## Features

* **Standard Passport Dimensions (B7):** Measures `88 × 125 mm` closed (`182 × 125 mm` unfolded) to feel like a real passport.
* **Hidden Internal NFC Pocket:** Features a built-in `30 × 30 × 0.8 mm` cavity inside the back cover with an inner spine slot to insert an NTAG215 inlay completely out of sight.
* **Living Hinge Spine:** A `0.6 mm` thin flexible spine allows the cover to open and close smoothly without snapping.
* **Embossed Cover Art:** Raised `0.5 mm` relief lettering featuring the Hack Club flag, `PASSPORT` title, and custom handle (`@vask3-git`).
* **Replaceable Paper Booklet:** Holds 24–32 pages (`85 × 120 mm` folded) for hackathon visas, stickers, and teammate autographs.

---

## How It Works with Attend (`://hackclub.com`)

Unlike static QR codes—which are generated per event in the format `attend:P:{uuid}`—Attend's NFC badge system writes a rewritable token URL (`https://hackclub.com/nfc/{token}`) to unlocked NTAG213/215/216 chips.

1. **Register** for a hackathon on `://hackclub.com`.
2. **Tap at Check-in:** Hand your passport to an organizer at the door and let them scan the back cover with the Attend mobile app.
3. **Reuse Forever:** Because the NTAG215 inlay is unlocked, organizers can overwrite the chip with your new event token at every future hackathon.

---

## 3D Printing Specifications

Recommended manufacturing settings (tested for **JLC3DP**):

* **Technology:** MJF (Multi Jet Fusion)
* **Material:** `PA11-HP Nylon` (chosen for superior flexibility and durability on the `0.6 mm` living hinge)
* **Finish:** `Dyed Black` (or `Natural / Un-dyed` if dyeing at home with synthetic fabric dye like Rit Dye)
* **Overall Dimensions:** `182 × 125 × 2.3 mm`

---

## Assembly Guide

1. **Clean the NFC Slot:** Gently clear any residual nylon powder from the inner slot on the back cover.
2. **Insert the NFC Chip:** Slide a thin, flexible **NTAG215 wet/dry inlay** (do not use thick rigid PVC cards) into the `0.8 mm` pocket and seal the edge with a tiny drop of superglue.
3. **Prepare the Pages:** Print and fold 6–8 sheets of `100–120 gsm` paper to `85 × 120 mm`, then saddle-stitch (sew) them down the center crease.
4. **Bind the Booklet:** Attach the outer front and back paper pages to the inside of the 3D-printed covers using thin double-sided tape (leaving the spine unglued so it flexes freely), or secure the booklet with an elastic band around the spine.
5. **Optional Detailing:** Highlight the raised cover lettering with a metallic gold or silver acrylic paint marker.

---

## License

Made for the Hack Club community. Feel free to remix, print, and customize for your own club or hackathon!
