import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardMedia,
  CardTitle,
  CharacterCount,
  Checkbox,
  CheckboxGroup,
  Divider,
  Field,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupIconButton,
  InputGroupInput,
  PasswordInput,
  Radio,
  RadioGroup,
  StatusTag,
  Switch,
  Tag,
  Textarea,
  Tooltip,
} from "@brifl/react";
import { CheckIcon, CopyIcon, DeviceMobileIcon, LinkSimpleIcon } from "@phosphor-icons/react";
import { type ReactNode, useState } from "react";

import { useCopy } from "../lib/copy";

/** Real components, arranged as the screens of an app for creative briefs. */
export function Showcase() {
  return (
    <section
      aria-labelledby="showcase"
      className="canvas grid items-start gap-4 rounded-2xl border border-line bg-panel p-4 md:grid-cols-2 md:gap-6 md:p-6 xl:grid-cols-3 dark:bg-[#f7f7f8]"
    >
      <h2 id="showcase" className="sr-only">
        Components in use
      </h2>
      <div className="flex min-w-0 flex-col gap-4 md:gap-6">
        <NewBrief />
        <Team />
      </div>
      <div className="flex min-w-0 flex-col gap-4 md:gap-6">
        <Brief />
        <Share />
        <Topics />
      </div>
      <div className="flex min-w-0 flex-col gap-4 max-xl:col-span-full max-xl:grid max-xl:items-start md:gap-6 md:max-xl:grid-cols-2">
        <SignIn />
        <Settings />
      </div>
    </section>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card>
      <CardContent className="gap-5 p-5">
        <CardTitle>{title}</CardTitle>
        {children}
      </CardContent>
    </Card>
  );
}

function NewBrief() {
  const [goal, setGoal] = useState("");
  const [saving, setSaving] = useState(false);

  function save() {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  }

  return (
    <Panel title="New brief">
      <Field>
        <FieldLabel>Name</FieldLabel>
        <Input placeholder="Creative campaign" />
      </Field>
      <Field>
        <FieldLabel>Goal</FieldLabel>
        <Textarea
          className="min-h-28"
          placeholder="What should it achieve?"
          maxLength={240}
          value={goal}
          onValueChange={setGoal}
        />
        <CharacterCount value={goal} max={240} className="self-end" />
      </Field>
      <Field name="deliverables">
        <Fieldset render={<CheckboxGroup defaultValue={["guide"]} />}>
          <FieldsetLegend>Deliverables</FieldsetLegend>
          <FieldItem>
            <FieldLabel>
              <Checkbox value="guide" /> Brandbook guide
            </FieldLabel>
          </FieldItem>
          <FieldItem>
            <FieldLabel>
              <Checkbox value="source" /> Source files
            </FieldLabel>
          </FieldItem>
        </Fieldset>
      </Field>
      <div className="flex gap-3">
        <Button loading={saving} onClick={save}>
          Create Brief
        </Button>
        <Button variant="text">Cancel</Button>
      </div>
    </Panel>
  );
}

const people = [
  { name: "Clara Schmidt", role: "Owner", status: "online" },
  { name: "Franz Abbott", role: "Editor", status: undefined },
  { name: "Yasmin Quinn", role: "Viewer", status: undefined },
] as const;

function Team() {
  return (
    <Panel title="Team">
      <ul className="flex flex-col gap-4">
        {people.map(({ name, role, status }) => (
          <li key={name} className="flex items-center gap-3">
            <Avatar name={name} status={status} />
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <Tag color={role === "Owner" ? "brand" : "gray"}>{role}</Tag>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function Brief() {
  return (
    <Card>
      <CardMedia className="h-24 bg-brifl-secondary-10">
        <DeviceMobileIcon />
      </CardMedia>
      <CardContent className="gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <CardTitle>Mobile App Design</CardTitle>
          <StatusTag status="processing">In review</StatusTag>
        </div>
        <CardDescription>A booking app for small studios, for iOS and Android.</CardDescription>
        <AvatarGroup aria-label="Editors" size="sm" max={3}>
          <Avatar size="sm" name="Yasmin Quinn" />
          <Avatar size="sm" name="Bo Nilsson" />
          <Avatar size="sm" name="Petra Olsen" />
          <Avatar size="sm" name="Clara Schmidt" />
        </AvatarGroup>
      </CardContent>
      <CardFooter className="px-5 pb-5">
        <Button size="sm">Open</Button>
        <Button size="sm" variant="secondary">
          Comments
        </Button>
        <Badge variant="important" count={12} aria-label="12 unread comments" role="img" />
      </CardFooter>
    </Card>
  );
}

const link = "brifl.example/b/mobile-app";

function Share() {
  const [copied, copy] = useCopy();
  return (
    <Panel title="Share">
      <Field>
        <RadioGroup aria-label="Who can see it" defaultValue="link">
          <FieldItem>
            <FieldLabel>
              <Radio value="team" /> My team
            </FieldLabel>
          </FieldItem>
          <FieldItem>
            <FieldLabel>
              <Radio value="link" /> Anyone with the link
            </FieldLabel>
          </FieldItem>
        </RadioGroup>
      </Field>
      <InputGroup>
        <InputGroupAddon>
          <LinkSimpleIcon />
        </InputGroupAddon>
        <InputGroupInput readOnly aria-label="Link" value={link} />
        <Tooltip variant="dark" content={copied ? "Copied" : "Copy link"}>
          <InputGroupIconButton aria-label={copied ? "Copied" : "Copy link"} onClick={() => copy(link)}>
            {copied ? <CheckIcon /> : <CopyIcon />}
          </InputGroupIconButton>
        </Tooltip>
      </InputGroup>
    </Panel>
  );
}

const allTopics = ["Branding", "Mobile", "Illustration"];

function Topics() {
  const [topics, setTopics] = useState(allTopics);
  return (
    <Panel title="Topics">
      <div className="flex min-h-9 flex-wrap items-center gap-2">
        {topics.map((topic) => (
          <Tag key={topic} onRemove={() => setTopics(topics.filter((other) => other !== topic))}>
            {topic}
          </Tag>
        ))}
        {topics.length < allTopics.length && (
          <Button size="sm" variant="text" onClick={() => setTopics(allTopics)}>
            Reset
          </Button>
        )}
      </div>
    </Panel>
  );
}

function SignIn() {
  return (
    <Panel title="Welcome back">
      <Field>
        <FieldLabel>E-mail address</FieldLabel>
        <Input type="email" autoComplete="off" placeholder="clara@example.com" />
      </Field>
      <Field>
        <FieldLabel>Password</FieldLabel>
        <PasswordInput autoComplete="off" />
      </Field>
      <Button>Sign in</Button>
      <Divider label="or" />
      <Button variant="secondary">Use single sign-on</Button>
    </Panel>
  );
}

function Settings() {
  return (
    <Panel title="Responses">
      <Field>
        <FieldLabel>
          <Switch defaultChecked /> Accept responses
        </FieldLabel>
      </Field>
      <Field>
        <FieldLabel>
          <Switch defaultChecked /> Allow file uploads
        </FieldLabel>
      </Field>
      <Field>
        <FieldLabel>
          <Switch /> Require every answer
        </FieldLabel>
      </Field>
      <Divider />
      <div className="flex flex-wrap gap-2">
        <StatusTag status="success">Approved</StatusTag>
        <StatusTag status="waiting">Waiting</StatusTag>
        <StatusTag status="error">Rejected</StatusTag>
      </div>
    </Panel>
  );
}
