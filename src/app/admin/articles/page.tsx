"use client";

import React, { useState, useEffect } from "react";
import { BlogPost, VideoResource } from "@/lib/types";
import { clinicStore } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import { BookOpen, Video as VideoIcon, Plus, Check, Eye, Trash2, X } from "lucide-react";

export default function AdminArticlesPage() {
  const [activeTab, setActiveTab] = useState<"articles" | "videos">("articles");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [videos, setVideos] = useState<VideoResource[]>([]);

  // Video Add modal
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [newVideo, setNewVideo] = useState({
    title: "",
    title_te: "",
    youtube_id: "",
    description: "",
    category: "Panchakarma Overview",
    is_featured: false,
  });

  const loadData = async () => {
    const [pData, vData] = await Promise.all([
      clinicStore.getBlogPosts(),
      clinicStore.getVideos(),
    ]);
    setPosts(pData);
    setVideos(vData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTogglePostPublish = async (post: BlogPost) => {
    const updated = { ...post, is_published: !post.is_published };
    await clinicStore.saveBlogPost(updated);
    loadData();
  };

  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    const vid: VideoResource = {
      id: "vid-" + Math.random().toString(36).substring(2, 8),
      title: newVideo.title,
      title_te: newVideo.title_te || undefined,
      youtube_id: newVideo.youtube_id.trim(),
      description: newVideo.description,
      category: newVideo.category,
      is_featured: newVideo.is_featured,
      display_order: videos.length + 1,
    };
    await clinicStore.saveVideo(vid);
    setVideoModalOpen(false);
    setNewVideo({
      title: "",
      title_te: "",
      youtube_id: "",
      description: "",
      category: "Panchakarma Overview",
      is_featured: false,
    });
    loadData();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-heading text-forest-900">
            Health Education & Videos CMS
          </h2>
          <p className="text-xs text-forest-600 mt-1">
            Manage educational articles written by Dr. Khaja Mastan and YouTube health demonstrations.
          </p>
        </div>

        {activeTab === "videos" && (
          <button
            onClick={() => setVideoModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-forest-600 hover:bg-forest-700 text-white text-xs font-bold shadow-sm transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 text-gold-400" />
            <span>Add YouTube Video</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-ivory-300 pb-2">
        <button
          onClick={() => setActiveTab("articles")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "articles"
              ? "bg-forest-600 text-white"
              : "bg-white text-forest-800 border border-ivory-300 hover:bg-ivory-100"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Educational Articles ({posts.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("videos")}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
            activeTab === "videos"
              ? "bg-forest-600 text-white"
              : "bg-white text-forest-800 border border-ivory-300 hover:bg-ivory-100"
          }`}
        >
          <VideoIcon className="w-4 h-4" />
          <span>Video Resources ({videos.length})</span>
        </button>
      </div>

      {/* Tab 1: Articles */}
      {activeTab === "articles" && (
        <div className="bg-white rounded-card border border-ivory-300 shadow-sm overflow-hidden">
          <table className="w-full text-left text-xs text-forest-900">
            <thead className="bg-ivory-100 border-b border-ivory-300 uppercase tracking-wider text-[11px] text-forest-800 font-bold">
              <tr>
                <th className="px-5 py-4">Article Title & Excerpt</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Author</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-ivory-50/70 transition-colors">
                  <td className="px-5 py-4 max-w-md">
                    <div className="font-bold text-sm text-forest-900">{post.title}</div>
                    <div className="text-[11px] text-forest-600 line-clamp-1 mt-0.5">
                      {post.excerpt}
                    </div>
                    <div className="text-[10px] text-sage-800 mt-1">
                      Published: {formatDate(post.published_at)} • {post.read_time}
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-sage-100 text-forest-800 font-semibold text-[11px]">
                      {post.category}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="font-medium text-forest-900">{post.author_name}</div>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        post.is_published
                          ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                          : "bg-gray-100 text-gray-700 border border-gray-300"
                      }`}
                    >
                      {post.is_published ? "Published" : "Draft"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => handleTogglePostPublish(post)}
                      className={`px-3 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        post.is_published
                          ? "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                          : "bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                      }`}
                    >
                      {post.is_published ? "Unpublish" : "Publish"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 2: Videos */}
      {activeTab === "videos" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {videos.map((vid) => (
            <div
              key={vid.id}
              className="bg-white p-5 rounded-card border border-ivory-300 shadow-sm space-y-3"
            >
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-forest-950">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${vid.youtube_id}`}
                  title={vid.title}
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-forest-600 bg-sage-100 px-2.5 py-0.5 rounded-full">
                  {vid.category}
                </span>
                <h4 className="text-sm font-bold font-heading text-forest-900 mt-1">
                  {vid.title}
                </h4>
                <p className="text-xs text-forest-700 mt-1 line-clamp-2">
                  {vid.description}
                </p>
                <div className="text-[10px] text-sage-800 font-mono mt-1">
                  YouTube ID: {vid.youtube_id}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Video Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-md w-full p-6 sm:p-8 border border-ivory-300 shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between pb-3 border-b border-ivory-200">
              <h3 className="text-lg font-bold font-heading text-forest-900">
                Add YouTube Video Resource
              </h3>
              <button
                onClick={() => setVideoModalOpen(false)}
                className="p-1 rounded-lg hover:bg-ivory-100 text-forest-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveVideo} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-forest-900 mb-1">Video Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Demonstration of Shirodhara for Insomnia"
                  value={newVideo.title}
                  onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
                />
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">
                  YouTube Video ID (11 chars) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. dQw4w9WgXcQ (from youtube.com/watch?v=...)"
                  value={newVideo.youtube_id}
                  onChange={(e) => setNewVideo({ ...newVideo, youtube_id: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900 font-mono"
                />
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">Category</label>
                <select
                  value={newVideo.category}
                  onChange={(e) => setNewVideo({ ...newVideo, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
                >
                  <option value="Panchakarma Overview">Panchakarma Overview</option>
                  <option value="Therapy Insight">Therapy Insight</option>
                  <option value="Spine & Joint Health">Spine & Joint Health</option>
                  <option value="Diet & Kitchen Herbs">Diet & Kitchen Herbs</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-forest-900 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Summary of what patient learns in this video..."
                  value={newVideo.description}
                  onChange={(e) => setNewVideo({ ...newVideo, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-ivory-300 bg-ivory-50/50 text-forest-900"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="vid_featured"
                  checked={newVideo.is_featured}
                  onChange={(e) => setNewVideo({ ...newVideo, is_featured: e.target.checked })}
                  className="rounded text-forest-600 focus:ring-gold-400"
                />
                <label htmlFor="vid_featured" className="font-semibold text-forest-900">
                  Feature prominently on homepage
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-ivory-200">
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-forest-800 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-forest-600 hover:bg-forest-700 text-white font-bold shadow-sm"
                >
                  Add Video
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
