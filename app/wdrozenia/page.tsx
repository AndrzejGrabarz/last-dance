import { Notes } from "../notes";
import { Checklist } from "./checklist";

export const metadata = { title: "Wdrożenia | Last Dance" };

export default function ProjectPage() {
  return (
    <Notes title="Wdrożenia w Last Dance">
      <Checklist />
    </Notes>
  );
}
