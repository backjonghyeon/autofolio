'use client';

export type UserRole = 'guest' | 'user' | 'admin';

export const ADMIN_EMAIL = 'bhjbjh1@pusan.ac.kr';

export interface AuthSession {
  email: string;
  name: string;
  role: UserRole;
  token: string;
  loginAt: string;
}

const AUTH_KEY = 'autofolio_auth_session_v3';

export const AuthService = {
  getSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(AUTH_KEY);
    if (!data) return null;
    try {
      const parsed: AuthSession = JSON.parse(data);
      // 구 관리자 계정 등 허용되지 않은 관리자 세션 무효화
      if (parsed.role === 'admin' && parsed.email?.trim().toLowerCase() !== ADMIN_EMAIL) {
        localStorage.removeItem(AUTH_KEY);
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  },

  setSession(session: AuthSession): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  },

  logout(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(AUTH_KEY);
  },

  isAuthenticated(): boolean {
    const session = this.getSession();
    return session !== null && (session.role === 'user' || session.role === 'admin');
  },

  isAdmin(): boolean {
    const session = this.getSession();
    return (
      session !== null &&
      session.role === 'admin' &&
      session.email.trim().toLowerCase() === ADMIN_EMAIL
    );
  },

  login(email: string, password: string): { success: boolean; message?: string; session?: AuthSession } {
    const cleanEmail = email.trim().toLowerCase();

    // 유일한 관리자 및 소유자 계정: bhjbjh1@pusan.ac.kr
    if (cleanEmail === ADMIN_EMAIL && password === 'user1234!') {
      const session: AuthSession = {
        email: ADMIN_EMAIL,
        name: '백종현',
        role: 'admin',
        token: `adm_${Date.now()}`,
        loginAt: new Date().toISOString()
      };
      this.setSession(session);
      return { success: true, session };
    }

    if (cleanEmail !== ADMIN_EMAIL) {
      return {
        success: false,
        message: '관리자 계정(bhjbjh1@pusan.ac.kr)으로만 로그인할 수 있습니다.'
      };
    }

    return { success: false, message: '이메일 또는 비밀번호가 올바르지 않습니다.' };
  }
};
