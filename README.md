# Bidora

[![Bidora auction platform](./public/img/bidora-screenshot.png)](https://bidora.netlify.app/)

An online auction platform where users can discover, list and bid on items.

[Visit live website](https://bidora.netlify.app/) · [View project on Kodel](https://kodel.no/projects/bidora)

## Description

Bidora was developed as my Semester Project 2 during my Frontend Development studies at Noroff.

The assignment was to build an auction website using the Noroff Auction House API, allowing registered users to create listings and bid on items listed by other users.

I wanted to create a playful and approachable auction platform while maintaining a sense of trust through clear information, consistent navigation and user feedback.

The concept behind Bidora is to give items a second life by making it easier for people to sell things they no longer need.

## Features

### Visitors

- Browse active auctions.
- Search listings by title and description.
- Sort auctions by ending soonest or newest first.
- View individual listings and bidding history.
- Register using a stud.noroff.no email address.

### Registered users

- Log in and log out.
- Receive 1,000 credits upon registration.
- View their available credit balance.
- Update their profile avatar.
- Create auction listings with a title, description, deadline and images.
- Place bids on other users' listings.
- View their own listings, bidding history and winnings.

## Portfolio improvements

I revisited Bidora in December 2026 as part of my final portfolio assignment at Noroff.

The improvements were based on feedback from my original submission, issues I discovered during testing and knowledge gained throughout my studies.

### Search and sorting

While testing the search functionality, I discovered that changing the sort order could cause active listings to disappear from the search results.

The first page of search results contained 100 expired auctions. My code filtered them all out without checking the remaining pages.

I changed the search functionality to retrieve active listings across all available pages and filter their titles and descriptions locally. This keeps the results consistent across sort orders, although fetching every page requires more requests as the number of active listings grows.

My teacher also pointed out that the original sorting labels, "Ends at" and "Created", did not clearly communicate which auctions would appear first.

I replaced them with "Ending soonest" and "Newest first". The selected option is now visible when the dropdown is closed.

### Responsive layout

Long titles without spaces could stretch individual auction cards and cause uneven columns.

I improved the grid layout and text wrapping to prevent user-generated content from breaking the layout.

I also introduced CSS subgrid in the "How it works" section to align icons, headings and descriptions across the different steps.

### Bidding experience

I improved the bidding interface to provide users with clearer information before and after placing a bid.

- Added a visible minimum bid.
- Improved input validation and error handling.
- Added feedback when a user is the highest bidder.
- Added confirmation when a user has won an auction.
- Improved singular and plural formatting for tokens.
- Removed the number input spinner controls.

### Image handling

Auction images are provided by users through external URLs and may become unavailable over time.

I improved the handling of missing and broken images by introducing placeholders, removing unavailable thumbnails and attempting to display alternative images when available.

### Profile navigation

I added a persistent active state to the profile navigation, making it easier for users to identify which section they are currently viewing.

### Handling user-generated content

I introduced a reusable HTML escaping utility to reduce the risk of user-generated content being interpreted as HTML when rendering auction listings, bids and other dynamic content.

### Dependency maintenance

I updated project dependencies using npm audit fix.

The number of reported vulnerabilities was reduced from 22 to 3. A separate audit of production dependencies reported no known vulnerabilities at the time of testing.

## Before and after

Selected improvements are documented through screenshots and interactive before-and-after comparisons on my portfolio website.

[View the Bidora case study on Kodel](https://kodel.no/projects/bidora)

## Built With

### Frontend

- HTML5
- CSS
- Vanilla JavaScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite](https://vite.dev/)

### API

- [Noroff Auction House API](https://docs.noroff.dev/)

### Development tools

- Visual Studio Code
- Git and GitHub
- Figma
- ESLint
- Prettier
- Husky
- lint-staged

### Testing

- [Vitest](https://vitest.dev/)
- [Playwright](https://playwright.dev/)

### Deployment

- [Netlify](https://www.netlify.com/)

## Getting Started

### Prerequisites

- Node.js 22.12 or newer
- npm
- Git
- A Noroff API key for authenticated functionality

### Installation

1. Clone the repository.

```bash
git clone https://github.com/annikaeld/Bidora.git
```

2. Navigate to the project directory.

```bash
cd Bidora
```

3. Install the dependencies.

```bash
npm ci
```

4. Create a `.env` file in the root directory using `.env.example` as a template.

```env
VITE_API_KEY=your_api_key
VITE_API_BASE=https://v2.api.noroff.dev
```

The `.env` file is excluded from version control.

Variables prefixed with `VITE_` are exposed to the client-side application and should not contain private server-side credentials.

### Running the application

Start the development server.

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production build

```bash
npm run build
```

Preview the production build locally.

```bash
npm run preview
```

## Available Scripts

| Command            | Description                                |
| ------------------ | ------------------------------------------ |
| `npm run dev`      | Start the development server               |
| `npm run build`    | Create a production build                  |
| `npm run preview`  | Preview the production build               |
| `npm run lint`     | Check JavaScript files with ESLint         |
| `npm run lint:fix` | Automatically fix supported linting issues |
| `npm test`         | Run Vitest                                 |
| `npm run e2e`      | Run Playwright tests                       |

## Testing

### Unit testing

Vitest is used to test student email validation, including valid and invalid email addresses, whitespace and case sensitivity.

Run the tests in watch mode.

```bash
npm test
```

Run the tests once.

```bash
npx vitest run
```

### Browser testing

Playwright is used to test the rendering of auction items using a mocked API response and a simplified test page.

Install the required browser before running the tests.

```bash
npx playwright install chromium
```

Run the browser tests.

```bash
npm run e2e
```

### Manual testing

During the portfolio improvements, I manually tested functionality including:

- Search results across different sorting options.
- Responsive auction card layouts.
- Long titles and descriptions.
- Missing and unavailable images.
- Minimum bid validation.
- Feedback on completed auctions.
- Profile navigation.

## Project Structure

```text
Bidora/
├── auctions/
├── js/
│   ├── api/
│   ├── storage/
│   ├── ui/
│   └── utils/
├── profile/
├── public/
│   └── img/
├── src/
│   └── styles/
├── tests/
│   └── e2e/
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.mjs
```

## Code Quality

The project uses ESLint and Prettier to support consistent code formatting and maintainability.

Husky and lint-staged are configured to run formatting and linting checks on staged files before commits.

## Project Planning

[GitHub Project Board](https://github.com/users/annikaeld/projects/6)

## Contributing

Feedback and suggestions are welcome.

Please open an issue in the repository to report a bug or suggest an improvement.

[GitHub Issues](https://github.com/annikaeld/Bidora/issues)

## AI Usage

During the original development of Bidora, I used GitHub Copilot to discuss technical challenges and help identify bugs.

When revisiting the project for my portfolio, I also used ChatGPT for technical discussions, debugging, code review, implementation suggestions and documentation support.

This included assistance with responsive layouts, search functionality, API pagination, input validation and the handling of user-generated content.

I reviewed and adapted the suggested solutions and tested the functionality as part of the development process.

## Acknowledgements

- Noroff School of Technology and Digital Media
- Noroff API
- Feedback from my teachers during Semester Project 2

## Author

**Annika Eldøy**

- [Portfolio](https://kodel.no/)
- [GitHub](https://github.com/annikaeld)
- [LinkedIn](https://www.linkedin.com/in/annika-eld%C3%B8y-6ba352198/)
