import { SuggestedEdit } from "@brifl/react";

<SuggestedEdit
  title="Shorter goal"
  before="The app should make it possible to book online."
  after="The app lets people book online."
  onAccept={() => console.log("Accepted")}
  onDiscard={() => console.log("Discarded")}
/>
