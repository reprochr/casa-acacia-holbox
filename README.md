# Casa Acacia & Los Cocos — Holbox

Website built with React + Vite and deployed through GitHub Pages.

- Repository: https://github.com/reprochr/casa-acacia-holbox
- Expected GitHub Pages URL: https://reprochr.github.io/casa-acacia-holbox/
- Official domain: https://casaacacia.com/ (DNS is not changed by this project).

## Booking integration — current state

The site retains its existing booking destinations as a fallback. The code is now prepared to use separate Lodgify booking URLs for Casa Acacia and Los Cocos through Vite environment variables:

- `VITE_LODGIFY_CASA_URL`
- `VITE_LODGIFY_COCOS_URL`

Copy `.env.example` to `.env.local` for local development, or add the variables as GitHub Actions repository secrets/variables and expose them to the build step. Never commit private API keys, account passwords, payment credentials or secret tokens.

**Important:** these URL settings are a configuration seam, not proof of a working Lodgify integration. The actual Lodgify Search Box/widget may require its official embed snippet and property-specific identifiers. Once the owner supplies that code, the integration must be implemented according to the exact snippet and tested. Until then, the existing external booking destinations remain in use and the booking panel explains that Lodgify is pending.

## Target setup requested by the owner

1. Lodgify is the central property-management and booking system for both properties.
2. Connect Casa Acacia and Los Cocos as separate Lodgify properties/listings.
3. Connect Airbnb and Vrbo through Lodgify's supported channel/API integrations wherever available; avoid relying on iCal when a supported API connection exists.
4. Embed Lodgify's official Search Box/booking widget in this existing React website. Keep the custom website; do not migrate it to the Lodgify site builder.
5. Direct website bookings should be created in Lodgify and their availability synchronised to connected channels. A direct booking should not send the guest through Airbnb checkout. Bookings made on Airbnb/Vrbo still follow those platforms' applicable fees.
6. Configure a 50% deposit at booking and the remaining balance due before arrival, if the owner's Lodgify plan and payment provider support the required schedule.
7. Verify direct card payments and any desired Stripe, PayPal, Venmo or Wise options against the owner's country, account eligibility and Lodgify's supported payment integrations. Do not promise a payment method until it is enabled and tested.

## Owner items required to finish the integration

- Official Lodgify embed code / Search Box code and booking URLs for both properties.
- Confirmation that both properties are configured separately in Lodgify.
- Confirmation that Airbnb and Vrbo are connected to the correct Lodgify properties using supported channel connections.
- Confirmed rates, taxes, fees, availability, cancellation rules and guest-facing policies.
- Confirmed deposit percentage, balance due date and automatic charge settings.
- Confirmed payment provider and accepted payment methods for the owner's account/country.
- Permission to perform a test booking in test mode or another owner-approved safe process. Do not place a live booking or charge a real card during development.

## Development

- `npm install`
- `npm run dev`
- `npm run build`

## Assets and factual content

The current design uses the existing remote property-photo URLs. They have not yet been downloaded into the repository or individually verified in this deployment. The owner should approve all photographs, property descriptions, occupancy details, amenities and house rules before launch.
