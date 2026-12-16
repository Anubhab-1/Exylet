import { BookstoreCollection } from "@/components/demos/bookstore/bookstore-collection";
import { BookstoreProvider } from "@/components/demos/bookstore/bookstore-context";
import { BookstoreFeatured } from "@/components/demos/bookstore/bookstore-featured";
import { BookstoreFooter } from "@/components/demos/bookstore/bookstore-footer";
import { BookstoreGallery } from "@/components/demos/bookstore/bookstore-gallery";
import { BookstoreHero } from "@/components/demos/bookstore/bookstore-hero";
import { BookstoreJournal } from "@/components/demos/bookstore/bookstore-journal";
import { BookstoreNavbar } from "@/components/demos/bookstore/bookstore-navbar";
import { BookstoreNewsletter } from "@/components/demos/bookstore/bookstore-newsletter";
import { BookstorePhilosophy } from "@/components/demos/bookstore/bookstore-philosophy";
import { BookstoreReadingRoom } from "@/components/demos/bookstore/bookstore-reading-room";
import { BookstoreVisit } from "@/components/demos/bookstore/bookstore-visit";

export default function BookstoreDemoPage() {
  return (
    <BookstoreProvider>
      <BookstoreNavbar />
      <main className="flex-1">
        <BookstoreHero />
        <BookstorePhilosophy />
        <BookstoreCollection />
        <BookstoreFeatured />
        <BookstoreReadingRoom />
        <BookstoreJournal />
        <BookstoreGallery />
        <BookstoreVisit />
        <BookstoreNewsletter />
      </main>
      <BookstoreFooter />
    </BookstoreProvider>
  );
}
