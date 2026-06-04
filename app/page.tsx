import WorldCupCard from "./components/WorldCupCard";

interface Candidate {
  imageUrl: string;
  name: string;
}

interface WorldCupItem {
  id: string;
  title: string;
  description: string;
  candidates: Candidate[];
}

async function getData() {
  const res = await fetch(`${process.env.API_URL}/tournaments/?limit=20`, {
    cache: 'no-store'
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  return res.json();
}

export default async function Home() {
  const data = await getData();

  return (
    <div className="p-6">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,250px))] gap-4">
        {data.tournaments.map((item: WorldCupItem) => (
          <WorldCupCard
            key={item.id}
            id={item.id}
            title={item.title}
            candidates={item.candidates}
          />
        ))}
      </div>
    </div>
  );
}