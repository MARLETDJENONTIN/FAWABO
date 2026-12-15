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
import type { BlogCategory, BlogPostRecord } from '../types';
import { ResilientImage } from './ResilientImage';

interface BlogSectionProps {
  user: User | null;
  onBookClick: () => void;
}

const SAVARRA_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export function BlogSection({ user, onBookClick }: BlogSectionProps) {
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

  const posts = useMemo(() => {
    const merged = [...remotePosts, ...DEFAULT_BLOG_POSTS];
    return selectedCategory === 'all'
      ? merged
      : merged.filter((p) => p.category === selectedCategory);
  }, [remotePosts, selectedCategory]);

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
      await loadPosts();
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'blog_posts');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <section
      id="blog"
      className="py-20 lg:py-28 bg-[#ffffff] text-[#141216] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: SAVARRA_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="lbl text-[11px] text-[#8A621E]">
              Enseignements &amp; Rituels Spirituels
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141216] leading-[0.95]">
              Le Journal Spirituel de Maître FAWABO
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Articles pratiques, protocoles de purification, décryptage des
              rêves et savoirs ancestraux sur les plantes et parfums sacrés.
            </p>
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => setShowComposer((prev) => !prev)}
              className="lbl text-[11px] inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer self-start lg:self-auto"
            >
              <PenLine className="w-4 h-4" />
              <span>
                {showComposer ? 'Fermer l’éditeur' : 'Publier un article'}
              </span>
            </button>
          )}
        </motion.div>

        {/* Éditeur Admin de Blog */}
        {isAdmin && showComposer && (
          <form
            onSubmit={handlePublishPost}
            className="bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8 space-y-4 max-w-3xl"
          >
            <h3 className="font-serif text-3xl font-semibold text-[#141216]">
              Nouvel article ou rituel spirituel
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label
                  htmlFor="blog-title"
                  className="block text-xs text-stone-600 font-medium"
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
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="blog-cat"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Catégorie
                </label>
                <select
                  id="blog-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as BlogCategory)}
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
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
                  className="block text-xs text-stone-600 font-medium"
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
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="blog-minutes"
                  className="block text-xs text-stone-600 font-medium"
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
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm font-mono text-[#141216] focus:border-[#8A621E] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="blog-content"
                className="block text-xs text-stone-600 font-medium"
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
                className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
              />
            </div>

            {publishError && (
              <p className="text-xs text-red-600">{publishError}</p>
            )}

            <button
              type="submit"
              disabled={publishing}
              className="lbl text-[11px] px-6 py-3 bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer disabled:opacity-50"
            >
              {publishing ? 'Publication...' : 'Publier dans le blog'}
            </button>
          </form>
        )}

        {/* Onglets thématiques */}
        <div
          role="tablist"
          aria-label="Filtrer les articles du blog"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF9F7] border border-stone-200"
        >
          {(
            [
              { id: 'all', label: 'Tous les articles' },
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
                className={`relative px-3.5 py-2 lbl text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-stone-600 hover:text-[#141216]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="blog-tab-active"
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 30,
                    }}
                    className="absolute inset-0 bg-[#141216]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grille des articles */}
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: SAVARRA_EASE }}
            >
              <article className="group bg-[#FAF9F7] border border-stone-200 hover:border-[#8A621E]/60 overflow-hidden h-full flex flex-col transition-all duration-200 hover:-translate-y-0.5">
                {post.imageUrl && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-stone-100">
                    <ResilientImage
                      src={post.imageUrl}
                      alt={post.title}
                      title={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="lbl text-[11px] text-[#8A621E]">
                        {BLOG_CATEGORY_LABELS[post.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{post.displayDate ?? 'Sanctuaire FAWABO'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {post.readTimeMinutes} min de lecture
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-semibold text-[#141216] leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-sm text-stone-600 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setReadingPost(post)}
                      className="inline-flex items-center gap-2 lbl text-[11px] text-[#8A621E] hover:text-[#141216] cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>Lire l’article complet</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal de lecture complète */}
      <AnimatePresence>
        {readingPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setReadingPost(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: SAVARRA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#141216] border border-stone-200 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-stone-200 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="lbl text-[11px] text-[#8A621E]">
                      {BLOG_CATEGORY_LABELS[readingPost.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {readingPost.readTimeMinutes} min de lecture
                    </span>
                  </div>
                  <h3
                    id="blog-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#141216]"
                  >
                    {readingPost.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setReadingPost(null)}
                  aria-label="Fermer l'article"
                  className="w-10 h-10 border border-stone-300 text-[#141216] flex items-center justify-center hover:border-[#8A621E] shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                {readingPost.content.split('\n\n').map((para, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-stone-700 leading-relaxed whitespace-pre-line"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-stone-200 bg-[#FAF9F7] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-stone-600">
                  Besoin d’un accompagnement personnalisé sur ce sujet ?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setReadingPost(null);
                    onBookClick();
                  }}
                  className="lbl text-[11px] px-5 py-2.5 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer"
                >
                  Consulter Maître FAWABO
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
