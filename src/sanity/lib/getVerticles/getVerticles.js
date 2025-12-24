import { defineQuery } from "next-sanity";
import { sanityFetch } from "../live";

export const getVerticles = async () => {
  try {
    const data = await sanityFetch({
      query: `{
  "verticals": *[_type == "vertical"]{
    _id,
    name,
    "image": image.asset->url,
    slug,
    razorpaylink,
    events[]{
      _key,
      name,
      "rulemarkdown": rulemarkdown.code,
      "image": image.asset->url
    }
  }
}
`,
    });

    return data.data;
  } catch (error) {
    console.error(error);
    return { error: error };
  }
};
