import { ButtonText, Caption, Heading, Label, LeadText, Overline, Paragraph, Subheading, Subtitle, Title } from "./index";

function App() {
  return (
    <main className="flex h-screen flex-col items-center justify-center gap-2">
      <Heading size="3xl">This is the Heading tag</Heading>
      <Title as="h2">This is the Title tag</Title>
      <Subheading size="xl" as="h3">This is the Subheading tag</Subheading>
      <Subtitle as="h4">This is the Subtitle tag</Subtitle>
      <Paragraph>This is the Paragraph tag</Paragraph>
      <Label size="md" htmlFor="demo-input">This is the Label tag</Label>
      <input id="demo-input" className="rounded border px-2" />
      <Caption>This is the Caption tag</Caption>
      <Overline>This is the Overline tag</Overline>
      <LeadText>This is the LeadText tag</LeadText>
      <button type="button" className="rounded bg-black px-3 py-1 text-white">
        <ButtonText>This is the ButtonText tag</ButtonText>
      </button>
    </main>
  );
}

export default App;
