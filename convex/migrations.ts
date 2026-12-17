import { v } from "convex/values";
import { internalMutation } from "./_generated/server";

/** Populate articleTags join rows for articles missing them. */
export const backfillArticleTags = internalMutation({
  args: {},
  returns: v.object({ tagRowsInserted: v.number() }),
  handler: async (ctx) => {
    const articles = await ctx.db.query("articles").collect();
    const existingTagRows = await Promise.all(
      articles.map((article) =>
        ctx.db
          .query("articleTags")
          .withIndex("by_articleId", (q) => q.eq("articleId", article._id))
          .first(),
      ),
    );

    const inserts = articles.flatMap((article, index) =>
      existingTagRows[index]
        ? []
        : article.tags.map((tag) =>
            ctx.db.insert("articleTags", {
              articleId: article._id,
              tag,
              articleDate: article.date,
            }),
          ),
    );
    await Promise.all(inserts);
    const tagRowsInserted = inserts.length;

    console.log(`backfillArticleTags: ${tagRowsInserted} tag inserts`);
    return { tagRowsInserted };
  },
});
