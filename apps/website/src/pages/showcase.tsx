import {
  Attachment,
  AttachmentList,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardMedia,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  type DateRange,
  Separator,
  Field,
  FieldItem,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Input,
  Message,
  MessageText,
  Progress,
  PromptInput,
  Rating,
  StatusTag,
  type StatusTagStatus,
  Switch,
  Tag,
  Textarea,
} from "@brifl/react";
import { CheckIcon, DeviceMobileIcon } from "@phosphor-icons/react";
import { type ComponentProps, type CSSProperties, use, useEffect, useRef, useState } from "react";

import { Face, type Mood } from "../layout/face";
import { PlayingContext, useAutoplay, useInView } from "../lib/autoplay";

/**
 * Real components, arranged as the screens of an app for creative briefs. They play by themselves until people use them.
 * Every tile keeps its size while it plays, so nothing on the page moves.
 */
export function Showcase({ paused }: { paused: boolean }) {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section);
  return (
    <PlayingContext value={inView && !paused}>
      <section
        ref={section}
        aria-labelledby="showcase"
        data-paused={paused || undefined}
        className="grid grid-flow-dense gap-3 font-brifl text-foreground data-paused:**:[animation-play-state:paused]! sm:gap-4 md:auto-rows-[17rem] md:grid-cols-2 xl:grid-cols-4"
      >
        <h2 id="showcase" className="sr-only">
          Components in use
        </h2>
        <Assistant />
        <FriendlyFace />
        <NewBrief />
        <Files />
        <Responses />
        <Schedule />
        <Team />
        <Brief />
      </section>
    </PlayingContext>
  );
}

/** The order in which the tiles pop in. The styles are in `styles.css`. */
function Tile({ order, className = "", ...props }: ComponentProps<"div"> & { order: number }) {
  return (
    <div
      {...props}
      data-scroll="tile"
      style={{ animationDelay: `${order * 70}ms` }}
      className={`animate-pop-in min-w-0 *:h-full ${className}`}
    />
  );
}

const exchanges = [
  ["When can we launch?", "In the second week of March, if the design is approved by 20 January."],
  ["Who still has to approve it?", "Only Franz. Clara and Yasmin approved it this morning."],
  ["Is the budget all right?", "Yes. 62% is spent, and the illustrations are already paid."],
] as const;

interface Chat {
  question: string;
  messages: { id: number; from: "user" | "assistant"; text: string; writing?: boolean }[];
}

/** The chat after `time` steps: a question is typed and sent, and the answer arrives word by word. */
function getChat(time: number): Chat {
  const question = (index: number) => exchanges[index % exchanges.length]![0];
  const words = (index: number) => exchanges[index % exchanges.length]![1].split(" ");
  const before = (index: number): Chat["messages"] =>
    index < 0
      ? []
      : [
          { id: index * 2, from: "user", text: question(index) },
          { id: index * 2 + 1, from: "assistant", text: words(index).join(" ") },
        ];

  let left = time;
  for (let index = 2; ; index++) {
    const typed = question(index).length;
    const sent = 40 + typed + 8;
    const answered = sent + 16 + words(index).length * 3;
    if (left >= answered + 30) {
      left -= answered + 30;
      continue;
    }
    if (left < sent) {
      return { question: question(index).slice(0, Math.max(0, left - 40)), messages: [...before(index - 2), ...before(index - 1)] };
    }
    const count = Math.max(0, Math.floor((left - sent - 16) / 3));
    return {
      question: "",
      messages: [
        ...before(index - 1),
        { id: index * 2, from: "user", text: question(index) },
        {
          id: index * 2 + 1,
          from: "assistant",
          text: words(index).slice(0, count).join(" "),
          writing: count < words(index).length,
        },
      ],
    };
  }
}

function Assistant() {
  const time = useRef(0);
  const [{ question, messages }, setChat] = useState(() => getChat(0));
  const autoplay = useAutoplay(
    55,
    () => setChat(getChat(++time.current)),
    () =>
      setChat((chat) => {
        const last = chat.messages.at(-1)!;
        const answer = exchanges.find(([asked]) => asked === chat.messages.at(-2)!.text)![1];
        return { question: "", messages: [...chat.messages.slice(0, -1), { ...last, text: answer, writing: false }] };
      }),
  );

  function send(text: string) {
    const id = messages.at(-1)!.id + 1;
    setChat({
      question: "",
      messages: [...messages.slice(-2), { id, from: "user", text }, { id: id + 1, from: "assistant", text: "", writing: true }],
    });
    setTimeout(() => {
      const answer = "I am only a demo, so I can't answer that. But you just used three real components.";
      setChat((chat) => ({
        ...chat,
        messages: chat.messages.map((message) => (message.id === id + 1 ? { ...message, text: answer, writing: false } : message)),
      }));
    }, 1200);
  }

  return (
    <Tile order={0} className="h-120 md:row-span-2 md:h-auto" {...autoplay}>
      <Card>
        <CardContent className="min-h-0 gap-5 p-5">
          <CardTitle>Ask about this brief</CardTitle>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-5 overflow-hidden mask-[linear-gradient(transparent,black_2rem)]">
            {messages.map(({ id, from, text, writing }) => (
              // Not `streaming`, because that tells screen readers about every answer that the demo plays.
              <Message key={id} from={from} data-streaming={writing} className="animate-rise-in shrink-0">
                <MessageText>{text && <p>{text}</p>}</MessageText>
              </Message>
            ))}
          </div>
          <PromptInput
            aria-label="Question about the brief"
            placeholder="Ask a question"
            value={question}
            onValueChange={(text) => setChat((chat) => ({ ...chat, question: text }))}
            onSend={send}
          />
        </CardContent>
      </Card>
    </Tile>
  );
}

const moods: Mood[] = [5, 3, 4, 1, 5, 2];

function FriendlyFace() {
  const step = useRef(0);
  const [mood, setMood] = useState<Mood>(5);
  const autoplay = useAutoplay(1900, () => setMood(moods[++step.current % moods.length]!));
  return (
    <Tile order={1} className="h-68 md:h-auto" {...autoplay}>
      <Card>
        <CardMedia className="h-auto flex-1 bg-brifl-secondary-10 text-brifl-ink">
          <Face mood={mood} className="h-32! w-auto!" />
        </CardMedia>
        <CardContent className="flex-none flex-row items-center justify-between gap-3 px-5 py-4">
          <CardTitle id="mood">Cheer it up</CardTitle>
          <Rating aria-labelledby="mood" value={mood} onValueChange={(value) => setMood(value as Mood)} />
        </CardContent>
      </Card>
    </Tile>
  );
}

const stages: { status: StatusTagStatus; label: string; progress: number; comments: number }[] = [
  { status: "processing", label: "In review", progress: 64, comments: 12 },
  { status: "processing", label: "In review", progress: 78, comments: 13 },
  { status: "waiting", label: "Waiting for Franz", progress: 92, comments: 15 },
  { status: "success", label: "Approved", progress: 100, comments: 16 },
  { status: "success", label: "Approved", progress: 100, comments: 16 },
  { status: "processing", label: "In progress", progress: 20, comments: 4 },
  { status: "processing", label: "In progress", progress: 46, comments: 9 },
];
const editors = ["Yasmin Quinn", "Bo Nilsson", "Petra Olsen", "Clara Schmidt"];
const confetti = ["bg-white", "bg-brifl-secondary-10", "bg-brifl-secondary-9", "bg-brifl-secondary-2"];

function Brief() {
  const [step, setStep] = useState(0);
  const autoplay = useAutoplay(2300, () => setStep(step + 1));
  const { status, label, progress, comments } = stages[step % stages.length]!;
  const done = status === "success";
  return (
    <Tile order={7} className="md:col-span-2" {...autoplay}>
      <Card className="sm:flex-row">
        <CardMedia className="relative h-28 bg-brifl-secondary-6 text-brifl-ink sm:h-auto sm:w-2/5 [&>svg]:size-16">
          {done ? <CheckIcon weight="bold" className="animate-pop-in" /> : <DeviceMobileIcon />}
          {done &&
            Array.from({ length: 16 }, (_, index) => (
              <span
                key={index}
                aria-hidden
                style={{ "--angle": `${index * 22.5}deg`, "--distance": `${5 + (index % 3) * 1.5}rem` } as CSSProperties}
                className={`animate-burst absolute size-2.5 rounded-full opacity-0 ${confetti[index % confetti.length]}`}
              />
            ))}
        </CardMedia>
        <CardContent className="min-w-0 justify-between gap-4 p-5">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
              <CardTitle>Mobile App Design</CardTitle>
              <StatusTag status={status}>{label}</StatusTag>
            </div>
            <CardDescription>A booking app for small studios, for iOS and Android.</CardDescription>
          </div>
          <Progress aria-label="Mobile App Design" value={progress} status={done ? "success" : "progress"} />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Button size="sm">Open</Button>
              <Button size="sm" variant="secondary">
                Comments
              </Button>
              <span key={comments} className="animate-pop-in flex">
                <Badge variant="important" count={comments} aria-label={`${comments} unread comments`} role="img" />
              </span>
            </div>
            <AvatarGroup aria-label="Editors" size="sm" className="*:ring-card">
              {editors.map((name) => (
                <Avatar key={name} size="sm" name={name} />
              ))}
            </AvatarGroup>
          </div>
        </CardContent>
      </Card>
    </Tile>
  );
}

const files = [
  { name: "Brandbook.pdf", detail: "PDF, 2.4 MB" },
  { name: "Moodboard.png", detail: "PNG, 8.1 MB" },
  { name: "Sketches.zip", detail: "ZIP, 34 MB" },
  { name: "Interviews.docx", detail: "Word, 310 KB" },
  { name: "Icons.svg", detail: "SVG, 46 KB" },
];

/** How many steps one upload takes, and how long it stays at the top before the next one. */
const upload = { steps: 20, rest: 10 };

function Files() {
  const [time, setTime] = useState(13);
  const autoplay = useAutoplay(140, () => setTime(time + 1));
  const round = Math.floor(time / (upload.steps + upload.rest));
  const percent = Math.round(((time % (upload.steps + upload.rest)) / upload.steps) * 100);
  return (
    <Tile order={3} className="max-md:hidden" {...autoplay}>
      <Card>
        <CardContent className="gap-5 p-5">
          <CardTitle>Files</CardTitle>
          <AttachmentList>
            {[2, 1, 0].map((place) => {
              const index = round + place;
              const { name, detail } = files[index % files.length]!;
              const uploading = place === 2 && percent < 100;
              return (
                <Attachment
                  key={index}
                  className="animate-rise-in w-full"
                  name={name}
                  detail={uploading ? `Uploading, ${percent}%` : detail}
                  status={uploading ? "uploading" : "ready"}
                />
              );
            })}
          </AttachmentList>
        </CardContent>
      </Card>
    </Tile>
  );
}

const firstResponses = { total: 390, days: [22, 35, 28, 52, 44, 68, 61, 80] };

function addResponses({ total, days }: typeof firstResponses, count: number) {
  const today = days.at(-1)! + count * 4;
  return { total: total + count, days: today > 95 ? [...days.slice(1), 16] : [...days.slice(0, -1), today] };
}

function Responses() {
  const [open, setOpen] = useState(true);
  const [uploads, setUploads] = useState(false);
  const [{ total, days }, setResponses] = useState(firstResponses);
  const playing = use(PlayingContext);
  const autoplay = useAutoplay(4200, () => setUploads(!uploads));

  // Responses also come in while people use the switches, until they close the form.
  useEffect(() => {
    if (!playing || !open) return;
    const timer = setInterval(() => setResponses((responses) => addResponses(responses, 1 + (responses.total % 3))), 1100);
    return () => clearInterval(timer);
  }, [playing, open]);

  return (
    <Tile order={4} className="max-md:hidden" {...autoplay}>
      <Card>
        <CardMedia className="h-32 items-end justify-between gap-4 bg-brifl-secondary-5 px-5 text-brifl-ink">
          <p className="self-center">
            <span className="block text-4xl leading-tight font-semibold tracking-tight tabular-nums">{total}</span>
            responses
          </p>
          <div aria-hidden className="flex h-24 items-end gap-1.5">
            {days.map((count, index) => (
              <span
                key={index}
                style={{ height: `${count}%` }}
                className="w-2 rounded-t-sm bg-brifl-ink transition-[height] duration-500 ease-spring motion-reduce:transition-none"
              />
            ))}
          </div>
        </CardMedia>
        <CardContent className="justify-center gap-4 p-5">
          <Field>
            <FieldLabel>
              <Switch checked={open} onCheckedChange={setOpen} /> Accept responses
            </FieldLabel>
          </Field>
          <Field>
            <FieldLabel>
              <Switch checked={uploads} onCheckedChange={setUploads} /> Allow file uploads
            </FieldLabel>
          </Field>
        </CardContent>
      </Card>
    </Tile>
  );
}

const march = (day: number) => new Date(2027, 2, day);
const ranges: DateRange[] = [
  { from: march(8), to: march(12) },
  { from: march(8), to: march(17) },
  { from: march(8), to: march(25) },
  { from: march(15), to: march(25) },
  { from: march(15), to: march(19) },
  { from: march(8), to: march(19) },
];
const dayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long" });

function Schedule() {
  const step = useRef(0);
  const [range, setRange] = useState(ranges[0]!);
  const autoplay = useAutoplay(1700, () => setRange(ranges[++step.current % ranges.length]!));
  const { from, to } = range;
  const days = to && Math.round((to.getTime() - from.getTime()) / 86_400_000) + 1;
  return (
    <Tile order={5} className="md:row-span-2" {...autoplay}>
      <Card>
        <CardContent className="gap-4 p-5">
          <CardTitle>Launch dates</CardTitle>
          <Calendar mode="range" value={range} onValueChange={setRange} weekStartsOn={1} className="w-full text-center" />
          <Separator className="mt-auto" />
          <dl className="grid grid-cols-[1fr_auto] gap-y-3 [&_dd]:justify-self-end">
            <dt className="text-muted-foreground">Kick-off</dt>
            <dd>{dayFormat.format(from)}</dd>
            <dt className="text-muted-foreground">Launch</dt>
            <dd>{to ? dayFormat.format(to) : "Not yet chosen"}</dd>
            <dt className="text-muted-foreground">Time to work</dt>
            <dd>{days ? <Tag color="brand">{days === 1 ? "1 day" : `${days} days`}</Tag> : "0 days"}</dd>
          </dl>
          <Field>
            <FieldLabel>
              <Switch defaultChecked /> Remind the team
            </FieldLabel>
          </Field>
        </CardContent>
      </Card>
    </Tile>
  );
}

const people = [
  { name: "Clara Schmidt", role: "Owner" },
  { name: "Franz Abbott", role: "Editor" },
  { name: "Yasmin Quinn", role: "Viewer" },
];
/** Who is online, one step after the other. */
const online = [[0], [0, 1], [0, 1, 2], [1, 2], [1], [0, 1]];

function Team() {
  const [step, setStep] = useState(0);
  const autoplay = useAutoplay(1500, () => setStep(step + 1));
  const present = online[step % online.length]!;
  return (
    <Tile order={6} className="max-md:hidden" {...autoplay}>
      <Card>
        <CardContent className="gap-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <CardTitle>Team</CardTitle>
            <span className="text-muted-foreground tabular-nums">{present.length} online</span>
          </div>
          <ul className="flex flex-1 flex-col justify-around gap-2">
            {people.map(({ name, role }, index) => (
              <li key={name} className="flex items-center gap-3">
                <Avatar name={name} status={present.includes(index) ? "online" : undefined} />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <Tag color={role === "Owner" ? "brand" : "gray"}>{role}</Tag>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </Tile>
  );
}

const drafts = [
  { name: "Spring posters", goal: "Ten posters that make people look up from their phones." },
  { name: "Podcast cover", goal: "One picture that still works when it is very small." },
];
const emptyForm = { name: "", goal: "", parts: ["guide"], saving: false };

/** The form after `time` steps: someone fills it in and sends it. */
function getForm(time: number): typeof emptyForm {
  const rounds = drafts.map(({ name, goal }) => 20 + name.length + 8 + goal.length + 50);
  let left = time % rounds.reduce((sum, steps) => sum + steps);
  let index = 0;
  while (left >= rounds[index]!) left -= rounds[index++]!;
  const { name, goal } = drafts[index]!;
  const goalStart = 20 + name.length + 8;
  const end = goalStart + goal.length;
  return {
    name: name.slice(0, Math.max(0, left - 20)),
    goal: goal.slice(0, Math.max(0, left - goalStart)),
    parts: left > end + 10 ? ["guide", "source"] : ["guide"],
    saving: left > end + 22,
  };
}

function NewBrief() {
  const time = useRef(0);
  const [form, setForm] = useState(emptyForm);
  const autoplay = useAutoplay(
    70,
    () => setForm(getForm(++time.current)),
    () => setForm({ ...form, saving: false }),
  );

  function save() {
    setForm((current) => ({ ...current, saving: true }));
    setTimeout(() => setForm(emptyForm), 1500);
  }

  return (
    <Tile order={2} className="max-md:hidden md:col-span-2" {...autoplay}>
      <Card>
        <CardContent className="grid grid-cols-[1fr_auto] gap-x-8 gap-y-4 p-5">
          <CardTitle className="col-span-full">New brief</CardTitle>
          <div className="flex min-w-0 flex-col gap-3">
            <Field>
              <FieldLabel>Name</FieldLabel>
              <Input
                placeholder="Creative campaign"
                value={form.name}
                onValueChange={(name) => setForm({ ...form, name })}
              />
            </Field>
            <Field className="flex-1">
              <FieldLabel>Goal</FieldLabel>
              <Textarea
                className="min-h-16 flex-1 resize-none"
                placeholder="What should it achieve?"
                value={form.goal}
                onValueChange={(goal) => setForm({ ...form, goal })}
              />
            </Field>
          </div>
          <div className="flex flex-col justify-between gap-4">
            <Field name="deliverables">
              <Fieldset
                render={<CheckboxGroup value={form.parts} onValueChange={(parts) => setForm({ ...form, parts })} />}
              >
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
            <Button loading={form.saving} onClick={save}>
              Create Brief
            </Button>
          </div>
        </CardContent>
      </Card>
    </Tile>
  );
}
