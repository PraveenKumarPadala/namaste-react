<!-- #namaste React🚀🚀

//Project Architecure

UI outline demo
Header 
      - Logo
      - nav items
Body 
      - search
      - restaurant container
        - restaurant card
          - name of the restaurant
          - star rating
          - cuisine
          - delivery time
Footer 
      - copyright
      - links
      - address
      - contact -->

# Namaste React

## Libraries and technologies

- **React**: Builds the UI with reusable components. The app uses React hooks such as `useState` and `useEffect` to manage restaurant data, search/filter state, and data fetching.
- **React DOM**: Renders the React app in the browser.
- **Parcel**: Bundles the app for development and production builds.
- **Browser Fetch API**: Requests restaurant data from the Swiggy endpoint through a CORS proxy. This is built into the browser, not an additional library.
- **CSS**: Styles the application UI.

## Run the project

- `npm install` — install dependencies
- `npm start` — start the Parcel development server
- `npm run build` — create a production build

## UI outline

- **Header**: Logo and navigation items
- **Body**: Restaurant search, top-rated filter, and restaurant cards showing name, rating, cuisine, and delivery time
- **Footer**: Copyright, links, address, and contact information