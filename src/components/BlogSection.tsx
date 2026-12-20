import { type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { ArrowRight, BookOpen, PenLine, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  BLOG_CATEGORY_LABELS,
  DEFAULT_BLOG_POSTS,
  IMG_BLOG,
} from '../data/catalog';
import {
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
} from '../lib/firebase';
import { runViewTransition } from '../lib/viewTransition';
import type { BlogCategory, BlogPostRecord, PageId } from '../types';
import { CopyButton } from './CopyButton';
import { NumberTicker } from './NumberTicker';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';

interface BlogSectionProps {
  user: User | null;
  onNavigatePage: (page: PageId) => void;
  onBookClick: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function BlogSection({
  user,
  onNavigatePage,
  onBookClick,
}: BlogSectionProps) {
  const isAdmin = isAdminUser(user);

  const [selectedCategory, setSelectedCategory] = useState<'all' | BlogCategory>(
    'all',
  );
  const [remotePosts, setRemotePosts] = useState<BlogPostRecord[]>([]);
  const [readingPost, setReadingPost] = useState<BlogPostRecord | null>(null);
  const [showComposer, setShowComposer] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogCategory>('rituels');
  const [readTimeMinutes, setReadTimeMinutes] = useState(5);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
    try {
      const q = query(
        collection(db, 'blog_posts'),
        where('published', '==', true),
        limit(20),
      );
      const snap = await getDocs(q);
      const list = snap.docs.map(
        (d) =>
          ({
            id: d.id,
            ...d.data(),
            imageUrl: IMG_BLOG,
            displayDate: 'Publication du Sanctuaire',
          }) as BlogPostRecord,
      );
      setRemotePosts(list);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'blog_posts');
    }
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  const allMerged = useMemo(
    () => [...remotePosts, ...DEFAULT_BLOG_POSTS],
    [remotePosts],
  );

  const posts = useMemo(() => {
    return selectedCategory === 'all'
      ? allMerged
      : allMerged.filter((p) => p.category === selectedCategory);
  }, [allMerged, selectedCategory]);

  const featuredPost = posts[0];
  const restPosts = posts.slice(1);

  const openPostWithTransition = useCallback((post: BlogPostRecord) => {
    runViewTransition(() => {
      setReadingPost(post);
    });
  }, []);

  const closePostWithTransition = useCallback(() => {
    runViewTransition(() => {
      setReadingPost(null);
    });
  }, []);

  const handlePublishPost = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishError(null);
    if (!user || !isAdmin) return;

    const cleanTitle = title.trim();
    const cleanExcerpt = excerpt.trim();
    const cleanContent = content.trim();

    if (cleanTitle.length < 4 || cleanTitle.length > 160) {
      setPublishError('Titre requis (4 à 160 caractères).');
      return;
    }
    if (cleanExcerpt.length < 15 || cleanExcerpt.length > 360) {
      setPublishError('Résumé requis (15 à 360 caractères).');
      return;
    }
    if (cleanContent.length < 40 || cleanContent.length > 8000) {
      setPublishError('Contenu requis (40 à 8000 caractères).');
      return;
    }

    setPublishing(true);
    try {
      const postId = `post_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 6)}`;
      await setDoc(doc(db, 'blog_posts', postId), {
        authorUid: user.uid,
        title: cleanTitle,
        category,
        readTimeMinutes: Number(readTimeMinutes) || 5,
        excerpt: cleanExcerpt,
        content: cleanContent,
        published: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTitle('');
      setExcerpt('');
      setContent('');
      setShowComposer(false);
      toast.success('Article publié dans le journal');
      await loadPosts();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'blog_posts');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="bg-white text-[#091145]">
      <PageIntro
        pageId="blog"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Articles publiés', value: `${allMerged.length} guides` },
          { label: 'Thématiques', value: '5 axes spirituels' },
          { label: 'Accès', value: 'Lecture intégrale libre' },
        ]}
      />

      <section className="py-10 sm:py-14 lg:py-16 bg-[#F7F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* Barre d'onglets + Éditeur Admin */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-slate-200">
            <div
              role="tablist"
              aria-label="Filtrer les articles du blog"
              className="flex sm:inline-flex overflow-x-auto no-scrollbar items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 w-full sm:w-auto"
            >
              {(
                [
                  { id: 'all', label: `Tous (${allMerged.length})` },
                  ...(Object.keys(BLOG_CATEGORY_LABELS) as BlogCategory[]).map(
                    (cat) => ({ id: cat, label: BLOG_CATEGORY_LABELS[cat] }),
                  ),
                ] as { id: 'all' | BlogCategory; label: string }[]
              ).map((tab) => {
                const active = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-slate-600 hover:text-[#091145]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-tab-active"
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-[#091145] rounded-lg"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setShowComposer((prev) => !prev)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] cursor-pointer w-full sm:w-auto"
              >
                <PenLine className="w-4 h-4" />
                <span>
                  {showComposer ? 'Fermer l’éditeur' : 'Publier un article'}
                </span>
              </button>
            )}
          </div>

          {/* Éditeur Admin */}
          {isAdmin && showComposer && (
            <form
              onSubmit={handlePublishPost}
              className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-8 space-y-4 max-w-3xl"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[#091145]">
                Nouvel article ou rituel spirituel
              </h2>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label
                    htmlFor="blog-title"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Titre *
                  </label>
                  <input
                    id="blog-title"
                    type="text"
                    required
                    maxLength={160}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-base sm:text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="blog-cat"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Catégorie
                  </label>
                  <select
                    id="blog-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-base sm:text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
                  >
                    {(Object.keys(BLOG_CATEGORY_LABELS) as BlogCategory[]).map(
                      (k) => (
                        <option key={k} value={k}>
                          {BLOG_CATEGORY_LABELS[k]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-4 gap-4">
                <div className="sm:col-span-3 space-y-1.5">
                  <label
                    htmlFor="blog-excerpt"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Résumé d’accroche *
                  </label>
                  <input
                    id="blog-excerpt"
                    type="text"
                    required
                    maxLength={360}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-base sm:text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="blog-minutes"
                    className="block text-xs font-semibold text-slate-600"
                  >
                    Minutes
                  </label>
                  <input
                    id="blog-minutes"
                    type="number"
                    min={1}
                    max={60}
                    value={readTimeMinutes}
                    onChange={(e) => setReadTimeMinutes(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-base sm:text-sm font-mono text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="blog-content"
                  className="block text-xs font-semibold text-slate-600"
                >
                  Contenu &amp; étapes du rituel *
                </label>
                <textarea
                  id="blog-content"
                  rows={6}
                  required
                  maxLength={8000}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-base sm:text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
                />
              </div>

              {publishError && (
                <p className="text-xs text-red-600">{publishError}</p>
              )}

              <button
                type="submit"
                disabled={publishing}
                className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl bg-[#091145] text-white text-xs font-semibold hover:bg-[#101D63] cursor-pointer disabled:opacity-50"
              >
                {publishing ? 'Publication...' : 'Publier dans le blog'}
              </button>
            </form>
          )}

          {/* Article à la une */}
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Articles affichés</span>
            <span className="font-mono font-semibold text-[#091145] tabular-nums inline-flex items-center gap-1">
              <NumberTicker value={posts.length} />
              <span>article(s)</span>
            </span>
          </div>

          {featuredPost && (
            <article className="grid lg:grid-cols-12 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              {featuredPost.imageUrl && (
                <button
                  type="button"
                  onClick={() => openPostWithTransition(featuredPost)}
                  className="lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-slate-100 overflow-hidden cursor-pointer block text-left"
                  aria-label={`Ouvrir l’article ${featuredPost.title}`}
                >
                  <div
                    className="w-full h-full"
                    style={
                      readingPost?.id === featuredPost.id
                        ? undefined
                        : {
                            viewTransitionName: `blog-photo-${featuredPost.id}`,
                          }
                    }
                  >
                    <ResilientImage
                      src={featuredPost.imageUrl}
                      alt={featuredPost.title}
                      title={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
                    />
                  </div>
                </button>
              )}
              <div className="lg:col-span-6 p-5 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="font-semibold text-[#9B6F14]">
                      À la une · {BLOG_CATEGORY_LABELS[featuredPost.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {featuredPost.displayDate ?? 'Sanctuaire FAWABO'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {featuredPost.readTimeMinutes} min de lecture
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-3xl font-extrabold text-[#091145] leading-tight">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openPostWithTransition(featuredPost)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] transition-colors w-full sm:w-fit cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Lire l’article complet</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          )}

          {/* Grille des autres articles */}
          {restPosts.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx, 8) * 0.06,
                    ease: EASE_OUT,
                  }}
                >
                  <article className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:shadow-[#091145]/[0.05] overflow-hidden h-full flex flex-col transition-all duration-200">
                    {post.imageUrl && (
                      <button
                        type="button"
                        onClick={() => openPostWithTransition(post)}
                        className="aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-100 block cursor-pointer"
                        aria-label={`Ouvrir l’article ${post.title}`}
                      >
                        <div
                          className="w-full h-full"
                          style={
                            readingPost?.id === post.id
                              ? undefined
                              : { viewTransitionName: `blog-photo-${post.id}` }
                          }
                        >
                          <ResilientImage
                            src={post.imageUrl}
                            alt={post.title}
                            title={post.title}
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </button>
                    )}

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#9B6F14]">
                            {BLOG_CATEGORY_LABELS[post.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {post.readTimeMinutes} min
                          </span>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-[#091145] leading-snug">
                          {post.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => openPostWithTransition(post)}
                          className="inline-flex items-center gap-2 min-h-[40px] text-xs font-semibold text-[#091145] hover:text-[#9B6F14] cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4 text-[#9B6F14]" />
                          <span>Lire l’article</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <PageBottomNav
        prevPage="temoignages"
        nextPage="accueil"
        onNavigatePage={onNavigatePage}
      />

      {/* Modal de lecture complète avec Shared Element Transition sur la photo */}
      <AnimatePresence>
        {readingPost && (
          <div
            onClick={closePostWithTransition}
            className="fixed inset-0 z-50 bg-[#091145]/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#091145] rounded-t-2xl sm:rounded-2xl border border-slate-200 max-w-2xl w-full max-h-[92vh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            >
              {readingPost.imageUrl && (
                <div
                  className="relative aspect-[16/8] w-full overflow-hidden bg-slate-100 shrink-0"
                  style={{ viewTransitionName: `blog-photo-${readingPost.id}` }}
                >
                  <ResilientImage
                    src={readingPost.imageUrl}
                    alt={readingPost.title}
                    title={readingPost.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={closePostWithTransition}
                    aria-label="Fermer l'article"
                    className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-white/95 border border-slate-200 text-[#091145] flex items-center justify-center hover:border-[#D4A843] shadow-sm cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12, ease: EASE_OUT }}
                className="flex flex-col flex-1 min-h-0"
              >
                <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-slate-200 flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-[#9B6F14]">
                        {BLOG_CATEGORY_LABELS[readingPost.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {readingPost.readTimeMinutes} min de lecture
                      </span>
                    </div>
                    <h3
                      id="blog-modal-title"
                      className="text-xl sm:text-2xl font-bold text-[#091145]"
                    >
                      {readingPost.title}
                    </h3>
                  </div>

                  {!readingPost.imageUrl && (
                    <button
                      type="button"
                      onClick={closePostWithTransition}
                      aria-label="Fermer l'article"
                      className="w-10 h-10 rounded-xl border border-slate-200 text-[#091145] flex items-center justify-center hover:border-[#D4A843] shrink-0 cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>

                <div className="p-5 sm:p-8 overflow-y-auto space-y-4">
                  {readingPost.content.split('\n\n').map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-slate-200 bg-[#F7F9FB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <CopyButton
                    text={`${readingPost.title} — ${window.location.href}`}
                    label="Copier le lien"
                    copiedLabel="Copié"
                    showText
                    className="px-4 py-2.5 min-h-[42px] rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      closePostWithTransition();
                      onBookClick();
                    }}
                    className="w-full sm:w-auto px-5 py-3 min-h-[44px] rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] cursor-pointer text-center"
                  >
                    Consulter Maître FAWABO
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
