export const dynamic = "force-dynamic";
export default function Page() { return <h1>next on {process.versions.bun ? `bun ${process.versions.bun}` : `node ${process.versions.node}`}</h1>; }
