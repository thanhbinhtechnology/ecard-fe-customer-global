'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Empty, Input, Skeleton, Tooltip } from 'antd';
import {
  DeleteOutlined,
  PauseCircleFilled,
  PlayCircleFilled,
  SearchOutlined,
  SoundOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  setSelectedMusicUrl,
  setSelectedMusicId,
  setMusicList,
  updateWidgetsConfig,
  upsertMusicIconComponentByTemplateId,
} from '@/stores/editorSlice';
import type { RootState } from '@/stores/store';
import { UploadMusicModal } from '@/domain/editor/drawer/UploadMusicModal';
import { MusicManagementService } from '@/lib/api/services/MusicManagementService';
import { DEFAULT_MUSIC_ICON_URL, MUSIC_ICON_OPTIONS } from '@/constants/template.constant';
import { resolveMusicIconTemplateId } from '@/components/templates/iconmusic';
import Image from 'next/image';

interface ISong {
  id: string;
  name: string;
  url: string;
  uploadedAt: string;
  description?: string;
}

export function MusicDrawerContent() {
  const dispatch = useDispatch();
  const selectedMusicUrl = useSelector((state: RootState) => state.editor.selectedMusicUrl);
  const selectedSongId = useSelector((state: RootState) => state.editor.selectedMusicId);
  const songs = useSelector((state: RootState) => state.editor.musicList);
  const widgetsConfig = useSelector((state: RootState) => state.editor.widgetsConfig);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const skeletonRows = Array.from({ length: 6 }, (_, index) => index);

  const refreshSongs = async () => {
    setIsLoading(true);
    try {
      const res: any = await MusicManagementService.musicControllerFindAll({
        page: 1,
        limit: 50,
      });
      const rawList = res?.data?.data?.data || res?.data?.data || res?.data || res || [];
      const list = Array.isArray(rawList) ? rawList : [];
      const mapped = (list as any[]).map((music: any) => ({
        id: music.id || music._id || music.publicId,
        url: music.urlMusic || music.secureUrl || music.musicUrl,
        name: music.name || music.title || 'Untitled',
        description: music.description,
        uploadedAt: music.createdAt
          ? new Date(music.createdAt).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
      }));
      dispatch(setMusicList(mapped));
      if (selectedMusicUrl) {
        const selected = mapped.find((m) => m.url === selectedMusicUrl);
        dispatch(setSelectedMusicId(selected ? selected.id : null));
      }
    } catch (e) {
      console.error(e);
      dispatch(setMusicList([]));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshSongs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredSongs = useMemo(
    () =>
      songs.filter((song) =>
        song.name.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    [songs, searchQuery]
  );

  const handleSelectSong = (song: ISong) => {
    dispatch(setSelectedMusicId(song.id));
    dispatch(setSelectedMusicUrl(song.url));
    
    // Set audio source but don't play
    if (audioRef.current) {
      audioRef.current.src = song.url;
    }
  };

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleUploadSong = async (songName: string, file: File) => {
    try {
      await MusicManagementService.musicControllerUploadMusic({
        formData: {
          file: file,
          name: songName,
          folder: 'cards',
          tags: 'cards',
        },
      });
      setShowUploadModal(false);
      await refreshSongs();
    } catch (e) {
      console.error(e);
      throw e;
    }
  };

  const handleDeleteSong = async (id: string) => {
    try {
      await MusicManagementService.musicControllerRemove({ id });
      refreshSongs();
    } catch (e) {
      console.error(e);
    }
  };

  const activeMusicIcon = widgetsConfig.musicIcon || DEFAULT_MUSIC_ICON_URL;

  const handleSelectMusicIcon = (iconUrl: string) => {
    const templateId = resolveMusicIconTemplateId(iconUrl);
    dispatch(
      updateWidgetsConfig({
        ...widgetsConfig,
        musicIcon: iconUrl,
      })
    );
    dispatch(
      upsertMusicIconComponentByTemplateId({
        templateId,
      })
    );
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-slate-50 to-white space-y-3">
        <Input
          allowClear
          size="middle"
          placeholder="Tìm kiếm bài hát..."
          prefix={<SearchOutlined className="text-gray-400" />}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <Button
          block
          type="primary"
          icon={<UploadOutlined />}
          onClick={() => setShowUploadModal(true)}
          className="h-10"
        >
          Tải bài hát từ máy
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {isLoading ? (
          <div className="space-y-2">
            {skeletonRows.map((row) => (
              <div key={row} className="rounded-xl border border-gray-200 bg-white p-3">
                <div className="flex items-center gap-3">
                  <Skeleton.Avatar active size={36} shape="circle" />
                  <div className="flex-1">
                    <Skeleton
                      active
                      title={false}
                      paragraph={{ rows: 2, width: ['70%', '40%'] }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredSongs.length > 0 ? (
          filteredSongs.map((song) => (
            <div
              key={song.id}
              className={`rounded-xl border transition-all group ${
                selectedSongId === song.id
                  ? 'bg-blue-50 border-blue-300 shadow-sm'
                  : 'bg-white border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
            >
              <div className="p-3 flex items-center gap-3">
                <div
                  onClick={() => handleSelectSong(song)}
                  className="flex-1 flex items-center gap-3 min-w-0 cursor-pointer"
                >
                  <div className="flex-shrink-0">
                    {selectedSongId === song.id ? (
                      <div className="w-9 h-9 rounded-full bg-blue-500/90 flex items-center justify-center">
                        <SoundOutlined className="text-white" />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                        <SoundOutlined className="text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${
                          selectedSongId === song.id ? 'text-blue-900' : 'text-gray-800'
                    }`}>
                      {song.name}
                    </p>
                    <p className={`text-xs truncate ${
                          selectedSongId === song.id ? 'text-blue-700' : 'text-gray-500'
                    }`}>
                      {song.uploadedAt}{song.description ? ` • ${song.description}` : ''}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {selectedSongId === song.id && (
                    <Tooltip title={isPlaying ? 'Tạm dừng' : 'Phát'}>
                      <Button
                        type="text"
                        shape="circle"
                        size="small"
                        icon={
                          isPlaying ? (
                            <PauseCircleFilled className="text-blue-600 text-[18px]" />
                          ) : (
                            <PlayCircleFilled className="text-blue-600 text-[18px]" />
                          )
                        }
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePlayPause();
                        }}
                      />
                    </Tooltip>
                  )}

                  <Tooltip title="Xóa bài hát">
                    <Button
                      type="text"
                      danger
                      shape="circle"
                      size="small"
                      icon={<DeleteOutlined />}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteSong(song.id);
                      }}
                    />
                  </Tooltip>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="h-full flex items-center justify-center">
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={searchQuery ? 'Không tìm thấy bài hát phù hợp' : 'Không có bài hát nào'}
            />
          </div>
        )}
      </div>

      {/* Audio Player (Hidden) */}
      <audio
        ref={audioRef}
        onEnded={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <div className="border-t border-gray-100 px-4 py-3 bg-gray-50/70">
        <div className="text-sm font-semibold text-gray-700 mb-2">Chọn biểu tượng</div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {MUSIC_ICON_OPTIONS.map((icon) => {
            const isActive = activeMusicIcon === icon.url;
            return (
              <button
                key={icon.id}
                type="button"
                onClick={() => handleSelectMusicIcon(icon.url)}
                className={`w-10 h-10 rounded-md border transition-all shrink-0 flex items-center justify-center ${
                  isActive
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                title={icon.name}
              >
                <Image src={icon.url} alt={icon.name} width={24} height={24} />
              </button>
            );
          })}
        </div>
      </div>

      {/* Upload Modal */}
      {showUploadModal && (
        <UploadMusicModal
          onClose={() => setShowUploadModal(false)}
          onUpload={handleUploadSong}
        />
      )}
    </div>
  );
}
