# General Architecture N-Tier with Dependency Injection

This project uses a Layered Architecture (N-Tier). The main goal of
this design is the Separation of Concerns. Each layer has a single
responsibility and only communicates with the layer immediately below it.
If you decide to change your database from SQL Server to PostgreSQL,
you only modify the Repository layer; the rest of the system remains
completely unaware of the change.

## 1. Models Layer (The Single Source of Truth)

Location: `src/models/`

This is the most critical layer. Here you define exactly what an
entity (like Task or Project) is using Zod.

* Runtime Zod Schemas: `TaskSchema` ensures that when a JSON arrives
  over the network, its values are strictly what you expect
  (e.g., coercing a string into a Date).
* Compile-time TypeScript Types: Through `z.infer`, you generate
  static interfaces without writing them twice.
* DTOs (Data Transfer Objects): You define `CreateTaskDTO` by omitting
  auto-generated database fields (like auto-increment IDs or dates).
  This establishes a strict contract for incoming data.
* Exported Metadata: By exporting the table name (`tableName`) and the
  primary key as a literal (`primaryKey = 'id' as const`), you turn
  this file into the core configuration hub.

## 2. Data Access Layer (Repositories)

Location: `src/repositories/`

The Repository is the only place in your entire application that knows
an SQL database exists. Its job is to translate TypeScript objects
and calls into raw SQL statements.

* BaseRepository: Contains generic logic to generate dynamic SQL
  queries. It uses generic types (`<PK, T, CreateDTO>`) to ensure you
  do not accidentally pass a string to a numeric ID column. At
  runtime, it uses the variables injected into its constructor
  (`tableName`, `primaryKeyName`) to build statements dynamically.
* Child Repositories: Classes like `TaskRepository` are extremely
  thin. They just call `super()` injecting the specific model metadata.

## 3. Business Logic Layer (Services)

Location: `src/services/`

The Service is the brain of the application. It acts as a middleman
between the HTTP layer (Controllers) and the Data Layer (Repositories).

* Environment Independence: A Service knows nothing about SQL databases,
  HTTP requests, routes, or status codes. It only processes raw data.
* BaseService: Centralizes universal validations. For example, before
  calling the repository to delete a record, it runs a `findOneBy`
  to check if the record exists. If not, it throws a standard Error.
* Injection: The Service receives the Repository via its constructor,
  allowing the logic to rely on the data access layer safely.

## 4. Presentation or HTTP Layer (Controllers)

Location: `src/controllers/`

The Controller is the outer boundary. Its sole responsibility is to
deal with the quirks of the HTTP protocol (Express.js).

* Network to Code Translation: Extracts URL parameters (`req.params`)
  and the request body (`req.body`).
* BaseController: Validates the request against the Zod schema. It
  handles errors using a centralized `try/catch` block. It translates
  generic TypeScript errors into meaningful HTTP responses (e.g., 400
  for validation errors, 404 for missing records, 200/201 for success).
* Isolation: Because of controllers, your services remain pure. You
  could run your services from a CLI instead of a REST API without
  touching the Service layer at all.

## 5. Routing Layer (Routes)

Location: `src/routes/`

Routes are a simple map. They connect an HTTP verb (GET, POST, DELETE)
and a URL (`/api/tasks`) to a specific method in the Controller.
They organize incoming network traffic and direct it to memory.

### The Complete Data Flow (Example of a DELETE Request)

To visualize how this all interacts, here is the journey of a data
request from entry to execution:

1. Network: A client sends a `DELETE /api/tasks/1` request.
2. Routes: Express reads the URL and directs it to the `delete`
   method of the `taskController`.
3. Controller: Takes the `1` (which is raw text in HTTP) and parses
   it to a number. It calls `this.service.delete(id)`.
4. Service: Receives the typed `id`. It asks the Repository to find
   if it exists. If not, it throws an error. If it does, it calls
   `this.repository.delete(id)`.
5. Repository: Receives the `id`. It interpolates the injected
   metadata to build: `DELETE FROM tasks WHERE id = @id`. It uses
   the `mssql` connection pool to execute it safely.
6. Return: SQL Server confirms the deletion. The Repository resolves
   the promise, then the Service does. Finally, the Controller sends
   an HTTP 200 response back to the client.
