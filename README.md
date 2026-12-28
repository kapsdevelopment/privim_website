# Privim website

We serve [privim.eu](https://privim.eu/) as static files from the root of `main` on GitHub Pages. The [privacy policy](https://privim.eu/privacy/) and [support page](https://privim.eu/support/) have stable URLs for store listings. The site needs no build step or external fonts.

## Preview changes

From this directory, run `python3 -m http.server 8123 --bind 127.0.0.1`. Open [the local site](http://127.0.0.1:8123/). Follow both links from the home page, expand a support question and check the layout at phone width. The privacy contact link should open the form with **Privacy or data deletion** selected.

The form sends real messages to our shared Formcarry inbox even during local previews. We use `product=Privim` and `source=Privim_Web` to identify these requests. For local submission tests, point the form action in a temporary copy at a local test server. Return JSON with `status` set to `error` and then `success`. Only a confirmed success should clear the form.

## Before a release

- Check the text against the TV build. The current copy describes a test build limited to sample images and test cards. Update the availability notice, supported versions and privacy policy when we change these limits or the data we use.
- Check that our support workflow, including deletion from Formcarry and our mailbox, matches the privacy policy. Review the policy date when handling changes.
- In GitHub Pages, use **Deploy from a branch**, `main` and `/(root)`. Verify the domain and confirm `privim.eu` under **Custom domain** before routing DNS to Pages. Enable **Enforce HTTPS** when the certificate is ready.
- Check both store URLs over HTTPS while signed out. Make the privacy policy available in the TV app as well as in Play Console.

The mountain icon follows our Android TV app artwork. We generated the fjord illustration with OpenAI’s image generation tool.
