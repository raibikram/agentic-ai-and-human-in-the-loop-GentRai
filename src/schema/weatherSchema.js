import z from "zod";

export const GetWeatherResultSchema = z.object({
  city: z.string().describe("name of the city"),
  degree_c: z.number().describe("the degree celcius"),
  condition: z.string().optional().describe("condition of the weather"),
});

