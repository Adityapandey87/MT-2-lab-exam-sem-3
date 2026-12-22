# Expected output guide — MT2-LABEXAM

These are the expected logical results from the PDF's initial data and the queries in `canteen.mongodb.js`.
MongoDB shell formatting and generated `_id` values can differ.

## Part A

**Start command**
```text
npm start
```
**Terminal**
```text
Express Server running at http://localhost:5000
```

**GET /dishes** (initial response, HTTP 200)
```json
[
  {"id":1,"name":"Veg Burger","cuisine":"Western","category":"Snacks","price":90,"quantityAvailable":20},
  {"id":2,"name":"Paneer Wrap","cuisine":"Indian","category":"Snacks","price":120,"quantityAvailable":0},
  {"id":3,"name":"Masala Dosa","cuisine":"South Indian","category":"Breakfast","price":80,"quantityAvailable":15}
]
```

**GET /dishes?category=Snacks** (HTTP 200)
```json
[
  {"id":1,"name":"Veg Burger","cuisine":"Western","category":"Snacks","price":90,"quantityAvailable":20},
  {"id":2,"name":"Paneer Wrap","cuisine":"Indian","category":"Snacks","price":120,"quantityAvailable":0}
]
```

**GET /dishes/1** (HTTP 200)
```json
{"id":1,"name":"Veg Burger","cuisine":"Western","category":"Snacks","price":90,"quantityAvailable":20}
```

**POST /dishes** with PDF sample Poha (HTTP 201)
```json
{
  "message":"Dish added successfully",
  "dish":{"id":4,"name":"Poha","cuisine":"Indian","category":"Breakfast","price":40,"quantityAvailable":18}
}
```

**PUT /dishes/1** sample (HTTP 200)
```json
{
  "message":"Dish updated successfully",
  "dish":{"id":1,"name":"Veg Burger Deluxe","cuisine":"Western","category":"Snacks","price":100,"quantityAvailable":25}
}
```
Only fields supplied in the PUT body change; ID remains 1.

**DELETE /dishes/1** (HTTP 200)
```json
{
  "message":"Dish deleted successfully",
  "dish":{"id":1,"name":"Veg Burger Deluxe","cuisine":"Western","category":"Snacks","price":100,"quantityAvailable":25}
}
```

**Missing dish / unknown route** (HTTP 404)
```json
{"message":"Dish not found"}
```
Unknown route returns:
```json
{"message":"Route not found"}
```

## Part B — MongoDB outputs

After the initial `insertMany()` and Q5, the Snacks documents are:
```text
Veg Burger   Western  Snacks  90  stock 20
Paneer Wrap  Indian   Snacks 120  stock 0
Veg Sandwich Western  Snacks  65  stock 30
```

**Q6 — price 70 to 110 inclusive (name and price only)**
```text
Veg Burger    90
Masala Dosa   80
Cold Coffee   70
Chole Bhature 110
```

**Q7 — Breakfast and Beverages with stock > 0, ascending price**
```text
Idli Sambar  60  stock 10
Cold Coffee  70  stock 25
Masala Dosa  80  stock 15
```

**Q8 — after price increase and tag update**
```text
Veg Burger    price 100
Paneer Wrap   price 130
Veg Sandwich  price 75
Masala Dosa   tags ["chef-special"]
```

**Q9 — bulkWrite operations**
1. Insert Fruit Bowl (id 8, price 55, stock 12).
2. Cold Coffee (id 5) stock decreases from 25 to 20.
3. Upsert id 15 with price 99.
4. Delete all documents whose quantityAvailable is 0 (Paneer Wrap and Chole Bhature).

Final logical records (other fields unchanged):
```text
1 Veg Burger     price 100 stock 20
3 Masala Dosa    price 80  stock 15 tags ["chef-special"]
4 Idli Sambar    price 60  stock 10
5 Cold Coffee    price 70  stock 20
7 Veg Sandwich   price 75  stock 30
8 Fruit Bowl     price 55  stock 12
15 (upserted)    price 99
```
