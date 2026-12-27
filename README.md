# MODANOVA

MODANOVA is an online clothing store where users can view, search, add, edit and delete products.

## Team Members

- Temkeshev Aldiyar
- Nursultanov Mansur
- Baikanov Daniyar

## Installation and Run

Requires Node.js 22.

```bash
cd server
npm ci
npm run dev
```

The server and the client open at http://localhost:3000.
The default port is 3000. Set the `PORT` environment variable to change it.

- `npm run dev` starts the server and restarts it on every save.
- `npm start` starts the server without watching.

## API Endpoints

| Method | Path | Request body | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | none | 200 | 500 |
| GET | /api/products/:id | none | 200 | 400, 404, 500 |
| POST | /api/products | product | 201 | 400, 500 |
| PUT | /api/products/:id | product | 200 | 400, 404, 500 |
| DELETE | /api/products/:id | none | 204 | 400, 404, 500 |

Filters for the list, which can be combined:

- `GET /api/products?search=shirt` searches by name.
- `GET /api/products?category=mens-shirts` filters by exact category.

Product body for POST and PUT (all fields are required):

```json
{
  "name": "Basic cotton tee",
  "category": "mens-shirts",
  "price": 8670,
  "image": "photo/blacktshirt1.jpg",
  "images": ["photo/blacktshirt1.jpg"]
}
```

`price` is a number, 0 or greater. `images` is an array of strings.

Errors are returned as JSON, for example `{ "error": "Product not found" }`:

- 400: invalid ID or invalid product data
- 404: product or route not found
- 500: unexpected server error

## Project Structure

```text
client/             frontend: HTML, CSS and JavaScript, served by the server
server/
  src/
    app.js          builds and exports the Express application
    server.js       starts the application with app.listen
    routes/         connects URLs to controllers
    controllers/    handles requests, checks product data and sends responses
    models/         stores the product array and the functions that use it
    middleware/     request logger, ID validation and error handler
```

## Example Request

```bash
curl http://localhost:3000/api/products/1
```

Response, `200 OK`:

```json
{
  "id": 1,
  "name": "Basic cotton tee",
  "category": "mens-shirts",
  "price": 8670,
  "image": "photo/blacktshirt1.jpg",
  "images": ["photo/blacktshirt1.jpg"]
}
```

## Data Storage

Products are stored in memory, without a database. All changes are reset when the server restarts.