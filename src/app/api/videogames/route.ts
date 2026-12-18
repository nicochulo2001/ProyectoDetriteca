import { NextResponse } from "next/server";
import { connectMongoDB } from "@/lib/mongo";

export async function GET(request: Request) {
    try {
        const db = await connectMongoDB();

        const { searchParams } = new URL(request.url);
        const search = searchParams.get("search")?.trim() || "";

        // Separate field searches from ordinary title searches
        const terms = search.split(/\s+/).filter(Boolean);

        const filters: Record<string, unknown>[] = [];
        const titleTerms: string[] = [];

        for (const term of terms) {
            const match = term.match(/^(platform|publisher):(.+)$/i);

            if (match) {
                const field = match[1].toLowerCase();
                const value = match[2];

                const escapedValue = value.replace(
                    /[.*+?^${}()|[\]\\]/g,
                    "\\$&"
                );

                filters.push({
                    [field]: {
                        $regex: escapedValue,
                        $options: "i"
                    }
                });
            } else {
                titleTerms.push(term);
            }
        }

        // Add title search if there are ordinary search terms
        if (titleTerms.length > 0) {
            const escapedTitle = titleTerms.join(" ").replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            filters.push({
                $or: [
                    {
                        "title.en": {
                            $regex: escapedTitle,
                            $options: "i"
                        }
                    },
                    {
                        "title.es": {
                            $regex: escapedTitle,
                            $options: "i"
                        }
                    }
                ]
            });
        }

        // Combine all filters
        const filter = filters.length > 0
            ? { $and: filters }
            : {};

        const videogames = await db
            .collection("videogames")
            .find(filter)
            .toArray();

        return NextResponse.json(videogames);

    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Database error" },
            { status: 500 }
        );
    }
}