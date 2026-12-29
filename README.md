# Ekota - Raise money together

Ekota is a community crowdfunding platform. Creators launch campaigns for the projects their area needs, supporters back them with credits, and an admin keeps the platform fair.

- **Live site:** https://ph-assignment-11-client.vercel.app
- **Admin email:** admin.sarafat@gmail.com
- **Admin password:** shared privately with the assignment submission
- **Server repository:** https://github.com/SarafatAlamIrfan/PH-Assignment-11-Server

## Features

- Three roles with their own dashboards: Supporter, Creator and Admin
- Register with name, email, photo and password, or sign in with Google; the role is chosen at sign up
- Supporters get 50 free credits and creators get 20, given only once
- Access token kept in localStorage, so a reload on a private page never sends you back to login
- Home page with a Swiper hero slider, top 6 funded campaigns, how it works, categories, impact numbers and a testimonial slider
- Explore campaigns with search, category filter, goal range, "ending within 7 days" and sorting, all done on the server
- Campaign details with a live progress meter, recent supporters and a contribution form with validation
- Creators review every contribution: approve to add credits to the campaign, reject to refund the supporter
- Add campaigns with an imgBB image upload; campaigns go live only after admin approval
- Withdrawals at 20 credits = $1 from 200 raised credits, with Stripe, bKash, Nagad, Rocket or bank transfer
- Stripe Checkout for credit packages, with payment history for supporters and creators
- Notification pop-up (newest first) for approvals, rejections, new contributions and paid withdrawals
- Admin tools: approve or reject campaigns, manage user roles, remove users, pay withdrawals and handle reports
- Report suspicious campaigns; admins can suspend, delete or dismiss
- Paginated My Contributions page with colour-coded statuses
- Fully responsive layout, including the dashboard drawer on mobile

## Tech stack

Next.js (App Router), React, Tailwind CSS, daisyUI, Swiper, Motion, Recharts, React Hot Toast, React Icons

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Environment variables: `SERVER_URL`, `NEXT_PUBLIC_GOOGLE_CLIENT_ID`, `IMGBB_API_KEY`.
