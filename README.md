# Casa Acacia & Los Cocos — Holbox

Website built with React + Vite and deployed through GitHub Pages.

- Repository: https://github.com/reprochr/casa-acacia-holbox
- Expected GitHub Pages URL: https://reprochr.github.io/casa-acacia-holbox/
- Official domain: https://casaacacia.com/ (DNS is not changed by this project).

## Direct booking status

The redesigned site currently provides a direct enquiry form that opens an email addressed to info@casaacacia.com. It does **not** confirm availability, create a reservation, or collect payments.

The intended production architecture is:

1. Lodgify is the central property-management and booking system.
2. Airbnb and Vrbo connect to Lodgify through their supported channel/API integrations.
3. The website embeds Lodgify's official Search Box / booking widget.
4. A direct reservation made through Lodgify is recorded in Lodgify and then synchronised to connected channels. Guests do not check out through Airbnb for a direct website booking, so Airbnb does not charge its booking commission on that direct transaction. Airbnb/Vrbo bookings made on those platforms still incur their applicable fees.
5. Deposit and scheduled balance payments must be configured in Lodgify and verified by the property owner with the supported payment provider.

## Required before activating the booking engine

- The owner must provide the official Lodgify widget/embed code or approved booking URL for both properties.
- Confirm Casa Acacia and Los Cocos are configured as separate Lodgify properties.
- Confirm Airbnb and Vrbo API/channel connections are active for both properties.
- Confirm rates, taxes, availability, cancellation terms, deposit percentage and balance schedule in Lodgify.
- Test a direct booking and channel-calendar updates in a safe test process before accepting live payments.
- Verify payment-provider availability for the owner's country and account. No payment gateway is promised or configured by this repository.

## Development

- `npm install`
- `npm run dev`
- `npm run build`

## Assets and factual content

The current design uses the existing remote property-photo URLs. They have not yet been downloaded into the repository or individually verified in this deployment. The owner should approve all photographs, property descriptions, occupancy details, amenities and house rules before launch.
