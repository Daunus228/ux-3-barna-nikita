import { Card, Illustration, Note } from '../components/UI'
import { photoContent, photoOrder, type Photo } from '../flow'

type Photos = Record<Photo, boolean>
const previewAssets = {
  single: { detail: 'singleDetail', overall: 'singleOverall' },
  pair: { detail: 'pairDetail', overall: 'pairOverall' },
  review: { detail: 'reviewDetail', overall: 'reviewOverall' },
} as const

function PhotoPreview({ photo, mode }: { photo: Photo, mode: keyof typeof previewAssets }) {
  return <Illustration name={previewAssets[mode][photo]} alt={`Ilustračný náhľad: ${photoContent[photo].placeholder.toLocaleLowerCase('sk')}`} className="mx-auto" />
}

export function PhotoPair({ mode }: { mode: 'pair' | 'review' }) {
  const review = mode === 'review'
  return <div className={`grid grid-cols-2 ${review ? 'gap-5' : 'gap-[3px] md:gap-5'}`}>
    {photoOrder.map((photo) => <figure key={photo} className="min-w-0">
      <div className={`grid place-items-center rounded-xl bg-preview px-2 py-1.5 ${review ? 'min-h-[100px]' : 'min-h-28'} md:min-h-[136px]`}>
        <PhotoPreview mode={mode} photo={photo} />
      </div>
      <figcaption className={`mt-2.5 ${review ? 'text-[11px] leading-4 text-muted md:text-sm' : 'font-semi text-[13px] leading-[19px] font-semibold text-success'}`}>
        {review ? photoContent[photo].title : <>{photoContent[photo].placeholder} <span aria-hidden="true">✓</span></>}
      </figcaption>
    </figure>)}
  </div>
}

export function SinglePhoto({ photo, added }: { photo: Photo, added: boolean }) {
  const copy = photoContent[photo]
  return <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
    {added
      ? <Card className="min-h-[288px] px-6 pt-7 pb-5">
        <div className="grid min-h-[198px] place-items-center"><PhotoPreview photo={photo} mode="single" /></div>
        <p role="status" className="mt-4 font-semi text-[13px] leading-[19px] font-semibold text-success">✓ Fotografia pridaná</p>
      </Card>
      : <section className="flex min-h-[288px] flex-col items-center rounded-[17px] border border-brand bg-mint px-4 pt-[45px] pb-8 text-center">
        <Illustration name="camera" />
        <h2 className="mt-[21px] font-semi text-[18px] leading-[26px] font-semibold">{copy.placeholder}</h2>
        <p className="mt-1.5 text-[13px] leading-[19px] text-muted">{copy.hint}</p>
      </section>}
    <Note title={added ? copy.noteTitle : 'Tip pre dobrú fotografiu'}>{added ? copy.note : copy.tip}</Note>
  </div>
}

export default function Photos({ photos, add }: { photos: Photos, add: (photo: Photo) => void }) {
  const complete = photos.detail && photos.overall
  return <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-6">
    {complete
      ? <Card className="min-h-[336px] px-[19px] pt-[27px] pb-6 md:min-h-[270px] md:p-6">
        <PhotoPair mode="pair" />
        <p role="status" className="mt-[58px] text-sm leading-5 text-muted md:mt-6">Obe fotografie sú pripravené na odoslanie.</p>
      </Card>
      : <Card className="grid min-h-[336px] gap-[22px] px-[14px] pt-[17px] pb-[27px] lg:min-h-[270px] lg:grid-cols-2 lg:p-5">
        {photoOrder.map((photo) => {
          const copy = photoContent[photo]
          return photos[photo]
            ? <div key={photo} className="grid min-h-[134px] justify-items-center gap-1 rounded-xl bg-preview px-3 py-2">
              <PhotoPreview photo={photo} mode="pair" />
              <p role="status" className="text-sm text-success">✓ {copy.title}</p>
            </div>
            : <button key={photo} type="button" onClick={() => add(photo)} aria-label={copy.upload} className="flex min-h-[134px] cursor-pointer items-center gap-5 rounded-xl border border-line bg-mint px-[18px] py-4 text-left hover:border-brand lg:flex-col lg:items-start lg:justify-center">
              <Illustration name="compactCamera" className="shrink-0" />
              <span className="min-w-0">
                <span className="block font-semi text-[15px] leading-[22px] font-semibold">{copy.title}</span>
                <span className="mt-3 block text-[12px] leading-[17px] text-muted">Ťuknite pre pridanie</span>
              </span>
            </button>
        })}
      </Card>}
    <Note title={complete ? 'Fotografie sú pripravené' : 'Tip k fotografovaniu'}>
      {complete ? 'Pred odoslaním si ešte skontrolujete obidva zábery.' : 'Pridajte detailný aj celkový záber pred pokračovaním.'}
    </Note>
  </div>
}
