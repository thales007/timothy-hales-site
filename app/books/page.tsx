import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import SiteShell from "@/components/SiteShell";
import BookNews from "@/components/BookNews";
import { BookActions, BookCover } from "@/components/BookBits";
import { books } from "@/lib/site";

// /books is printed in the books' author bio. Keep this URL permanent.

export const metadata: Metadata = pageMeta({
  title: "Children's Books About Maps and GIS",
  description: "Books by Timothy Hales that help young readers discover maps and GIS, starting with ABCs of GIS.",
  path: "/books",
});

export default function BooksPage() {
  return (
    <SiteShell>
      <section className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">Books</p>
            <h1 className="sec-title">Books by Timothy Hales</h1>
            <p className="sec-sub">
              Books that help young readers discover GIS, and the world around
              them, much sooner than I did.
            </p>
          </div>

          <div className="books">
            {books.map((book) => (
              <article key={book.slug} className="book-row reveal">
                <Link href={`/books/${book.slug}`} className="book-row__cover">
                  <BookCover book={book} />
                </Link>
                <div>
                  <h2 className="book-row__title">
                    <Link href={`/books/${book.slug}`}>{book.title}</Link>
                  </h2>
                  <p className="book-row__meta">
                    {book.audience}
                  </p>
                  <p className="book-row__desc">{book.short}</p>
                  <BookActions book={book} />
                </div>
              </article>
            ))}
          </div>

          <BookNews eyebrow="More books on the way" />
        </div>
      </section>
    </SiteShell>
  );
}
