interface HeaderProps {
  title: string;
  description: string;
}

export default function Header({ title, description }: HeaderProps) {
  return (
    <header className="public-page-header">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
