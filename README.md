# Ovena

**Ovena** is a digital food delivery platform built to simplify how customers discover restaurants, explore menus, and place food orders.

The platform provides a responsive and intuitive web experience for discovering food businesses and their offerings, while establishing the foundation for a broader ecosystem connecting customers, restaurants, and delivery operations.

**Live Platform:** https://www.ovenadelivery.com/

---

## Overview

Ovena is designed around the modern food ordering experience, combining restaurant discovery, menu exploration, and ordering into a single platform.

The web application focuses on providing a clean and accessible interface while maintaining a scalable foundation for integrating additional platform services and operational capabilities.

### Core Capabilities

- Restaurant and food discovery
- Menu browsing and product exploration
- Online food ordering
- Responsive web experience
- Restaurant and business presentation
- Structured navigation and content discovery
- Interactive UI animations and transitions
- API-ready application architecture
- Scalable foundation for future platform services

---

## Technology Stack

Ovena is built using a focused set of modern web technologies and supporting libraries.

### Application

| Technology     | Purpose                                         |
| -------------- | ----------------------------------------------- |
| **React**      | Component-based user interface development      |
| **JavaScript** | Application logic and client-side functionality |

### UI & Interaction

| Technology           | Purpose                                        |
| -------------------- | ---------------------------------------------- |
| **Font Awesome**     | Interface icons and visual elements            |
| **Google Fonts API** | Web typography                                 |
| **AOS**              | Scroll-based animations and visual transitions |

### Infrastructure

| Technology | Purpose                                           |
| ---------- | ------------------------------------------------- |
| **PaaS**   | Application hosting and deployment infrastructure |

---

## Architecture

The application follows a component-oriented frontend architecture designed to keep the interface maintainable and support continued feature development.

A typical project structure is organized around application components, pages, reusable sections, and static assets:

```text
ovena/
├── public/
│   ├── images/
│   └── assets/
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── sections/
│   ├── assets/
│   └── ...
│
├── package.json
├── README.md
└── ...
```

The exact structure may evolve as the platform grows and additional functionality is introduced.

---

## Getting Started

### Prerequisites

Before running the project locally, ensure you have the following installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd ovena
```

Install the project dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at the local development address provided by the development server.

---

## Environment Configuration

If the application requires environment variables, create a local environment file based on the project's configuration.

```bash
.env
```

Do not commit sensitive credentials, API keys, tokens, or private configuration values to the repository.

---

## Production

The production application is deployed and accessible through the official Ovena website:

**https://www.ovenadelivery.com/**

The deployment environment is managed through a Platform-as-a-Service infrastructure, allowing the application to be deployed and maintained independently from the local development environment.

---

## Product Direction

Ovena is being developed as more than a traditional food ordering website.

The long-term direction is to provide a unified platform that supports the different participants involved in food delivery, including:

- Customers
- Restaurants and food businesses
- Delivery operations
- Platform administrators

This provides a foundation for introducing additional services around ordering, payments, delivery management, customer engagement, and business operations.

---

## Roadmap

Planned and potential platform improvements include:

### Customer Experience

- Authentication and account management
- Order history and reordering
- Favorites and saved restaurants
- Reviews and ratings
- Personalized recommendations
- Push notifications

### Ordering & Payments

- Integrated online payments
- Order status tracking
- Real-time order updates
- Improved checkout experience

### Business Operations

- Restaurant management dashboards
- Menu management
- Business analytics
- Order management
- Customer management

### Delivery Operations

- Delivery partner management
- Delivery assignment
- Real-time delivery tracking
- Delivery status management

### Platform Expansion

- Mobile applications
- Advanced analytics
- Recommendation systems
- Additional business and operational tools

---

## Screenshots

Screenshots and product previews can be added here as the platform evolves.

```text
screenshots/
├── home.png
├── restaurants.png
├── menu.png
└── ordering.png
```

---

## Development

When contributing to the project, use descriptive branch names and conventional commit messages where applicable.

Create a feature branch:

```bash
git checkout -b feature/your-feature
```

Commit your changes:

```bash
git add .
git commit -m "feat: add your feature"
```

Push the branch:

```bash
git push origin feature/your-feature
```

Then open a Pull Request for review.

---

## License

Copyright © Ovena.

This repository and its source code are proprietary to the Ovena project unless otherwise stated.

Unauthorized redistribution, reproduction, or commercial use of the source code may be restricted.

---

## Links

- **Website:** https://www.ovenadelivery.com/
- **Repository:** https://github.com/Priestlyb/Ovena-food-delivery

---

## About Ovena

Ovena is focused on building a reliable digital infrastructure for food discovery, ordering, and delivery.

The platform is being developed with an emphasis on usability, scalability, and a consistent experience across the customer and business sides of the ecosystem.
