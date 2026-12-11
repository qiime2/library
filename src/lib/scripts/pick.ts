// The random cards pick in the browser, so every load differs even when the
// page is cached. pick() never returns the current choice again.
export function pick<T>(list: T[], current: T | null): T | null {
  if (list.length < 2) return list[0] ?? null;
  let next = current;
  while (next === current) next = list[Math.floor(Math.random() * list.length)];
  return next;
}

// For "From the shelves": a random book first, then a random page of it, so
// that books with many pages don't crowd out the others.
export function pagePicker(pages: any[]) {
  const byBook = new Map<string, any[]>();
  for (const p of pages) byBook.set(p.book, [...(byBook.get(p.book) || []), p]);
  const shelves: any[][] = [...byBook.values()];
  return (current: any) => {
    const shelf = pick(shelves.length > 1
      ? shelves.filter((sh) => !sh.includes(current)) : shelves, null);
    return shelf ? pick(shelf, current) : null;
  };
}
