# PowerStore — Generator Rental ServiceStore HTML project

A responsive multi-page static website concept for a generator rental business.

## Pages
- `index.html` — Home1
- `home2.html` — Home2
- `services.html` — Services
- `fleet.html` — Our Fleet
- `about.html` — About
- `contact.html` — Contact (contact form, social links and embedded Google Map)
- `login.html` and `register.html` — authentication screens

## Run
Open `index.html` in a browser, or serve this folder with any static web server:
`python -m http.server 8000`

## Features
- Responsive desktop/tablet/mobile layout
- Light/dark theme toggle with saved preference
- RTL/LTR toggle with saved preference
- Authentication pages intentionally have no navbar, imagery or footer; theme and RTL controls sit at the top-right
- Shared styling and JavaScript in `assets/`

## Before publishing
This is a front-end demo. The contact form displays a local success message and does not send data. Login/register are visual demo forms and do not authenticate users. Replace placeholder phone/email, company claims, service location, map location and social profile links with verified business details. Images are remotely hosted by Unsplash and require internet access.
