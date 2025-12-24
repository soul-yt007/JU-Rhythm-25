import { defineQuery } from "next-sanity";
import { sanityFetch } from "../live";

export const getSponsor = async () => {
  try {
    const data = await sanityFetch({
      query: `{
        "data": *[_type == "sponsor"][0]{
          sponsors[]{
            name,
            "imageUrl": image.asset->url
          }
        }
      }`,
    });

    return data.data;
  } catch (error) {
    console.error(error);
    return { error: error };
  }
};
