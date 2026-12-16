interface PageProps {
  params: Promise<{ slug: string[] }>;
}
export const instant = false;
export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    return (
      <main>
        <h1>Document Not Found</h1>
      </main>
    );
  }

  if (slug.length > 3) {
    return (
      <main>
        <h1>{slug.join(" / ")}</h1>
        <h1>Document Not Found</h1>
      </main>   
    );
  }

  return (
    <main>

      <h1>{slug.join(" / ")}</h1>
       <h1>Document  Found</h1>
    </main>
  );
}
