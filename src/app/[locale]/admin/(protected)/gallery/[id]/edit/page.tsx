import Image from "next/image";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";
import en from "@/../messages/en.json";
import my from "@/../messages/my.json";
import { AdminGalleryAlbumForm } from "@/components/gallery/admin-gallery-album-form";
import { DeleteGalleryAlbumForm } from "@/components/gallery/delete-gallery-album-form";
import { RemoveGalleryImageForm } from "@/components/gallery/remove-gallery-image-form";
import {
  getAdminGalleryAlbumById,
  getAdminGalleryCategories,
} from "@/features/gallery/queries/admin-gallery";
import {
  moveGalleryImageAction,
  setGalleryCoverAction,
  updateGalleryImageAction,
} from "@/features/gallery/actions";
import type { GalleryAlbumFormValues } from "@/features/gallery/validation";
import { uuidSchema } from "@/lib/validation/common";

export const instant = false;

export default async function EditAdminGalleryAlbumPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const locale = await getRootLocale();
  if (locale !== "my" && locale !== "en") notFound();
  const { id } = await params;
  if (!uuidSchema.safeParse(id).success) notFound();

  const [album, categories] = await Promise.all([
    getAdminGalleryAlbumById(locale, id),
    getAdminGalleryCategories(locale),
  ]);
  if (!album) notFound();

  const copy = locale === "my" ? my.Admin.gallery : en.Admin.gallery;
  const initialValues: GalleryAlbumFormValues = {
    titleMy: album.titleMy,
    titleEn: album.titleEn ?? "",
    slug: album.slug,
    descriptionMy: album.descriptionMy ?? "",
    descriptionEn: album.descriptionEn ?? "",
    categoryId: album.categoryId ?? "",
    status: album.status,
  };

  return (
    <section>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold">{copy.editTitle}</h1>
        <DeleteGalleryAlbumForm
          id={album.id}
          locale={locale}
          label={copy.delete}
          pendingLabel={copy.deleting}
          confirmMessage={copy.confirmDelete}
        />
      </div>

      <AdminGalleryAlbumForm
        locale={locale}
        categories={categories}
        copy={copy}
        initialValues={initialValues}
        albumId={album.id}
      />

      <section className="mt-10" aria-labelledby="gallery-images-title">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="section-index">{copy.imagesTitle}</p>
            <h2 id="gallery-images-title" className="mt-2 text-2xl font-bold">
              {copy.imagesTitle}
            </h2>
          </div>
          <p className="text-sm text-[var(--nmec-muted)]">
            {copy.imageCount.replace("{count}", String(album.images.length))}
          </p>
        </div>

        {album.images.length === 0 ? (
          <p className="mt-5 rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-6 text-center text-[var(--nmec-muted)]">
            {copy.noImages}
          </p>
        ) : (
          <ol className="mt-5 grid list-none gap-5 p-0">
            {album.images.map((image, index) => (
              <li key={image.id} className="rounded-sm border border-[var(--nmec-border)] bg-[var(--nmec-paper)] p-4">
                <div className="grid gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
                  {image.secureUrl ? (
                    <div className="relative h-[180px] overflow-hidden rounded-sm bg-[var(--nmec-cream)]">
                      <Image
                        src={image.secureUrl}
                        alt={
                          locale === "en"
                            ? image.altTextEn || image.altTextMy || copy.imagePreview
                            : image.altTextMy || image.altTextEn || copy.imagePreview
                        }
                        fill
                        unoptimized
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-[180px] items-center justify-center rounded-sm bg-[var(--nmec-cream)] text-sm text-[var(--nmec-muted)]">
                      {copy.imagePreview}
                    </div>
                  )}

                  <div className="grid gap-4">
                    <div className="flex flex-wrap gap-2">
                      {album.coverImageId === image.id && (
                        <span className="rounded-full bg-[var(--nmec-cream)] px-3 py-1 text-xs font-bold text-[var(--nmec-forest)]">
                          {copy.cover}
                        </span>
                      )}
                      <span className="rounded-full border border-[var(--nmec-border)] px-3 py-1 text-xs text-[var(--nmec-muted)]">
                        {index + 1} / {album.images.length}
                      </span>
                    </div>

                    <form action={updateGalleryImageAction} className="grid gap-3 md:grid-cols-2">
                      <input type="hidden" name="locale" value={locale} />
                      <input type="hidden" name="albumId" value={album.id} />
                      <input type="hidden" name="imageId" value={image.id} />
                      <label className="grid gap-1 text-sm font-bold">
                        {copy.altTextMy}
                        <input name="altTextMy" maxLength={280} defaultValue={image.altTextMy ?? ""} className="h-10 rounded-sm border border-[var(--nmec-border)] px-3 font-normal" />
                      </label>
                      <label className="grid gap-1 text-sm font-bold">
                        {copy.altTextEn}
                        <input name="altTextEn" maxLength={280} defaultValue={image.altTextEn ?? ""} className="h-10 rounded-sm border border-[var(--nmec-border)] px-3 font-normal" />
                      </label>
                      <label className="grid gap-1 text-sm font-bold">
                        {copy.captionMy}
                        <textarea name="captionMy" maxLength={500} rows={3} defaultValue={image.captionMy ?? ""} className="rounded-sm border border-[var(--nmec-border)] px-3 py-2 font-normal" />
                      </label>
                      <label className="grid gap-1 text-sm font-bold">
                        {copy.captionEn}
                        <textarea name="captionEn" maxLength={500} rows={3} defaultValue={image.captionEn ?? ""} className="rounded-sm border border-[var(--nmec-border)] px-3 py-2 font-normal" />
                      </label>
                      <button type="submit" className="dark-button h-10 w-fit px-4 md:col-span-2">
                        {copy.saveImage}
                      </button>
                    </form>

                    <div className="flex flex-wrap gap-2">
                      {album.coverImageId !== image.id && (
                        <form action={setGalleryCoverAction}>
                          <input type="hidden" name="locale" value={locale} />
                          <input type="hidden" name="albumId" value={album.id} />
                          <input type="hidden" name="imageId" value={image.id} />
                          <button type="submit" className="outline-button h-10 px-3 text-sm font-bold">{copy.setCover}</button>
                        </form>
                      )}
                      <form action={moveGalleryImageAction}>
                        <input type="hidden" name="locale" value={locale} />
                        <input type="hidden" name="albumId" value={album.id} />
                        <input type="hidden" name="imageId" value={image.id} />
                        <input type="hidden" name="direction" value="up" />
                        <button type="submit" disabled={index === 0} className="outline-button h-10 px-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40">↑ {copy.moveUp}</button>
                      </form>
                      <form action={moveGalleryImageAction}>
                        <input type="hidden" name="locale" value={locale} />
                        <input type="hidden" name="albumId" value={album.id} />
                        <input type="hidden" name="imageId" value={image.id} />
                        <input type="hidden" name="direction" value="down" />
                        <button type="submit" disabled={index === album.images.length - 1} className="outline-button h-10 px-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40">↓ {copy.moveDown}</button>
                      </form>
                      <RemoveGalleryImageForm
                        albumId={album.id}
                        imageId={image.id}
                        locale={locale}
                        label={copy.removeImage}
                        confirmMessage={copy.confirmRemove}
                      />
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
    </section>
  );
}
