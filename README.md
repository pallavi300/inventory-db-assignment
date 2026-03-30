# Inventory Database + APIs (Part B)

Backend-only assignment: suppliers list surplus stock which buyers can view.

## Tech choice (Why NoSQL / MongoDB)

MongoDB was chosen because it is available locally (`mongodb://localhost:27017`) and supports the required “group by supplier sorted by total value” query via the aggregation pipeline. The supplier→inventory relationship is represented with a reference (`inventory.supplier_id`) and enforced in the API layer.

## Database schema (collections)

### `suppliers`

- `_id`: ObjectId
- `name`: string (required)
- `city`: string (required)

### `inventory`

- `_id`: ObjectId
- `supplier_id`: ObjectId (required, references `suppliers._id`)
- `product_name`: string (required)
- `quantity`: number (required, **>= 0**)
- `price`: number (required, **> 0**)

Relationship: **one supplier → many inventory items** via `inventory.supplier_id`.

## APIs

Base URL: `http://localhost:4000`

### POST `/supplier`

Body:

```json
{ "name": "ABC Supplies", "city": "Pune" }
```

### POST `/inventory`

Body:

```json
{ "supplier_id": "OBJECT_ID", "product_name": "Steel Bolt M8", "quantity": 10, "price": 0.45 }
```

Rules:
- Inventory must belong to a valid supplier (API checks supplier exists)
- Quantity \(>= 0\)
- Price \(> 0\)

### GET `/inventory`

Returns inventory items (with supplier info populated).

### GET `/inventory/grouped-by-supplier` (required query)

Returns all inventory grouped by supplier, sorted by total inventory value:

\[
\\text{totalValue} = \\sum (quantity \\times price)
\]

## Run locally

```bash
cd inventory-db
npm install
npm run dev
```

## One indexing / optimization suggestion

Add an index on `inventory.supplier_id` (already declared in the Mongoose schema). This speeds up grouping and supplier-based lookups as the inventory collection grows.

