// @ts-check
import { appRoot } from "@prisma/composer";
import rsshubService from "./service.mjs";

export default appRoot("rss-hub", ({ provision }) => {
  provision(rsshubService);
});
