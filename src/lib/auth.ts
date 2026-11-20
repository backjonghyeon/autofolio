'use client';

export type UserRole = 'guest' | 'user' | 'admin';

export interface AuthSession {
  email: string;
  name: string;
  role: UserRole;
  token: string;
  loginAt: string;
}

const AUTH_KEY = 'autofolio_auth_session_v2';

export const AuthService = {
  getSession(): AuthSession | null {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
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
    return session !== null && session.role === 'admin';
  },

  login(email: string, password: string): { success: boolean; message?: string; session?: AuthSession } {
    const cleanEmail = email.trim().toLowerCase();
    
    // 관리자 계정
    if (cleanEmail === 'admin@autofolio.dev' && password === 'admin1234!') {
      const session: AuthSession = {
        email: 'admin@autofolio.dev',
        name: '최고 관리자',
        role: 'admin',
        token: `adm_${Date.now()}`,
        loginAt: new Date().toISOString()
      };
      this.setSession(session);
      return { success: true, session };
    }

    // 백종현 디렉터 (인증된 사용자 계정)
    if (cleanEmail === 'bhjbjh1@pusan.ac.kr' && password === 'user1234!') {
      const session: AuthSession = {
        email: 'bhjbjh1@pusan.ac.kr',
        name: '백종현',
        role: 'user',
        token: `usr_${Date.now()}`,
        loginAt: new Date().toISOString()
      };
      this.setSession(session);
      return { success: true, session };
    }

    return { success: false, message: '이메일 또는 비밀번호가 올바르지 않습니다.' };
  },

  quickLogin(role: 'admin' | 'user'): AuthSession {
    if (role === 'admin') {
      const session: AuthSession = {
        email: 'admin@autofolio.dev',
        name: '최고 관리자',
        role: 'admin',
        token: `adm_${Date.now()}`,
        loginAt: new Date().toISOString()
      };
      this.setSession(session);
      return session;
    } else {
      const session: AuthSession = {
        email: 'bhjbjh1@pusan.ac.kr',
        name: '백종현 디렉터',
        role: 'user',
        token: `usr_${Date.now()}`,
        loginAt: new Date().toISOString()
      };
      this.setSession(session);
      return session;
    }
  }
};
