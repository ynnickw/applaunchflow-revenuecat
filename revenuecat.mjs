import { snapshot } from "./snapshot.mjs";
const {
  ALF_PROJECT_ID: projectId,
  ALF_API_KEY: apiKey,
  ALF_STORE: store,
  RC_PROJECT_ID: revenueCatProject,
  RC_API_KEY: revenueCatKey,
} = process.env;
if (!revenueCatKey || !revenueCatProject)
  throw Error("Set RC_PROJECT_ID and RC_API_KEY");
console.log(
  JSON.stringify(
    await snapshot({
      projectId,
      apiKey,
      store,
      revenueCatProject,
      revenueCatKey,
    }),
    null,
    2,
  ),
);
