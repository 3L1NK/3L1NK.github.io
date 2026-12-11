# Eric Rusli · Applied AI Engineer

Berlin-based engineer building conversational AI systems and the infrastructure behind them. This portfolio is my online résumé, with work in voice AI, backend engineering, and data systems.

[View the portfolio](https://ericrusli-portofolio.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/eric-rusli/)

## Career highlights

| Experience | Work |
| --- | --- |
| **Pflegia** · Applied AI Engineer | Deployed two production voice agents for candidate onboarding and outreach, handling about 4,000 calls per day. Built recruitment integrations, AWS infrastructure, and funnel analytics. |
| **Lanch** · Software Engineer | Delivered a self-service workflow app for operations across 550+ stores, cutting delivery area setup from hours to minutes. Automated finance workflows with Python, SQL, and Airflow. |
| **ZEISS** · Working Student, Data & Process Engineering | Built Python scripts for production data cleaning, validation, and reporting. |

## Selected projects

- **Graph-Based Forecasting** — Benchmarked five approaches to multi-asset forecasting and deployed an interactive dashboard on GCP.
- **Robot Orientation Detection** — Built a TensorFlow and ROS model for the MURMEL waste collection robot with Berliner Stadtreinigung, reaching 93% model accuracy.

## Education

- M.Sc. Business Informatics, Humboldt-Universität zu Berlin · 2024–2026
- B.Sc. Computational Engineering, Technische Universität Berlin · 2019–2023

## Run the site locally

The site uses React, Vite, and CSS. Use the Node.js version in `.nvmrc`.

```bash
git clone https://github.com/3L1NK/3L1NK.github.io.git
cd 3L1NK.github.io
nvm use
npm ci
npm run local
```

Open [the local site](http://127.0.0.1:5173/). Run `npm run build` to generate the production bundle, `npm run preview` to serve that bundle locally, or `npm run lint` to check the JavaScript.

The live site uses Netlify Forms for contact messages. Enable form detection and configure a submission notification for the `contact` form in Netlify. Form delivery is available on the deployed site.
