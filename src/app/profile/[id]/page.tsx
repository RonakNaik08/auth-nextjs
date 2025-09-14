export default function UserProfile({
    params,
  }: {
    params: { id: string };
  }) {
    return (
      <div className="flex flex-col max-w-sm mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Profile Page</h1>
        <hr className="mb-4" />
        <p className="text-4xl">Profile Page {params.id}</p>
      </div>
    );
  }
  