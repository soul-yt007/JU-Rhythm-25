import { defineQuery } from "next-sanity";
import { sanityFetch } from "../live";

export const getStaff = async () => {
  try {
    const data = await sanityFetch({
      query: `{
        "staff": *[_type == "staff"]{
          _id,
          "secretaries": secretaries[]{
            name,
            position,
            vertical,
            "imageUrl": imageUrl.asset->url
          },
          "coreTeam": coreTeam[]{
            name,
            position,
            vertical,
            "imageUrl": imageUrl.asset->url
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
