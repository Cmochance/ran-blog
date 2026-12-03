'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Award01Icon, BookOpen01Icon, HeadphonesIcon, Video01Icon } from '@hugeicons/core-free-icons';
import { GlassSearch, type GlassSearchItem, type GlassSearchLayer } from '@/components/liquid-glass/glass-search';
import {
  GlassDialog,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogTitle,
} from '@/components/liquid-glass/glass-dialog';
import type { SearchIndexPayload, SearchRecord } from '@/pages/search-index.json';
import { goTo } from './navigate';

let cachedIndexPromise: Promise<SearchIndexPayload> | null = null;

function loadSearchIndex(): Promise<SearchIndexPayload> {
  if (!cachedIndexPromise) {
    cachedIndexPromise = fetch('/search-index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SearchIndexPayload>;
      })
      .catch((err) => {
        // Never poison future searches after a transient network error
        cachedIndexPromise = null;
        throw err;
      });
  }
  return cachedIndexPromise;
}

function useSearchLayers() {
  const [data, setData] = useState<SearchIndexPayload | null>(null);

  const ensureLoaded = useCallback(() => {
    let active = true;
    loadSearchIndex()
      .then((payload) => {
        if (active) setData(payload);
      })
      .catch(() => {
        // Leave data null so subsequent mount / dialog open retries cleanly
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => ensureLoaded(), [ensureLoaded]);

  const { layers, hrefByValue } = useMemo(() => {
    const src = data ?? { diaries: [], videos: [], audio: [], bounty: [] };
    const map = new Map<string, string>();
    const toItems = (records: SearchRecord[]): GlassSearchItem[] =>
      records.map((r) => {
        map.set(r.value, r.href);
        return {
          value: r.value,
          label: r.label,
          description: r.description,
          keywords: r.keywords,
        };
      });

    const built: GlassSearchLayer[] = [
      {
        value: 'diaries',
        label: '日记',
        icon: <HugeiconsIcon icon={BookOpen01Icon} strokeWidth={2} />,
        items: toItems(src.diaries),
      },
      {
        value: 'videos',
        label: '视频',
        icon: <HugeiconsIcon icon={Video01Icon} strokeWidth={2} />,
        items: toItems(src.videos),
      },
      {
        value: 'audio',
        label: '播音',
        icon: <HugeiconsIcon icon={HeadphonesIcon} strokeWidth={2} />,
        items: toItems(src.audio),
      },
      {
        value: 'bounty',
        label: '赏金',
        icon: <HugeiconsIcon icon={Award01Icon} strokeWidth={2} />,
        items: toItems(src.bounty),
      },
    ];

    return { layers: built, hrefByValue: map };
  }, [data]);

  return { layers, hrefByValue, loaded: data !== null, retry: ensureLoaded };
}

export function GlassSearchInline() {
  const { layers, hrefByValue } = useSearchLayers();

  return (
    <div className="ran-search-shell">
      <GlassSearch
        label="搜索小然的日记"
        placeholder="搜日记、BV 视频、播音或赏金…"
        layers={layers}
        layersAfter={850}
        empty="没有捞到匹配的记录，换个关键词试试～"
        className="w-full max-w-[36rem]"
        onAction={(item) => {
          const href = hrefByValue.get(item.value);
          if (href) void goTo(href);
        }}
      />
    </div>
  );
}

export function GlassSearchDialogHost() {
  const [open, setOpen] = useState(false);
  const { layers, hrefByValue, loaded, retry } = useSearchLayers();

  useEffect(() => {
    if (open && !loaded) return retry();
  }, [open, loaded, retry]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (!isEditable && e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener('ran-open-search', onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('ran-open-search', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <GlassDialog open={open} onOpenChange={setOpen}>
      <GlassDialogContent className="w-[min(36rem,calc(100vw-2rem))] p-5">
        <GlassDialogTitle className="text-base font-bold">全站搜索</GlassDialogTitle>
        <GlassDialogDescription className="mt-1 text-xs opacity-75">
          按日记、B 站视频（含 BV 号）、小然播音或赏金动态筛选，回车直达，Esc 关闭。
        </GlassDialogDescription>
        <div className="mt-4 flex justify-center">
          {open && (
            <GlassSearch
              arrive
              label="全站弹窗搜索"
              placeholder="输入关键词、日期或 BV 号…"
              layers={layers}
              layersAfter={700}
              empty="没找到匹配内容"
              className="w-full"
              onAction={(item) => {
                const href = hrefByValue.get(item.value);
                setOpen(false);
                if (href) void goTo(href);
              }}
            />
          )}
        </div>
      </GlassDialogContent>
    </GlassDialog>
  );
}

export default GlassSearchInline;
