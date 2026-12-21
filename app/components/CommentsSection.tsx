"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useApp } from '../context/AppContext';
import type { CommentRecord } from '../lib/cmsDefaults';

export default function CommentsSection() {
  const { language } = useApp();
  const isAr = language === 'ar';

  const [comments, setComments] = useState<CommentRecord[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase
      .from('comments')
      .select('*')
      .eq('is_approved', true)
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (!active || error || !data) return;
        setComments(data as CommentRecord[]);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !content.trim()) {
      setFeedback({
        type: 'error',
        text: isAr
          ? 'يرجى إدخال اسمك وكتابة نص التعليق.'
          : 'Please enter your name and comment text.',
      });
      return;
    }

    if (!supabase) {
      setFeedback({
        type: 'error',
        text: isAr ? 'تعذر الاتصال بقاعدة البيانات.' : 'Unable to connect to database.',
      });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    const { error } = await supabase.from('comments').insert([
      {
        author_name: authorName.trim(),
        author_role: authorRole.trim() || null,
        content: content.trim(),
        rating,
        is_approved: false,
      },
    ]);

    if (error) {
      setFeedback({
        type: 'error',
        text: isAr
          ? 'تعذر إرسال التعليق حالياً. يرجى المحاولة لاحقاً.'
          : 'Could not submit your comment right now.',
      });
    } else {
      setAuthorName('');
      setAuthorRole('');
      setContent('');
      setRating(5);
      setFeedback({
        type: 'success',
        text: isAr
          ? 'شكراً لك! تم استلام تعليقك وسيظهر بعد مراجعة الإدارة والموافقة عليه.'
          : 'Thank you! Your comment was submitted and will appear once approved.',
      });
    }

    setSubmitting(false);
  };

  return (
    <section
      id="comments"
      className="py-16 md:py-24 px-6 md:px-10 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-xs md:text-sm font-bold text-primary mb-2 uppercase tracking-widest">
            {isAr ? 'آراء العملاء' : 'Testimonials'}
          </h2>
          <h3 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {isAr ? 'ماذا يقول عملاؤنا عن خدماتنا' : 'What Our Clients Say'}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            {isAr
              ? 'شاركنا تجربتك مع مؤسسة معيار. تُراجع التعليقات قبل نشرها لضمان جودة المحتوى.'
              : 'Share your experience with miyar. Comments are reviewed before being published.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Approved Comments List */}
          <div className="lg:col-span-7">
            {comments.length === 0 ? (
              <div className="bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-2xl p-10 text-center">
                <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  {isAr
                    ? 'لا توجد تعليقات منشورة بعد. كن أول من يشاركنا رأيه!'
                    : 'No published comments yet. Be the first to share your feedback!'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {comments.map((comment) => (
                  <article
                    key={comment.id}
                    className="bg-gray-50 dark:bg-slate-950 border border-gray-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-xs flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white">
                          {comment.author_name}
                        </h4>
                        {comment.author_role && (
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {comment.author_role}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-full">
                        {comment.rating}/5
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                      {comment.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Submit Comment Form */}
          <div className="lg:col-span-5 bg-gray-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 md:p-7 shadow-soft">
            <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              {isAr ? 'أضف تعليقك أو تقييمك' : 'Leave a Comment or Review'}
            </h4>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              <input
                type="text"
                placeholder={isAr ? 'الاسم...' : 'Your Name...'}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="text"
                placeholder={isAr ? 'المسمى أو الشركة (اختياري)...' : 'Role or Company (optional)...'}
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="flex items-center justify-between px-1">
                <label htmlFor="comment-rating" className="text-xs font-bold text-gray-600 dark:text-gray-300">
                  {isAr ? 'التقييم:' : 'Rating:'}
                </label>
                <select
                  id="comment-rating"
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                  className="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-gray-900 dark:text-white"
                >
                  <option value={5}>5 / 5</option>
                  <option value={4}>4 / 5</option>
                  <option value={3}>3 / 5</option>
                  <option value={2}>2 / 5</option>
                  <option value={1}>1 / 5</option>
                </select>
              </div>
              <textarea
                rows={3}
                placeholder={isAr ? 'اكتب تعليقك هنا...' : 'Write your comment here...'}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />

              {feedback && (
                <p
                  role="alert"
                  className={`text-xs font-bold px-3 py-2 rounded-lg border ${
                    feedback.type === 'error'
                      ? 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900 text-red-600 dark:text-red-300'
                      : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {feedback.text}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary py-2.5 text-sm font-bold justify-center cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? isAr
                    ? 'جاري الإرسال...'
                    : 'Submitting...'
                  : isAr
                  ? 'إرسال التعليق للمراجعة'
                  : 'Submit for Review'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
