import type { ProjectStat } from '@/model/analytics/types';

export default function TopProjects({ items }: { items: ProjectStat[] }) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        Belum ada kunjungan pada halaman project.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-border/60">
      {items.map((item, index) => (
        <li
          key={item.slug}
          className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">
              {index + 1}
            </span>
            <span className="truncate text-sm font-medium text-foreground">
              {item.title}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-4 text-xs text-muted-foreground">
            <span>
              <strong className="font-semibold text-foreground">
                {item.views.toLocaleString('id-ID')}
              </strong>{' '}
              views
            </span>
            <span>
              <strong className="font-semibold text-foreground">
                {item.visitors.toLocaleString('id-ID')}
              </strong>{' '}
              visitors
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
