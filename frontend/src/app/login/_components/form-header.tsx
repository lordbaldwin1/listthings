

type FormHeaderProps = {
  title: string;
  subtext?: string;
}

export default function FormHeader({ title, subtext }: FormHeaderProps) {
  return (
    <section className="flex flex-col items-center">
      <h1 className="text-xl font-bold">{title}</h1>
      <span className="text-muted-foreground">{subtext}</span>
    </section>
  )
}