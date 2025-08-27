import { Pinecone } from "@pinecone-database/pinecone"

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY
});

const cohortindex = pc.Index("cohort-chatgpt");

export const createMemory = async ({ vectors, messageid, metadata }) => {
    await cohortindex.upsert([{
        id: messageid,
        values: vectors,
        metadata,
    }])
};

export const queryMemory = async ({ queryvector, limit, metadata }) => {
    const data = await cohortindex.query({
        vector: queryvector,
        topK: limit,
        filter: metadata ? metadata : undefined
    });
    return data.matches;
}