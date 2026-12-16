interface ProductPageProps {
  readonly params: Promise<{ readonly id: string }>;
}
export const instant = false;
export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  return (
    <main>
      <h1>Product {id}</h1>
    </main>
  );
}
