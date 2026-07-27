# Farier Residential Management Website

A responsive static multipage website rebuilt from the supplied archived homepage source and official logo.

## Included pages

- Home
- Our Mission
- Services Overview
- Youth Development
- Low-Income Housing Assistance
- Emergency Shelter Overview
- Family Shelter
- Women and Children Shelter Support
- Men's Shelter Support
- Projects Overview
- Commercial Projects
- Residential Projects
- Community Projects
- Get Involved
- Housing Resources
- Contact Us
- Donate
- 404

## Run locally

From the project directory:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Forms

The contact, volunteer and donation forms use `mailto:` and open the visitor's email application. Connect the forms to a backend service before public launch if you want submissions stored in a database. The donation page does not process payments and should be connected to an approved payment processor before accepting online donations.

## Deployment notes

- Update contact details if a phone number or physical office address becomes available.
- Confirm all shelter and housing program statements against current operating capacity.
- Add a privacy notice if forms are connected to a backend.
- Replace social URLs if the organization has newer accounts.
