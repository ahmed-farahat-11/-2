import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, LogOut, Lock, AlertCircle } from 'lucide-react';

export const AUTH_STORAGE_KEY = 'medestra_seo_playbook_google_user_v1';

// Public OAuth 2.0 Web Client ID for Google Identity Services
export const GOOGLE_CLIENT_ID =
  (import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined)?.trim() ||
  '23833924659-l653og3ubfr7rul5cdqudlfqmjmda559.apps.googleusercontent.com';

export const ALLOWED_EMAILS = ['rewannagy311@gmail.com', 'doc.mahmoud.hussein@gmail.com'];

export interface GoogleUserProfile {
  name: string;
  email: string;
  picture?: string;
  sub: string;
}

export const isAuthorizedEmail = (email?: string): boolean => {
  if (!email) return false;
  return ALLOWED_EMAILS.includes(email.trim().toLowerCase());
};

export function decodeGoogleJwt(token: string): GoogleUserProfile | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const parsed = JSON.parse(jsonPayload);
    if (!parsed?.email || !parsed?.sub || parsed.email_verified === false) return null;
    return {
      name: parsed.name || parsed.email.split('@')[0],
      email: String(parsed.email),
      picture: parsed.picture,
      sub: parsed.sub,
    };
  } catch {
    return null;
  }
}

/**
 * Twitter/X-style 8-lobe scalloped Verified Badge using exact colors sampled
 * from the SEO PLAY MEDESTRA.webp cover (#c9ddfd periwinkle pill & #153282 royal check).
 */
export const MedestraTwitterVerifiedBadge: React.FC<{ isArabic?: boolean }> = ({ isArabic }) => (
  <span
    title={isArabic ? 'حساب موثّق' : 'Verified Account'}
    aria-label={isArabic ? 'حساب موثّق' : 'Verified Account'}
    className="inline-flex items-center justify-center shrink-0"
  >
    <svg
      viewBox="0 0 22 22"
      className="w-[18px] h-[18px] drop-shadow-[0_2px_6px_rgba(21,50,130,0.45)]"
      aria-hidden="true"
    >
      <path
        d="M20.396 11c-.018-.646-.215-1.275-.57-1.816-.354-.54-.852-.972-1.438-1.246.223-.607.27-1.264.14-1.897-.131-.634-.437-1.218-.882-1.687-.47-.445-1.053-.75-1.687-.882-.633-.13-1.29-.083-1.897.14-.273-.587-.704-1.086-1.245-1.44S11.647 1.62 11 1.604c-.646.017-1.273.213-1.813.568s-.969.854-1.24 1.44c-.608-.223-1.267-.272-1.902-.14-.635.13-1.22.436-1.69.882-.445.47-.749 1.055-.878 1.688-.13.633-.08 1.29.144 1.896-.587.274-1.087.705-1.443 1.245-.356.54-.555 1.17-.574 1.817.02.647.218 1.276.574 1.817.356.54.856.972 1.443 1.245-.224.606-.274 1.263-.144 1.896.13.634.433 1.218.877 1.688.47.443 1.054.747 1.687.878.633.132 1.29.084 1.897-.136.274.586.705 1.084 1.246 1.439.54.354 1.17.551 1.816.569.647-.016 1.276-.213 1.817-.567s.972-.854 1.245-1.44c.604.239 1.266.296 1.903.164.636-.132 1.22-.447 1.68-.907.46-.46.776-1.044.908-1.681s.075-1.299-.165-1.903c.586-.274 1.084-.705 1.439-1.246.354-.54.551-1.17.569-1.816z"
        fill="#c9ddfd"
      />
      <path
        d="M9.662 14.85l-3.429-3.428 1.293-1.302 2.072 2.072 4.4-4.794 1.347 1.246z"
        fill="#153282"
      />
    </svg>
  </span>
);

export function useGooglePlaybookAuth(isArabic: boolean) {
  const [user, setUser] = useState<GoogleUserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!saved) return null;
      const parsed = JSON.parse(saved) as GoogleUserProfile;
      return isAuthorizedEmail(parsed?.email) ? parsed : null;
    } catch {
      return null;
    }
  });
  const [gsiReady, setGsiReady] = useState(false);
  const [gsiError, setGsiError] = useState<string | null>(null);
  const googleBtnRef = useRef<HTMLDivElement | null>(null);
  const gateBtnRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (user || !GOOGLE_CLIENT_ID) return;

    let cancelled = false;
    const initGsi = () => {
      if (cancelled) return;
      const googleApi = (window as unknown as { google?: any }).google;
      if (!googleApi?.accounts?.id) return;

      try {
        googleApi.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response: { credential?: string }) => {
            if (!response?.credential) return;
            const profile = decodeGoogleJwt(response.credential);
            if (!profile) {
              setGsiError(
                isArabic
                  ? 'تعذّر التحقق من حساب Google. حاول مرة أخرى.'
                  : 'Unable to verify Google account. Please try again.'
              );
              return;
            }
            if (!isAuthorizedEmail(profile.email)) {
              setGsiError(
                isArabic
                  ? `الدخول مسموح فقط للحسابات المصرح بها في ميديسترا. البريد المستخدم (${profile.email}) غير مصرح له.`
                  : `Access restricted to authorized Medestra accounts only. (${profile.email}) is not authorized.`
              );
              return;
            }
            setGsiError(null);
            setUser(profile);
            try {
              localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(profile));
            } catch {
              // ignore storage limits
            }
          },
          auto_select: false,
          cancel_on_tap_outside: true,
        });

        if (googleBtnRef.current) {
          googleBtnRef.current.innerHTML = '';
          googleApi.accounts.id.renderButton(googleBtnRef.current, {
            theme: 'outline',
            size: 'large',
            shape: 'pill',
            text: 'signin_with',
            width: 280,
          });
        }
        if (gateBtnRef.current) {
          gateBtnRef.current.innerHTML = '';
          googleApi.accounts.id.renderButton(gateBtnRef.current, {
            theme: 'filled_blue',
            size: 'large',
            shape: 'pill',
            text: 'continue_with',
            width: 280,
          });
        }
        setGsiReady(true);
        setGsiError(null);
      } catch (err) {
        setGsiError(err instanceof Error ? err.message : 'Google Sign-In initialization failed');
      }
    };

    const existingScript = document.querySelector(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existingScript) {
      if ((window as unknown as { google?: any }).google?.accounts?.id) {
        initGsi();
      } else {
        existingScript.addEventListener('load', initGsi, { once: true });
      }
      return () => {
        cancelled = true;
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGsi;
    script.onerror = () => {
      if (!cancelled) setGsiError('Unable to load Google Identity Services.');
    };
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [user, isArabic]);

  const handleSignOut = () => {
    const googleApi = (window as unknown as { google?: any }).google;
    if (googleApi?.accounts?.id && user?.email) {
      try {
        googleApi.accounts.id.disableAutoSelect();
        googleApi.accounts.id.revoke(user.email, () => {});
      } catch {
        // ignore revoke failure
      }
    }
    setUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return {
    user,
    gsiReady,
    gsiError,
    googleBtnRef,
    gateBtnRef,
    handleSignOut,
  };
}

interface GoogleHeroAuthCardProps {
  user: GoogleUserProfile | null;
  gsiReady: boolean;
  gsiError: string | null;
  googleBtnRef: React.RefObject<HTMLDivElement | null>;
  onSignOut: () => void;
  isArabic: boolean;
  authPromptNotice?: boolean;
  actionSlot?: React.ReactNode;
  summaryLeft?: string;
  summaryRight?: string;
}

export const GoogleHeroAuthCard: React.FC<GoogleHeroAuthCardProps> = ({
  user,
  gsiReady,
  gsiError,
  googleBtnRef,
  onSignOut,
  isArabic,
  authPromptNotice,
  actionSlot,
  summaryLeft,
  summaryRight,
}) => (
  <div
    className={`rounded-[28px] bg-white/[0.11] backdrop-blur-xl p-6 sm:p-7 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.6)] text-white border transition-all duration-300 ${
      authPromptNotice ? 'border-[#c9ddfd] ring-2 ring-[#c9ddfd]/45' : 'border-white/25'
    }`}
  >
    {user ? (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[11px] font-bold">
            <CheckCircle2 size={13} className="text-[#c9ddfd]" />
            <span>{isArabic ? 'تم التحقق عبر Google' : 'Verified via Google'}</span>
          </div>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/70 hover:text-white cursor-pointer transition-colors"
          >
            <LogOut size={13} />
            <span>{isArabic ? 'تسجيل الخروج' : 'Sign out'}</span>
          </button>
        </div>

        <div className="flex items-center gap-3.5 pt-1">
          {user.picture ? (
            <img
              src={user.picture}
              alt={user.name}
              className="w-12 h-12 rounded-full ring-2 ring-[#c9ddfd] object-cover shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#c9ddfd] text-[#153282] font-black flex items-center justify-center shrink-0">
              {user.name.slice(0, 1).toUpperCase()}
            </div>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="font-bold text-base text-white truncate">{user.name}</p>
              <MedestraTwitterVerifiedBadge isArabic={isArabic} />
            </div>
            <p className="text-xs text-white/70 truncate" dir="ltr">
              {user.email}
            </p>
          </div>
        </div>

        {summaryLeft && (
          <div className="pt-3 border-t border-white/15 flex items-center justify-between text-xs text-white/80">
            <span>{summaryLeft}</span>
            <span className="font-black text-[#c9ddfd] text-sm tabular-nums">{summaryRight}</span>
          </div>
        )}

        {actionSlot}
      </div>
    ) : (
      <div className="space-y-4 text-start">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[11px] font-bold">
          <Lock size={12} className="text-[#c9ddfd]" />
          <span>{isArabic ? 'محتوى حصري بأعضاء ميديسترا' : 'Sign In Required to Read'}</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white leading-snug">
          {isArabic
            ? 'سجّل الدخول بحساب Google لفتح الصفحة'
            : 'Sign in with Google to Unlock Access'}
        </h2>

        <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
          {authPromptNotice
            ? isArabic
              ? 'سجّل الدخول بحساب Google المعتمد أولاً للوصول إلى الدليل ومحاكي تقييم المقالات.'
              : 'Sign in with your authorized Google account first to open the Playbook & Article Evaluator.'
            : isArabic
              ? 'ادخل بحسابك المعتمد على Google للوصول إلى دليل السيو الطبي وأداة فحص وتقييم جودة المقالات.'
              : 'Verify with your authorized Google account to access Medestra’s Healthcare SEO Playbook and Policy Evaluator.'}
        </p>

        <div className="pt-2 space-y-2">
          <div ref={googleBtnRef} className="min-h-[44px] flex items-center" />
          {!gsiReady && !gsiError && (
            <p className="text-[11px] text-white/65">
              {isArabic ? 'جاري تحميل زر Google Sign-In...' : 'Loading Google Sign-In...'}
            </p>
          )}
          {gsiError && (
            <p className="text-[11px] text-amber-200 flex items-center gap-1.5">
              <AlertCircle size={13} className="shrink-0" />
              <span>{gsiError}</span>
            </p>
          )}
        </div>
      </div>
    )}
  </div>
);

export const LockedGateSection: React.FC<{
  gateBtnRef: React.RefObject<HTMLDivElement | null>;
  isArabic: boolean;
  backLink?: string;
}> = ({ gateBtnRef, isArabic, backLink }) => (
  <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-[30px] p-7 sm:p-11 border border-slate-200/70 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.08)] text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#F5F6F7] border border-slate-200/80 text-[#0284c7] flex items-center justify-center mx-auto mb-5">
          <Lock size={25} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
          {isArabic
            ? 'المحتوى محمي — سجّل الدخول بجوجل للمتابعة'
            : 'Access Locked — Sign In with Google'}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed mb-7">
          {isArabic
            ? 'هذه الصفحة مخصصة لحسابات ميديسترا المعتمدة فقط. سجّل الدخول بحساب Google المصرّح به أعلاه لعرض المحتوى الكامل.'
            : 'This resource is restricted to authorized Medestra accounts. Sign in with your verified Google account above to continue.'}
        </p>

        <div className="flex flex-col items-center gap-4">
          <div ref={gateBtnRef} className="min-h-[44px]" />
          {backLink && (
            <Link
              to={backLink}
              className="text-xs font-bold text-[#0284c7] hover:underline"
            >
              {isArabic ? 'العودة إلى دليل السيو الطبي' : 'Back to SEO Playbook'}
            </Link>
          )}
        </div>
      </div>
    </div>
  </section>
);
