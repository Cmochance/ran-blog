'use client';

import { useEffect, useRef, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Download01Icon, PauseIcon, PlayIcon } from '@hugeicons/core-free-icons';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from '@/components/liquid-glass/glass-button-group';
import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuTrigger,
} from '@/components/liquid-glass/glass-dropdown-menu';
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider';
import { useRanTheme } from './useRanTheme';
import { pushRanToast } from './toastBus';

const SPEEDS = [0.85, 1, 1.25, 1.5] as const;

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '--:--';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export interface RanAudioPlayerProps {
  src: string;
  title?: string;
  compact?: boolean;
}

export function RanAudioPlayer({ src, title = '小然播音', compact = false }: RanAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const speedRef = useRef<number>(1);
  const { theme, accentHex } = useRanTheme();
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<number>(1);
  const [sliderResetKey, setSliderResetKey] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);

    const syncRate = () => {
      audio.defaultPlaybackRate = speedRef.current;
      audio.playbackRate = speedRef.current;
    };
    const onLoaded = () => {
      syncRate();
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onTime = () => setCurrentTime(audio.currentTime || 0);
    const onPlay = () => {
      syncRate();
      setPlaying(true);
    };
    const onPause = () => setPlaying(false);

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('durationchange', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onPause);

    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      onLoaded();
    }

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('durationchange', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onPause);
    };
  }, [src]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      document.querySelectorAll<HTMLAudioElement>('audio.ran-audio-native').forEach((other) => {
        if (other !== audio && !other.paused) other.pause();
      });
      audio.playbackRate = speedRef.current;
      audio.play().catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        pushRanToast({
          kind: 'error',
          title: '播音暂时无法播放',
          description: '音频可能仍在加载或被浏览器拦截，请稍后再试。',
        });
      });
    } else {
      audio.pause();
    }
  };

  const handleSeek = (pct: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) {
      // Metadata not ready yet: resync slider back to 0 so thumb doesn't stick
      setSliderResetKey((k) => k + 1);
      return;
    }
    const nextTime = (Math.max(0, Math.min(100, pct)) / 100) * audio.duration;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const changeSpeed = (nextSpeed: number) => {
    const audio = audioRef.current;
    speedRef.current = nextSpeed;
    setSpeed(nextSpeed);
    if (audio) {
      audio.defaultPlaybackRate = nextSpeed;
      audio.playbackRate = nextSpeed;
    }
  };

  const progressPct = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;
  const speedLabel = `${speed.toFixed(speed === 1 || speed === 1.5 ? 1 : 2)}x`;

  return (
    <div
      className={`audio-player is-enhanced ${compact ? 'audio-player--compact' : ''} ${playing ? 'is-playing' : ''}`}
    >
      <audio ref={audioRef} className="ran-audio-native hidden" preload="metadata" src={src} />

      <div className="flex flex-wrap items-center gap-4">
        <div className="audio-disc shrink-0" aria-hidden="true">
          <img src="/xiaoran.png" alt="" />
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="audio-title">
              <span>🎧 {title}</span>
              <span className="audio-eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </span>

            <GlassDropdownMenu>
              <GlassButtonGroup aria-label="播音播放控制" size="sm" material="clear">
                <GlassButtonGroupItem
                  aria-label={playing ? '暂停播音' : '播放小然播音'}
                  onClick={togglePlay}
                >
                  <HugeiconsIcon icon={playing ? PauseIcon : PlayIcon} strokeWidth={2} />
                </GlassButtonGroupItem>

                <GlassButtonGroupSeparator />

                <GlassDropdownMenuTrigger asChild>
                  <GlassButtonGroupItem aria-label={`播放倍速 ${speedLabel}`} title="切换播放倍速">
                    {speedLabel}
                  </GlassButtonGroupItem>
                </GlassDropdownMenuTrigger>

                <GlassButtonGroupSeparator />

                <GlassButtonGroupItem asChild>
                  <a href={src} download aria-label="下载播音音频" title="下载 MP3">
                    <HugeiconsIcon icon={Download01Icon} strokeWidth={2} />
                  </a>
                </GlassButtonGroupItem>
              </GlassButtonGroup>

              <GlassDropdownMenuContent>
                {SPEEDS.map((rate) => (
                  <GlassDropdownMenuItem key={rate} onSelect={() => changeSpeed(rate)}>
                    {rate.toFixed(rate === 1 || rate === 1.5 ? 1 : 2)}x{rate === speed ? ' ✓' : ''}
                  </GlassDropdownMenuItem>
                ))}
              </GlassDropdownMenuContent>
            </GlassDropdownMenu>
          </div>

          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <RangeSlider
                key={sliderResetKey}
                value={progressPct}
                onChange={handleSeek}
                min={0}
                max={100}
                step={0.5}
                label="播音进度"
                showValue={false}
                size="sm"
                startIcon="none"
                endIcon="none"
                theme={theme}
                color={accentHex}
              />
            </div>
            <span className="audio-time shrink-0 font-mono text-xs tabular-nums">
              {formatTime(currentTime)} / {duration > 0 ? formatTime(duration) : '--:--'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RanAudioPlayer;
