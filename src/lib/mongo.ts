import "server-only";
import { Db, MongoClient } from "mongodb";

let dB: Db;
const dbName = "proyectodetriteca";
const mongoUrl = process.env.MONGO_URL;

if (!mongoUrl) {
    throw new Error("Missing MONGODB_URI environment variable");
}

const globalWithMongo = globalThis as typeof globalThis & {
    _mongoClientPromise?: Promise<MongoClient>;
};

const clientPromise =
    globalWithMongo._mongoClientPromise ??
    (globalWithMongo._mongoClientPromise =
        new MongoClient(mongoUrl).connect());

export const connectMongoDB = async (): Promise<Db> => {
    const client = await clientPromise;
    return client.db(dbName);
};

//export const getDb = ():Db => dB;