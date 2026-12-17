import { useState, type Dispatch, type SetStateAction } from "react";
import { Navigate, Outlet, useNavigate, useOutletContext } from "react-router";
import { Button, Card, Illustration, Layout, Note } from "../components/UI";
import {
  areas,
  existingDamage,
  photoContent,
  previousScreen,
  routes,
  vehicle,
  type Area,
  type Photo,
  type Scenario,
  type Screen,
} from "../flow";
import Photos, { PhotoPair, SinglePhoto } from "./Photos";

type Draft = {
  area: Area;
  photos: Record<Photo, boolean>;
  submission: "draft" | "failed" | "accepted";
  returned: boolean;
};
type DraftContext = [Draft, Dispatch<SetStateAction<Draft>>];

function DraftProvider({ scenario }: { scenario: Scenario }) {
  const seeded = scenario === "pp02";
  const draft = useState<Draft>({
    area: "Pravá strana",
    photos: { detail: seeded, overall: seeded },
    submission: "draft",
    returned: false,
  });
  return <Outlet context={draft} />;
}

function StatusCard({ state }: { state: "accepted" | "done" | "error" }) {
  const done = state === "done";
  const error = state === "error";
  return (
    <Card
      className={`flex flex-col rounded-[20px] ${error ? "min-h-[340px] px-[22px] pt-8 pb-[18px]" : "min-h-[348px] px-[21px] pt-11 pb-[22px]"} md:px-10 lg:px-12`}
    >
      <Illustration name={error ? "error" : "success"} className="mx-auto" />
      <div className={`mt-6 ${error ? "px-1" : done ? "px-2" : "px-3"}`}>
        <h2
          className={`font-strong font-bold ${error ? "mt-2 text-[20px] leading-[29px]" : "text-[24px] leading-[36px]"}`}
        >
          {error ? "Hlásenie sa neodoslalo" : done ? "Hotovo." : "Ďakujeme!"}
        </h2>
        <p className="mt-5 text-sm leading-5 text-muted">
          {error
            ? "Skontrolujte pripojenie a skúste to znova. Údaje a fotografie zostali uložené lokálne."
            : done
              ? `Prenájom vozidla ${vehicle.model} je ukončený.`
              : "Vaše hlásenie s fotografiami bolo prijaté. Môžete dokončiť odovzdanie vozidla."}
        </p>
      </div>
      <div className="mt-auto pt-5">
        {done ? (
          <div className="rounded-[13px] bg-mint px-5 py-2.5">
            <p className="font-semi text-sm font-semibold">{vehicle.plate}</p>
            <p className="text-[12px] leading-[17px] text-success">Odovzdané • potvrdené</p>
          </div>
        ) : (
          <p
            className={`rounded-xl font-semi text-[12px] font-semibold ${error ? "bg-saved px-[18px] py-3.5" : "mx-4 bg-mint px-[27px] py-2 text-success"}`}
          >
            {error ? "✓ Údaje sa nestratili" : "✓ Hlásenie prijaté"}
          </p>
        )}
      </div>
    </Card>
  );
}

const support = [
  "Overte mobilné dáta alebo Wi-Fi.",
  "Hlásenie zostáva uložené v zariadení.",
  "Po obnovení siete skúste odoslanie znova.",
  "Pri ďalšom probléme kontaktujte podporu služby.",
];

function Flow({ scenario, screen }: { scenario: Scenario; screen: Screen }) {
  const navigate = useNavigate();
  const [draft, setDraft] = useOutletContext<DraftContext>();
  const paths = routes[scenario];
  const go = (next: Screen, replace = false) => {
    const path = paths[next];
    if (path) void navigate(path, { replace });
  };
  const backScreen = previousScreen(screen, scenario);
  const back = backScreen ? () => go(backScreen, true) : undefined;
  const add = (photo: Photo) =>
    setDraft((state) => ({ ...state, photos: { ...state.photos, [photo]: true } }));
  const complete = () => {
    setDraft((state) => ({ ...state, returned: true }));
    go("done", true);
  };
  const submit = (retry: boolean) => {
    const failed = scenario === "pp02" && !retry;
    setDraft((state) => ({ ...state, submission: failed ? "failed" : "accepted" }));
    go(failed ? "error" : "accepted", !failed);
  };
  const hasPhotos = draft.photos.detail && draft.photos.overall;
  const first = paths.start ?? paths.review!;

  // Refreshing a later URL cannot fabricate a completed rental or a report.
  if (screen === "done" && !draft.returned) return <Navigate to={first} replace />;
  if (screen === "accepted" && draft.submission !== "accepted")
    return <Navigate to={first} replace />;
  if (
    (screen === "error" || screen === "support") &&
    (scenario !== "pp02" || draft.submission === "draft")
  )
    return <Navigate to={first} replace />;
  if (screen === "review" && !hasPhotos)
    return (
      <Navigate to={draft.photos.detail && paths.overall ? paths.overall : paths.area!} replace />
    );
  if (screen === "overall" && !draft.photos.detail) return <Navigate to={paths.detail!} replace />;

  switch (screen) {
    case "start":
      return (
        <Layout
          step={1}
          eyebrow="KROK 1 Z 4 · ZAČIATOK"
          title="Odovzdanie vozidla"
          intro="Najprv skontrolujeme stav vozidla a evidované poškodenia."
          footerClass="md:hidden"
          actions={<Button onClick={() => go("damage")}>Začať kontrolu</Button>}
        >
          <div className="grid gap-5 md:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)] md:items-stretch md:gap-6">
            <Card className="min-h-[265px] rounded-[22px] px-[21px] py-[19px] md:p-6">
              <p className="font-strong text-[11px] leading-4 font-bold text-brand">
                AKTUÁLNY PRENÁJOM
              </p>
              <div className="mt-[18px] grid h-[102px] place-items-center rounded-[14px] bg-mint md:h-[144px]">
                <Illustration name="rental" />
              </div>
              <div className={`mt-[17px] ${scenario === "a" ? "text-center" : ""}`}>
                <h2 className="font-strong text-[21px] leading-[30px] font-bold md:text-2xl">
                  {vehicle.model}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[19px] whitespace-pre-wrap text-muted md:text-sm">{`${vehicle.plate}  ·  Osobné vozidlo`}</p>
              </div>
            </Card>
            <aside className="flex flex-col gap-5 md:rounded-[22px] md:border md:border-line md:bg-white md:p-6">
              <Note title="Čo bude nasledovať">Kontrola → fotografie → potvrdenie</Note>
              <div className="hidden md:mt-auto md:block">
                <Button onClick={() => go("damage")}>Začať kontrolu</Button>
              </div>
            </aside>
          </div>
        </Layout>
      );
    case "damage":
      return (
        <Layout
          step={1}
          eyebrow="KROK 1 Z 4 · KONTROLA"
          title="Evidované poškodenia"
          back={back}
          intro="Porovnajte skutočný stav auta s tým, čo už bolo nahlásené."
          footerClass="max-md:-mb-2.5"
          actions={
            <>
              <Button onClick={() => go("area")}>Nahlásiť nové poškodenie</Button>
              <Button variant="neutral" onClick={complete}>
                Žiadne nové poškodenie
              </Button>
            </>
          }
        >
          <div className="grid gap-10 md:gap-6">
            <ul className="grid gap-4 md:grid-cols-2">
              {existingDamage.map(({ symbol, title, area }) => (
                <li key={title}>
                  <Card className="grid min-h-[116px] grid-cols-[78px_minmax(0,1fr)] items-start gap-[18px] rounded-2xl p-[13px]">
                    <div
                      aria-hidden="true"
                      className={`flex h-[88px] items-center rounded-[10px] bg-preview text-brand ${symbol === "◡" ? "pl-6 pb-1 text-[23px] font-normal [font-family:'Noto_Sans_Math:Regular','Noto_Sans_Symbols2:Regular',sans-serif]" : "pb-2 pl-3.5 font-strong text-[18px] font-bold"}`}
                    >
                      {symbol}
                    </div>
                    <div className="pt-1">
                      <h2 className="font-semi text-[15px] leading-[22px] font-semibold">
                        {title}
                      </h2>
                      <p className="mt-[7px] text-[13px] leading-[19px] text-muted">{area}</p>
                      <p className="mt-3 font-semi text-[11px] leading-4 font-semibold text-success">
                        UŽ EVIDOVANÉ
                      </p>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
            <Note title="Našli ste iné poškodenie?">Označte ho a pridajte fotografie.</Note>
          </div>
        </Layout>
      );
    case "area":
      return (
        <Layout
          step={2}
          eyebrow="KROK 2 Z 4 · OZNAČENIE"
          title="Nové poškodenie"
          back={back}
          intro="Vyberte časť vozidla, na ktorej sa nachádza poškodenie."
          footerClass="max-md:mb-[35px]"
          actions={
            <Button onClick={() => go(scenario === "b" ? "pair" : "detail")}>Pokračovať</Button>
          }
        >
          <div className="grid gap-[22px] md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center lg:gap-8">
            <Card className="min-h-[234px] p-[19px]">
              <div className="grid h-[155px] place-items-center rounded-[14px] bg-mint">
                <Illustration className="mt-2" name="area" />
              </div>
              <p
                aria-live="polite"
                className="mt-4 px-1 font-semi text-[13px] leading-[19px] font-semibold text-brand"
              >
                Vybraná oblasť: {draft.area.toLocaleLowerCase("sk")}
              </p>
            </Card>
            <fieldset
              aria-label="Časť vozidla"
              className="grid min-w-0 grid-cols-2 gap-x-3.5 gap-y-[11px]"
            >
              {areas.map((area) => (
                <label key={area} className="relative min-w-0">
                  <input
                    className="peer sr-only"
                    name="oblast"
                    value={area}
                    type="radio"
                    checked={area === draft.area}
                    onChange={() => setDraft((state) => ({ ...state, area }))}
                  />
                  <span className="flex min-h-[62px] cursor-pointer items-start gap-1 rounded-xl border border-line bg-white px-3.5 py-4 font-semi text-sm leading-5 font-semibold peer-checked:border-brand peer-checked:bg-mint peer-checked:text-brand-deep peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand hover:border-brand">
                    <span>
                      {area}
                      {area === draft.area && <span aria-hidden="true"> ✓</span>}
                    </span>
                  </span>
                </label>
              ))}
            </fieldset>
          </div>
        </Layout>
      );
    case "detail":
    case "overall": {
      const added = draft.photos[screen];
      const copy = photoContent[screen];
      return (
        <Layout
          step={3}
          eyebrow={`KROK 3 Z 4 · ${copy.step}`}
          title={copy.title}
          back={back}
          intro={added ? copy.added : copy.prompt}
          bodyClass="mt-[31px]"
          actions={
            <Button
              onClick={() => (added ? go(screen === "detail" ? "overall" : "review") : add(screen))}
            >
              {added ? copy.next : copy.upload}
            </Button>
          }
        >
          <SinglePhoto photo={screen} added={added} />
        </Layout>
      );
    }
    case "pair":
      return (
        <Layout
          step={3}
          eyebrow="KROK 3 Z 4 · FOTOGRAFIE"
          title="Fotografie poškodenia"
          back={back}
          intro={
            hasPhotos
              ? "Dve fotografie ste pridali na jednej obrazovke."
              : "Pridajte detail aj celkový pohľad na jednej obrazovke."
          }
          actions={
            <Button
              onClick={() =>
                hasPhotos
                  ? go("review")
                  : setDraft((state) => ({ ...state, photos: { detail: true, overall: true } }))
              }
            >
              {hasPhotos ? "Pokračovať na kontrolu" : "Pridať obe fotografie"}
            </Button>
          }
        >
          <Photos photos={draft.photos} add={add} />
        </Layout>
      );
    case "review":
      return (
        <Layout
          step={4}
          eyebrow="KROK 4 Z 4 · REKAPITULÁCIA"
          title="Kontrola hlásenia"
          back={back}
          intro="Pred odoslaním skontrolujte správnosť údajov a fotografií."
          footerClass="max-md:mb-[33px] md:max-w-[480px] md:grid-cols-2 md:gap-3"
          actions={
            <>
              <Button variant="outline" onClick={() => go("area")}>
                Upraviť údaje a fotografie
              </Button>
              <Button onClick={() => submit(false)}>Odoslať hlásenie</Button>
            </>
          }
        >
          <Card className="min-h-[350px] px-[17px] pt-[17px] pb-7 md:min-h-0 md:p-6">
            <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
              <div>
                <p className="font-strong text-[11px] leading-4 font-bold text-brand">
                  NOVÉ POŠKODENIE
                </p>
                <h2 className="mt-2 font-semi text-[17px] leading-[25px] font-semibold">
                  {draft.area} vozidla
                </h2>
              </div>
              <div className="mt-[23px] md:mt-0">
                <h2 className="mb-[10px] font-strong text-[11px] leading-4 font-bold text-brand">
                  FOTODOKUMENTÁCIA
                </h2>
                <PhotoPair mode="review" />
              </div>
            </div>
            <p className="mt-[49px] font-mid text-[12px] leading-[17px] font-medium text-success md:mt-6 md:text-sm">
              Dve fotografie • pripravené na odoslanie
            </p>
          </Card>
        </Layout>
      );
    case "accepted":
      return (
        <Layout
          eyebrow="ÚSPECH · DOKUMENTÁCIA"
          title="Hlásenie prijaté"
          intro="Hlásenie o poškodení bolo úspešne prijaté."
          bodyClass="mt-[39px]"
          actions={<Button onClick={complete}>Dokončiť odovzdanie</Button>}
        >
          <StatusCard state="accepted" />
        </Layout>
      );
    case "done":
      return (
        <Layout
          eyebrow="KONIEC · ODOVZDANIE"
          title="Odovzdanie dokončené"
          intro="Vozidlo bolo úspešne odovzdané."
          bodyClass="mt-[39px]"
        >
          <StatusCard state="done" />
        </Layout>
      );
    case "error":
      return (
        <Layout
          eyebrow="PP02 · VÝPADOK SIETE"
          title="Chyba pripojenia"
          back={back}
          intro="Pri odosielaní hlásenia sa stratilo internetové pripojenie."
          bodyClass="mt-[37px]"
          footerClass="max-md:-mb-3"
          actions={
            <>
              <Button onClick={() => submit(true)}>Znova odoslať</Button>
              <Button variant="neutral" onClick={() => go("support")}>
                Kontaktovať podporu
              </Button>
            </>
          }
        >
          <StatusCard state="error" />
        </Layout>
      );
    case "support":
      return (
        <Layout
          eyebrow="PP02 · ALTERNATÍVNY POSTUP"
          title="Pomoc a podpora"
          back={back}
          intro="Ak internet stále nefunguje, využite podporu služby."
          bodyClass="mt-10"
          actions={
            <Button variant="neutral" tall onClick={() => go("error", true)}>
              Späť k hláseniu
            </Button>
          }
        >
          <Card className="min-h-[310px] px-[22px] py-6 md:p-8">
            <h2 className="font-strong text-[19px] leading-7 font-bold">Čo môžete urobiť</h2>
            <ol className="mt-6 grid list-inside list-decimal gap-[21px] text-sm leading-[21px] text-muted">
              {support.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ol>
          </Card>
        </Layout>
      );
  }
}

export default Object.assign(Flow, { Draft: DraftProvider });
