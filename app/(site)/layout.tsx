import { Motion, Nav } from "../interactive";
import { Footer } from "../ui";

/* every public page: the overlay nav, the reveal system and the shared footer */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Motion />
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
