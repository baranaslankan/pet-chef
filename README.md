# Pet Chef React

A simple pet food analysis app built with React. Users can search pet food products by name or barcode, view product details and nutrition, and optionally save a pet profile. The app uses Open Pet Food Facts and API Ninjas Nutrition APIs.

## Features
- Search pet food by name or barcode
- View product ingredients and nutrition
- Simple recommendation (Good/OK/Not ideal)
- Optional pet profile form
- Responsive, clean UI

## Getting Started

### 1. Install dependencies
```
npm install
```

### 2. Set up environment variables
Create a `.env` file in the project root and add your API Ninjas key:
```
REACT_APP_API_NINJAS_KEY=your_api_ninjas_key_here
```

### 3. Start the development server
```
npm start
```

The app will run at [http://localhost:3000](http://localhost:3000).

## Folder Structure
```
/ (project root)
  /public
  /src
    /components
    /pages
    App.js
    index.js
    App.css
  .env
  package.json
  README.md
```

## Notes
- You must have Node.js and npm installed.
- If you do not have a `package.json`, run `npx create-react-app .` in the project root first.
- The API key is required for nutrition analysis.

## APIs Used
- [Open Pet Food Facts](https://world.openpetfoodfacts.org/api/v0/)
- [API Ninjas Nutrition](https://api.api-ninjas.com/api/nutrition)

---

For any issues, please contact your instructor or open an issue on your repository.
