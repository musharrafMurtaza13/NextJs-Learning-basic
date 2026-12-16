export const instant = false
export default async function FeaturePage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const featurePath = slug?.join("/") ?? "index";

  if (!slug || slug.length === 0) {
    return (
      <main>    
    <h1>Feature component show hoga ku kay isko [[...slug]] double array kay sath use kia hai  </h1>
      </main>
    );
  }

  return (
    <main>
      <h1>Feature</h1>
      <p>Current route: {featurePath}</p>
    </main>
  );
}
