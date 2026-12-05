'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, Resolver, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Globe,
  Github,
  Tag,
  FolderOpen,
  Type,
  ArrowLeft,
  Trash,
} from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import {
  collectPendingIds,
  replacePendingMedia,
  rollbackUploadedMedia,
  uploadPendingMedia,
  type PendingMediaItem,
  type UploadedMedia,
  type UploadedMediaRef,
} from '@/lib/pending-media';

import { TProjectSchema, projectSchema, projectUpdateSchema } from './schema';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useQueryCategory } from '@/app/hooks/category-hooks/use-query-category';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useProjectMutation } from '@/app/components/project/hooks/use-project-mutation';
import { ImageDropzone } from '@/app/(dashboard)/component/form/image-dropzone';
import { FormSection } from '@/app/(dashboard)/component/form/form-section';
import {
  dashboardControlClassName,
  FormActionBar,
} from '@/app/(dashboard)/component/form/form-controls';
import { TagsInput } from './tags-input';
import { Category } from '@/model/category';
import { Project } from '@/model/project';
import { RichTextEditor } from '@/components/lexical/rich-text-editor';
import { AlignLeft, FileText } from 'lucide-react';
import Swal from 'sweetalert2';
import { deleteProject } from '@/server/actions/project.actions';
import { useQueryClient } from '@tanstack/react-query';

export function ProjectForm({ initialData }: { initialData?: Project | null }) {
  const isEdit = !!initialData;
  // Legacy rows may store tags as a single JSON-ish string
  // (e.g. ["python","mediapipe"]) — clean it before showing chips.
  const sanitizedTags = (initialData?.tags || [])
    .join(',')
    .replace(/[\[\]"]/g, '')
    .trim();
  const [pendingMedia, setPendingMedia] = useState<
    Map<string, PendingMediaItem>
  >(new Map());
  const [isFinalizing, setIsFinalizing] = useState(false);
  const form = useForm<TProjectSchema>({
    resolver: zodResolver(
      isEdit ? projectUpdateSchema : projectSchema
    ) as Resolver<TProjectSchema>,
    defaultValues: {
      title: initialData?.title || '',
      image: isEdit ? undefined : new File([], ''),
      tags: sanitizedTags
        ? sanitizedTags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      categoryId: initialData?.categoryId || '',
      demo: initialData?.demo || '',
      github: initialData?.github || '',
      summary: initialData?.summary || '',
      content: initialData?.content || undefined,
    },
  });

  const { data: categories, isLoading: categoriesLoading } = useQueryCategory();
  const { mutateAsync, isPending } = useProjectMutation({
    isEdit,
    projectId: initialData?.id,
  });
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleDelete = async () => {
    if (!initialData) return;
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: `You are about to delete "${initialData.title}". This action cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ea580c',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Yes, delete it!',
    });

    if (result.isConfirmed) {
      try {
        await deleteProject(initialData.id);
        Swal.fire({
          title: 'Deleted!',
          text: 'The project has been deleted.',
          icon: 'success',
          confirmButtonColor: '#ea580c',
        });
        queryClient.invalidateQueries({ queryKey: ['projects'] });
        router.push('/dashboard/projects');
      } catch {
        Swal.fire({
          title: 'Error!',
          text: 'Failed to delete the project.',
          icon: 'error',
          confirmButtonColor: '#ea580c',
        });
      }
    }
  };

  const onSubmit = async (data: TProjectSchema) => {
    let content = data.content;
    let uploads: Map<string, UploadedMedia> | null = null;
    let uploadedRefs: UploadedMediaRef[] = [];

    // 1. Unggah media draft (preview lokal) hanya saat project disimpan
    const pendingIds = collectPendingIds(content);
    if (pendingIds.size > 0) {
      const items = new Map<string, PendingMediaItem>();
      for (const id of pendingIds) {
        const item = pendingMedia.get(id);
        if (!item) {
          toast.error(
            'Ada media draft yang sudah tidak valid. Hapus lalu tambahkan ulang media tersebut.'
          );
          return;
        }
        items.set(id, item);
      }

      setIsFinalizing(true);
      try {
        const result = await uploadPendingMedia(items);
        uploads = result.uploads;
        uploadedRefs = result.refs;
        content = replacePendingMedia(content, uploads);
      } catch (error) {
        await rollbackUploadedMedia(uploadedRefs);
        setIsFinalizing(false);
        toast.error(
          error instanceof Error ? error.message : 'Gagal mengunggah media'
        );
        return;
      }
      setIsFinalizing(false);
    }

    const formData = new FormData();
    formData.append('title', data.title);

    if (data.image && data.image.size > 0) {
      formData.append('image', data.image);
    }

    formData.append('categoryId', data.categoryId);

    if (data.tags.length > 0) {
      formData.append('tags', data.tags.join(','));
    }

    if (data.demo) formData.append('demo', data.demo);
    if (data.github) formData.append('github', data.github);
    if (data.summary) formData.append('summary', data.summary);
    if (content != null) {
      formData.append('content', JSON.stringify(content));
    }

    try {
      await mutateAsync(formData);
    } catch (error) {
      await rollbackUploadedMedia(uploadedRefs);
      toast.error(
        error instanceof Error
          ? error.message
          : `Gagal ${isEdit ? 'memperbarui' : 'menyimpan'} project.`
      );
      return;
    }

    uploads?.forEach((upload) => {
      if (upload.src?.startsWith('blob:')) URL.revokeObjectURL(upload.src);
    });
    setPendingMedia(new Map());
    toast.success(`Project berhasil ${isEdit ? 'diperbarui' : 'disimpan'}!`);
    router.push('/dashboard/projects');
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit, () => {
        toast.error('Periksa kembali data proyek yang belum valid.');
      })}
      className="space-y-5"
    >
      {/* Basic Info */}
      <FormSection
        icon={<Type className="h-3.5 w-3.5" />}
        title="Informasi Dasar"
      >
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          {/* Title */}
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field
                data-invalid={fieldState.invalid}
                className="sm:col-span-2"
              >
                <FieldLabel>Judul Proyek</FieldLabel>
                <Input
                  {...field}
                  placeholder="E.g., E-commerce Dashboard"
                  className={dashboardControlClassName}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Category */}
          <Controller
            control={form.control}
            name="categoryId"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  <FolderOpen className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  Kategori
                </FieldLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  disabled={categoriesLoading}
                >
                  <SelectTrigger
                    className={`${dashboardControlClassName} w-full`}
                  >
                    <SelectValue
                      placeholder={
                        categoriesLoading ? 'Loading...' : 'Pilih Kategori'
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {categories?.items?.map((cat: Category) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.title}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          {/* Tags */}
          <Controller
            control={form.control}
            name="tags"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  <Tag className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  Tags
                </FieldLabel>
                <TagsInput value={field.value} onChange={field.onChange} />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FormSection>

      {/* Image */}
      <FormSection
        icon={<FolderOpen className="h-3.5 w-3.5" />}
        title="Gambar Proyek"
      >
        <Controller
          name="image"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <ImageDropzone
                value={field.value}
                onChange={field.onChange}
                previewUrl={
                  isEdit && typeof initialData?.image === 'string'
                    ? initialData.image
                    : undefined
                }
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FormSection>

      {/* Summary & Content */}
      <FormSection
        icon={<FileText className="h-3.5 w-3.5" />}
        title="Ringkasan & Konten Detail"
      >
        <div className="space-y-4">
          <Controller
            control={form.control}
            name="summary"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  <AlignLeft className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  Ringkasan Singkat
                </FieldLabel>
                <textarea
                  {...field}
                  value={field.value ?? ''}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu projek..."
                  maxLength={300}
                  className={`${dashboardControlClassName} min-h-[80px] resize-y`}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="content"
            render={({ field }) => (
              <Field>
                <FieldLabel>
                  <FileText className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  Konten Detail (muncul di halaman projek)
                </FieldLabel>
                <RichTextEditor
                  key={initialData?.id ?? 'create'}
                  value={field.value ?? undefined}
                  onChange={field.onChange}
                  onAddPendingFile={(pendingId, file, kind) => {
                    setPendingMedia((prev) =>
                      new Map(prev).set(pendingId, {
                        file,
                        kind,
                      })
                    );
                  }}
                />
              </Field>
            )}
          />
        </div>
      </FormSection>

      {/* Links */}
      <FormSection
        icon={<Globe className="h-3.5 w-3.5" />}
        title="Tautan (Opsional)"
      >
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          <Controller
            control={form.control}
            name="demo"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  <Globe className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  Live Demo
                </FieldLabel>
                <Input
                  {...field}
                  placeholder="https://my-project.vercel.app"
                  className={dashboardControlClassName}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="github"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel>
                  <Github className="inline h-3.5 w-3.5 mr-1 text-muted-foreground" />
                  GitHub Repository
                </FieldLabel>
                <Input
                  {...field}
                  placeholder="https://github.com/user/repo"
                  className={dashboardControlClassName}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </FormSection>

      {/* Action Buttons */}
      <FormActionBar
        secondaryActions={
          <>
            <Button variant="ghost" size="sm" type="button" asChild>
              <Link href="/dashboard/projects">
                <ArrowLeft className="h-4 w-4" />
                Kembali
              </Link>
            </Button>
            {isEdit && (
              <Button
                variant="ghost"
                size="sm"
                type="button"
                onClick={handleDelete}
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash className="h-4 w-4" />
                Delete
              </Button>
            )}
          </>
        }
        primaryAction={
          <Button type="submit" disabled={isPending || isFinalizing}>
            {isFinalizing
              ? 'Mengunggah media...'
              : isPending
                ? 'Menyimpan...'
                : isEdit
                  ? 'Update Project'
                  : 'Simpan Project'}
          </Button>
        }
      />
    </form>
  );
}
