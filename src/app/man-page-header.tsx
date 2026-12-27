export function ManPageHeader({ name, title }: { name: string; title: string }) {
  return (
    <div>
      <p className="text-accent">
        mani@devops:~$ <span className="text-ink">{name}</span>
      </p>
      <h2 className="mt-2 text-xl font-semibold text-ink">{title}</h2>
    </div>
  );
}