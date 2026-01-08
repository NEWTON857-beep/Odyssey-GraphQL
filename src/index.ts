// TODO
import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { resolvers } from './resolvers';
import { ListingAPI } from './datasources/listing-api';
import { readFileSync } from 'fs';
import path from 'path';
import {gql} from 'graphql-tag';


//Call the last 3 imports and read the schema.graphql file
const typeDefs = gql(
    readFileSync(path.resolve(__dirname, './schema.graphql'), {
        encoding: 'utf-8',
    })
)

// Create an Apollo server instance

async function StartAppolloServer() {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });
    const { url } = await startStandaloneServer(server, {
        context: async () => { 
            const cache = server.cache;
            // this object becomes our resolver's contextValue, the third positional argument
            return {
                // Add your data sources here
                dataSources: {
                    listingAPI: new ListingAPI({ cache }),
                },
            };
        },
    });
    console.log(`🚀 Server ready at: ${url}`);
}

StartAppolloServer();



