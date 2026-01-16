# Apollo Server & GraphQL TypeScript Project

This project implements a GraphQL API using **Apollo Server** and **TypeScript**. It serves as a practical example of building a type-safe GraphQL server, originating from the [Appolo learning platform](https://apollographql.com/tutorials/intro-typescript).

## Technology Stack

- **[Apollo Server](https://www.apollographql.com/docs/apollo-server/):** The core library for building the GraphQL server.
- **[GraphQL](https://graphql.org/):** The query language for the API.
- **[TypeScript](https://www.typescriptlang.org/):** Ensures type safety across resolvers and data sources.
- **[GraphQL Code Generator](https://the-guild.dev/graphql/codegen):** Automatically generates TypeScript types from your GraphQL schema (`src/schema.graphql`).
- **[Apollo REST DataSource](https://www.apollographql.com/docs/apollo-server/data/fetching-rest/):** efficient handling of data fetching from REST APIs.

## Configuration & Setup

### Prerequisites
Ensure you have **Node.js** (version 18.0 or higher) installed on your machine.

### Installation
Clone the repository and install the dependencies:

```bash
npm install
```

### Development
To start the development server with hot-reloading (using `ts-node-dev`):

```bash
npm run dev
```
The server will usually start at `http://localhost:4000`. You can open this URL in your browser to access the **Apollo Sandbox** for testing queries.

### Type Generation
This project uses **GraphQL Code Generator** to create TypeScript types based on your schema. Whenever you modify `src/schema.graphql`, run:

```bash
npm run generate
```
This updates the types in `src/graphql.d.ts` (or configured output), ensuring your resolvers are strongly typed.

### Production Build
To compile the TypeScript code and start the production server:

```bash
npm run start
```

## Project Structure

- **`src/schema.graphql`**: The GraphQL schema definitions (types, queries, mutations).
- **`src/resolvers.ts`**: The resolver functions that provide data for the schema fields.
- **`src/datasources/`**: Contains data sources (e.g., REST API wrappers) to fetch data.
- **`codegen.ts`**: Configuration for GraphQL Code Generator.

## Useful Resources

- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Code Generator Docs](https://the-guild.dev/graphql/codegen)
- [Official TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Apollo Odyssey Courses](https://apollographql.com/tutorials/)